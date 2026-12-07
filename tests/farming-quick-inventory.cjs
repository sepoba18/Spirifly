const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const store = new Map();
const noop = () => {};
let driveSyncStamps = 0;

function makeEl(id = '') {
  return {
    id,
    innerHTML: '',
    textContent: '',
    style: {},
    dataset: {},
    children: [],
    classList: { toggle: noop, add: noop, remove: noop, contains: () => false },
    addEventListener: noop,
    querySelector: () => ({ addEventListener: noop }),
    querySelectorAll: () => [],
    appendChild(child) {
      this.children.push(child);
      return child;
    }
  };
}

const gridEl = makeEl('plannerCardsGrid');
const valResinEl = makeEl('valPlannerResin');
const valDaysEl = makeEl('valPlannerDays');

const ctx = vm.createContext({
  console,
  document: {
    getElementById(id) {
      if (id === 'plannerCardsGrid') return gridEl;
      if (id === 'valPlannerResin') return valResinEl;
      if (id === 'valPlannerDays') return valDaysEl;
      return null;
    },
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => makeEl('div'),
    addEventListener: noop
  },
  window: { addEventListener: noop, innerWidth: 1280, innerHeight: 800 },
  localStorage: {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); }
  },
  AccountManager: {
    getActiveAccountId: () => 'main',
    getAccountUid: () => '600000001'
  },
  triggerDriveSyncStamp: () => { driveSyncStamps++; },
  state: {
    lang: 'es',
    activeTab: 'farming',
    activePlans: [],
    realOwned: {},
    starredChars: [],
    mainCharFilter: { rarity: null, element: null, weapon: null, search: '' },
    activeWishUid: '600000001'
  }
});

for (const file of ['data.js', 'data_real_genshin.js', 'data_builds.js', 'assets/data/traveler-planner.js', 'planner_real.js', 'farming_engine.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), ctx);
}

const appCode = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
vm.runInContext(appCode.slice(0, appCode.indexOf('const IS_ADMIN_VIEW')), ctx);
vm.runInContext(appCode.slice(appCode.indexOf('function getRequiredMaterialsMap('), appCode.indexOf('function showSynthToast(')), ctx);
vm.runInContext(appCode.slice(appCode.indexOf('const GUIDE_SLUGS'), appCode.indexOf('function initApp()')), ctx);
vm.runInContext(appCode.slice(appCode.indexOf('const QUICK_INV_I18N'), appCode.indexOf('function renderSeelieFarmingSections(')), ctx);

// 1. Validar orden Genshin (mayor a menor rareza) en getQuickInvFamilyItems y REAL_INVENTORY_ITEMS
const famItems = Array.from(vm.runInContext('getQuickInvFamilyItems("104308")', ctx));
assert.deepEqual(famItems.map((x) => x.id), ['104309', '104308', '104307']);
assert.deepEqual(famItems.map((x) => x.tier), [3, 2, 1]);

const expFam = Array.from(vm.runInContext('getQuickInvFamilyItems("104002")', ctx));
assert.deepEqual(expFam.map((x) => x.id), ['104003', '104002', '104001']);

const oreFam = Array.from(vm.runInContext('getQuickInvFamilyItems("104011")', ctx));
assert.deepEqual(oreFam.map((x) => x.id), ['104013', '104012', '104011']);

const invTalentSlice = Array.from(vm.runInContext('REAL_INVENTORY_ITEMS.filter(x => ["104307","104308","104309"].includes(x.id))', ctx));
assert.deepEqual(invTalentSlice.map((x) => x.id), ['104309', '104308', '104307']);
assert.deepEqual(invTalentSlice.map((x) => x.tier), [3, 2, 1]);

const invGemSlice = Array.from(vm.runInContext('REAL_INVENTORY_ITEMS.filter(x => ["104121","104122","104123","104124"].includes(x.id))', ctx));
assert.deepEqual(invGemSlice.map((x) => x.id), ['104124', '104123', '104122', '104121']);

const invWeaponSlice = Array.from(vm.runInContext('REAL_INVENTORY_ITEMS.filter(x => ["114001","114002","114003","114004"].includes(x.id))', ctx));
assert.deepEqual(invWeaponSlice.map((x) => x.id), ['114004', '114003', '114002', '114001']);

// Validar orden descendente en sortedReqEntries (planner_real.js)
const sortedEntries = Array.from(vm.runInContext('sortedReqEntries({"104121":1,"104124":6,"104122":9,"104307":9,"104309":38,"114001":5,"114004":6}).map(e => e[0])', ctx));
assert.deepEqual(sortedEntries, ['104124', '104122', '104121', '104309', '104307', '114004', '114001']);

// 2. Validar actualización directa desde Farmeo con persistencia por UID, Drive stamp y déficit en tiempo real
ctx.computePlanRequirements = () => ({ '104308': 5, '104309': 2, '202': 120000 });
ctx.state.activePlans = [{
  uid: 'p-lisa',
  kind: 'character',
  key: 'Lisa',
  active: true,
  constellation: 0,
  curState: 0,
  tarState: 13,
  incLevel: true,
  talCur: [1, 1, 1],
  talTar: [6, 6, 6],
  talInc: [true, true, true],
  incWeapon: false
}];

let data = vm.runInContext('FarmingEngine.getSeelieFarmingData("all")', ctx);
assert.ok(data.totals.totalResin >= 80, 'Sin inventario debe incluir Mora + Libros');
const initialTalentCard = data.sections.flatMap((s) => s.cards).find((c) => c.items.some((i) => i.id === '104308'));
assert.deepEqual(Array.from(initialTalentCard.items.map((i) => i.id)), ['104309', '104308'], 'En Farmeo las tarjetas ordenan de mayor a menor rareza');

vm.runInContext('setFarmingMaterialOwned("104307", 9)', ctx);
assert.equal(ctx.state.realOwned['104307'], 9);
assert.equal(JSON.parse(store.get('main-inventory'))['104307'], 9);
assert.equal(JSON.parse(store.get('teyvat_real_owned_v1'))['104307'], 9);
assert.ok(driveSyncStamps >= 1, 'Debe marcar cambio pendiente para Google Drive');

data = vm.runInContext('FarmingEngine.getSeelieFarmingData("all")', ctx);
const talentCard = data.sections.flatMap((s) => s.cards).find((c) => c.items.some((i) => i.id === '104308'));
const item104308 = talentCard.items.find((i) => i.id === '104308');
assert.equal(item104308.craftable, 3, '9 libros 2★ cubren 3 libros 3★ mediante síntesis 3:1');
assert.equal(item104308.deficit, 2, 'Déficit efectivo de 104308 debe bajar de 5 a 2');

vm.runInContext('setFarmingMaterialOwned("104307", 33)', ctx);
data = vm.runInContext('FarmingEngine.getSeelieFarmingData("all")', ctx);
assert.equal(data.sections.flatMap((s) => s.cards).find((c) => c.items.some((i) => i.id === '104308')), undefined, 'Al completar la familia, desaparece la tarjeta pendiente');

// 3. Validar Mora y clamp contra negativos
vm.runInContext('setFarmingMaterialOwned("202", 60000)', ctx);
assert.equal(ctx.state.realOwned['202'], 60000);
data = vm.runInContext('FarmingEngine.getSeelieFarmingData("all")', ctx);
const moraCard = data.sections.flatMap((s) => s.cards).find((c) => c.id === 'leyline_mora');
assert.equal(moraCard.items[0].deficit, 60000);
assert.equal(moraCard.runs, 1);

vm.runInContext('setFarmingMaterialOwned("202", -500)', ctx);
assert.equal(ctx.state.realOwned['202'], 0, 'Valores negativos deben ajustarse a 0');

// 4. Validar estado inicial de onboarding cuando activePlans está vacío
ctx.state.activePlans = [];
gridEl.children = [];
gridEl.innerHTML = '';
vm.runInContext('renderCharacterWeaponPlanner()', ctx);
assert.ok(gridEl.innerHTML.includes('spirifly-onboarding-card'), 'Debe renderizar tarjeta de onboarding en 3 pasos');
assert.ok(gridEl.innerHTML.includes('onb-today-domains'), 'Debe mostrar dominios abiertos hoy cuando hay planes vacíos');

// 5. Validar integración bidireccional y orden Genshin en las 40 fichas de /personajes/
const charFiles = fs.readdirSync(path.join(root, 'personajes')).filter((f) => f.endsWith('.html') && f !== 'index.html');
assert.equal(charFiles.length, 40, 'Deben existir 40 fichas estáticas en personajes/');
for (const file of charFiles) {
  const slug = file.replace(/\.html$/, '');
  const html = fs.readFileSync(path.join(root, 'personajes', file), 'utf8');
  assert.ok(html.includes('href="/#farming"') && html.includes('href="/#inventory"') && html.includes('href="/#wishes"'), `${file} debe tener cabecera unificada`);
  assert.ok(html.includes('href="/?plan='), `${file} debe enlazar directo al planificador con ?plan=`);
  const resolved = vm.runInContext(`resolvePlannerCharKey(${JSON.stringify(slug)})`, ctx);
  assert.ok(resolved, `resolvePlannerCharKey debe resolver el slug ${slug}`);
}
assert.equal(vm.runInContext('resolvePlannerCharKey("kazuha")', ctx), 'Kaedehara Kazuha');
assert.equal(vm.runInContext('resolvePlannerCharKey("raiden")', ctx), 'Shogun Raiden');
assert.equal(vm.runInContext('resolvePlannerCharKey("alhaitham")', ctx), 'Alhacén');
assert.equal(vm.runInContext('resolvePlannerCharKey("xingqiu")', ctx), 'Xingchiu');
assert.equal(vm.runInContext('resolvePlannerCharKey("columbina")', ctx), 'Colombina');
assert.equal(vm.runInContext('resolvePlannerCharKey("valeriy")', ctx), 'Valeri');

const furinaHtml = fs.readFileSync(path.join(root, 'personajes', 'furina.html'), 'utf8');
const gem5Pos = furinaHtml.indexOf('title="Lazurita varunada"');
const gem4Pos = furinaHtml.indexOf('title="Trozo de lazurita varunada"');
const gem3Pos = furinaHtml.indexOf('title="Fragmento de lazurita varunada"');
const gem2Pos = furinaHtml.indexOf('title="Pedacito de lazurita varunada"');
assert.ok(gem5Pos > 0 && gem5Pos < gem4Pos && gem4Pos < gem3Pos && gem3Pos < gem2Pos, 'Gemas en furina.html deben ir 5★ → 4★ → 3★ → 2★');

const mityaHtml = fs.readFileSync(path.join(root, 'personajes', 'mitya.html'), 'utf8');
const tal4Pos = mityaHtml.indexOf('title="Filosofía del amor"');
const tal3Pos = mityaHtml.indexOf('title="Guía del amor"');
const tal2Pos = mityaHtml.indexOf('title="Enseñanzas del amor"');
assert.ok(tal4Pos > 0 && tal4Pos < tal3Pos && tal3Pos < tal2Pos, 'Libros en mitya.html deben ir 4★ → 3★ → 2★');

console.log('PASS: edición rápida, orden Genshin en app y 40 fichas, deep-links ?plan= y onboarding.');
