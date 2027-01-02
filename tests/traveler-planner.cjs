const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const c = vm.createContext({console, state: {activePlans: []}});
for (const file of ['data_real_genshin.js','assets/data/traveler-planner.js','planner_real.js']) {
  vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'), c);
}
const run = code => vm.runInContext(code,c);
assert.equal(run('REAL_CHAR_LIST.filter(c=>c.sharedProgression === "traveler").length'),7);
const plan = key => ({kind:'character',key,active:true,curState:0,tarState:13,incLevel:true,talCur:[1,1,1],talTar:[10,10,10],talInc:[true,true,true],incWeapon:false});
const pyro = plan('Viajero'), cryo = plan('Viajero (Cryo)'), geo = plan('Viajero (Geo)');
c.state.activePlans = [pyro,cryo,geo];
c.p = pyro; c.q = cryo; c.g = geo;
assert.equal(run('computePlanRequirements(p,["level"])[100024]'),168);
assert.equal(run('computePlanRequirements(q,["level"])[100024] || 0'),0);
assert.equal(run('computePlanRequirements(q,["talents"])[112149]'),18);
assert.equal(run('computePlanRequirements(q,["talents"])[112150]'),66);
assert.equal(run('computePlanRequirements(q,["talents"])[112151]'),93);
assert.equal(run('computePlanRequirements(q,["talents"])[112005] || 0'),0);
assert.equal(run('computePlanRequirements(q,["talents"])[113075]'),18);
assert.equal(run('computePlanRequirements(p,["talents"])[113063]'),12);
assert.equal(run('computePlanRequirements(g,["talents"])[113005]'),6);
assert.equal(run('computePlanRequirements(g,["talents"])[113006]'),12);
assert.equal(run('computePlanRequirements(g,["talents"])[202]'),4957500);
pyro.active=false;
assert.equal(run('computePlanRequirements(q,["level"])[100024]'),168);
pyro.active=true;
assert.equal(run('computePlanRequirements({...q,travelerFullLevel:true},["level"])[100024]'),168);
run('markPlanAsCompleted(q)');
assert.equal(pyro.curState,13);
assert.equal(geo.curState,13);
assert.equal(pyro.talCur[0],1);
assert.equal(cryo.talCur[0],10);
assert.equal(run('getTalentConstBonus("Viajero (Cryo)",2,3)'),3);
assert.equal(run('getTalentConstBonus("Viajero (Dendro)",1,3)'),3);

// Fase C: memoización de condResin por firma de estado (activePlans + realOwned + wl) e i18n/a11y
let farmCalls = 0;
c.FarmingEngine = {
  getSeelieFarmingData: () => {
    farmCalls++;
    return { totals: { condResin: 7 + farmCalls } };
  }
};
c.state.accountSettings = { wl: 8 };
c.state.realOwned = { '202': 100 };
const firstCond = run('getCachedGlobalCondResin()');
const secondCond = run('getCachedGlobalCondResin()');
assert.equal(farmCalls, 1, 'getCachedGlobalCondResin debe memoizar mientras no cambie la firma');
assert.equal(firstCond, secondCond);
c.state.realOwned['202'] = 200;
const afterOwnedCond = run('getCachedGlobalCondResin()');
assert.equal(farmCalls, 2, 'Cambiar realOwned debe invalidar la firma de memoización');
assert.notEqual(afterOwnedCond, firstCond);
c.state.accountSettings.wl = 9;
run('getCachedGlobalCondResin()');
assert.equal(farmCalls, 3, 'Cambiar WL debe invalidar la firma de memoización');
c.state.activePlans.push({ kind: 'character', key: 'Amber', active: true });
run('getCachedGlobalCondResin()');
assert.equal(farmCalls, 4, 'Cambiar activePlans debe invalidar la firma de memoización');

// i18n de copy extra en ES/EN/PT/JA/KO
assert.equal(run('getPlannerExtraCopy("en").partialCalc'), 'PARTIAL CALC');
assert.equal(run('getPlannerExtraCopy("es").partialCalc'), 'CÁLCULO PARCIAL');
assert.equal(run('getPlannerExtraCopy("pt").partialShort'), 'PARCIAL');
assert.ok(run('getPlannerExtraCopy("ja").arCapInfo').includes('AR'));
assert.ok(run('getPlannerExtraCopy("ko").talIncludeAria').includes('{name}'));

// Verificar wrapper clickeable >=38px y aria-label en controles de talento
const plannerSrc = fs.readFileSync(path.join(root, 'planner_real.js'), 'utf8');
assert.ok(plannerSrc.includes('class="cfg-tal-inc-wrap"') && plannerSrc.includes('min-width:38px;min-height:38px'), 'Checkbox .cfg-tal-inc debe tener wrapper >=38px');
assert.ok(plannerSrc.includes('class="cfg-tal-inc" data-tidx="${t}" aria-label="${incAria}"'), '.cfg-tal-inc debe tener aria-label');
assert.ok(plannerSrc.includes('class="seelie-big-level-select cfg-tal-cur" data-tidx="${t}" aria-label="${curAria}"'), '.cfg-tal-cur debe tener aria-label');
assert.ok(plannerSrc.includes('class="seelie-big-level-select cfg-tal-tar" data-tidx="${t}" aria-label="${tarAria}"'), '.cfg-tal-tar debe tener aria-label');

console.log('PASS: siete elementos, costos independientes, ascensión única, pausa, completar sin duplicar y Fase C (memoización, i18n, a11y).');
