const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { webcrypto } = require('node:crypto');

const root = path.resolve(__dirname, '..');

async function runTests() {
  const coreSrc = fs.readFileSync(path.join(root, 'assets', 'spirifly_core.js'), 'utf8');
  const giSyncSrc = fs.readFileSync(path.join(root, 'gdrive_sync_engine.js'), 'utf8');
  const spSyncSrc = fs.readFileSync(path.join(root, 'silver-palace', 'sp_sync.js'), 'utf8');
  const wishSrc = fs.readFileSync(path.join(root, 'wish_engine.js'), 'utf8');

  // 1. Storage compartido y Drive mock con 2 archivos totalmente aislados
  const store = new Map();
  const mockStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: k => store.delete(k)
  };
  const driveFiles = new Map();
  let seq = 0;

  const mockFetch = async (url, opts = {}) => {
    if (opts.method === 'POST' || opts.method === 'PATCH') {
      const boundary = opts.headers['Content-Type'].split('boundary=')[1];
      const sections = opts.body.split('--' + boundary).filter(s => s.includes('Content-Type:'));
      const meta = JSON.parse(sections[0].split('\r\n\r\n')[1].trim());
      const payload = JSON.parse(sections[1].split('\r\n\r\n')[1].trim());
      const existing = driveFiles.get(meta.name);
      const id = existing ? existing.id : `file_${++seq}`;
      const version = existing ? String(Number(existing.version) + 1) : '1';
      driveFiles.set(meta.name, { id, name: meta.name, payload, version });
      return new Response(JSON.stringify({ id }), { headers: { ETag: `v${version}` } });
    }
    if (url.includes('spaces=appDataFolder')) {
      const q = decodeURIComponent((url.split('q=')[1] || '').split('&')[0]);
      const match = q.match(/name\s*=\s*'([^']+)'/);
      const name = match ? match[1] : '';
      const entry = driveFiles.get(name);
      return new Response(JSON.stringify({
        files: entry ? [{ id: entry.id, name: entry.name, version: entry.version }] : []
      }));
    }
    if (url.includes('alt=media')) {
      const id = url.split('/files/')[1].split('?')[0];
      let found = null;
      driveFiles.forEach(v => { if (v.id === id) found = v; });
      return new Response(JSON.stringify(found ? found.payload : null), { headers: { ETag: 'v1' } });
    }
    return new Response(JSON.stringify({ id: 'file_1', version: '1' }));
  };

  // Cargar Core + Genshin + Silver Palace + WishEngine en el MISMO contexto
  const ctx = {
    console,
    Math, Number, String, Array, Object, JSON, Float64Array, Map, Set, Date,
    localStorage: mockStorage,
    crypto: webcrypto,
    TextEncoder,
    AbortSignal,
    fetch: mockFetch,
    setTimeout: (fn) => { return { fn }; },
    clearTimeout: () => {},
    DEFAULT_SEELIE_OWNED: { mora: 100 },
    state: { activePlans: [], realOwned: { mora: 100 }, lang: 'es' }
  };
  ctx.self = ctx;
  vm.createContext(ctx);
  vm.runInContext(coreSrc, ctx, { filename: 'spirifly_core.js' });
  vm.runInContext(giSyncSrc, ctx, { filename: 'gdrive_sync_engine.js' });
  vm.runInContext(spSyncSrc, ctx, { filename: 'sp_sync.js' });
  vm.runInContext(wishSrc, ctx, { filename: 'wish_engine.js' });

  const { SpiriflyCore, GoogleDriveSyncEngine, SP_SYNC, WishEngine } = ctx;

  // 2. Validar registro de juegos y utilidades compartidas
  assert.equal(SpiriflyCore.normalizeGameId('silver-palace'), 'silver_palace');
  assert.equal(SpiriflyCore.normalizeGameId('SP'), 'silver_palace');
  assert.equal(SpiriflyCore.normalizeGameId('genshin-impact'), 'genshin');
  assert.equal(SpiriflyCore.normalizeGameId(''), 'genshin');
  assert.equal(SpiriflyCore.escapeHtml('<script>"x\'&'), '&lt;script&gt;&quot;x&#039;&amp;');

  const giCfg = SpiriflyCore.getGameConfig('genshin');
  const spCfg = SpiriflyCore.getGameConfig('silver-palace');
  assert.equal(giCfg.backupFileName, 'spirifly_genshin_backup.json');
  assert.equal(spCfg.backupFileName, 'spirifly_silver_palace_backup.json');

  // Storage namespaced totalmente aislado
  const giStore = SpiriflyCore.createGameStorage('genshin', mockStorage);
  const spStore = SpiriflyCore.createGameStorage('silver_palace', mockStorage);
  giStore.set('last_note', 'genshin_only');
  spStore.set('last_note', 'sp_only');
  assert.equal(giStore.get('last_note'), 'genshin_only');
  assert.equal(spStore.get('last_note'), 'sp_only');

  // Primitivas de hashing, presupuesto y pity
  const h1 = await SpiriflyCore.sha256Fingerprint({ b: 2, a: 1, lastUpdate: 't1' });
  const h2 = await SpiriflyCore.sha256Fingerprint({ a: 1, b: 2, lastUpdate: 't2' });
  assert.equal(h1, h2, 'El hash debe ignorar orden de llaves y lastUpdate');

  const budget = SpiriflyCore.computeCurrencyPullBudget({
    currency: 1680,
    costPerPull: 160,
    extraPools: { fates: 5, passes: 3 }
  });
  assert.equal(budget.pullsFromCurrency, 10);
  assert.equal(budget.remainderCurrency, 80);
  assert.equal(budget.currencyForNextPull, 80);
  assert.equal(budget.poolTotals.fates, 15);
  assert.equal(budget.poolTotals.passes, 13);

  const pity5050 = SpiriflyCore.computeLinearPitySummary({ pity: 20, guaranteed: false, pityCap: 80, hardGuaranteeCap: 100 });
  assert.equal(pity5050.toNext5Star, 60);
  assert.equal(pity5050.toGuaranteedFeatured, 80);

  // 3. Ambos adaptadores registrados sobre el mismo núcleo
  assert.deepEqual(SpiriflyCore.listGameAdapters().sort(), ['genshin', 'silver_palace']);
  assert.equal(SpiriflyCore.getGameAdapter('genshin').sync, GoogleDriveSyncEngine);
  assert.equal(SpiriflyCore.getGameAdapter('silver_palace').sync, SP_SYNC.SPDriveSync);

  // 4. Token OAuth compartido, pero respaldos Drive y estados locales 100% separados
  SpiriflyCore.saveDriveToken(mockStorage, { access_token: 'shared_token_123', expires_in: 3600 });
  mockStorage.setItem('teyvat_drive_linked', 'true');
  mockStorage.setItem('spirifly_sp_drive_linked', 'true');
  assert.equal(GoogleDriveSyncEngine.tokenIsFresh(), true);
  assert.equal(SP_SYNC.SPDriveSync.tokenIsFresh(), true);

  const spState = SP_SYNC.createDefaultState();
  spState.resources.reactorCrystals = 3200;
  spState.banners.repertoire.pity = 55;
  SP_SYNC.saveState(spState);

  await GoogleDriveSyncEngine.syncWithDrive(true);
  await SP_SYNC.SPDriveSync.syncWithDrive(true);
  assert.ok(driveFiles.has('spirifly_genshin_backup.json'));
  assert.ok(driveFiles.has('spirifly_silver_palace_backup.json'));
  assert.equal(driveFiles.get('spirifly_silver_palace_backup.json').payload.game_id, 'silver_palace');
  assert.equal(driveFiles.get('spirifly_silver_palace_backup.json').payload.banners.repertoire.pity, 55);

  // 5. Motor de banners soporta game_id = 'silver_palace' sin duplicar lógica
  const baseCatalog = JSON.parse(fs.readFileSync(path.join(root, 'banners_catalog.json'), 'utf8'));
  const spLivePayload = {
    ok: true,
    source: 'silver_palace_official',
    fetched_at: '2026-12-22T06:00:00Z',
    banners: [
      {
        banner_id: 'sp_rep_1_0_p1',
        game_id: 'silver_palace',
        category: 'repertoire',
        version: '1.0',
        phase: 1,
        name: 'Launch Repertoire',
        short_name: 'Launch',
        featured_5star: ['detective'],
        servers: {
          america: { utc_offset: -5, start: '2026-12-15 00:00:00', end: '2027-01-15 23:59:59' },
          europe: { utc_offset: 1, start: '2026-12-15 00:00:00', end: '2027-01-15 23:59:59' },
          asia: { utc_offset: 8, start: '2026-12-15 00:00:00', end: '2027-01-15 23:59:59' }
        }
      }
    ]
  };
  const mergedSp = WishEngine.mergeLiveBannersIntoCatalog(baseCatalog, spLivePayload, 'silver-palace');
  const activeSp = WishEngine.getActiveBannerForServer(
    mergedSp,
    'repertoire',
    'america',
    Date.parse('2026-12-22T06:00:00Z'),
    'silver_palace'
  );
  assert.equal(activeSp.status, 'active');
  assert.equal(activeSp.bannerId, 'sp_rep_1_0_p1');
  // No debe contaminar Genshin
  const activeGi = WishEngine.getActiveBannerForServer(
    mergedSp,
    'repertoire',
    'america',
    Date.parse('2026-12-22T06:00:00Z'),
    'genshin'
  );
  assert.equal(activeGi.status, 'unavailable');

  // 6. index.html principal carga spirifly_core.js antes de gdrive_sync_engine.js
  const rootHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const corePos = rootHtml.indexOf('assets/spirifly_core.js');
  const syncPos = rootHtml.indexOf('gdrive_sync_engine.js');
  assert.ok(corePos > -1 && corePos < syncPos, 'index.html debe cargar spirifly_core.js antes de gdrive_sync_engine.js');

  console.log('PASS: Paso 4 (SpiriflyCore multi-juego, adaptadores genshin + silver_palace, Drive aislado y banners por game_id OK).');
}

runTests().catch(err => {
  console.error(err);
  process.exit(1);
});
