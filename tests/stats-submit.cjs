const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');

function loadSubmitHandler(customDate) {
  const raw = fs.readFileSync(path.join(root, 'functions/api/stats/submit.js'), 'utf8');
  const wrapped =
    raw.replace(/export\s+async\s+function\s+onRequest/, 'async function onRequest') +
    '\n;onRequest;';
  const logs = [];
  const sandbox = {
    URL,
    Response,
    Request,
    Headers,
    Set,
    Map,
    Date: customDate || Date,
    TextDecoder,
    TextEncoder,
    Uint8Array,
    crypto: crypto.webcrypto,
    console: {
      log(msg) {
        logs.push(msg);
      },
      error: console.error
    }
  };
  return { onRequest: vm.runInNewContext(wrapped, sandbox, { filename: 'submit.js' }), logs };
}

function loadGlobalHandler() {
  const raw = fs.readFileSync(path.join(root, 'functions/api/stats/global.js'), 'utf8');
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
    console: { log() {}, error: console.error }
  };
  return vm.runInNewContext(wrapped, sandbox, { filename: 'global.js' });
}

function createMockD1() {
  const contributions = new Map();
  const aggregates = new Map();
  const itemAggregates = new Map();
  const pityAggregates = new Map();
  const rateLimits = new Map();
  const stats = { contributionSelectQueries: 0, lastContributionInSize: 0 };

  function execStatement(sql, params) {
    const compact = sql.replace(/\s+/g, ' ').trim();

    if (compact.startsWith('SELECT request_count FROM submit_rate_limits')) {
      const key = `${params[0]}:${params[1]}`;
      return rateLimits.has(key) ? { request_count: rateLimits.get(key) } : null;
    }

    if (compact.startsWith('INSERT INTO submit_rate_limits')) {
      const key = `${params[0]}:${params[1]}`;
      const nextCount = (rateLimits.get(key) || 0) + 1;
      rateLimits.set(key, nextCount);
      if (compact.includes('RETURNING request_count')) {
        return { request_count: nextCount };
      }
      return { success: true };
    }

    if (compact.startsWith('SELECT banner_id, server, total_pulls')) {
      stats.contributionSelectQueries++;
      const gameId = params[0];
      const contributorHash = params[1];
      const bannerIds = params.slice(2);
      stats.lastContributionInSize = bannerIds.length;
      const rows = [];
      for (const bid of bannerIds) {
        const key = `${gameId}:${bid}:${contributorHash}`;
        if (contributions.has(key)) rows.push({ ...contributions.get(key) });
      }
      return { results: rows };
    }

    if (compact.startsWith('SELECT server, total_pulls')) {
      stats.contributionSelectQueries++;
      const key = `${params[0]}:${params[1]}:${params[2]}`;
      return contributions.has(key) ? { ...contributions.get(key) } : null;
    }

    if (compact.startsWith('INSERT INTO banner_contributions')) {
      const key = `${params[0]}:${params[1]}:${params[2]}`;
      contributions.set(key, {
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
      const key = `${params[0]}:${params[1]}`;
      if (!aggregates.has(key)) {
        aggregates.set(key, {
          game_id: params[0],
          banner_id: params[1],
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
        const cur = aggregates.get(key);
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
      const key = `${params[0]}:${params[1]}:${rarity}:${params[2]}`;
      if (!itemAggregates.has(key)) {
        itemAggregates.set(key, params[3]);
      } else {
        itemAggregates.set(key, Math.max(0, itemAggregates.get(key) + params[4]));
      }
      return { success: true };
    }

    if (compact.startsWith('INSERT INTO banner_pity_aggregates')) {
      const key = `${params[0]}:${params[1]}:${params[2]}`;
      if (!pityAggregates.has(key)) {
        pityAggregates.set(key, params[3]);
      } else {
        pityAggregates.set(key, Math.max(0, pityAggregates.get(key) + params[4]));
      }
      return { success: true };
    }

    if (compact.startsWith('SELECT banner_id, contributors_count')) {
      if (compact.includes('AND banner_id = ?')) {
        const key = `${params[0]}:${params[1]}`;
        return aggregates.has(key) ? { ...aggregates.get(key) } : null;
      }
      const rows = [];
      for (const row of aggregates.values()) {
        if (row.game_id === params[0]) rows.push({ ...row });
      }
      if (compact.includes('LIMIT ? OFFSET ?')) {
        const limit = Number(params[1]);
        const offset = Number(params[2]);
        return { results: rows.slice(offset, offset + limit) };
      }
      return { results: rows };
    }

    if (compact.startsWith('SELECT pity, hit_count FROM banner_pity_aggregates')) {
      const prefix = `${params[0]}:${params[1]}:`;
      const rows = [];
      for (const [k, hit_count] of pityAggregates.entries()) {
        if (k.startsWith(prefix)) rows.push({ pity: Number(k.slice(prefix.length)), hit_count });
      }
      rows.sort((a, b) => a.pity - b.pity);
      return { results: rows };
    }

    if (compact.startsWith('SELECT rarity, item_key, pull_count FROM banner_item_aggregates')) {
      const prefix = `${params[0]}:${params[1]}:`;
      const rows = [];
      for (const [k, pull_count] of itemAggregates.entries()) {
        if (k.startsWith(prefix)) {
          const rest = k.slice(prefix.length);
          const sep = rest.indexOf(':');
          rows.push({
            rarity: Number(rest.slice(0, sep)),
            item_key: rest.slice(sep + 1),
            pull_count
          });
        }
      }
      rows.sort((a, b) => b.rarity - a.rarity || b.pull_count - a.pull_count);
      return { results: rows };
    }

    throw new Error(`SQL no soportado en mock D1: ${compact}`);
  }

  return {
    stats,
    tables: { contributions, aggregates, itemAggregates, pityAggregates, rateLimits },
    prepare(sql) {
      let bound = [];
      const stmt = {
        bind(...args) {
          bound = args;
          return stmt;
        },
        async first() {
          return execStatement(sql, bound);
        },
        async all() {
          return execStatement(sql, bound);
        },
        async run() {
          return execStatement(sql, bound);
        },
        _exec() {
          return execStatement(sql, bound);
        }
      };
      return stmt;
    },
    async batch(stmts) {
      return stmts.map(s => s._exec());
    }
  };
}

function makeRequest(body, opts = {}) {
  const method = opts.method || 'POST';
  const origin = opts.origin === undefined ? 'https://spirifly.app' : opts.origin;
  const headers = {
    'Content-Type': 'application/json',
    'CF-Connecting-IP': opts.ip || '198.51.100.10'
  };
  if (origin !== null) headers.Origin = origin;
  return new Request('https://spirifly.app/api/stats/submit', {
    method,
    headers,
    body: method === 'POST' ? JSON.stringify(body) : undefined
  });
}

function testCatalog(catalog) {
  assert.equal(catalog.schema_version, 1);
  assert.ok(catalog.games && catalog.games.genshin && catalog.games.silver_palace);

  const banners = catalog.games.genshin.banners;
  assert.ok(banners.length >= 229, `Se esperaban >= 229 banners, hay ${banners.length}`);

  const byId = new Map();
  for (const b of banners) {
    assert.ok(!byId.has(b.banner_id), `banner_id duplicado: ${b.banner_id}`);
    byId.set(b.banner_id, b);
    for (const s of ['america', 'europe', 'asia']) {
      assert.ok(b.servers && b.servers[s], `Falta servidor ${s} en ${b.banner_id}`);
      assert.ok(b.servers[s].start < b.servers[s].end, `Rango inválido en ${b.banner_id}/${s}`);
    }
  }

  for (const cat of ['character', 'weapon', 'chronicled']) {
    const list = banners.filter(b => b.category === cat);
    for (let i = 1; i < list.length; i++) {
      for (const s of ['america', 'europe', 'asia']) {
        assert.ok(
          list[i].servers[s].start > list[i - 1].servers[s].end,
          `Solape en ${cat}/${s}: ${list[i - 1].banner_id} vs ${list[i].banner_id}`
        );
      }
    }
  }

  const c73 = byId.get('gi_char_7_3_p1');
  assert.ok(c73, 'Debe existir gi_char_7_3_p1');
  assert.equal(c73.servers.asia.start, '2026-12-16 06:00:00');
  assert.equal(c73.servers.asia.end, '2027-01-05 17:59:59');
  assert.equal(c73.servers.europe.start, '2026-12-15 23:00:00');
  assert.equal(c73.servers.europe.end, '2027-01-05 17:59:59');
  assert.equal(c73.servers.america.start, '2026-12-15 17:00:00');
  assert.equal(c73.servers.america.end, '2027-01-05 17:59:59');

  const c72p2 = byId.get('gi_char_7_2_p2');
  assert.ok(c72p2, 'Debe existir gi_char_7_2_p2');
  for (const s of ['america', 'europe', 'asia']) {
    assert.equal(c72p2.servers[s].start, '2026-11-24 18:00:00');
    assert.equal(c72p2.servers[s].end, '2026-12-15 14:59:59');
  }

  const c26p2 = byId.get('gi_char_2_6_p2');
  assert.ok(c26p2, 'Debe existir gi_char_2_6_p2');
  assert.equal(c26p2.servers.asia.end, '2022-05-31 05:59:59');
  assert.equal(c26p2.servers.europe.end, '2022-05-30 22:59:59');
  assert.equal(c26p2.servers.america.end, '2022-05-30 16:59:59');

  const chron64 = byId.get('gi_chron_6_4_p1');
  assert.ok(chron64, 'Debe existir gi_chron_6_4_p1');
  assert.equal(chron64.version, '6.4');
}

async function runTests() {
  const catalogRaw = fs.readFileSync(path.join(root, 'banners_catalog.json'), 'utf8');
  const catalog = JSON.parse(catalogRaw);
  testCatalog(catalog);

  const { onRequest } = loadSubmitHandler();
  const db = createMockD1();
  const assets = {
    async fetch(url) {
      if (new URL(url).pathname === '/banners_catalog.json') {
        return new Response(catalogRaw, { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response('Not found', { status: 404 });
    }
  };
  const env = { DB: db, ASSETS: assets, RATE_LIMIT_SALT: 'test-rate-limit-salt' };
  const validHash = 'a'.repeat(64);

  // CORS, métodos, Origin obligatorio en POST, localhost restringido, DB ausente y RATE_LIMIT_SALT obligatorio
  assert.equal((await onRequest({ request: makeRequest(null, { method: 'OPTIONS' }), env })).status, 204);
  assert.equal((await onRequest({ request: makeRequest(null, { method: 'GET' }), env })).status, 405);
  assert.equal((await onRequest({ request: makeRequest({}, { origin: 'https://evil.example' }), env })).status, 403);
  assert.equal((await onRequest({ request: makeRequest({}, { origin: null }), env })).status, 403, 'POST sin Origin debe responder 403');
  assert.equal((await onRequest({ request: makeRequest({}, { origin: 'http://localhost:8788' }), env })).status, 403, 'localhost sin flag debe responder 403');
  assert.equal((await onRequest({ request: makeRequest({}, { origin: 'http://127.0.0.1:8788' }), env })).status, 403, '127.0.0.1 sin flag debe responder 403');
  assert.equal((await onRequest({ request: makeRequest({}), env: { ASSETS: assets, RATE_LIMIT_SALT: 's' } })).status, 503);
  {
    const noSaltRes = await onRequest({ request: makeRequest({}), env: { DB: db, ASSETS: assets } });
    assert.equal(noSaltRes.status, 503, 'Sin RATE_LIMIT_SALT en producción debe responder 503');
    const noSaltJson = await noSaltRes.json();
    assert.equal(noSaltJson.code, 'RATE_LIMIT_SALT_MISSING');

    const blankSaltRes = await onRequest({ request: makeRequest({}), env: { DB: db, ASSETS: assets, RATE_LIMIT_SALT: '   ' } });
    assert.equal(blankSaltRes.status, 503, 'RATE_LIMIT_SALT vacío en producción debe responder 503');
  }

  const baseBanner = {
    banner_id: 'gi_char_7_3_p1',
    total_pulls: 80,
    five_star_count: 1,
    four_star_count: 8,
    pity_5_sum: 76,
    won_5050: 1,
    lost_5050: 0,
    guaranteed_5: 0,
    capturing_radiance: 0,
    won_7525: 0,
    lost_7525: 0,
    pity_5_hist: { '76': 1 },
    items_5: { anastasya: 1 },
    items_4: { alyosha: 3, layla: 3, sucrose: 2 },
    first_pull_time: '2026-12-15 17:10:00',
    last_pull_time: '2026-12-16 01:00:00'
  };

  // Validaciones negativas (400)
  const badCases = [
    ['raw UID hash', { game_id: 'genshin', server: 'america', contributor_hash: '612345678', banners: [baseBanner] }],
    ['unknown banner', { game_id: 'genshin', server: 'america', contributor_hash: validHash, banners: [{ ...baseBanner, banner_id: 'gi_char_99_9_p1' }] }],
    ['pity > 90', { game_id: 'genshin', server: 'america', contributor_hash: validHash, banners: [{ ...baseBanner, pity_5_hist: { '91': 1 }, pity_5_sum: 91 }] }],
    ['weapon pity > 80', { game_id: 'genshin', server: 'america', contributor_hash: validHash, banners: [{ ...baseBanner, banner_id: 'gi_weap_7_3_p1', won_5050: 0, won_7525: 1, pity_5_hist: { '81': 1 }, pity_5_sum: 81 }] }],
    ['pity_5_hist count mismatch', { game_id: 'genshin', server: 'america', contributor_hash: validHash, banners: [{ ...baseBanner, pity_5_hist: { '76': 2 } }] }],
    ['pity_5_sum mismatch', { game_id: 'genshin', server: 'america', contributor_hash: validHash, banners: [{ ...baseBanner, pity_5_sum: 75 }] }],
    ['items_5 mismatch', { game_id: 'genshin', server: 'america', contributor_hash: validHash, banners: [{ ...baseBanner, items_5: { anastasya: 2 } }] }],
    ['won_5050 on weapon', { game_id: 'genshin', server: 'america', contributor_hash: validHash, banners: [{ ...baseBanner, banner_id: 'gi_weap_7_3_p1', won_5050: 1 }] }],
    ['outside server window', { game_id: 'genshin', server: 'america', contributor_hash: validHash, banners: [{ ...baseBanner, first_pull_time: '2026-12-01 00:00:00' }] }]
  ];

  for (const [label, body] of badCases) {
    const res = await onRequest({ request: makeRequest(body), env });
    assert.equal(res.status, 400, `Caso inválido "${label}" debe responder 400 (recibido ${res.status})`);
  }

  // 1) Primer envío válido
  const payload1 = {
    game_id: 'genshin',
    server: 'america',
    contributor_hash: validHash,
    banners: [baseBanner]
  };
  let res = await onRequest({ request: makeRequest(payload1, { ip: '203.0.113.5' }), env });
  assert.equal(res.status, 200);
  let json = await res.json();
  assert.equal(json.accepted, 1);
  assert.equal(json.unchanged, 0);

  const aggKey = 'genshin:gi_char_7_3_p1';
  let agg = db.tables.aggregates.get(aggKey);
  assert.equal(agg.contributors_count, 1);
  assert.equal(agg.total_pulls, 80);
  assert.equal(agg.five_star_count, 1);
  assert.equal(agg.pity_5_sum, 76);
  assert.equal(db.tables.itemAggregates.get(`${aggKey}:5:anastasya`), 1);
  assert.equal(db.tables.pityAggregates.get(`${aggKey}:76`), 1);

  // 2) Reenvío idéntico -> idempotente (0 cambios)
  res = await onRequest({ request: makeRequest(payload1, { ip: '203.0.113.5' }), env });
  assert.equal(res.status, 200);
  json = await res.json();
  assert.equal(json.accepted, 0);
  assert.equal(json.unchanged, 1);
  agg = db.tables.aggregates.get(aggKey);
  assert.equal(agg.contributors_count, 1);
  assert.equal(agg.total_pulls, 80);

  // 3) Actualización incremental (+30 tiradas, +1 5★ Danica en pity 30)
  const payload2 = {
    game_id: 'genshin',
    server: 'america',
    contributor_hash: validHash,
    banners: [
      {
        ...baseBanner,
        total_pulls: 110,
        five_star_count: 2,
        four_star_count: 11,
        pity_5_sum: 106,
        won_5050: 2,
        pity_5_hist: { '76': 1, '30': 1 },
        items_5: { anastasya: 1, danica: 1 },
        items_4: { alyosha: 4, layla: 4, sucrose: 3 },
        last_pull_time: '2026-12-18 14:00:00'
      }
    ]
  };
  res = await onRequest({ request: makeRequest(payload2, { ip: '203.0.113.5' }), env });
  assert.equal(res.status, 200);
  json = await res.json();
  assert.equal(json.accepted, 1);
  assert.equal(json.unchanged, 0);

  agg = db.tables.aggregates.get(aggKey);
  assert.equal(agg.contributors_count, 1);
  assert.equal(agg.total_pulls, 110);
  assert.equal(agg.five_star_count, 2);
  assert.equal(agg.four_star_count, 11);
  assert.equal(agg.pity_5_sum, 106);
  assert.equal(agg.won_5050, 2);
  assert.equal(db.tables.itemAggregates.get(`${aggKey}:5:anastasya`), 1);
  assert.equal(db.tables.itemAggregates.get(`${aggKey}:5:danica`), 1);
  assert.equal(db.tables.pityAggregates.get(`${aggKey}:76`), 1);
  assert.equal(db.tables.pityAggregates.get(`${aggKey}:30`), 1);

  // 3b) Envío batch de 3 banners en una sola consulta SELECT (sin N+1) + dev/localhost flags
  {
    const secondBanner = {
      banner_id: 'gi_weap_7_3_p1',
      total_pulls: 40,
      five_star_count: 1,
      four_star_count: 4,
      pity_5_sum: 35,
      won_5050: 0,
      lost_5050: 0,
      guaranteed_5: 0,
      capturing_radiance: 0,
      won_7525: 1,
      lost_7525: 0,
      pity_5_hist: { '35': 1 },
      items_5: { silverdawn: 1 },
      items_4: { favonius_lance: 4 },
      first_pull_time: '2026-12-15 17:15:00',
      last_pull_time: '2026-12-16 02:00:00'
    };
    const thirdBanner = {
      banner_id: 'gi_char_7_2_p2',
      total_pulls: 20,
      five_star_count: 0,
      four_star_count: 2,
      pity_5_sum: 0,
      won_5050: 0,
      lost_5050: 0,
      guaranteed_5: 0,
      capturing_radiance: 0,
      won_7525: 0,
      lost_7525: 0,
      pity_5_hist: {},
      items_5: {},
      items_4: { bennett: 2 },
      first_pull_time: '2026-11-25 10:00:00',
      last_pull_time: '2026-11-26 10:00:00'
    };
    db.stats.contributionSelectQueries = 0;
    const batchRes = await onRequest({
      request: makeRequest(
        {
          game_id: 'genshin',
          server: 'america',
          contributor_hash: 'b'.repeat(64),
          banners: [baseBanner, secondBanner, thirdBanner]
        },
        { ip: '203.0.113.6', origin: 'http://localhost:8788' }
      ),
      env: { DB: db, ASSETS: assets, ALLOW_LOCALHOST_CORS: 'true', RATE_LIMIT_SALT: 'test-rate-limit-salt' }
    });
    assert.equal(batchRes.status, 200);
    assert.equal(batchRes.headers.get('Access-Control-Allow-Origin'), 'http://localhost:8788');
    assert.equal(db.stats.contributionSelectQueries, 1, 'Debe consultar banner_contributions en un solo SELECT IN (...)');
    assert.equal(db.stats.lastContributionInSize, 3);

    const devRes = await onRequest({
      request: makeRequest(
        {
          game_id: 'genshin',
          server: 'america',
          contributor_hash: 'b'.repeat(64),
          banners: [thirdBanner]
        },
        { ip: '203.0.113.7', origin: 'http://127.0.0.1:8788' }
      ),
      env: { DB: db, ASSETS: assets, ENVIRONMENT: 'development' }
    });
    assert.equal(devRes.status, 200, 'En development se permite fallback de RATE_LIMIT_SALT y 127.0.0.1');
    assert.equal(devRes.headers.get('Access-Control-Allow-Origin'), 'http://127.0.0.1:8788');
  }

  // 3c) TTL de cachedBannerMap (~5 min)
  {
    let fakeNow = Date.parse('2027-01-01T00:00:00Z');
    let catalogFetches = 0;
    const dynamicCatalog = JSON.parse(catalogRaw);
    const dynamicAssets = {
      async fetch(url) {
        if (new URL(url).pathname === '/banners_catalog.json') {
          catalogFetches++;
          return new Response(JSON.stringify(dynamicCatalog), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          });
        }
        return new Response('Not found', { status: 404 });
      }
    };
    const FakeDate = class extends Date {
      constructor(...args) {
        super(...(args.length ? args : [fakeNow]));
      }
      static now() {
        return fakeNow;
      }
    };
    const { onRequest: ttlHandler } = loadSubmitHandler(FakeDate);
    const ttlEnv = { DB: db, ASSETS: dynamicAssets, ENVIRONMENT: 'test' };
    const newLiveBannerId = 'gi_char_7_3_p2_live_test';

    // 1ra carga -> lee catálogo (sin el nuevo banner)
    const r1 = await ttlHandler({
      request: makeRequest(
        {
          game_id: 'genshin',
          server: 'america',
          contributor_hash: 'c'.repeat(64),
          banners: [{ ...baseBanner, banner_id: newLiveBannerId }]
        },
        { ip: '203.0.113.8' }
      ),
      env: ttlEnv
    });
    assert.equal(r1.status, 400);
    assert.equal(catalogFetches, 1);

    // Se agrega el nuevo banner antes de expirar el TTL -> sigue usando caché
    dynamicCatalog.games.genshin.banners.push({
      ...catalog.games.genshin.banners.find(b => b.banner_id === 'gi_char_7_3_p1'),
      banner_id: newLiveBannerId
    });
    fakeNow += 4 * 60 * 1000;
    const r2 = await ttlHandler({
      request: makeRequest(
        {
          game_id: 'genshin',
          server: 'america',
          contributor_hash: 'c'.repeat(64),
          banners: [{ ...baseBanner, banner_id: newLiveBannerId }]
        },
        { ip: '203.0.113.8' }
      ),
      env: ttlEnv
    });
    assert.equal(r2.status, 400);
    assert.equal(catalogFetches, 1, 'Dentro del TTL de 5 min no debe re-leer el catálogo');

    // Expirar TTL (>5 min) -> recarga catálogo y acepta el banner nuevo
    fakeNow += 2 * 60 * 1000;
    const r3 = await ttlHandler({
      request: makeRequest(
        {
          game_id: 'genshin',
          server: 'america',
          contributor_hash: 'c'.repeat(64),
          banners: [{ ...baseBanner, banner_id: newLiveBannerId }]
        },
        { ip: '203.0.113.8' }
      ),
      env: ttlEnv
    });
    assert.equal(r3.status, 200);
    assert.equal(catalogFetches, 2, 'Tras expirar el TTL de 5 min debe refrescar el catálogo');
  }

  // 4) Endpoint público /api/stats/global (CORS, localhost, paginación, caché, métricas y privacidad)
  const globalHandler = loadGlobalHandler();
  const gForbidden = await globalHandler({
    request: new Request('https://spirifly.app/api/stats/global?game_id=genshin', {
      method: 'GET',
      headers: { Origin: 'https://evil.example' }
    }),
    env
  });
  assert.equal(gForbidden.status, 403, 'global.js debe rechazar orígenes externos');

  const gLocalDenied = await globalHandler({
    request: new Request('https://spirifly.app/api/stats/global?game_id=genshin', {
      method: 'GET',
      headers: { Origin: 'http://localhost:8788' }
    }),
    env
  });
  assert.equal(gLocalDenied.status, 403, 'global.js debe rechazar localhost sin flag explícito');

  const gLocalAllowed = await globalHandler({
    request: new Request('https://spirifly.app/api/stats/global?game_id=genshin', {
      method: 'GET',
      headers: { Origin: 'http://localhost:8788' }
    }),
    env: { ...env, ALLOW_LOCALHOST_CORS: 'true' }
  });
  assert.equal(gLocalAllowed.status, 200);
  assert.equal(gLocalAllowed.headers.get('Access-Control-Allow-Origin'), 'http://localhost:8788');

  const gListRes = await globalHandler({
    request: new Request('https://spirifly.app/api/stats/global?game_id=genshin', {
      method: 'GET',
      headers: { Origin: 'https://spirifly.app' }
    }),
    env
  });
  assert.equal(gListRes.status, 200);
  assert.ok((gListRes.headers.get('Cache-Control') || '').includes('s-maxage=900'), 'Debe cachearse en Edge');
  const gListRaw = await gListRes.text();
  assert.ok(!gListRaw.includes('contributor_hash') && !gListRaw.includes('ip_hash'), 'No debe filtrar hashes privados');
  const gList = JSON.parse(gListRaw);
  assert.equal(gList.ok, true);
  assert.equal(gList.available, true);
  assert.equal(gList.pagination.limit, 300);
  assert.equal(gList.pagination.offset, 0);
  assert.ok(gList.banners.length >= 3);
  const gMainBanner = gList.banners.find(b => b.banner_id === 'gi_char_7_3_p1');
  assert.ok(gMainBanner);
  assert.equal(gMainBanner.contributors_count, 2);
  assert.equal(gMainBanner.total_pulls, 190);
  assert.equal(gMainBanner.five_star_count, 3);
  assert.equal(gMainBanner.avg_pity_5, 60.7);

  const gPageRes = await globalHandler({
    request: new Request('https://spirifly.app/api/stats/global?game_id=genshin&limit=1&offset=1', {
      method: 'GET',
      headers: { Origin: 'https://spirifly.app' }
    }),
    env
  });
  assert.equal(gPageRes.status, 200);
  const gPage = await gPageRes.json();
  assert.equal(gPage.banners.length, 1);
  assert.equal(gPage.pagination.limit, 1);
  assert.equal(gPage.pagination.offset, 1);

  for (const badQuery of ['limit=0', 'limit=501', 'limit=abc', 'offset=-1', 'offset=5001']) {
    const rBad = await globalHandler({
      request: new Request(`https://spirifly.app/api/stats/global?game_id=genshin&${badQuery}`, {
        method: 'GET',
        headers: { Origin: 'https://spirifly.app' }
      }),
      env
    });
    assert.equal(rBad.status, 400, `Query inválida ${badQuery} debe responder 400`);
  }

  const gDetailRes = await globalHandler({
    request: new Request(`https://spirifly.app/api/stats/global?game_id=genshin&banner_id=${encodeURIComponent(baseBanner.banner_id)}`, {
      method: 'GET',
      headers: { Origin: 'https://spirifly.app' }
    }),
    env
  });
  assert.equal(gDetailRes.status, 200);
  const gDetail = await gDetailRes.json();
  assert.ok(gDetail.aggregate.total_pulls >= 110);
  assert.equal(gDetail.pity_distribution.length, 2);
  assert.ok(gDetail.top_items.some(it => it.item_key === 'anastasya' && it.pull_count >= 1));

  // 5) Rate limit tras 40 solicitudes por hora
  let hit429 = false;
  for (let i = 0; i < 42; i++) {
    const r = await onRequest({ request: makeRequest(payload1, { ip: '198.51.100.99' }), env });
    if (r.status === 429) {
      hit429 = true;
      break;
    }
    assert.equal(r.status, 200);
  }
  assert.equal(hit429, true, 'Debe devolver 429 al superar 40 solicitudes/hora por IP');

  console.log(
    `PASS: banners_catalog.json (${catalog.games.genshin.banners.length} banners, cero solapes, ventanas por servidor OK) y /api/stats/submit + /api/stats/global (CORS, invariantes, idempotencia, deltas, caché y privacidad OK).`
  );
}

runTests().catch(err => {
  console.error(err);
  process.exit(1);
});
