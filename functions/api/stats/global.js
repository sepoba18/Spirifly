const ALLOWED_GAMES = new Set(['genshin', 'silver_palace']);
const BANNER_ID_RE = /^[a-z0-9_\-]{1,80}$/i;
const PUBLIC_CACHE_HEADER = 'public, max-age=300, s-maxage=900, stale-while-revalidate=3600';
const DEFAULT_BANNERS_LIMIT = 300;
const MAX_BANNERS_LIMIT = 500;
const MAX_BANNERS_OFFSET = 5000;

function isLocalhostCorsAllowed(env) {
  return Boolean(
    env && (env.ALLOW_LOCALHOST_CORS === 'true' || env.ENVIRONMENT === 'development')
  );
}

function resolveAllowedOrigin(origin, env) {
  if (!origin) return 'https://spirifly.app';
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

function buildCorsHeaders(origin, env) {
  const allow = resolveAllowedOrigin(origin, env);
  if (!allow) return null;
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

function parseBoundedIntParam(raw, defaultValue, min, max) {
  if (raw === null || raw === '') return { value: defaultValue };
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return { error: true };
  const num = Number(trimmed);
  if (!Number.isSafeInteger(num) || num < min || num > max) return { error: true };
  return { value: num };
}

function jsonError(status, code, message, corsHeaders) {
  return Response.json(
    { ok: false, code, message },
    {
      status,
      headers: {
        ...(corsHeaders || {}),
        'Cache-Control': 'no-store'
      }
    }
  );
}

function round1(num) {
  return Math.round(num * 10) / 10;
}

function enrichAggregate(row) {
  const totalPulls = Number(row.total_pulls) || 0;
  const fiveStars = Number(row.five_star_count) || 0;
  const fourStars = Number(row.four_star_count) || 0;
  const pitySum = Number(row.pity_5_sum) || 0;
  const won5050 = Number(row.won_5050) || 0;
  const lost5050 = Number(row.lost_5050) || 0;
  const guaranteed5 = Number(row.guaranteed_5) || 0;
  const capturingRadiance = Number(row.capturing_radiance) || 0;
  const won7525 = Number(row.won_7525) || 0;
  const lost7525 = Number(row.lost_7525) || 0;

  const coinflips5050 = won5050 + lost5050;
  const coinflips7525 = won7525 + lost7525;

  return {
    banner_id: row.banner_id,
    contributors_count: Number(row.contributors_count) || 0,
    total_pulls: totalPulls,
    five_star_count: fiveStars,
    four_star_count: fourStars,
    pity_5_sum: pitySum,
    avg_pity_5: fiveStars > 0 ? round1(pitySum / fiveStars) : null,
    won_5050: won5050,
    lost_5050: lost5050,
    guaranteed_5: guaranteed5,
    capturing_radiance: capturingRadiance,
    win_5050_rate_pct: coinflips5050 > 0 ? round1((won5050 / coinflips5050) * 100) : null,
    won_7525: won7525,
    lost_7525: lost7525,
    win_7525_rate_pct: coinflips7525 > 0 ? round1((won7525 / coinflips7525) * 100) : null,
    updated_at: row.updated_at || null
  };
}

export async function onRequest(context) {
  const { request } = context;
  const origin = request.headers.get('Origin');
  const cors = buildCorsHeaders(origin, context.env);
  if (!cors) {
    return jsonError(403, 'FORBIDDEN_ORIGIN', 'Origen no autorizado.', { Vary: 'Origin' });
  }
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: cors });
  }
  if (request.method !== 'GET') {
    return jsonError(405, 'METHOD_NOT_ALLOWED', 'Método no permitido. Usa GET.', cors);
  }

  const url = new URL(request.url);
  const gameId = (url.searchParams.get('game_id') || 'genshin').trim();
  const bannerIdRaw = (url.searchParams.get('banner_id') || '').trim();

  if (!ALLOWED_GAMES.has(gameId)) {
    return jsonError(400, 'INVALID_GAME', 'game_id no soportado.', cors);
  }
  if (bannerIdRaw && !BANNER_ID_RE.test(bannerIdRaw)) {
    return jsonError(400, 'INVALID_BANNER_ID', 'banner_id inválido.', cors);
  }

  const db = context.env && context.env.DB;
  if (!db) {
    return Response.json(
      {
        ok: true,
        available: false,
        game_id: gameId,
        totals: { contributors_estimate: 0, total_pulls: 0, five_star_count: 0 },
        banners: []
      },
      { headers: { ...cors, 'Cache-Control': 'public, max-age=120' } }
    );
  }

  if (!bannerIdRaw) {
    const limitRes = parseBoundedIntParam(
      url.searchParams.get('limit'),
      DEFAULT_BANNERS_LIMIT,
      1,
      MAX_BANNERS_LIMIT
    );
    if (limitRes.error) {
      return jsonError(
        400,
        'INVALID_LIMIT',
        `limit debe ser un entero entre 1 y ${MAX_BANNERS_LIMIT}.`,
        cors
      );
    }
    const offsetRes = parseBoundedIntParam(
      url.searchParams.get('offset'),
      0,
      0,
      MAX_BANNERS_OFFSET
    );
    if (offsetRes.error) {
      return jsonError(
        400,
        'INVALID_OFFSET',
        `offset debe ser un entero entre 0 y ${MAX_BANNERS_OFFSET}.`,
        cors
      );
    }

    try {
      const res = await db
        .prepare(
          `SELECT banner_id, contributors_count, total_pulls, five_star_count, four_star_count,
                  pity_5_sum, won_5050, lost_5050, guaranteed_5, capturing_radiance,
                  won_7525, lost_7525, updated_at
           FROM banner_aggregates
           WHERE game_id = ?
           ORDER BY updated_at DESC, total_pulls DESC
           LIMIT ? OFFSET ?`
        )
        .bind(gameId, limitRes.value, offsetRes.value)
        .all();

      const rows = res && Array.isArray(res.results) ? res.results : [];
      const banners = rows.map(enrichAggregate);
      let maxContributors = 0;
      let totalPulls = 0;
      let totalFive = 0;
      for (let i = 0; i < banners.length; i++) {
        if (banners[i].contributors_count > maxContributors) {
          maxContributors = banners[i].contributors_count;
        }
        totalPulls += banners[i].total_pulls;
        totalFive += banners[i].five_star_count;
      }

      return Response.json(
        {
          ok: true,
          available: true,
          game_id: gameId,
          pagination: {
            limit: limitRes.value,
            offset: offsetRes.value,
            returned: banners.length
          },
          totals: {
            contributors_estimate: maxContributors,
            total_pulls: totalPulls,
            five_star_count: totalFive
          },
          banners
        },
        { headers: { ...cors, 'Cache-Control': PUBLIC_CACHE_HEADER } }
      );
    } catch (err) {
      console.log(
        JSON.stringify({
          event: 'stats_global_error',
          game_id: gameId,
          banner_id: null,
          message: err && err.message ? err.message : 'unknown'
        })
      );
      return jsonError(500, 'DB_ERROR', 'No se pudieron consultar las estadísticas globales.', cors);
    }
  }

  try {

    const aggRow = await db
      .prepare(
        `SELECT banner_id, contributors_count, total_pulls, five_star_count, four_star_count,
                pity_5_sum, won_5050, lost_5050, guaranteed_5, capturing_radiance,
                won_7525, lost_7525, updated_at
         FROM banner_aggregates
         WHERE game_id = ? AND banner_id = ?`
      )
      .bind(gameId, bannerIdRaw)
      .first();

    const pityRes = await db
      .prepare(
        `SELECT pity, hit_count
         FROM banner_pity_aggregates
         WHERE game_id = ? AND banner_id = ?
         ORDER BY pity ASC`
      )
      .bind(gameId, bannerIdRaw)
      .all();

    const itemRes = await db
      .prepare(
        `SELECT rarity, item_key, pull_count
         FROM banner_item_aggregates
         WHERE game_id = ? AND banner_id = ?
         ORDER BY rarity DESC, pull_count DESC
         LIMIT 15`
      )
      .bind(gameId, bannerIdRaw)
      .all();

    const pityDistribution = (pityRes && Array.isArray(pityRes.results) ? pityRes.results : []).map((r) => ({
      pity: Number(r.pity) || 0,
      hit_count: Number(r.hit_count) || 0
    }));

    const topItems = (itemRes && Array.isArray(itemRes.results) ? itemRes.results : []).map((r) => ({
      rarity: Number(r.rarity) || 0,
      item_key: String(r.item_key || ''),
      pull_count: Number(r.pull_count) || 0
    }));

    return Response.json(
      {
        ok: true,
        available: true,
        game_id: gameId,
        banner_id: bannerIdRaw,
        aggregate: aggRow ? enrichAggregate(aggRow) : null,
        pity_distribution: pityDistribution,
        top_items: topItems
      },
      { headers: { ...cors, 'Cache-Control': PUBLIC_CACHE_HEADER } }
    );
  } catch (err) {
    console.log(
      JSON.stringify({
        event: 'stats_global_error',
        game_id: gameId,
        banner_id: bannerIdRaw || null,
        message: err && err.message ? err.message : 'unknown'
      })
    );
    return jsonError(500, 'DB_ERROR', 'No se pudieron consultar las estadísticas globales.', cors);
  }
}
