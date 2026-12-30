const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const store = new Map();
const noop = () => {};
let driveSyncStamps = 0;

function makeEl(id = '') {
  const classes = new Set();
  return {
    id,
    innerHTML: '',
    textContent: '',
    style: {},
    dataset: {},
    children: [],
    classList: {
      toggle: (c, f) => (f === undefined ? (classes.has(c) ? classes.delete(c) : classes.add(c)) : (f ? classes.add(c) : classes.delete(c))),
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      contains: (c) => classes.has(c)
    },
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
const modalFqEl = makeEl('modalFarmingQuickInv');
const fqBodyEl = makeEl('fqInvBody');
const fqTitleEl = makeEl('fqInvTitle');
const fqSubEl = makeEl('fqInvSubtitle');
const fqOpenFullEl = makeEl('btnFqInvOpenFull');
const fqDoneEl = makeEl('btnFqInvDone');

const ctx = vm.createContext({
  console,
  document: {
    getElementById(id) {
      if (id === 'plannerCardsGrid') return gridEl;
      if (id === 'valPlannerResin') return valResinEl;
      if (id === 'valPlannerDays') return valDaysEl;
      if (id === 'modalFarmingQuickInv') return modalFqEl;
      if (id === 'fqInvBody') return fqBodyEl;
      if (id === 'fqInvTitle') return fqTitleEl;
      if (id === 'fqInvSubtitle') return fqSubEl;
      if (id === 'btnFqInvOpenFull') return fqOpenFullEl;
      if (id === 'btnFqInvDone') return fqDoneEl;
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
vm.runInContext(appCode.slice(appCode.indexOf('function getSafeCraftableCount('), appCode.indexOf('function synthesizeSingleItem(')), ctx);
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
assert.equal(charFiles.length, 131, 'Deben existir 131 fichas estáticas en personajes/');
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

// 6. Validar pool de equivalencia EXP (libros y minerales) y proyección en vivo en modal
ctx.state.realOwned = { '104003': 0, '104002': 200, '104001': 3 };
ctx.computePlanRequirements = () => ({ '104003': 419, '104001': 1 });
ctx.state.activePlans = [{
  uid: 'p-exp', kind: 'character', key: 'Lisa', active: true,
  constellation: 0, curState: 0, tarState: 13, incLevel: true,
  talCur: [1, 1, 1], talTar: [1, 1, 1], talInc: [false, false, false], incWeapon: false
}];

const expSummary = vm.runInContext('computeExpPoolSummary("exp_books", {"104003": 419, "104001": 1}, state.realOwned)', ctx);
assert.equal(expSummary.equivTopFromLower, 50, '200 rojos + 2 verdes libres = +50 morados equiv.');
assert.equal(expSummary.midDirectAsTop, 50, '200 rojos equivalen directo a 50 morados');
assert.equal(expSummary.deficits['104003'], 369, 'Déficit morado debe descontar los 50 equivalentes');
assert.equal(expSummary.deficits['104001'], 0, 'Los 3 verdes cubren el 1 verde requerido');

vm.runInContext('openFarmingQuickInvModal("104002", "Brotes de la Revelación")', ctx);
assert.ok(fqBodyEl.innerHTML.includes('fqinv-exp-summary'), 'Modal EXP debe incluir resumen de equivalencia');
assert.ok(fqBodyEl.innerHTML.includes('= 50 morados equiv.'), 'Modal EXP debe mostrar conversión de rojos a morados');
assert.ok(fqBodyEl.innerHTML.includes('Con menores: 50 / 419 (+50 equiv.)'), 'Fila morada debe mostrar aporte de menores en vivo');

vm.runInContext('setFarmingMaterialOwned("104003", 370)', ctx);
data = vm.runInContext('FarmingEngine.getSeelieFarmingData("all")', ctx);
assert.equal(data.sections.flatMap((s) => s.cards).find((c) => c.id === 'leyline_exp'), undefined, 'Con 370 morados + 200 rojos + 3 verdes se cubre toda la EXP');

const oreSummary = vm.runInContext('computeExpPoolSummary("weapon_ores", {"104013": 907}, {"104013": 500, "104012": 500, "104011": 0})', ctx);
assert.equal(oreSummary.equivTopFromLower, 100, '500 finos = 100 místicos equivalentes');
assert.equal(oreSummary.deficits['104013'], 307, 'Déficit de místicos debe quedar en 307');

// Excedentes bidireccionales en EXP: 318 morados + 364 rojos + 0 verdes vs 828/26/44 -> 409/837 equiv., faltan 428 morados, 0 en rojos/verdes
const seeliePool1 = vm.runInContext('computeExpPoolSummary("exp_books", {"104003": 828, "104002": 26, "104001": 44}, {"104003": 318, "104002": 364, "104001": 0})', ctx);
assert.equal(seeliePool1.totalTopEquiv, 409);
assert.equal(seeliePool1.reqTopEquiv, 837);
assert.equal(seeliePool1.missingTopEquiv, 428);
assert.deepEqual(JSON.parse(JSON.stringify(seeliePool1.deficits)), { '104003': 428, '104002': 0, '104001': 0 });

// 500 morados + 2000 rojos cubren 100% de 828/26/44 (sobran 163 equiv.)
const seeliePool2 = vm.runInContext('computeExpPoolSummary("exp_books", {"104003": 828, "104002": 26, "104001": 44}, {"104003": 500, "104002": 2000, "104001": 0})', ctx);
assert.equal(seeliePool2.missingExp, 0);
assert.equal(seeliePool2.missingTopEquiv, 0);
assert.equal(seeliePool2.surplusTopEquiv, 163);
assert.deepEqual(JSON.parse(JSON.stringify(seeliePool2.deficits)), { '104003': 0, '104002': 0, '104001': 0 });

// Proyección en vivo para síntesis 3:1 en modal rápido
ctx.computePlanRequirements = () => ({ '104307': 3, '104308': 2, '104309': 10 });
ctx.state.realOwned = { '104307': 12, '104308': 5, '104309': 1 };
vm.runInContext('openFarmingQuickInvModal("104308", "Dominio de Talentos")', ctx);
assert.ok(fqBodyEl.innerHTML.includes('Si sintetizas: 3 / 10 (+2)'), 'Modal 3:1 debe mostrar cuánto tendrás al sintetizar en tier superior');
assert.ok(fqBodyEl.innerHTML.includes('Sobrante → +3 al superior'), 'Modal 3:1 debe mostrar cuánto excedente aporta tier inferior al siguiente');
vm.runInContext('setFarmingMaterialOwned("104308", 8)', ctx);
assert.ok(fqBodyEl.innerHTML.includes('Si sintetizas: 4 / 10 (+3)'), 'Al subir tier medio, la proyección del tier superior debe avanzar en vivo');

// 7. Validar Corazón fragmentado níveo (112158-112160), gemas del Viajero y cobertura total de familias
const corazonFam = Array.from(vm.runInContext('getQuickInvFamilyItems("112158")', ctx));
assert.deepEqual(corazonFam.map((x) => x.id), ['112160', '112159', '112158']);
assert.deepEqual(corazonFam.map((x) => x.tier), [3, 2, 1]);
assert.equal(corazonFam[0].cat, 'elite');

const travelerGemFam = Array.from(vm.runInContext('getQuickInvFamilyItems("104102")', ctx));
assert.deepEqual(travelerGemFam.map((x) => x.id), ['104104', '104103', '104102', '104101']);
assert.equal(vm.runInContext('getSafeCraftableCount(REAL_INVENTORY_ITEMS.find(x => x.id === "104102"), {})', ctx), 0);

const totalCheckedMats = vm.runInContext(`(() => {
  let checked = 0;
  for (const m of Object.values(REAL_MASTER_MATERIALS)) {
    const id = String(m.id);
    if (!/^(112|114|1043|1041)/.test(id) || id === "104319") continue;
    const invItem = REAL_INVENTORY_ITEMS.find(x => String(x.id) === id);
    if (!invItem) throw new Error("Falta material en REAL_INVENTORY_ITEMS: " + id + " " + m.name);
    const fam = getQuickInvFamilyItems(id);
    if (fam.length !== 3 && fam.length !== 4) throw new Error("Familia incompleta para " + id + ": " + fam.length);
    for (let i = 1; i < fam.length; i++) {
      if ((fam[i - 1].tier || 0) <= (fam[i].tier || 0)) throw new Error("Orden inválido en familia de " + id);
    }
    checked++;
  }
  return checked;
})()`, ctx);
assert.ok(totalCheckedMats > 300, 'Debe verificar todas las familias de enemigos, armas, talentos y gemas');

console.log('PASS: edición rápida, orden Genshin en app y 40 fichas, deep-links ?plan=, onboarding, proyección EXP/3:1 y cobertura total de familias (' + totalCheckedMats + ' materiales).');
