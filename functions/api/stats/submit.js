const ALLOWED_GAMES = new Set(['genshin', 'silver_palace']);
const ALLOWED_SERVERS = new Set(['america', 'europe', 'asia']);
const HASH_RE = /^[a-f0-9]{64}$/;
const ITEM_KEY_RE = /^[a-z0-9_'\- .]{1,64}$/i;
const TIMESTAMP_RE = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;
const MAX_BODY_BYTES = 65536;
const MAX_BANNERS_PER_REQUEST = 60;
const MAX_PULLS_PER_BANNER = 20000;
const MAX_ITEMS_5 = 50;
const MAX_ITEMS_4 = 120;
const RATE_LIMIT_PER_HOUR = 40;
const WINDOW_GRACE_MS = 2 * 60 * 60 * 1000;
const DB_BATCH_LIMIT = 80;
const CONTRIBUTIONS_IN_CHUNK = 90;
const BANNER_MAP_TTL_MS = 5 * 60 * 1000;

let cachedBannerMap = null;
let cachedBannerMapAt = 0;

function isLocalhostCorsAllowed(env) {
  return Boolean(
    env && (env.ALLOW_LOCALHOST_CORS === 'true' || env.ENVIRONMENT === 'development')
  );
}

function isDevOrTestEnv(env) {
  return Boolean(
    env && (env.ENVIRONMENT === 'development' || env.ENVIRONMENT === 'test')
  );
}

function resolveRateLimitSalt(env) {
  if (env && typeof env.RATE_LIMIT_SALT === 'string' && env.RATE_LIMIT_SALT.trim().length > 0) {
    return env.RATE_LIMIT_SALT.trim();
  }
  if (isDevOrTestEnv(env)) {
    return '';
  }
  return null;
}

function resolveAllowedOrigin(origin, env, requireOrigin) {
  if (!origin) return requireOrigin ? null : 'https://spirifly.app';
  try {
    const u = new URL(origin);
    const h = u.hostname.toLowerCase();
    if (
      h === 'spirifly.app' ||
      h === 'www.spirifly.app' ||
      h === 'spirifly.pages.dev' ||
      h.endsWith('.spirifly.pages.dev')
    ) {
      return origin;
    }
    if ((h === 'localhost' || h === '127.0.0.1') && isLocalhostCorsAllowed(env)) {
      return origin;
    }
  } catch {}
  return null;
}

function buildCorsHeaders(origin, env, requireOrigin) {
  const allow = resolveAllowedOrigin(origin, env, requireOrigin);
  if (!allow) return null;
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

function jsonError(status, code, message, corsHeaders, extraHeaders) {
  return Response.json(
    { ok: false, code, message },
    {
      status,
      headers: {
        ...(corsHeaders || {}),
        ...(extraHeaders || {}),
        'Cache-Control': 'no-store'
      }
    }
  );
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
}

function parseNaiveUtcMs(ts) {
  if (typeof ts !== 'string' || !TIMESTAMP_RE.test(ts)) return NaN;
  const iso = ts.replace(' ', 'T') + 'Z';
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return NaN;
  const check = new Date(ms).toISOString().slice(0, 19).replace('T', ' ');
  return check === ts ? ms : NaN;
}

function canonicalizeMap(mapObj) {
  const sorted = {};
  const keys = Object.keys(mapObj).sort();
  for (let i = 0; i < keys.length; i++) {
    sorted[keys[i]] = mapObj[keys[i]];
  }
  return sorted;
}

function canonicalJson(mapObj) {
  return JSON.stringify(canonicalizeMap(mapObj));
}

function parseStoredMap(jsonStr) {
  try {
    const parsed = JSON.parse(jsonStr);
    return isPlainObject(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function computeMapDeltas(oldMap, newMap) {
  const deltas = {};
  const keys = new Set([...Object.keys(oldMap), ...Object.keys(newMap)]);
  for (const k of keys) {
    const diff = (newMap[k] || 0) - (oldMap[k] || 0);
    if (diff !== 0) deltas[k] = diff;
  }
  return deltas;
}

async function sha256Hex(input) {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const view = new Uint8Array(digest);
  let hex = '';
  for (let i = 0; i < view.length; i++) {
    hex += view[i].toString(16).padStart(2, '0');
  }
  return hex;
}

async function readJsonBody(request, maxBytes) {
  if (!request.body) {
    return { errorStatus: 400, errorCode: 'EMPTY_BODY', errorMessage: 'Cuerpo JSON requerido.' };
  }
  const reader = request.body.getReader();
  const chunks = [];
  let totalBytes = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > maxBytes) {
      await reader.cancel();
      return {
        errorStatus: 413,
        errorCode: 'PAYLOAD_TOO_LARGE',
        errorMessage: 'Solicitud demasiado grande.'
      };
    }
    chunks.push(value);
  }
  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (let i = 0; i < chunks.length; i++) {
    merged.set(chunks[i], offset);
    offset += chunks[i].byteLength;
  }
  try {
    const text = new TextDecoder().decode(merged);
    return { data: JSON.parse(text) };
  } catch {
    return { errorStatus: 400, errorCode: 'INVALID_JSON', errorMessage: 'JSON malformado.' };
  }
}

async function loadBannerMap(context) {
  const now = Date.now();
  if (cachedBannerMap && now - cachedBannerMapAt < BANNER_MAP_TTL_MS) {
    return cachedBannerMap;
  }
  if (!context.env || !context.env.ASSETS) {
    return null;
  }
  const catalogUrl = new URL('/banners_catalog.json', context.request.url);
  const res = await context.env.ASSETS.fetch(catalogUrl);
  if (!res || !res.ok) {
    return null;
  }
  const catalog = await res.json();
  const map = new Map();
  if (catalog && isPlainObject(catalog.games)) {
    for (const gameKey of Object.keys(catalog.games)) {
      const game = catalog.games[gameKey];
      const banners = game && Array.isArray(game.banners) ? game.banners : [];
      for (let i = 0; i < banners.length; i++) {
        const b = banners[i];
        map.set(`${b.game_id || gameKey}:${b.banner_id}`, b);
      }
    }
  }
  cachedBannerMap = map;
  cachedBannerMapAt = now;
  return cachedBannerMap;
}

function validateBannerItem(raw, gameId, server, bannerMap) {
  if (!isPlainObject(raw)) {
    return { error: 'Cada entrada de banner debe ser un objeto.' };
  }
  const bannerId = typeof raw.banner_id === 'string' ? raw.banner_id.trim() : '';
  const meta = bannerMap.get(`${gameId}:${bannerId}`);
  if (!meta) {
    return { error: `banner_id desconocido: ${bannerId || '(vacío)'}` };
  }

  const category = meta.category;
  const hardPity = category === 'weapon' ? 80 : 90;
  const totalPulls = raw.total_pulls;
  if (!Number.isInteger(totalPulls) || totalPulls < 1 || totalPulls > MAX_PULLS_PER_BANNER) {
    return { error: `total_pulls inválido en ${bannerId}.` };
  }
  if (category === 'novice' && totalPulls > 20) {
    return { error: `total_pulls excede el máximo de banner novato en ${bannerId}.` };
  }

  const fiveStarCount = raw.five_star_count;
  const fourStarCount = raw.four_star_count;
  if (!isNonNegativeInt(fiveStarCount) || !isNonNegativeInt(fourStarCount)) {
    return { error: `Conteos 4★/5★ inválidos en ${bannerId}.` };
  }
  if (fiveStarCount + fourStarCount > totalPulls) {
    return { error: `La suma de 4★ y 5★ supera total_pulls en ${bannerId}.` };
  }

  if (!isPlainObject(raw.pity_5_hist)) {
    return { error: `pity_5_hist debe ser un objeto en ${bannerId}.` };
  }
  const pityHist = {};
  let histCountSum = 0;
  let histWeightedSum = 0;
  for (const key of Object.keys(raw.pity_5_hist)) {
    if (!/^[1-9]\d?$/.test(key)) {
      return { error: `Clave de pity inválida (${key}) en ${bannerId}.` };
    }
    const pityVal = Number(key);
    if (pityVal < 1 || pityVal > hardPity) {
      return { error: `Pity ${pityVal} fuera de rango (1-${hardPity}) en ${bannerId}.` };
    }
    const count = raw.pity_5_hist[key];
    if (!Number.isInteger(count) || count <= 0) {
      return { error: `Conteo inválido para pity ${pityVal} en ${bannerId}.` };
    }
    pityHist[String(pityVal)] = count;
    histCountSum += count;
    histWeightedSum += pityVal * count;
  }
  if (histCountSum !== fiveStarCount) {
    return { error: `pity_5_hist no coincide con five_star_count en ${bannerId}.` };
  }
  if (!isNonNegativeInt(raw.pity_5_sum) || raw.pity_5_sum !== histWeightedSum) {
    return { error: `pity_5_sum no coincide con pity_5_hist en ${bannerId}.` };
  }

  if (!isPlainObject(raw.items_5) || Object.keys(raw.items_5).length > MAX_ITEMS_5) {
    return { error: `items_5 inválido o demasiado grande en ${bannerId}.` };
  }
  const items5 = {};
  let items5Sum = 0;
  for (const rawKey of Object.keys(raw.items_5)) {
    const count = raw.items_5[rawKey];
    if (!ITEM_KEY_RE.test(rawKey) || !Number.isInteger(count) || count <= 0) {
      return { error: `Entrada inválida en items_5 (${rawKey}) en ${bannerId}.` };
    }
    const normKey = rawKey.trim().toLowerCase();
    items5[normKey] = (items5[normKey] || 0) + count;
    items5Sum += count;
  }
  if (items5Sum !== fiveStarCount) {
    return { error: `items_5 no coincide con five_star_count en ${bannerId}.` };
  }

  if (!isPlainObject(raw.items_4) || Object.keys(raw.items_4).length > MAX_ITEMS_4) {
    return { error: `items_4 inválido o demasiado grande en ${bannerId}.` };
  }
  const items4 = {};
  let items4Sum = 0;
  for (const rawKey of Object.keys(raw.items_4)) {
    const count = raw.items_4[rawKey];
    if (!ITEM_KEY_RE.test(rawKey) || !Number.isInteger(count) || count <= 0) {
      return { error: `Entrada inválida en items_4 (${rawKey}) en ${bannerId}.` };
    }
    const normKey = rawKey.trim().toLowerCase();
    items4[normKey] = (items4[normKey] || 0) + count;
    items4Sum += count;
  }
  if (items4Sum !== fourStarCount) {
    return { error: `items_4 no coincide con four_star_count en ${bannerId}.` };
  }

  const won5050 = raw.won_5050 === undefined ? 0 : raw.won_5050;
  const lost5050 = raw.lost_5050 === undefined ? 0 : raw.lost_5050;
  const guaranteed5 = raw.guaranteed_5 === undefined ? 0 : raw.guaranteed_5;
  const capturingRadiance = raw.capturing_radiance === undefined ? 0 : raw.capturing_radiance;
  const won7525 = raw.won_7525 === undefined ? 0 : raw.won_7525;
  const lost7525 = raw.lost_7525 === undefined ? 0 : raw.lost_7525;

  if (
    !isNonNegativeInt(won5050) ||
    !isNonNegativeInt(lost5050) ||
    !isNonNegativeInt(guaranteed5) ||
    !isNonNegativeInt(capturingRadiance) ||
    !isNonNegativeInt(won7525) ||
    !isNonNegativeInt(lost7525)
  ) {
    return { error: `Contadores 50/50 o 75/25 inválidos en ${bannerId}.` };
  }

  if (category === 'character' || category === 'chronicled') {
    if (won5050 + lost5050 + guaranteed5 > fiveStarCount) {
      return { error: `Contadores 50/50 exceden five_star_count en ${bannerId}.` };
    }
    if (capturingRadiance > won5050) {
      return { error: `capturing_radiance no puede superar won_5050 en ${bannerId}.` };
    }
    if (won7525 !== 0 || lost7525 !== 0) {
      return { error: `Contadores 75/25 no aplican a ${bannerId}.` };
    }
  } else if (category === 'weapon') {
    if (won7525 + lost7525 + guaranteed5 > fiveStarCount) {
      return { error: `Contadores 75/25 exceden five_star_count en ${bannerId}.` };
    }
    if (won5050 !== 0 || lost5050 !== 0 || capturingRadiance !== 0) {
      return { error: `Contadores 50/50 no aplican a banner de armas ${bannerId}.` };
    }
  } else {
    if (
      won5050 !== 0 ||
      lost5050 !== 0 ||
      guaranteed5 !== 0 ||
      capturingRadiance !== 0 ||
      won7525 !== 0 ||
      lost7525 !== 0
    ) {
      return { error: `Contadores promocionales no aplican a ${bannerId}.` };
    }
  }

  const firstPullTime =
    raw.first_pull_time === undefined || raw.first_pull_time === null ? null : raw.first_pull_time;
  const lastPullTime =
    raw.last_pull_time === undefined || raw.last_pull_time === null ? null : raw.last_pull_time;

  let firstMs = NaN;
  let lastMs = NaN;
  if (firstPullTime !== null) {
    firstMs = parseNaiveUtcMs(firstPullTime);
    if (Number.isNaN(firstMs)) {
      return { error: `first_pull_time inválido en ${bannerId}.` };
    }
  }
  if (lastPullTime !== null) {
    lastMs = parseNaiveUtcMs(lastPullTime);
    if (Number.isNaN(lastMs)) {
      return { error: `last_pull_time inválido en ${bannerId}.` };
    }
  }
  if (firstPullTime !== null && lastPullTime !== null && firstMs > lastMs) {
    return { error: `first_pull_time no puede ser posterior a last_pull_time en ${bannerId}.` };
  }

  if (category === 'character' || category === 'weapon' || category === 'chronicled') {
    const serverWindow = meta.servers && meta.servers[server];
    if (!serverWindow) {
      return { error: `Ventana de servidor no disponible para ${bannerId} (${server}).` };
    }
    const minMs = parseNaiveUtcMs(serverWindow.start) - WINDOW_GRACE_MS;
    const maxMs = parseNaiveUtcMs(serverWindow.end) + WINDOW_GRACE_MS;
    if (firstPullTime !== null && (firstMs < minMs || firstMs > maxMs)) {
      return { error: `first_pull_time fuera de la ventana de ${bannerId} (${server}).` };
    }
    if (lastPullTime !== null && (lastMs < minMs || lastMs > maxMs)) {
      return { error: `last_pull_time fuera de la ventana de ${bannerId} (${server}).` };
    }
  }

  const canonicalPity = canonicalizeMap(pityHist);
  const canonicalItems5 = canonicalizeMap(items5);
  const canonicalItems4 = canonicalizeMap(items4);

  return {
    value: {
      banner_id: bannerId,
      total_pulls: totalPulls,
      five_star_count: fiveStarCount,
      four_star_count: fourStarCount,
      pity_5_sum: raw.pity_5_sum,
      won_5050: won5050,
      lost_5050: lost5050,
      guaranteed_5: guaranteed5,
      capturing_radiance: capturingRadiance,
      won_7525: won7525,
      lost_7525: lost7525,
      pity_5_hist: canonicalPity,
      items_5: canonicalItems5,
      items_4: canonicalItems4,
      pity_5_hist_json: JSON.stringify(canonicalPity),
      items_5_json: JSON.stringify(canonicalItems5),
      items_4_json: JSON.stringify(canonicalItems4),
      first_pull_time: firstPullTime,
      last_pull_time: lastPullTime
    }
  };
}

export async function onRequest(context) {
  const { request } = context;
  const origin = request.headers.get('Origin');
  const cors = buildCorsHeaders(origin, context.env, request.method === 'POST');
  if (!cors) {
    return jsonError(403, 'FORBIDDEN_ORIGIN', 'Origen no autorizado.', { Vary: 'Origin' });
  }
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: cors });
  }
  if (request.method !== 'POST') {
    return jsonError(405, 'METHOD_NOT_ALLOWED', 'Método no permitido. Usa POST.', cors);
  }

  const db = context.env && context.env.DB;
  if (!db) {
    return jsonError(503, 'DB_UNAVAILABLE', 'Base de datos no disponible.', cors);
  }

  const rateLimitSalt = resolveRateLimitSalt(context.env);
  if (rateLimitSalt === null) {
    console.log(
      JSON.stringify({ event: 'stats_submit_config_error', missing: 'RATE_LIMIT_SALT' })
    );
    return jsonError(
      503,
      'RATE_LIMIT_SALT_MISSING',
      'El servicio no está configurado correctamente en este momento.',
      cors
    );
  }

  const bodyRes = await readJsonBody(request, MAX_BODY_BYTES);
  if (bodyRes.errorStatus) {
    return jsonError(bodyRes.errorStatus, bodyRes.errorCode, bodyRes.errorMessage, cors);
  }
  const payload = bodyRes.data;
  if (!isPlainObject(payload)) {
    return jsonError(400, 'INVALID_PAYLOAD', 'El cuerpo debe ser un objeto JSON.', cors);
  }

  const gameId = typeof payload.game_id === 'string' ? payload.game_id.trim() : '';
  const server = typeof payload.server === 'string' ? payload.server.trim().toLowerCase() : '';
  const contributorHash =
    typeof payload.contributor_hash === 'string' ? payload.contributor_hash.trim().toLowerCase() : '';

  if (!ALLOWED_GAMES.has(gameId)) {
    return jsonError(400, 'INVALID_GAME', 'game_id no soportado.', cors);
  }
  if (!ALLOWED_SERVERS.has(server)) {
    return jsonError(400, 'INVALID_SERVER', 'server debe ser america, europe o asia.', cors);
  }
  if (!HASH_RE.test(contributorHash)) {
    return jsonError(
      400,
      'INVALID_CONTRIBUTOR_HASH',
      'contributor_hash debe ser un SHA-256 hexadecimal de 64 caracteres.',
      cors
    );
  }
  if (
    !Array.isArray(payload.banners) ||
    payload.banners.length < 1 ||
    payload.banners.length > MAX_BANNERS_PER_REQUEST
  ) {
    return jsonError(
      400,
      'INVALID_BANNERS',
      `banners debe contener entre 1 y ${MAX_BANNERS_PER_REQUEST} entradas.`,
      cors
    );
  }

  let bannerMap = null;
  try {
    bannerMap = await loadBannerMap(context);
  } catch {
    return jsonError(503, 'CATALOG_UNAVAILABLE', 'No se pudo cargar el catálogo de banners.', cors);
  }
  if (!bannerMap) {
    return jsonError(503, 'CATALOG_UNAVAILABLE', 'Catálogo de banners no disponible.', cors);
  }

  const validated = [];
  const seenIds = new Set();
  for (let i = 0; i < payload.banners.length; i++) {
    const check = validateBannerItem(payload.banners[i], gameId, server, bannerMap);
    if (check.error) {
      return jsonError(400, 'INVALID_BANNER_ENTRY', check.error, cors);
    }
    if (seenIds.has(check.value.banner_id)) {
      return jsonError(
        400,
        'DUPLICATE_BANNER',
        `banner_id duplicado en la solicitud: ${check.value.banner_id}`,
        cors
      );
    }
    seenIds.add(check.value.banner_id);
    validated.push(check.value);
  }

  try {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const windowKey = new Date().toISOString().slice(0, 13);
    const ipHash = await sha256Hex(`${rateLimitSalt}:${ip}:${windowKey}`);

    const rateRow = await db
      .prepare(
        `INSERT INTO submit_rate_limits (ip_hash, window_key, request_count, updated_at)
         VALUES (?, ?, 1, strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
         ON CONFLICT(ip_hash, window_key) DO UPDATE SET
           request_count = request_count + 1,
           updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
         RETURNING request_count`
      )
      .bind(ipHash, windowKey)
      .first();

    if (rateRow && rateRow.request_count > RATE_LIMIT_PER_HOUR) {
      return jsonError(
        429,
        'RATE_LIMITED',
        'Demasiadas solicitudes en esta hora. Intenta más tarde.',
        cors,
        { 'Retry-After': '3600' }
      );
    }

    const existingByBannerId = new Map();
    const bannerIds = validated.map((entry) => entry.banner_id);
    for (let i = 0; i < bannerIds.length; i += CONTRIBUTIONS_IN_CHUNK) {
      const chunkIds = bannerIds.slice(i, i + CONTRIBUTIONS_IN_CHUNK);
      const placeholders = chunkIds.map(() => '?').join(', ');
      const existingRes = await db
        .prepare(
          `SELECT banner_id, server, total_pulls, five_star_count, four_star_count, pity_5_sum,
                  won_5050, lost_5050, guaranteed_5, capturing_radiance,
                  won_7525, lost_7525, pity_5_hist_json, items_5_json, items_4_json,
                  first_pull_time, last_pull_time
           FROM banner_contributions
           WHERE game_id = ? AND contributor_hash = ? AND banner_id IN (${placeholders})`
        )
        .bind(gameId, contributorHash, ...chunkIds)
        .all();
      const rows = existingRes && Array.isArray(existingRes.results) ? existingRes.results : [];
      for (let j = 0; j < rows.length; j++) {
        existingByBannerId.set(rows[j].banner_id, rows[j]);
      }
    }

    const statements = [];
    let accepted = 0;
    let unchanged = 0;

    for (let i = 0; i < validated.length; i++) {
      const entry = validated[i];
      const existing = existingByBannerId.get(entry.banner_id) || null;

      if (existing) {
        const sameCounts =
          existing.total_pulls === entry.total_pulls &&
          existing.five_star_count === entry.five_star_count &&
          existing.four_star_count === entry.four_star_count &&
          existing.pity_5_sum === entry.pity_5_sum &&
          existing.won_5050 === entry.won_5050 &&
          existing.lost_5050 === entry.lost_5050 &&
          existing.guaranteed_5 === entry.guaranteed_5 &&
          existing.capturing_radiance === entry.capturing_radiance &&
          existing.won_7525 === entry.won_7525 &&
          existing.lost_7525 === entry.lost_7525;
        const sameMaps =
          canonicalJson(parseStoredMap(existing.pity_5_hist_json)) === entry.pity_5_hist_json &&
          canonicalJson(parseStoredMap(existing.items_5_json)) === entry.items_5_json &&
          canonicalJson(parseStoredMap(existing.items_4_json)) === entry.items_4_json;
        const sameTimes =
          (existing.first_pull_time || null) === entry.first_pull_time &&
          (existing.last_pull_time || null) === entry.last_pull_time;

        if (sameCounts && sameMaps && sameTimes) {
          unchanged++;
          continue;
        }
      }

      const oldContributors = existing ? 1 : 0;
      const dContrib = 1 - oldContributors;
      const dTotalPulls = entry.total_pulls - (existing ? existing.total_pulls : 0);
      const dFive = entry.five_star_count - (existing ? existing.five_star_count : 0);
      const dFour = entry.four_star_count - (existing ? existing.four_star_count : 0);
      const dPitySum = entry.pity_5_sum - (existing ? existing.pity_5_sum : 0);
      const dWon5050 = entry.won_5050 - (existing ? existing.won_5050 : 0);
      const dLost5050 = entry.lost_5050 - (existing ? existing.lost_5050 : 0);
      const dGuaranteed = entry.guaranteed_5 - (existing ? existing.guaranteed_5 : 0);
      const dCapturing = entry.capturing_radiance - (existing ? existing.capturing_radiance : 0);
      const dWon7525 = entry.won_7525 - (existing ? existing.won_7525 : 0);
      const dLost7525 = entry.lost_7525 - (existing ? existing.lost_7525 : 0);

      statements.push(
        db
          .prepare(
            `INSERT INTO banner_contributions (
               game_id, banner_id, contributor_hash, server,
               total_pulls, five_star_count, four_star_count, pity_5_sum,
               won_5050, lost_5050, guaranteed_5, capturing_radiance,
               won_7525, lost_7525,
               pity_5_hist_json, items_5_json, items_4_json,
               first_pull_time, last_pull_time, schema_version, updated_at
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
             ON CONFLICT(game_id, banner_id, contributor_hash) DO UPDATE SET
               server = excluded.server,
               total_pulls = excluded.total_pulls,
               five_star_count = excluded.five_star_count,
               four_star_count = excluded.four_star_count,
               pity_5_sum = excluded.pity_5_sum,
               won_5050 = excluded.won_5050,
               lost_5050 = excluded.lost_5050,
               guaranteed_5 = excluded.guaranteed_5,
               capturing_radiance = excluded.capturing_radiance,
               won_7525 = excluded.won_7525,
               lost_7525 = excluded.lost_7525,
               pity_5_hist_json = excluded.pity_5_hist_json,
               items_5_json = excluded.items_5_json,
               items_4_json = excluded.items_4_json,
               first_pull_time = excluded.first_pull_time,
               last_pull_time = excluded.last_pull_time,
               updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')`
          )
          .bind(
            gameId,
            entry.banner_id,
            contributorHash,
            server,
            entry.total_pulls,
            entry.five_star_count,
            entry.four_star_count,
            entry.pity_5_sum,
            entry.won_5050,
            entry.lost_5050,
            entry.guaranteed_5,
            entry.capturing_radiance,
            entry.won_7525,
            entry.lost_7525,
            entry.pity_5_hist_json,
            entry.items_5_json,
            entry.items_4_json,
            entry.first_pull_time,
            entry.last_pull_time
          )
      );

      statements.push(
        db
          .prepare(
            `INSERT INTO banner_aggregates (
               game_id, banner_id, contributors_count, total_pulls,
               five_star_count, four_star_count, pity_5_sum,
               won_5050, lost_5050, guaranteed_5, capturing_radiance,
               won_7525, lost_7525, updated_at
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
             ON CONFLICT(game_id, banner_id) DO UPDATE SET
               contributors_count = MAX(0, contributors_count + ?),
               total_pulls = MAX(0, total_pulls + ?),
               five_star_count = MAX(0, five_star_count + ?),
               four_star_count = MAX(0, four_star_count + ?),
               pity_5_sum = MAX(0, pity_5_sum + ?),
               won_5050 = MAX(0, won_5050 + ?),
               lost_5050 = MAX(0, lost_5050 + ?),
               guaranteed_5 = MAX(0, guaranteed_5 + ?),
               capturing_radiance = MAX(0, capturing_radiance + ?),
               won_7525 = MAX(0, won_7525 + ?),
               lost_7525 = MAX(0, lost_7525 + ?),
               updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')`
          )
          .bind(
            gameId,
            entry.banner_id,
            Math.max(0, dContrib),
            Math.max(0, dTotalPulls),
            Math.max(0, dFive),
            Math.max(0, dFour),
            Math.max(0, dPitySum),
            Math.max(0, dWon5050),
            Math.max(0, dLost5050),
            Math.max(0, dGuaranteed),
            Math.max(0, dCapturing),
            Math.max(0, dWon7525),
            Math.max(0, dLost7525),
            dContrib,
            dTotalPulls,
            dFive,
            dFour,
            dPitySum,
            dWon5050,
            dLost5050,
            dGuaranteed,
            dCapturing,
            dWon7525,
            dLost7525
          )
      );

      const oldItems5 = existing ? parseStoredMap(existing.items_5_json) : {};
      const item5Deltas = computeMapDeltas(oldItems5, entry.items_5);
      for (const itemKey of Object.keys(item5Deltas)) {
        const diff = item5Deltas[itemKey];
        statements.push(
          db
            .prepare(
              `INSERT INTO banner_item_aggregates (game_id, banner_id, rarity, item_key, pull_count, updated_at)
               VALUES (?, ?, 5, ?, ?, strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
               ON CONFLICT(game_id, banner_id, rarity, item_key) DO UPDATE SET
                 pull_count = MAX(0, pull_count + ?),
                 updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')`
            )
            .bind(gameId, entry.banner_id, itemKey, Math.max(0, diff), diff)
        );
      }

      const oldItems4 = existing ? parseStoredMap(existing.items_4_json) : {};
      const item4Deltas = computeMapDeltas(oldItems4, entry.items_4);
      for (const itemKey of Object.keys(item4Deltas)) {
        const diff = item4Deltas[itemKey];
        statements.push(
          db
            .prepare(
              `INSERT INTO banner_item_aggregates (game_id, banner_id, rarity, item_key, pull_count, updated_at)
               VALUES (?, ?, 4, ?, ?, strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
               ON CONFLICT(game_id, banner_id, rarity, item_key) DO UPDATE SET
                 pull_count = MAX(0, pull_count + ?),
                 updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')`
            )
            .bind(gameId, entry.banner_id, itemKey, Math.max(0, diff), diff)
        );
      }

      const oldPity = existing ? parseStoredMap(existing.pity_5_hist_json) : {};
      const pityDeltas = computeMapDeltas(oldPity, entry.pity_5_hist);
      for (const pityKey of Object.keys(pityDeltas)) {
        const diff = pityDeltas[pityKey];
        statements.push(
          db
            .prepare(
              `INSERT INTO banner_pity_aggregates (game_id, banner_id, pity, hit_count, updated_at)
               VALUES (?, ?, ?, ?, strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
               ON CONFLICT(game_id, banner_id, pity) DO UPDATE SET
                 hit_count = MAX(0, hit_count + ?),
                 updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')`
            )
            .bind(gameId, entry.banner_id, Number(pityKey), Math.max(0, diff), diff)
        );
      }

      accepted++;
    }

    for (let i = 0; i < statements.length; i += DB_BATCH_LIMIT) {
      const chunk = statements.slice(i, i + DB_BATCH_LIMIT);
      await db.batch(chunk);
    }

    console.log(
      JSON.stringify({ event: 'stats_submit', game_id: gameId, server, accepted, unchanged })
    );

    return Response.json(
      { ok: true, game_id: gameId, server, accepted, unchanged },
      { headers: { ...cors, 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.log(
      JSON.stringify({
        event: 'stats_submit_error',
        game_id: gameId,
        server,
        message: err && err.message ? err.message : 'unknown'
      })
    );
    return jsonError(500, 'DB_ERROR', 'No se pudo registrar el resumen anónimo.', cors);
  }
}
