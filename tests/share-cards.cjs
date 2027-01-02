const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const ShareCards = require('../assets/share-cards.js');
const RotationEngine = require('../rotation_engine.js');

// 1. i18n completo en los 5 idiomas
const REQUIRED_LANGS = ['es', 'en', 'pt', 'ja', 'ko'];
const REQUIRED_KEYS = [
  'rotBtn', 'farmBtn', 'rotTitle', 'rotKicker', 'rotShareText',
  'farmTitle', 'farmKicker', 'farmShareText', 'dpsLabel', 'totalDmgLabel',
  'durationLabel', 'pingLabel', 'resonancesLabel', 'timelineLabel',
  'vsBaselineLabel', 'erOk', 'erLow', 'resinTotalLabel', 'condensedLabel',
  'daysLabel', 'currentResinLabel', 'targetsLabel', 'prioritiesLabel',
  'runsLabel', 'emptyFarmTitle', 'emptyFarmSub', 'scopeAll', 'seal',
  'farmSeal', 'shareNativeBtn', 'copyLinkBtn', 'copiedLinkBtn',
  'copyBtn', 'copiedBtn', 'copyError', 'download', 'close', 'retryBtn', 'error'
];
for (const lang of REQUIRED_LANGS) {
  const dict = ShareCards.COPY[lang];
  assert.ok(dict, `Falta diccionario COPY.${lang}`);
  for (const k of REQUIRED_KEYS) {
    assert.ok(typeof dict[k] === 'string' && dict[k].length > 0, `Falta COPY.${lang}.${k}`);
  }
}

// 2. summarizeRotationCard con Anastasya Estelar y Mavuika C2R1 + baselineA
const rawBuilds = fs.readFileSync(path.join(root, 'data_builds.js'), 'utf8');
const bStart = rawBuilds.indexOf('[');
const bEnd = rawBuilds.indexOf('\n];', bStart) + 2;
const buildsById = Object.fromEntries(JSON.parse(rawBuilds.slice(bStart, bEnd)).map((b) => [b.id, b]));

const anasPreset = RotationEngine.TEAM_PRESETS.anastasya_stellar;
const anasMembers = anasPreset.memberIds.map((id) =>
  RotationEngine.estimateCharacterStatsFromBuild(buildsById[id], 'kqm')
);
anasMembers[0].weaponRefinement = 3;
const anasSim = RotationEngine.simulateTeamRotation({
  name: anasPreset.name,
  members: anasMembers,
  actions: RotationEngine.buildDefaultTeamActions(anasMembers),
  pingMs: 80
});
const anasSummary = ShareCards.summarizeRotationCard(anasSim, {
  presetKey: 'anastasya_stellar',
  investmentTier: 'kqm',
  pingMs: 80,
  baselineA: null,
  members: anasMembers
});
assert.equal(anasSummary.members.length, 4);
assert.equal(anasSummary.members[0].weaponRefinement, 3);
assert.ok(anasSummary.teamDps > 0);
assert.equal(anasSummary.baselineDeltaPct, null);
assert.ok(anasSummary.timeline.length > 0 && anasSummary.timeline.length <= 8);
assert.ok(Math.abs(anasSummary.members.reduce((s, m) => s + m.sharePct, 0) - 100) < 0.2);

const mavPreset = RotationEngine.TEAM_PRESETS.mavuika_melt_kazuha;
const mavMembers = mavPreset.memberIds.map((id, i) => ({
  ...RotationEngine.estimateCharacterStatsFromBuild(buildsById[id], 'r1'),
  ...mavPreset.overrides[i],
  talents: { ...mavPreset.overrides[i].talents }
}));
const mavSim = RotationEngine.simulateTeamRotation({
  name: mavPreset.name,
  members: mavMembers,
  actions: mavPreset.actions,
  pingMs: 60
});
const mavSummary = ShareCards.summarizeRotationCard(mavSim, {
  presetKey: 'mavuika_melt_kazuha',
  investmentTier: 'r1',
  pingMs: 60,
  baselineA: { teamDps: mavSim.teamDps * 0.8 },
  members: mavMembers
});
assert.equal(mavSummary.members.length, 4);
assert.ok(Math.abs(mavSummary.baselineDeltaPct - 25.0) < 0.2, `Delta esperado ~25%, recibido ${mavSummary.baselineDeltaPct}`);
assert.ok(['S', 'A', 'B', 'C'].includes(mavSummary.grade));

// 3. summarizeFarmingCard: formato real array de sections, filtro individual y caso vacío
const sampleFarming = {
  activeCharList: [
    { key: 'Anastasia', name: 'Anastasia', icon: 'https://example.com/a.png', isWeapon: false, active: true },
    { key: 'Dánica', name: 'Dánica', icon: 'https://example.com/d.png', isWeapon: false, active: true },
    { key: 'Pausado', name: 'Pausado', icon: '', isWeapon: false, active: false }
  ],
  totals: { totalResin: 1240, condResin: 21, days: 6.9 },
  sections: [
    {
      id: 'none', resinCost: 0,
      cards: [{ title: 'Enemigos Comunes', tag: 'Élite', cost: 0, runs: 0, resin: 0, totalDeficit: 18, items: [{ name: 'Insignia', deficit: 18 }] }]
    },
    {
      id: 'resin20', resinCost: 20,
      cards: [{ title: 'Dominio Talentos Snezhnaya', tag: 'Talentos', cost: 20, runs: 14, resin: 280, condResin: 7, totalDeficit: 42, items: [{ name: 'Guía Cryo', deficit: 42 }] }]
    },
    {
      id: 'resin40', resinCost: 40,
      cards: [{ title: 'Jefe Mundial 7.3', tag: 'Jefe', cost: 40, runs: 12, resin: 480, condResin: 0, totalDeficit: 46, items: [{ name: 'Núcleo Escarcha', deficit: 46 }] }]
    },
    {
      id: 'resin60', resinCost: 60,
      cards: [{ title: 'Jefe Semanal', tag: 'Semanal', cost: 60, runs: 8, resin: 480, condResin: 0, totalDeficit: 8, items: [{ name: 'Corona Estelar', deficit: 8 }] }]
    }
  ]
};

const farmAll = ShareCards.summarizeFarmingCard(sampleFarming, { currentResin: 185, selectedChar: 'all', dayLabel: 'Hoy (Miércoles)' });
assert.equal(farmAll.isEmpty, false);
assert.equal(farmAll.scopeLabel, null);
assert.equal(farmAll.targets.length, 2, 'Personajes pausados no deben incluirse');
assert.equal(farmAll.craftableCondensed, 3);
assert.equal(farmAll.totalResin, 1240);
assert.equal(farmAll.topSources.length, 4);
assert.equal(farmAll.topSources[0].resin, 480, 'Debe ordenar por mayor resina primero');

const farmSingle = ShareCards.summarizeFarmingCard(sampleFarming, { currentResin: 240, selectedChar: 'Anastasia' });
assert.equal(farmSingle.scopeLabel, 'Anastasia');
assert.equal(farmSingle.targets.length, 1);
assert.equal(farmSingle.currentResin, 200, 'Debe acotar currentResin a 200');

const farmEmpty = ShareCards.summarizeFarmingCard(
  { activeCharList: [], totals: { totalResin: 0, condResin: 0, days: 0 }, sections: [] },
  { currentResin: 100, selectedChar: 'all' }
);
assert.equal(farmEmpty.isEmpty, true);
assert.equal(farmEmpty.topSources.length, 0);

// 4. Integración estática en index.html, app.js y seguridad de share-cards.js
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.ok(html.includes('assets/share-cards.js?v=1.0.0'), 'index.html debe cargar assets/share-cards.js');
assert.ok(html.includes('id="btnRotShareCard"'), 'index.html debe contener #btnRotShareCard');
assert.ok(html.includes('id="btnFarmingShareCard"'), 'index.html debe contener #btnFarmingShareCard');

const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
assert.ok(app.includes('SpiriflyShareCards.openRotationCard'), 'app.js debe invocar openRotationCard');
assert.ok(app.includes('SpiriflyShareCards.openFarmingCard'), 'app.js debe invocar openFarmingCard');
assert.ok(!app.includes('m.weaponRefine '), 'app.js no debe contener el typo weaponRefine');
assert.ok(!app.includes('member.weaponRefine '), 'app.js no debe contener el typo member.weaponRefine');
assert.ok(app.includes('m.weaponRefinement'), 'app.js debe serializar weaponRefinement');

const src = fs.readFileSync(path.join(root, 'assets', 'share-cards.js'), 'utf8');
assert.ok(src.includes('navigator.share'), 'share-cards.js debe soportar Web Share API nativa');
assert.ok(src.includes('ClipboardItem'), 'share-cards.js debe soportar copia de imagen');
assert.ok(src.includes('SecurityError'), 'share-cards.js debe contemplar fallback CORS ante SecurityError');
assert.ok(!src.includes('alert('), 'share-cards.js no debe usar alert() nativo');
assert.ok(src.includes('e.target === dialog'), 'share-cards.js debe cerrar el dialog al hacer clic en el backdrop');
assert.ok(src.includes('btnRetryShareCard'), 'share-cards.js debe ofrecer botón Reintentar ante error');
assert.ok(src.includes('aria-busy'), 'share-cards.js debe marcar aria-busy durante el render del PNG');
assert.ok(src.includes('copyLinkBtn.textContent = t.copyError'), 'share-cards.js debe mostrar error visible si falla copiar enlace');

// Validar localización de diagnósticos en RotationEngine (UX-P2-11)
const mavSimEn = RotationEngine.simulateTeamRotation({
  name: mavPreset.name,
  members: mavMembers,
  actions: mavPreset.actions,
  pingMs: 60,
  lang: 'en'
});
assert.ok(mavSimEn.diagnosis.headline && !/Equipo|Abismo|funcional/.test(mavSimEn.diagnosis.headline), 'RotationEngine diagnosis EN debe estar localizado');
const mavSimKo = RotationEngine.simulateTeamRotation({
  name: mavPreset.name,
  members: mavMembers,
  actions: mavPreset.actions,
  pingMs: 60,
  lang: 'ko'
});
assert.ok(/[가-힣]/.test(mavSimKo.diagnosis.headline), 'RotationEngine diagnosis KO debe estar localizado');
assert.ok(mavSimEn.buffWindows.every((b) => b.label.includes('(Aprox.)')), 'buffWindows debe preservar (Aprox.)');

console.log('PASS: share-cards (5 idiomas, extractores Rotación/Farmeo, CORS fallback, Web Share API, Fase C UX y RotationEngine i18n).');
