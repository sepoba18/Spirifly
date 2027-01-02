const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');

function loadWishEngine() {
  const raw = fs.readFileSync(path.join(root, 'wish_engine.js'), 'utf8');
  const sandbox = {
    crypto: crypto.webcrypto,
    TextEncoder,
    Uint8Array,
    Date,
    Map,
    Set,
    Math,
    Number,
    String,
    Array,
    Object,
    JSON,
    console
  };
  sandbox.self = sandbox;
  vm.runInNewContext(raw, sandbox, { filename: 'wish_engine.js' });
  return sandbox.WishEngine;
}

function loadSubmitHandler() {
  const raw = fs.readFileSync(path.join(root, 'functions/api/stats/submit.js'), 'utf8');
  const wrapped =
    raw.replace(/export\s+async\s+function\s+onRequest/, 'async function onRequest') +
    '\n;onRequest;';
  const sandbox = {
    URL,
    Response,
    Request,
    Headers,
    Set,
    Map,
    TextDecoder,
    TextEncoder,
    Uint8Array,
    crypto: crypto.webcrypto,
    console: { log() {}, error: console.error }
  };
  return vm.runInNewContext(wrapped, sandbox, { filename: 'submit.js' });
}

function createMockD1() {
  const contributions = new Map();
  const aggregates = new Map();
  const itemAggregates = new Map();
  const pityAggregates = new Map();
  const rateLimits = new Map();

  function exec(sql, params) {
    const compact = sql.replace(/\s+/g, ' ').trim();
    if (compact.startsWith('SELECT request_count FROM submit_rate_limits')) {
      const k = `${params[0]}:${params[1]}`;
      return rateLimits.has(k) ? { request_count: rateLimits.get(k) } : null;
    }
    if (compact.startsWith('INSERT INTO submit_rate_limits')) {
      const k = `${params[0]}:${params[1]}`;
      rateLimits.set(k, (rateLimits.get(k) || 0) + 1);
      return { success: true };
    }
    if (compact.startsWith('SELECT banner_id, server, total_pulls')) {
      const gameId = params[0];
      const contribHash = params[1];
      const rows = [];
      for (let i = 2; i < params.length; i++) {
        const k = `${gameId}:${params[i]}:${contribHash}`;
        if (contributions.has(k)) rows.push({ ...contributions.get(k) });
      }
      return { results: rows };
    }
    if (compact.startsWith('SELECT server, total_pulls')) {
      const k = `${params[0]}:${params[1]}:${params[2]}`;
      return contributions.has(k) ? { ...contributions.get(k) } : null;
    }
    if (compact.startsWith('INSERT INTO banner_contributions')) {
      const k = `${params[0]}:${params[1]}:${params[2]}`;
      contributions.set(k, {
        game_id: params[0],
        banner_id: params[1],
        contributor_hash: params[2],
        server: params[3],
        total_pulls: params[4],
        five_star_count: params[5],
        four_star_count: params[6],
        pity_5_sum: params[7],
        won_5050: params[8],
        lost_5050: params[9],
        guaranteed_5: params[10],
        capturing_radiance: params[11],
        won_7525: params[12],
        lost_7525: params[13],
        pity_5_hist_json: params[14],
        items_5_json: params[15],
        items_4_json: params[16],
        first_pull_time: params[17],
        last_pull_time: params[18]
      });
      return { success: true };
    }
    if (compact.startsWith('INSERT INTO banner_aggregates')) {
      const k = `${params[0]}:${params[1]}`;
      if (!aggregates.has(k)) {
        aggregates.set(k, {
          contributors_count: params[2],
          total_pulls: params[3],
          five_star_count: params[4],
          four_star_count: params[5],
          pity_5_sum: params[6],
          won_5050: params[7],
          lost_5050: params[8],
          guaranteed_5: params[9],
          capturing_radiance: params[10],
          won_7525: params[11],
          lost_7525: params[12]
        });
      } else {
        const cur = aggregates.get(k);
        cur.contributors_count = Math.max(0, cur.contributors_count + params[13]);
        cur.total_pulls = Math.max(0, cur.total_pulls + params[14]);
        cur.five_star_count = Math.max(0, cur.five_star_count + params[15]);
        cur.four_star_count = Math.max(0, cur.four_star_count + params[16]);
        cur.pity_5_sum = Math.max(0, cur.pity_5_sum + params[17]);
        cur.won_5050 = Math.max(0, cur.won_5050 + params[18]);
        cur.lost_5050 = Math.max(0, cur.lost_5050 + params[19]);
        cur.guaranteed_5 = Math.max(0, cur.guaranteed_5 + params[20]);
        cur.capturing_radiance = Math.max(0, cur.capturing_radiance + params[21]);
        cur.won_7525 = Math.max(0, cur.won_7525 + params[22]);
        cur.lost_7525 = Math.max(0, cur.lost_7525 + params[23]);
      }
      return { success: true };
    }
    if (compact.startsWith('INSERT INTO banner_item_aggregates')) {
      const rarityMatch = compact.match(/VALUES \(\?, \?, ([45]),/);
      const rarity = Number(rarityMatch[1]);
      const k = `${params[0]}:${params[1]}:${rarity}:${params[2]}`;
      itemAggregates.set(k, itemAggregates.has(k) ? Math.max(0, itemAggregates.get(k) + params[4]) : params[3]);
      return { success: true };
    }
    if (compact.startsWith('INSERT INTO banner_pity_aggregates')) {
      const k = `${params[0]}:${params[1]}:${params[2]}`;
      pityAggregates.set(k, pityAggregates.has(k) ? Math.max(0, pityAggregates.get(k) + params[4]) : params[3]);
      return { success: true };
    }
    throw new Error(`SQL no soportado: ${compact}`);
  }

  return {
    tables: { contributions, aggregates, itemAggregates, pityAggregates, rateLimits },
    prepare(sql) {
      let bound = [];
      const stmt = {
        bind(...args) { bound = args; return stmt; },
        async first() { return exec(sql, bound); },
        async all() { return exec(sql, bound); },
        async run() { return exec(sql, bound); },
        _exec() { return exec(sql, bound); }
      };
      return stmt;
    },
    async batch(stmts) {
      return stmts.map(s => s._exec());
    }
  };
}

async function runTests() {
  const WishEngine = loadWishEngine();
  const catalogRaw = fs.readFileSync(path.join(root, 'banners_catalog.json'), 'utf8');
  const catalog = JSON.parse(catalogRaw);

  // 1. normalizeServerKey
  assert.equal(WishEngine.normalizeServerKey('612345678'), 'america');
  assert.equal(WishEngine.normalizeServerKey('712345678'), 'europe');
  assert.equal(WishEngine.normalizeServerKey('812345678'), 'asia');
  assert.equal(WishEngine.normalizeServerKey('1812345678'), 'asia');
  assert.equal(WishEngine.normalizeServerKey('912345678'), 'asia');
  assert.equal(WishEngine.normalizeServerKey('112345678'), 'asia');
  assert.equal(WishEngine.normalizeServerKey('default'), null);
  assert.equal(WishEngine.normalizeServerKey(''), null);

  // 2. slugifyItemKey
  assert.equal(WishEngine.slugifyItemKey('Dánica', ''), 'danica');
  assert.equal(WishEngine.slugifyItemKey('Linnéa', ''), 'linnea');
  assert.equal(WishEngine.slugifyItemKey('Códice de Favonius', ''), 'codice_de_favonius');
  assert.equal(WishEngine.slugifyItemKey('雷電将軍', '10000052'), 'item_10000052');

  // 3. Historial multi-banner con arrastre de pity + seed_/manual_ filtrados
  const uid = '612345678';
  const wishes = [
    { id: 'seed_1', uid, gacha_type: '301', rank_type: '5', name: 'SeedChar', item_type: 'Personaje', time: '2026-11-25 10:00:00' },
    { id: 'manual_1', uid, gacha_type: '301', rank_type: '5', name: 'ManualChar', item_type: 'Personaje', time: '2026-11-26 10:00:00' },
    { id: 'man_5star_1', uid, gacha_type: '301', rank_type: '5', name: 'LegacyManualChar', item_type: 'Personaje', time: '2026-11-27 10:00:00' },
    // 2 tiradas en gi_char_7_2_p2 (America: 2026-11-24 18:00:00 -> 2026-12-15 14:59:59)
    { id: '1001', uid, gacha_type: '301', rank_type: '3', name: 'Arco de Cuervo', item_type: 'Arma', time: '2026-11-25 12:00:00' },
    { id: '1002', uid, gacha_type: '301', rank_type: '4', name: 'Códice de Favonius', item_type: 'Arma', time: '2026-11-25 12:00:01' },
    // 3 tiradas en gi_char_7_3_p1 (America: 2026-12-15 17:00:00 -> 2027-01-05 17:59:59) -> pity 5★ debe arrastrar (pity = 5)
    { id: '1003', uid, gacha_type: '301', rank_type: '3', name: 'Espada del Alba', item_type: 'Arma', time: '2026-12-15 17:30:00' },
    { id: '1004', uid, gacha_type: '400', rank_type: '3', name: 'Orbe Esmeralda', item_type: 'Arma', time: '2026-12-15 17:30:01' },
    { id: '1005', uid, gacha_type: '301', rank_type: '5', name: 'Dánica', item_type: 'Personaje', time: '2026-12-15 17:30:02' },
    // 2 tiradas en gi_weap_7_3_p1
    { id: '2001', uid, gacha_type: '302', rank_type: '4', name: 'Lanza de Favonius', item_type: 'Arma', time: '2026-12-16 01:00:00' },
    { id: '2002', uid, gacha_type: '302', rank_type: '5', name: 'Silverdawn', item_type: 'Arma', time: '2026-12-16 01:00:01' }
  ];

  const hash = await WishEngine.computeContributorHash('genshin', uid);
  assert.match(hash, /^[a-f0-9]{64}$/);
  assert.ok(!hash.includes(uid), 'El hash no debe exponer el UID en texto plano');

  const summary = WishEngine.buildAnonymousBannerSummaries(wishes, catalog, uid, 'genshin');
  assert.ok(summary, 'Debe generar resúmenes');
  assert.equal(summary.server, 'america');
  assert.equal(summary.totalBanners, 3);
  assert.equal(summary.totalPulls, 7, 'Debe excluir seed_ y manual_ del total');

  const batch = summary.batches[0];
  const b73 = batch.find(b => b.banner_id === 'gi_char_7_3_p1');
  assert.equal(b73.five_star_count, 1);
  assert.equal(b73.pity_5_sum, 5, 'El pity 5★ debe arrastrarse desde gi_char_7_2_p2');
  assert.equal(b73.items_5.danica, 1);
  assert.equal(b73.won_5050, 1);

  // 4. Envío real end-to-end contra /api/stats/submit
  const submitHandler = loadSubmitHandler();
  const db = createMockD1();
  const env = {
    DB: db,
    RATE_LIMIT_SALT: 'test-salt-wish-optin',
    ASSETS: {
      async fetch(url) {
        if (new URL(url).pathname === '/banners_catalog.json') {
          return new Response(catalogRaw, { status: 200, headers: { 'Content-Type': 'application/json' } });
        }
        return new Response('Not found', { status: 404 });
      }
    }
  };
  const body = {
    game_id: summary.game_id,
    server: summary.server,
    contributor_hash: hash,
    banners: batch
  };
  const makeReq = () => new Request('https://spirifly.app/api/stats/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://spirifly.app',
      'CF-Connecting-IP': '203.0.113.42'
    },
    body: JSON.stringify(body)
  });

  let res = await submitHandler({ request: makeReq(), env });
  assert.equal(res.status, 200, 'El batch generado por WishEngine debe ser aceptado por /api/stats/submit');
  let json = await res.json();
  assert.equal(json.accepted, 3);
  assert.equal(json.unchanged, 0);

  // Reenvío idéntico -> idempotente
  res = await submitHandler({ request: makeReq(), env });
  assert.equal(res.status, 200);
  json = await res.json();
  assert.equal(json.accepted, 0);
  assert.equal(json.unchanged, 3);

  // 5. Aserciones estáticas de index.html y getlink.ps1 (solo PC + switch opt-in, sin pestaña móvil)
  const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(indexHtml, /<input[^>]*id="wishStatsOptIn"[^>]*>/i, 'Debe existir #wishStatsOptIn');
  const optInTag = indexHtml.match(/<input[^>]*id="wishStatsOptIn"[^>]*>/i)[0];
  assert.match(optInTag, /\bswitch\b/i, '#wishStatsOptIn debe usar atributo switch');
  assert.ok(!/\bchecked\b/i.test(optInTag), '#wishStatsOptIn debe venir desactivado por defecto');
  assert.ok(!indexHtml.includes('id="tabImportMobile"'), 'No debe existir #tabImportMobile');
  assert.ok(!indexHtml.includes('id="importPanelMobile"'), 'No debe existir #importPanelMobile');
  assert.ok(indexHtml.includes('enlace oficial de HoYoverse al portapapeles'), 'index.html debe reflejar exactamente lo que copia getlink.ps1');
  const statusIdx = indexHtml.indexOf('id="importStatusMsg"');
  const manualPanelIdx = indexHtml.indexOf('id="importPanelManual"');
  assert.ok(statusIdx > manualPanelIdx, '#importStatusMsg debe vivir en el footer compartido tras #importPanelManual');
  assert.match(indexHtml.slice(statusIdx - 40, statusIdx + 120), /aria-live="polite"/, '#importStatusMsg debe anunciar con aria-live="polite"');
  const psStart = indexHtml.indexOf('id="importPanelPs"');
  const jsonStart = indexHtml.indexOf('id="importPanelJson"');
  assert.ok(!indexHtml.slice(psStart, jsonStart).includes('btnDevClearWishes'), 'btnDevClearWishes ya no debe estar dentro de #importPanelPs');
  const getlinkPs1 = fs.readFileSync(path.join(root, 'getlink.ps1'), 'utf8');
  assert.ok(getlinkPs1.includes('(Paso 2)'), 'getlink.ps1 debe referenciar Paso 2');
  assert.ok(!getlinkPs1.includes('(Paso 4)'), 'getlink.ps1 no debe referenciar Paso 4');

  // 6. Registro Manual 5★/4★/3★ y cero restos de "modo pruebas"
  assert.ok(indexHtml.includes('id="manualRarity"'), 'Debe existir #manualRarity');
  assert.ok(indexHtml.includes('<option value="5">'), 'manualRarity debe incluir 5★');
  assert.ok(indexHtml.includes('<option value="4">'), 'manualRarity debe incluir 4★');
  assert.ok(indexHtml.includes('<option value="3">'), 'manualRarity debe incluir 3★');
  assert.ok(indexHtml.includes('id="manualQty"'), 'Debe existir #manualQty');
  assert.ok(indexHtml.includes('id="manualItemType"'), 'Debe existir #manualItemType');
  const appJs = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  assert.ok(!appJs.includes('MODO PRUEBAS'), 'app.js no debe contener MODO PRUEBAS');
  assert.ok(!appJs.includes('btnDevClearWishes'), 'app.js no debe referenciar btnDevClearWishes');
  assert.ok(!indexHtml.includes('btnDevClearWishes'), 'index.html no debe contener btnDevClearWishes');

  console.log('PASS: Paso 2 end-to-end (WishEngine summarizer + hash + /api/stats/submit + UI solo PC/opt-in + manual 3★/4★/5★ OK).');
}

runTests().catch(err => {
  console.error(err);
  process.exit(1);
});
