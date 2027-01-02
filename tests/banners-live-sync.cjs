const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');

function loadWishEngine() {
  const raw = fs.readFileSync(path.join(root, 'wish_engine.js'), 'utf8');
  const sandbox = { Math, Number, String, Array, Object, JSON, Float64Array, Map, Set, Date, console };
  sandbox.self = sandbox;
  vm.runInNewContext(raw, sandbox, { filename: 'wish_engine.js' });
  return sandbox.WishEngine;
}

function loadActiveBannersHandler(mockFetch, mockCaches) {
  const raw = fs.readFileSync(path.join(root, 'functions/api/banners/active.js'), 'utf8');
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
    Date,
    AbortController,
    setTimeout,
    clearTimeout,
    fetch: mockFetch,
    console: { log() {}, error() {} }
  };
  if (mockCaches) sandbox.caches = mockCaches;
  return vm.runInNewContext(wrapped, sandbox, { filename: 'active.js' });
}

function makePhase1Mocks() {
  return async (url) => {
    const u = new URL(url);
    const region = u.searchParams.get('region');
    const lang = u.searchParams.get('lang');
    if (u.pathname.endsWith('getAnnList') && lang === 'es') {
      return Response.json({
        retcode: 0,
        data: {
          timezone: -5,
          list: [
            {
              list: [
                {
                  ann_id: 22037,
                  title: 'Gachapón «Amanecer sobre la oscura noche»',
                  subtitle: 'Gachapón «Amanecer sobre la oscura noche»',
                  banner: 'https://sdk.hoyoverse.com/upload/ann/es_char1.jpg',
                  end_time: '2027-01-05 17:59:00'
                },
                {
                  ann_id: 22038,
                  title: 'Gachapón «Al servicio de la Estrella Albina»',
                  subtitle: 'Gachapón «Al servicio de la Estrella Albina»',
                  banner: 'https://sdk.hoyoverse.com/upload/ann/es_char2.jpg',
                  end_time: '2027-01-05 17:59:00'
                },
                {
                  ann_id: 22043,
                  title: 'Gachapón «Encarnación divina»',
                  subtitle: 'Gachapón «Encarnación divina»',
                  banner: 'https://sdk.hoyoverse.com/upload/ann/es_weap.jpg',
                  end_time: '2027-01-05 17:59:00'
                }
              ]
            }
          ]
        }
      });
    }
    if (u.pathname.endsWith('getAnnList')) {
      const tz = region === 'os_usa' ? -5 : (region === 'os_euro' ? 1 : 8);
      return Response.json({
        retcode: 0,
        data: {
          timezone: tz,
          list: [
            {
              list: [
                {
                  ann_id: 22090,
                  title: 'Version 7.3 "The World She Loves" Update Details',
                  subtitle: 'Version 7.3 Update Details',
                  start_time: '2026-12-14 12:00:00',
                  end_time: '2027-01-26 14:59:00'
                },
                {
                  ann_id: 22037,
                  title: 'Event Wish "Darkest Night Turns to Dawn" - Boosted Drop Rate for "Frostcrown Revival" Anastasya (Cryo)!',
                  subtitle: 'Event Wish "Darkest Night Turns to Dawn"',
                  banner: 'https://sdk.hoyoverse.com/upload/ann/en_char1.jpg',
                  start_time: '2026-12-14 12:00:00',
                  end_time: '2027-01-05 17:59:00'
                },
                {
                  ann_id: 22038,
                  title: 'Event Wish "In the Pale Star\'s Service" - Boosted Drop Rate for "Winter Palace\'s Attendant Shadow" Danica (Electro)!',
                  subtitle: 'Event Wish "In the Pale Star\'s Service"',
                  banner: 'https://sdk.hoyoverse.com/upload/ann/en_char2.jpg',
                  start_time: '2026-12-14 12:00:00',
                  end_time: '2027-01-05 17:59:00'
                },
                {
                  ann_id: 22043,
                  title: 'Event Wish "Epitome Invocation" - Boosted Drop Rate for Silverdawn (Bow) and Torrents of Spring (Claymore)!',
                  subtitle: 'Event Wish "Epitome Invocation"',
                  banner: 'https://sdk.hoyoverse.com/upload/ann/en_weap.jpg',
                  start_time: '2026-12-14 12:00:00',
                  end_time: '2027-01-05 17:59:00'
                }
              ]
            }
          ]
        }
      });
    }
    return Response.json({
      retcode: 0,
      data: {
        list: [
          {
            ann_id: 22037,
            content: 'Event Wish Duration Promotional Character (5-Star) Featured Characters (4-Star) After the Version 7.3 update — 2027/01/05 17:59 "Frostcrown Revival" Anastasya (Cryo) "Swift-Striding Hound" Alyosha (Electro) "Fantastical Evening Star" Layla (Cryo) "Harmless Sweetie" Sucrose (Anemo) ● During this event wish'
          },
          {
            ann_id: 22038,
            content: 'Event Wish Duration Promotional Character (5-Star) Featured Characters (4-Star) After the Version 7.3 update — 2027/01/05 17:59 "Winter Palace\'s Attendant Shadow" Danica (Electro) "Swift-Striding Hound" Alyosha (Electro) "Fantastical Evening Star" Layla (Cryo) "Harmless Sweetie" Sucrose (Anemo) ● During this event wish'
          },
          {
            ann_id: 22043,
            content: 'Event Wish Duration Promotional Weapons (5-Star) Featured Weapons (4-Star) After the Version 7.3 update — 2027/01/05 17:59 Silverdawn (Bow) Torrents of Spring (Claymore) Breezeborne Refrain (Bow) Lion\'s Roar (Sword) Rainslasher (Claymore) Favonius Lance (Polearm) Sacrificial Fragments (Catalyst) ● During this event wish'
          }
        ]
      }
    });
  };
}

function makePhase2Mocks() {
  return async (url) => {
    const u = new URL(url);
    if (u.pathname.endsWith('getAnnList')) {
      return Response.json({
        retcode: 0,
        data: {
          list: [
            {
              list: [
                {
                  ann_id: 22101,
                  title: 'Event Wish "Northwind Refrain" - Boosted Drop Rate for "Knight of Boreas" Varka (Anemo)!',
                  subtitle: 'Event Wish "Northwind Refrain"',
                  end_time: '2027-01-26 14:59:00'
                },
                {
                  ann_id: 22102,
                  title: 'Event Wish "Epitome Invocation" - Boosted Drop Rate for Wolf\'s Requiem (Claymore) and Hexenzirkel Tome (Catalyst)!',
                  subtitle: 'Event Wish "Epitome Invocation"',
                  end_time: '2027-01-26 14:59:00'
                }
              ]
            }
          ]
        }
      });
    }
    return Response.json({
      retcode: 0,
      data: {
        list: [
          {
            ann_id: 22101,
            content: 'Event Wish Duration Promotional Character (5-Star) Featured Characters (4-Star) 2027/01/05 18:00 — 2027/01/26 14:59 "Knight of Boreas" Varka (Anemo) "Test" Mika (Cryo) ● During this event wish'
          },
          {
            ann_id: 22102,
            content: 'Event Wish Duration Promotional Weapons (5-Star) Featured Weapons (4-Star) 2027/01/05 18:00 — 2027/01/26 14:59 Wolf\'s Requiem (Claymore) Hexenzirkel Tome (Catalyst) Favonius Sword (Sword) ● During this event wish'
          }
        ]
      }
    });
  };
}

async function runTests() {
  // 1. Fase 1 desde HoYoverse
  const handlerP1 = loadActiveBannersHandler(makePhase1Mocks());
  const resP1 = await handlerP1({
    request: new Request('https://spirifly.app/api/banners/active', {
      method: 'GET',
      headers: { Origin: 'https://spirifly.app' }
    })
  });
  assert.equal(resP1.status, 200);
  assert.equal(resP1.headers.get('Access-Control-Allow-Origin'), 'https://spirifly.app');
  const dataP1 = await resP1.json();
  assert.equal(dataP1.ok, true);
  assert.equal(dataP1.source, 'hoyoverse_official_ann_api');
  assert.equal(dataP1.version, '7.3');

  const charP1 = dataP1.banners.find(b => b.category === 'character');
  const weapP1 = dataP1.banners.find(b => b.category === 'weapon');
  assert.ok(charP1 && weapP1);
  assert.equal(charP1.banner_id, 'gi_char_7_3_p1');
  assert.deepEqual(charP1.featured_5star, ['anastasya', 'danica']);
  assert.deepEqual(charP1.featured_4star, ['alyosha', 'layla', 'sucrose']);
  assert.equal(weapP1.banner_id, 'gi_weap_7_3_p1');
  assert.deepEqual(weapP1.featured_5star, ['silverdawn', 'torrents_of_spring']);
  assert.equal(weapP1.servers.america.end, '2027-01-05 17:59:59');
  assert.ok(Array.isArray(dataP1.display_banners) && dataP1.display_banners.length === 3, 'Debe devolver 3 display_banners (2 char + 1 weapon)');
  assert.equal(dataP1.display_banners[0].image_es, 'https://sdk.hoyoverse.com/upload/ann/es_char1.jpg');
  assert.equal(dataP1.display_banners[0].image_en, 'https://sdk.hoyoverse.com/upload/ann/en_char1.jpg');
  assert.equal(dataP1.display_banners[2].category, 'weapon');
  assert.equal(dataP1.display_banners[2].image_es, 'https://sdk.hoyoverse.com/upload/ann/es_weap.jpg');

  // 1b. Caso con Recopilatorio (Chronicled Wish) activo -> 4 display_banners
  const handlerChron = loadActiveBannersHandler(async (url) => {
    const u = new URL(url);
    if (u.pathname.endsWith('getAnnList')) {
      return Response.json({
        retcode: 0,
        data: {
          list: [
            {
              list: [
                { ann_id: 1, title: 'Event Wish "Char A" - Boosted Drop Rate for "T" Alpha (Pyro)!', subtitle: 'Event Wish "Char A"', banner: 'https://sdk.hoyoverse.com/c1.jpg', end_time: '2027-01-05 17:59:00' },
                { ann_id: 2, title: 'Event Wish "Char B" - Boosted Drop Rate for "T" Beta (Cryo)!', subtitle: 'Event Wish "Char B"', banner: 'https://sdk.hoyoverse.com/c2.jpg', end_time: '2027-01-05 17:59:00' },
                { ann_id: 3, title: 'Event Wish "Epitome Invocation" - Boosted Drop Rate for W1 (Bow) and W2 (Sword)!', subtitle: 'Event Wish "Epitome Invocation"', banner: 'https://sdk.hoyoverse.com/w.jpg', end_time: '2027-01-05 17:59:00' },
                { ann_id: 4, title: 'Chronicled Wish "Ode to Snow"', subtitle: 'Chronicled Wish "Ode to Snow"', banner: 'https://sdk.hoyoverse.com/ch.jpg', end_time: '2027-01-05 17:59:00' }
              ]
            }
          ]
        }
      });
    }
    return Response.json({ retcode: 0, data: { list: [] } });
  });
  const resChron = await handlerChron({ request: new Request('https://spirifly.app/api/banners/active', { method: 'GET' }) });
  const dataChron = await resChron.json();
  assert.equal(dataChron.display_banners.length, 4);
  assert.deepEqual(dataChron.display_banners.map(b => b.category), ['character', 'character', 'weapon', 'chronicled']);

  // 2. Fase 2 con rango explícito + regresión UX-P1-01 (gi_weap_7_3_p2 y gi_char_7_3_p2)
  const handlerP2 = loadActiveBannersHandler(makePhase2Mocks());
  const resP2 = await handlerP2({
    request: new Request('https://spirifly.app/api/banners/active', { method: 'GET' })
  });
  assert.equal(resP2.status, 200);
  const dataP2 = await resP2.json();
  const weapP2 = dataP2.banners.find(b => b.category === 'weapon');
  assert.ok(weapP2);
  assert.equal(weapP2.phase, 2);
  assert.equal(weapP2.servers.america.start, '2027-01-05 18:00:00');
  assert.equal(weapP2.servers.america.end, '2027-01-26 14:59:59');

  const handlerP2Regression = loadActiveBannersHandler(async (url) => {
    const u = new URL(url);
    if (u.pathname.endsWith('getAnnList')) {
      return Response.json({
        retcode: 0,
        data: {
          list: [
            {
              list: [
                {
                  ann_id: 22201,
                  title: 'Event Wish "Northwind Refrain" - Boosted Drop Rate for "Knight of Boreas" Varka (Anemo)!',
                  subtitle: 'Event Wish "Northwind Refrain"',
                  end_time: '2027-01-26 14:59:00'
                },
                {
                  ann_id: 22202,
                  title: 'Event Wish "Shattered Frost Oath" - Boosted Drop Rate for "Boreal Sentinel" Freya (Cryo)!',
                  subtitle: 'Event Wish "Shattered Frost Oath"',
                  end_time: '2027-01-26 14:59:00'
                },
                {
                  ann_id: 22203,
                  title: 'Event Wish "Epitome Invocation" - Boosted Drop Rate for Angelos Heptades (Bow) and Wolf\'s Requiem (Claymore)!',
                  subtitle: 'Event Wish "Epitome Invocation"',
                  end_time: '2027-01-26 14:59:00'
                }
              ]
            }
          ]
        }
      });
    }
    return Response.json({
      retcode: 0,
      data: {
        list: [
          {
            ann_id: 22201,
            content: 'Event Wish Duration Promotional Character (5-Star) Featured Characters (4-Star) 2027/01/05 18:00 — 2027/01/26 14:59 "Knight of Boreas" Varka (Anemo) "Test" Mika (Cryo) ● During this event wish'
          },
          {
            ann_id: 22202,
            content: 'Event Wish Duration Promotional Character (5-Star) Featured Characters (4-Star) 2027/01/05 18:00 — 2027/01/26 14:59 "Boreal Sentinel" Freya (Cryo) "Test" Mika (Cryo) ● During this event wish'
          },
          {
            ann_id: 22203,
            content: 'Event Wish Duration Promotional Weapons (5-Star) Featured Weapons (4-Star) 2027/01/05 18:00 — 2027/01/26 14:59 Angelos Heptades (Bow) Wolf\'s Requiem (Claymore) 59 Angelos Heptades (Bow) Favonius Sword (Sword) Sacrificial Bow (Bow) ● During this event wish'
          }
        ]
      }
    });
  });
  const resP2Reg = await handlerP2Regression({
    request: new Request('https://spirifly.app/api/banners/active', { method: 'GET' })
  });
  assert.equal(resP2Reg.status, 200);
  const dataP2Reg = await resP2Reg.json();
  const charP2Reg = dataP2Reg.banners.find(b => b.category === 'character');
  const weapP2Reg = dataP2Reg.banners.find(b => b.category === 'weapon');
  assert.ok(charP2Reg && weapP2Reg);
  assert.equal(charP2Reg.banner_id, 'gi_char_0_0_p2');
  assert.ok(charP2Reg.name.includes('Northwind Refrain'), 'Debe incluir el primer banner de personaje');
  assert.ok(charP2Reg.name.includes('Shattered Frost Oath'), 'Debe incluir el segundo banner de personaje');
  assert.deepEqual(weapP2Reg.featured_5star, ['angelos_heptades', 'wolfs_requiem']);
  assert.ok(!weapP2Reg.featured_4star.includes('59_angelos_heptades'), 'No debe filtrar 59_angelos_heptades como 4★');
  assert.deepEqual(weapP2Reg.featured_4star, ['favonius_sword', 'sacrificial_bow']);

  // 3. Seguridad CORS / localhost restringido / método / upstream caído
  const badOrigin = await handlerP1({
    request: new Request('https://spirifly.app/api/banners/active', {
      method: 'GET',
      headers: { Origin: 'https://evil.example' }
    })
  });
  assert.equal(badOrigin.status, 403);

  const localhostDenied = await handlerP1({
    request: new Request('https://spirifly.app/api/banners/active', {
      method: 'GET',
      headers: { Origin: 'http://localhost:8788' }
    })
  });
  assert.equal(localhostDenied.status, 403, 'active.js debe rechazar localhost sin flag explícito');

  const localhostAllowed = await handlerP1({
    request: new Request('https://spirifly.app/api/banners/active', {
      method: 'GET',
      headers: { Origin: 'http://localhost:8788' }
    }),
    env: { ALLOW_LOCALHOST_CORS: 'true' }
  });
  assert.equal(localhostAllowed.status, 200);
  assert.equal(localhostAllowed.headers.get('Access-Control-Allow-Origin'), 'http://localhost:8788');

  const loopbackDevAllowed = await handlerP1({
    request: new Request('https://spirifly.app/api/banners/active', {
      method: 'GET',
      headers: { Origin: 'http://127.0.0.1:8788' }
    }),
    env: { ENVIRONMENT: 'development' }
  });
  assert.equal(loopbackDevAllowed.status, 200);
  assert.equal(loopbackDevAllowed.headers.get('Access-Control-Allow-Origin'), 'http://127.0.0.1:8788');

  const badMethod = await handlerP1({
    request: new Request('https://spirifly.app/api/banners/active', { method: 'POST' })
  });
  assert.equal(badMethod.status, 405);

  const failingHandler = loadActiveBannersHandler(async () => new Response('fail', { status: 503 }));
  const resFail = await failingHandler({
    request: new Request('https://spirifly.app/api/banners/active', { method: 'GET' })
  });
  assert.equal(resFail.status, 502);

  // 3b. Degradación parcial (Promise.allSettled) cuando una región o dos fallan por timeout
  const baseP1Fetch = makePhase1Mocks();
  const partialEuHandler = loadActiveBannersHandler(async (url) => {
    const u = new URL(url);
    if (u.searchParams.get('region') === 'os_euro') {
      throw new Error('timeout');
    }
    return baseP1Fetch(url);
  });
  const resPartialEu = await partialEuHandler({
    request: new Request('https://spirifly.app/api/banners/active', { method: 'GET' })
  });
  assert.equal(resPartialEu.status, 200, 'Debe degradar parcialmente si solo falla Europa');
  const dataPartialEu = await resPartialEu.json();
  assert.equal(dataPartialEu.ok, true);
  assert.equal(dataPartialEu.partial, true);
  assert.deepEqual(dataPartialEu.missing_regions, ['europe']);
  assert.equal(dataPartialEu.missing_content, false);
  const partialChar = dataPartialEu.banners.find(b => b.category === 'character');
  assert.ok(partialChar && partialChar.servers.america && partialChar.servers.europe && partialChar.servers.asia, 'Debe conservar las 3 ventanas de servidor usando fallback regional');

  const onlyEuHandler = loadActiveBannersHandler(async (url) => {
    const u = new URL(url);
    if (u.pathname.endsWith('getAnnList') && u.searchParams.get('lang') === 'en' && u.searchParams.get('region') !== 'os_euro') {
      throw new Error('timeout');
    }
    return baseP1Fetch(url);
  });
  const resOnlyEu = await onlyEuHandler({
    request: new Request('https://spirifly.app/api/banners/active', { method: 'GET' })
  });
  assert.equal(resOnlyEu.status, 200, 'Debe responder 200 si solo Europa responde');
  const dataOnlyEu = await resOnlyEu.json();
  assert.equal(dataOnlyEu.partial, true);
  assert.deepEqual(dataOnlyEu.missing_regions, ['america', 'asia']);
  const onlyEuChar = dataOnlyEu.banners.find(b => b.category === 'character');
  assert.ok(onlyEuChar && onlyEuChar.servers.america && onlyEuChar.servers.europe && onlyEuChar.servers.asia);

  // 3c. Fallback stale-if-error desde caches.default ante error total upstream
  const staleStore = new Map();
  const mockCaches = {
    default: {
      async match(req) {
        const hit = staleStore.get(req.url);
        return hit ? hit.clone() : undefined;
      },
      async put(req, res) {
        staleStore.set(req.url, res.clone());
      }
    }
  };
  const pendingWaitUntil = [];
  const warmHandler = loadActiveBannersHandler(baseP1Fetch, mockCaches);
  const warmRes = await warmHandler({
    request: new Request('https://spirifly.app/api/banners/active', { method: 'GET' }),
    waitUntil(p) { pendingWaitUntil.push(p); }
  });
  assert.equal(warmRes.status, 200);
  await Promise.all(pendingWaitUntil);
  // Simular expiración de la caché fresca pero conservación de staleCacheKey
  staleStore.delete('https://spirifly.app/api/banners/active');
  const staleFallbackHandler = loadActiveBannersHandler(async () => new Response('fail', { status: 503 }), mockCaches);
  const resStale = await staleFallbackHandler({
    request: new Request('https://spirifly.app/api/banners/active', { method: 'GET' })
  });
  assert.equal(resStale.status, 200, 'Debe servir caché previa stale-if-error antes de devolver 502');
  assert.equal(resStale.headers.get('X-Spirifly-Cache'), 'stale-fallback');
  const dataStale = await resStale.json();
  assert.equal(dataStale.ok, true);
  assert.equal(dataStale.version, '7.3');

  // 4. Fusión en vivo sobre banners_catalog.json y reinicio automático de Senda Divina
  const WishEngine = loadWishEngine();
  const baseCatalog = JSON.parse(fs.readFileSync(path.join(root, 'banners_catalog.json'), 'utf8'));
  const liveP2Payload = {
    ok: true,
    source: 'hoyoverse_official_ann_api',
    fetched_at: '2027-01-06T00:00:00Z',
    banners: [
      {
        banner_id: 'gi_weap_7_3_p2',
        game_id: 'genshin',
        category: 'weapon',
        gacha_types: ['302'],
        version: '7.3',
        phase: 2,
        name: 'Epitome Invocation',
        short_name: 'Varka Weap',
        featured_5star: ['wolfs_requiem', 'hexenzirkel_tome'],
        featured_4star: ['favonius_sword'],
        timezone_dependent_start: false,
        timezone_dependent_end: false,
        servers: {
          america: { utc_offset: -5, start: '2027-01-05 18:00:00', end: '2027-01-26 14:59:59' },
          europe: { utc_offset: 1, start: '2027-01-05 18:00:00', end: '2027-01-26 14:59:59' },
          asia: { utc_offset: 8, start: '2027-01-05 18:00:00', end: '2027-01-26 14:59:59' }
        },
        is_active: true
      }
    ]
  };
  const merged = WishEngine.mergeLiveBannersIntoCatalog(baseCatalog, liveP2Payload);
  const p2CheckTime = Date.parse('2027-01-06T00:00:00Z');
  const activeP2 = WishEngine.getActiveBannerForServer(merged, 'weapon', 'america', p2CheckTime);
  assert.equal(activeP2.status, 'active');
  assert.equal(activeP2.bannerId, 'gi_weap_7_3_p2');

  const lostInP1 = [
    { id: '1', gacha_type: '302', rank_type: '5', name: 'Aquila Favonia', time: '2026-12-20 12:00:00' }
  ];
  const stateInP2 = WishEngine.evaluateWeaponBannerState(lostInP1, merged, {
    serverKey: 'america',
    nowMs: p2CheckTime,
    manualFateState: { bannerId: 'gi_weap_7_3_p1', fatePoints: 1, savedAtMs: Date.parse('2026-12-22T06:00:00Z') }
  });
  assert.equal(stateInP2.hasActiveBanner, true);
  assert.equal(stateInP2.fatePoints, 0, 'Senda Divina de 7.3 p1 debe reiniciarse a 0/1 en 7.3 p2');
  assert.equal(stateInP2.isFeaturedGuaranteed, true, '75/25 promocional debe conservarse');

  // 5. Showcase visual getActiveDisplayBannersForServer + posición en index.html
  const mergedWithDisplay = WishEngine.mergeLiveBannersIntoCatalog(baseCatalog, {
    ok: true,
    source: 'hoyoverse_official_ann_api',
    fetched_at: '2026-12-22T06:00:00Z',
    banners: dataP1.banners,
    display_banners: dataP1.display_banners
  });
  const dispActive = WishEngine.getActiveDisplayBannersForServer(mergedWithDisplay, 'america', Date.parse('2026-12-22T06:00:00Z'), 'genshin');
  assert.equal(dispActive.banners.length, 3);
  assert.ok(dispActive.banners.every(b => b.remainingMs > 0));
  const dispExpired = WishEngine.getActiveDisplayBannersForServer(mergedWithDisplay, 'america', Date.parse('2027-01-06T00:00:00Z'), 'genshin');
  assert.equal(dispExpired.banners.length, 0);

  const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const secWishesPos = indexHtml.indexOf('id="sec-wishes"');
  const showcasePos = indexHtml.indexOf('id="wishActiveBannersShowcase"');
  const navPos = indexHtml.indexOf('id="wishBannerNav"');
  assert.ok(showcasePos > secWishesPos && showcasePos < navPos, '#wishActiveBannersShowcase debe estar dentro de #sec-wishes antes de #wishBannerNav');

  console.log('PASS: /api/banners/active (HoYoverse oficial F1/F2/Recopilatorio/ES+EN/CORS/502) + display_banners + reset Senda Divina OK.');
}

runTests().catch(err => {
  console.error(err);
  process.exit(1);
});
