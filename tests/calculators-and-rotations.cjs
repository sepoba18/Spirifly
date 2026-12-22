const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');

function loadUmdModule(file, exportName) {
  const raw = fs.readFileSync(path.join(root, file), 'utf8');
  const sandbox = {
    Math,
    Number,
    String,
    Array,
    Object,
    JSON,
    Float64Array,
    Map,
    Set,
    Date,
    console
  };
  sandbox.self = sandbox;
  vm.runInNewContext(raw, sandbox, { filename: file });
  return sandbox[exportName];
}

function approx(actual, expected, eps, label) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `${label}: esperado ${expected}, recibido ${actual} (tol ${eps})`
  );
}

function runTests() {
  const WishEngine = loadUmdModule('wish_engine.js', 'WishEngine');
  const RotationEngine = loadUmdModule('rotation_engine.js', 'RotationEngine');

  // === 1. Wish DP: Personaje (C0-C6 + Capturing Radiance 0..3) ===
  const guarAt89 = WishEngine.calculateExactCharacterProbability({
    currentPity: 89,
    isGuaranteed: true,
    radianceCounter: 1,
    pulls: 1,
    targetCopies: 1
  });
  approx(guarAt89.probability, 1.0, 1e-9, 'Garantizado en pity 89 (1 tirada)');

  const worstC0 = WishEngine.calculateExactCharacterProbability({
    currentPity: 0,
    isGuaranteed: false,
    radianceCounter: 0,
    pulls: 180,
    targetCopies: 1
  });
  approx(worstC0.probability, 1.0, 1e-9, 'C0 desde pity 0 en 180 tiradas');
  assert.equal(worstC0.milestones.p100, 180);

  const cr3At89 = WishEngine.calculateExactCharacterProbability({
    currentPity: 89,
    isGuaranteed: false,
    radianceCounter: 3,
    pulls: 1,
    targetCopies: 1
  });
  approx(cr3At89.probability, 1.0, 1e-9, 'Capturing Radiance counter=3 en pity 89');

  const c0Counter0 = WishEngine.calculateExactCharacterProbability({
    currentPity: 0,
    isGuaranteed: false,
    radianceCounter: 0,
    pulls: 90,
    targetCopies: 1
  });
  const c0Counter2 = WishEngine.calculateExactCharacterProbability({
    currentPity: 0,
    isGuaranteed: false,
    radianceCounter: 2,
    pulls: 90,
    targetCopies: 1
  });
  assert.ok(c0Counter2.probability > c0Counter0.probability, 'Counter 2 debe dar mayor prob que counter 0');

  // === 2. Wish DP: Armas (regla estricta de Senda Divina por banner activo) ===
  const weapCurrent = WishEngine.calculateExactWeaponProbability({
    currentPity: 79,
    isFeaturedGuaranteed: false,
    fatePoints: 1,
    hasActiveBanner: true,
    pulls: 1,
    targetCopies: 1
  });
  approx(weapCurrent.probability, 1.0, 1e-9, 'Arma banner actual con Senda 1/1 en pity 79');
  assert.equal(weapCurrent.effectiveFatePoints, 1);
  assert.equal(weapCurrent.fatePointResetWarning, false);

  const weapExpired = WishEngine.calculateExactWeaponProbability({
    currentPity: 79,
    isFeaturedGuaranteed: false,
    fatePoints: 1,
    hasActiveBanner: false,
    pulls: 1,
    targetCopies: 1
  });
  approx(weapExpired.probability, 0.375, 1e-9, 'Arma sin banner activo debe reiniciar Senda Divina a 0 (37.5%)');
  assert.equal(weapExpired.effectiveFatePoints, 0);
  assert.equal(weapExpired.fatePointResetWarning, true);

  const weapExpiredFg = WishEngine.calculateExactWeaponProbability({
    currentPity: 79,
    isFeaturedGuaranteed: true,
    fatePoints: 1,
    hasActiveBanner: false,
    pulls: 1,
    targetCopies: 1
  });
  approx(weapExpiredFg.probability, 0.5, 1e-9, 'Arma sin banner activo con 75/25 garantizado pero sin Senda (50%)');

  // === 3. Sincronización real de banners y Senda Divina por servidor ===
  assert.equal(WishEngine.calculatePrimogemSavings, undefined, 'Módulo 3.2 debe estar retirado');

  assert.equal(WishEngine.normalizeServerChoice('america'), 'america');
  assert.equal(WishEngine.normalizeServerChoice('Europa'), 'europe');
  assert.equal(WishEngine.normalizeServerChoice('tw_hk_mo'), 'asia');
  assert.equal(WishEngine.normalizeServerChoice('600123456'), 'america');
  assert.equal(WishEngine.normalizeServerChoice('700123456'), 'europe');
  assert.equal(WishEngine.normalizeServerChoice('800123456'), 'asia');
  assert.equal(WishEngine.normalizeServerChoice('1800123456'), 'asia');

  const sampleUtc = Date.parse('2026-12-22T06:00:00Z');
  assert.equal(WishEngine.formatServerTimestamp(sampleUtc, 'america'), '2026-12-22 01:00:00');
  assert.equal(WishEngine.formatServerTimestamp(sampleUtc, 'europe'), '2026-12-22 07:00:00');
  assert.equal(WishEngine.formatServerTimestamp(sampleUtc, 'asia'), '2026-12-22 14:00:00');

  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'banners_catalog.json'), 'utf8'));

  // Activo en los 3 servidores el 2026-12-22 06:00Z con exactamente 13h de diferencia América vs Asia
  const actNa = WishEngine.getActiveBannerForServer(catalog, 'weapon', 'america', sampleUtc);
  const actEu = WishEngine.getActiveBannerForServer(catalog, 'weapon', 'europe', sampleUtc);
  const actAs = WishEngine.getActiveBannerForServer(catalog, 'weapon', 'asia', sampleUtc);
  assert.equal(actNa.status, 'active');
  assert.equal(actEu.status, 'active');
  assert.equal(actAs.status, 'active');
  assert.equal(actNa.bannerId, 'gi_weap_7_3_p1');
  assert.equal(actEu.bannerId, 'gi_weap_7_3_p1');
  assert.equal(actAs.bannerId, 'gi_weap_7_3_p1');
  assert.equal(actNa.remainingMs - actAs.remainingMs, 13 * 3600000, 'Diferencia exacta de 13h entre América y Asia');

  // Frontera crítica: 2027-01-05 12:00Z -> Asia ya terminó (20:00 UTC+8 > 17:59:59), EU/NA siguen activos
  const boundaryUtc = Date.parse('2027-01-05T12:00:00Z');
  const bndAs = WishEngine.getActiveBannerForServer(catalog, 'weapon', 'asia', boundaryUtc);
  const bndEu = WishEngine.getActiveBannerForServer(catalog, 'weapon', 'europe', boundaryUtc);
  const bndNa = WishEngine.getActiveBannerForServer(catalog, 'weapon', 'america', boundaryUtc);
  assert.notEqual(bndAs.status, 'active', 'En Asia gi_weap_7_3_p1 ya expiró a las 20:00 UTC+8');
  assert.equal(bndAs.remainingMs, 0);
  assert.equal(bndEu.status, 'active', 'En Europa sigue activo a las 13:00 UTC+1');
  assert.equal(bndNa.status, 'active', 'En América sigue activo a las 07:00 UTC-5');

  // Post-cierre total: 2027-01-06 00:00Z -> expirado en todos los servidores
  const afterAllUtc = Date.parse('2027-01-06T00:00:00Z');
  const aftNa = WishEngine.getActiveBannerForServer(catalog, 'weapon', 'america', afterAllUtc);
  assert.equal(aftNa.status, 'catalog_outdated');
  assert.equal(aftNa.bannerId, null);

  // evaluateWeaponBannerState: pérdida estándar en banner activo -> Senda 1/1 y 75/25 garantizado
  const lostInActive = [
    { id: '1', gacha_type: '302', rank_type: '5', name: 'Aquila Favonia', time: '2026-12-20 12:00:00' }
  ];
  const wsActive = WishEngine.evaluateWeaponBannerState(lostInActive, catalog, {
    serverKey: 'america',
    nowMs: sampleUtc
  });
  assert.equal(wsActive.hasActiveBanner, true);
  assert.equal(wsActive.fatePoints, 1);
  assert.equal(wsActive.isFeaturedGuaranteed, true);

  // 1 segundo después del cierre en América -> Senda 0/1, 75/25 se hereda
  const oneSecAfterNaEnd = Date.parse('2027-01-05T23:00:00Z');
  const wsExpired = WishEngine.evaluateWeaponBannerState(lostInActive, catalog, {
    serverKey: 'america',
    nowMs: oneSecAfterNaEnd
  });
  assert.equal(wsExpired.hasActiveBanner, false);
  assert.equal(wsExpired.fatePoints, 0);
  assert.equal(wsExpired.isFeaturedGuaranteed, true);

  // Pérdida en banner anterior (gi_weap_7_2_p2) evaluada durante gi_weap_7_3_p1
  const lostInPrev = [
    { id: '1', gacha_type: '302', rank_type: '5', name: "Wolf's Gravestone", time: '2026-12-01 12:00:00' }
  ];
  const wsPrev = WishEngine.evaluateWeaponBannerState(lostInPrev, catalog, {
    serverKey: 'america',
    nowMs: sampleUtc
  });
  assert.equal(wsPrev.hasActiveBanner, true);
  assert.equal(wsPrev.fatePoints, 0);
  assert.equal(wsPrev.isFeaturedGuaranteed, true);

  // Override manual de banner anterior ignorado; del banner activo respetado y luego expirado
  const wsManualOld = WishEngine.evaluateWeaponBannerState([], catalog, {
    serverKey: 'america',
    nowMs: sampleUtc,
    manualFateState: { bannerId: 'gi_weap_7_2_p2', fatePoints: 1, savedAtMs: sampleUtc }
  });
  assert.equal(wsManualOld.fatePoints, 0);

  const wsManualCur = WishEngine.evaluateWeaponBannerState([], catalog, {
    serverKey: 'america',
    nowMs: sampleUtc,
    manualFateState: { bannerId: 'gi_weap_7_3_p1', fatePoints: 1, savedAtMs: sampleUtc }
  });
  assert.equal(wsManualCur.fatePoints, 1);

  const wsManualCurAfter = WishEngine.evaluateWeaponBannerState([], catalog, {
    serverKey: 'america',
    nowMs: oneSecAfterNaEnd,
    manualFateState: { bannerId: 'gi_weap_7_3_p1', fatePoints: 1, savedAtMs: sampleUtc }
  });
  assert.equal(wsManualCurAfter.fatePoints, 0);

  // Dos 5★ en el mismo banner activo (estándar + promocional) consumen la Senda
  const twoInActive = [
    { id: '1', gacha_type: '302', rank_type: '5', name: 'aquila favonia', time: '2026-12-18 10:00:00' },
    { id: '2', gacha_type: '302', rank_type: '5', name: 'Silverdawn', time: '2026-12-20 15:00:00' }
  ];
  const wsConsumed = WishEngine.evaluateWeaponBannerState(twoInActive, catalog, {
    serverKey: 'america',
    nowMs: sampleUtc
  });
  assert.equal(wsConsumed.fatePoints, 0);
  assert.equal(wsConsumed.isFeaturedGuaranteed, false);

  // === 4. RotationEngine: fórmulas multilingües verificadas ===
  approx(RotationEngine.getLevelMultiplier(90), 1446.853458, 1e-5, 'Nivel 90 multiplier');
  approx(RotationEngine.getLevelMultiplier(95), 1767.87, 1e-5, 'Nivel 95 multiplier');
  approx(RotationEngine.getLevelMultiplier(100), 2145.43, 1e-5, 'Nivel 100 multiplier');

  approx(RotationEngine.calcDefMultiplier(90, 90, 0, 0), 0.5, 1e-9, 'DEF mult 90 vs 90');
  approx(
    RotationEngine.calcDefMultiplier(90, 100, 30, 20),
    190 / (190 + 200 * 0.7 * 0.8),
    1e-9,
    'DEF mult con shred 30% + ignore 20%'
  );

  approx(RotationEngine.calcResMultiplier(10, 30), 1.1, 1e-9, 'RES negativa (-20%)');
  approx(RotationEngine.calcResMultiplier(10, 0), 0.9, 1e-9, 'RES normal (10%)');
  approx(RotationEngine.calcResMultiplier(90, 0), 1 / 4.6, 1e-9, 'RES alta (90%)');

  approx(
    RotationEngine.calcAmpMultiplier('vape_fwd', 200, 15),
    2.0 * (1 + (2.78 * 200) / 1600 + 0.15),
    1e-9,
    'Vape Forward EM=200 + 15%'
  );

  approx(
    RotationEngine.calcQuickenFlatBonus('aggravate', 90, 200, 0),
    1.15 * 1446.853458 * (1 + 1000 / 1400),
    1e-5,
    'Aggravate exacto Nv.90 EM=200'
  );
  approx(
    RotationEngine.calcQuickenFlatBonus('spread', 90, 0, 0),
    1.25 * 1446.853458,
    1e-5,
    'Spread exacto Nv.90 EM=0'
  );

  // Coeficientes transformativos 5.2+
  assert.equal(RotationEngine.TRANSFORMATIVE_COEFFICIENTS.overloaded, 2.75);
  assert.equal(RotationEngine.TRANSFORMATIVE_COEFFICIENTS.electro_charged, 2.0);
  assert.equal(RotationEngine.TRANSFORMATIVE_COEFFICIENTS.superconduct, 1.5);
  assert.equal(RotationEngine.TRANSFORMATIVE_COEFFICIENTS.shattered, 3.0);
  assert.equal(RotationEngine.TRANSFORMATIVE_COEFFICIENTS.hyperbloom, 3.0);

  // Lunar/Estelar: ignora DEF, usa 6*EM/(EM+2000), CRIT y 3x talento directo
  const ls = RotationEngine.calcLunarStellarDamage({
    reactionType: 'stellar_conduct',
    charLevel: 90,
    scalingStat: 2000,
    talentPct: 2.0,
    isDirectTalent: true,
    em: 400,
    reactionBonusPct: 0,
    critRate: 0.5,
    critDmg: 1.0,
    baseResPct: 10,
    resShredPct: 0
  });
  assert.equal(ls.defMult, 1.0, 'Lunar/Estelar ignora DEF');
  approx(ls.emBonus, (6 * 400) / 2400, 1e-9, 'Curva EM Lunar/Estelar 6*EM/(EM+2000)');
  approx(ls.nonCrit, 2000 * 2.0 * (1 + ls.emBonus) * 0.9 * 3.0, 1e-6, 'Lunar/Estelar talento directo 3x');
  approx(ls.avg, ls.nonCrit * 1.5, 1e-6, 'Lunar/Estelar promedio CRIT');

  const lsContrib = RotationEngine.calcLunarStellarDamage({
    reactionType: 'lunar_charged',
    contributorDamages: [10000, 6000, 1200, 1200]
  });
  approx(lsContrib.avg, 10000 + 3000 + 100 + 100, 1e-6, 'Combinación contribuyentes [1, 1/2, 1/12, 1/12]');

  // Ping y ER%
  const baseSim = RotationEngine.simulateRotation({
    ...RotationEngine.ROTATION_PRESETS.anastasya_cryo,
    stats: RotationEngine.ROTATION_PRESETS.anastasya_cryo.setupA,
    pingMs: 30
  });
  const highPingSim = RotationEngine.simulateRotation({
    ...RotationEngine.ROTATION_PRESETS.anastasya_cryo,
    stats: RotationEngine.ROTATION_PRESETS.anastasya_cryo.setupA,
    pingMs: 200
  });
  approx(highPingSim.totalDurationSec - baseSim.totalDurationSec, 6 * 0.17, 1e-9, 'Penalización exacta de ping (6 swaps * 170ms)');
  assert.ok(highPingSim.effectiveDps < baseSim.effectiveDps, 'Ping alto reduce DPS efectivo');
  assert.ok(highPingSim.pingPenaltyPct > 0, 'pingPenaltyPct debe ser positivo a 200ms');

  const erRes = RotationEngine.calcEnergyRequirement({
    burstCost: 80,
    flatEnergy: 0,
    pingMs: 180,
    particles: [
      { type: 'same', onField: true, count: 4 },   // 12
      { type: 'same', onField: false, count: 2 },  // 3.6
      { type: 'clear', onField: true, count: 3 },  // 6
      { type: 'clear', onField: false, count: 2 }, // 2.4
      { type: 'diff', onField: true, count: 2 },   // 2
      { type: 'diff', onField: false, count: 5 }   // 3
    ]
  });
  approx(erRes.energyPer100Er, 29.0, 1e-9, 'Tabla de partículas 4-miembros (3/1.8, 2/1.2, 1/0.6)');
  approx(erRes.requiredErPct, (80 / 29) * 100, 1e-6, 'ER% requerido exacto');
  assert.equal(erRes.preFunnelWarning, true, 'Alerta de pre-funneling a ping >= 150ms');

  const cmp = RotationEngine.compareRotations(
    { ...RotationEngine.ROTATION_PRESETS.anastasya_cryo, label: 'A', stats: RotationEngine.ROTATION_PRESETS.anastasya_cryo.setupA },
    { ...RotationEngine.ROTATION_PRESETS.anastasya_cryo, label: 'B', stats: RotationEngine.ROTATION_PRESETS.anastasya_cryo.setupB }
  );
  assert.equal(cmp.winner, 'A');

  // === 5. Motor de equipos de 4 personajes (v2) ===
  const rawBuilds = fs.readFileSync(path.join(root, 'data_builds.js'), 'utf8');
  const bStart = rawBuilds.indexOf('[');
  const bEnd = rawBuilds.indexOf('\n];', bStart) + 2;
  const buildsList = JSON.parse(rawBuilds.slice(bStart, bEnd));
  const buildsById = Object.fromEntries(buildsList.map(b => [b.id, b]));

  const presetKeys = Object.keys(RotationEngine.TEAM_PRESETS);
  assert.ok(presetKeys.length >= 6, 'Deben existir al menos 6 TEAM_PRESETS');
  for (const key of presetKeys) {
    const preset = RotationEngine.TEAM_PRESETS[key];
    assert.equal(preset.memberIds.length, 4, `Preset ${key} debe tener 4 integrantes`);
    for (const id of preset.memberIds) {
      assert.ok(buildsById[id], `Preset ${key} referencia id inexistente en data_builds.js: ${id}`);
    }
  }

  const mavuikaMembers = RotationEngine.TEAM_PRESETS.mavuika_melt.memberIds.map(id =>
    RotationEngine.estimateCharacterStatsFromBuild(buildsById[id], 'kqm')
  );
  const resonances = RotationEngine.detectElementalResonances(mavuikaMembers);
  assert.ok(resonances.some(r => r.id === 'pyro'), 'Mavuika + Bennett debe activar Fervor Pyro');
  const rxInfo = RotationEngine.detectTeamReactions(mavuikaMembers);
  assert.ok(rxInfo.list.some(r => r.id === 'melt_rev'), 'Mavuika + Citlali debe detectar Derretido');

  const anasMembers = RotationEngine.TEAM_PRESETS.anastasya_stellar.memberIds.map(id =>
    RotationEngine.estimateCharacterStatsFromBuild(buildsById[id], 'kqm')
  );
  const anasActions = RotationEngine.buildDefaultTeamActions(anasMembers);
  assert.ok(anasActions.length >= 4, 'buildDefaultTeamActions debe crear pasos para los 4 PJ');

  const teamSim30 = RotationEngine.simulateTeamRotation({
    name: 'Anastasia Estelar',
    members: anasMembers,
    actions: anasActions,
    pingMs: 30
  });
  const teamSim220 = RotationEngine.simulateTeamRotation({
    name: 'Anastasia Estelar',
    members: anasMembers,
    actions: anasActions,
    pingMs: 220
  });
  assert.equal(teamSim30.perCharacter.length, 4, 'simulateTeamRotation debe devolver 4 personajes');
  assert.ok(teamSim30.teamDps > 0, 'teamDps debe ser > 0');
  const shareSum = teamSim30.perCharacter.reduce((s, c) => s + c.sharePct, 0);
  approx(shareSum, 100.0, 0.01, 'La suma de sharePct del equipo debe ser 100%');
  assert.ok(teamSim220.teamDps < teamSim30.teamDps, 'Ping alto debe reducir el DPS del equipo');
  assert.ok(['S', 'A', 'B', 'C'].includes(teamSim30.diagnosis.grade), 'diagnosis.grade debe ser S/A/B/C');

  const mavuikaR1 = RotationEngine.simulateTeamRotation({
    name: 'Mavuika R1',
    members: RotationEngine.TEAM_PRESETS.mavuika_melt.memberIds.map(id =>
      RotationEngine.estimateCharacterStatsFromBuild(buildsById[id], 'r1')
    ),
    pingMs: 60
  });
  const mavuikaF2p = RotationEngine.simulateTeamRotation({
    name: 'Mavuika F2P',
    members: RotationEngine.TEAM_PRESETS.mavuika_melt.memberIds.map(id =>
      RotationEngine.estimateCharacterStatsFromBuild(buildsById[id], 'f2p')
    ),
    pingMs: 60
  });
  const teamCmp = RotationEngine.compareTeamRotations(mavuikaF2p, mavuikaR1);
  assert.equal(teamCmp.winner, 'B', 'Inversión Firma R1 debe superar a F2P 4★');
  assert.ok(teamCmp.deltaDpsPct > 10, 'R1 debe mejorar claramente sobre F2P');

  // === 6. Rotaciones v3: Constelaciones, Talentos + C3/C5, R1-R5, 2p+2p y calibración Mavuika C2R1 ===
  const mavPreset = RotationEngine.TEAM_PRESETS.mavuika_melt_kazuha;
  assert.ok(mavPreset, 'Debe existir preset mavuika_melt_kazuha');
  const mavC2Members = mavPreset.memberIds.map((id, i) => ({
    ...RotationEngine.estimateCharacterStatsFromBuild(buildsById[id], 'kqm'),
    ...mavPreset.overrides[i],
    talents: { ...mavPreset.overrides[i].talents }
  }));
  const mavC2Sim = RotationEngine.simulateTeamRotation({
    name: mavPreset.name,
    members: mavC2Members,
    actions: mavPreset.actions,
    pingMs: 80
  });
  assert.ok(
    mavC2Sim.teamDps >= 140000 && mavC2Sim.teamDps <= 240000,
    `Mavuika C2R1 + Citlali C0R1 + Kazuha C0R1 + Bennett C6 debe estar en [140k, 240k] DPS (recibido: ${Math.round(mavC2Sim.teamDps)})`
  );
  assert.ok(mavC2Sim.timelineSteps.some(s => s.inputType === 'e_tap'), 'La rotación debe incluir e_tap');
  assert.ok(mavC2Sim.timelineSteps.some(s => s.inputType === 'e_hold_release'), 'La rotación debe incluir e_hold_release');

  // Constelación C2 > C0 (Mavuika) y C6 > C0 (Bennett en Pyro)
  const mavC0Members = mavC2Members.map((m, i) => i === 0 ? { ...m, constellation: 0 } : m);
  const mavC0Sim = RotationEngine.simulateTeamRotation({ members: mavC0Members, actions: mavPreset.actions, pingMs: 80 });
  assert.ok(mavC2Sim.teamDps > mavC0Sim.teamDps * 1.3, 'Mavuika C2 debe superar ampliamente a C0');

  const benC0Members = mavC2Members.map((m, i) => i === 3 ? { ...m, constellation: 0 } : m);
  const benC0Sim = RotationEngine.simulateTeamRotation({ members: benC0Members, actions: mavPreset.actions, pingMs: 80 });
  assert.ok(mavC2Sim.teamDps > benC0Sim.teamDps, 'Bennett C6 debe superar a Bennett C0 en equipo Pyro');

  // Boost C3/C5 de Bennett (C6: E+3, Q+3 -> Q10 efectivo Q13)
  const benTal = RotationEngine.getEffectiveTalents(mavC2Members[3]);
  assert.equal(benTal.effective.e, 12, 'Bennett C6 con E9 debe tener E efectivo 12');
  assert.equal(benTal.effective.q, 13, 'Bennett C6 con Q10 debe tener Q efectivo 13');

  // Talentos 10/10/10 > 6/6/6
  const mavLowTalMembers = mavC2Members.map((m, i) => i === 0 ? { ...m, talents: { na: 6, e: 6, q: 6 } } : m);
  const mavLowTalSim = RotationEngine.simulateTeamRotation({ members: mavLowTalMembers, actions: mavPreset.actions, pingMs: 80 });
  assert.ok(mavC2Sim.teamDps > mavLowTalSim.teamDps * 1.2, 'Talentos 10/10/10 deben superar a 6/6/6');

  // Refinamiento R5 > R1
  const mavR5Members = mavC2Members.map((m, i) => i === 0 ? { ...m, weaponRefinement: 5 } : m);
  const mavR5Sim = RotationEngine.simulateTeamRotation({ members: mavR5Members, actions: mavPreset.actions, pingMs: 80 });
  assert.ok(mavR5Sim.teamDps > mavC2Sim.teamDps, 'Mil Soles Abrasadores R5 debe superar a R1');

  // Artefactos 2p+2p vs 4p
  const bonus2p2p = RotationEngine.getArtifactBonuses('2p2p', 'Final del Gladiador', 'Bruja Carmesí en Llamas', 'Pyro');
  assert.equal(bonus2p2p.mode, '2p2p');
  assert.equal(bonus2p2p.personal.atkPct, 18);
  assert.equal(bonus2p2p.personal.dmgBonusPct, 15);
  assert.equal(bonus2p2p.teamRuleIds.length, 0, '2p+2p no debe activar buffs de equipo de 4p');

  // === 7. Aserciones estáticas de integración en index.html ===
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(html.includes('rotation_engine.js'), 'index.html debe cargar rotation_engine.js');
  const secWishesStart = html.indexOf('id="sec-wishes"');
  assert.ok(!html.includes('id="wishCalcSection"'), '#wishCalcSection debe haber sido eliminado');
  assert.ok(!html.includes('id="wishSavingsCalcCard"'), '#wishSavingsCalcCard debe haber sido eliminado');
  assert.ok(!html.includes('id="calcWeaponTargetMode"'), '#calcWeaponTargetMode debe haber sido eliminado');

  const secTheoryStart = html.indexOf('id="sec-theory"');
  const rotBtnPos = html.indexOf('id="btnTheorySubRotations"');
  const rotPanelPos = html.indexOf('id="theoryRotationsPanel"');
  assert.ok(rotBtnPos > secTheoryStart && rotBtnPos < secWishesStart, '#btnTheorySubRotations debe estar dentro de #sec-theory');
  assert.ok(rotPanelPos > secTheoryStart && rotPanelPos < secWishesStart, '#theoryRotationsPanel debe estar dentro de #sec-theory');
  for (const newId of ['rotPartyGrid', 'rotVisualFlow', 'rotDpsShareBar', 'rotTeamVerdictCard', 'rotAdvancedPanel', 'rotPresetPills', 'rotVisualPickerModal']) {
    assert.ok(html.includes(`id="${newId}"`), `index.html debe contener #${newId}`);
  }
  assert.ok(html.includes('styles.css?v=2.10.27'), 'index.html debe incluir styles.css?v=2.10.27 para invalidar caché');
  assert.ok(html.includes('rotation_engine.js?v=3.0.0'), 'index.html debe incluir rotation_engine.js?v=3.0.0 para invalidar caché');
  assert.ok(html.includes('app.js?v=2.12.0'), 'index.html debe incluir app.js?v=2.12.0 para invalidar caché');

  console.log('PASS: Paso 3 + Rotaciones v3 (C0-C6, talentos+C3/C5, R1-R5, 2p+2p, inputType, calibración Mavuika C2R1 ~170k DPS OK).');
}

runTests();
