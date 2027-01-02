const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');

function runPython(args) {
  const proc = spawnSync('python', args, {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, PYTHONIOENCODING: 'utf-8' }
  });
  if (proc.error) throw proc.error;
  return proc;
}

function hasSystemEmoji(text) {
  return /[\u{1F300}-\u{1FAFF}\u{2600}-\u{2604}\u{260E}\u{2611}\u{2614}-\u{2615}\u{2640}-\u{2653}\u{267F}\u{2693}\u{26A1}\u{26AA}-\u{26AB}\u{26BD}-\u{26BE}\u{26C4}-\u{26C5}\u{26CE}\u{26D4}\u{26EA}\u{26F2}-\u{26F3}\u{26F5}\u{26FA}\u{26FD}\u{2702}\u{2705}\u{2708}-\u{270D}\u{270F}\u{2712}\u{2714}\u{2716}\u{2728}\u{274C}\u{274E}\u{2753}-\u{2755}\u{2757}\u{2764}\u{2795}-\u{2797}\u{27B0}\u{27BF}\u{2B50}\u{2B55}]/u.test(String(text || ''));
}

function collectStrings(value, out = []) {
  if (typeof value === 'string') {
    out.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out);
  } else if (value && typeof value === 'object') {
    for (const item of Object.values(value)) collectStrings(item, out);
  }
  return out;
}

function main() {
  // 1. Leer fecha propia de Silver Palace: max(RELEASE_DATE, max verifiedAt de SP_REDEEM_CODES)
  const spData = fs.readFileSync(path.join(root, 'silver-palace', 'sp_data.js'), 'utf8');
  const spDateMatch = spData.match(/RELEASE_DATE\s*:\s*["'](\d{4}-\d{2}-\d{2})["']/);
  assert.ok(spDateMatch, 'silver-palace/sp_data.js debe definir RELEASE_DATE');
  const spCandidates = [spDateMatch[1]];
  const spCodesBlock = spData.match(/SP_REDEEM_CODES\s*=\s*\[[\s\S]*?\];/);
  if (spCodesBlock) {
    for (const m of spCodesBlock[0].matchAll(/verifiedAt\s*:\s*["'](\d{4}-\d{2}-\d{2})["']/g)) {
      spCandidates.push(m[1]);
    }
  }
  const spExpectedDate = spCandidates.sort().at(-1);

  const dryRun = runPython(['scripts/patch_publish_pipeline.py', '--version', '7.3', '--dry-run', '--json']);
  assert.equal(dryRun.status, 0, `patch_publish_pipeline --dry-run falló: ${dryRun.stderr}`);
  const report = JSON.parse(dryRun.stdout);
  assert.equal(report.game, 'genshin', 'El pipeline debe declararse explícitamente para game=genshin');
  assert.equal(report.version, '7.3', 'La versión reportada debe ser 7.3');
  assert.equal(report.guides.count, 131, 'Deben contabilizarse 131 guías');
  assert.ok(report.patch_characters.includes('anastasya'), 'Debe incluir anastasya');
  assert.ok(report.patch_characters.includes('danica'), 'Debe incluir danica');
  assert.equal(report.sitemap.has_silver_palace, true, 'Debe detectar /silver-palace/ para sitemap');
  assert.equal(report.sitemap.silver_palace_date, spExpectedDate, 'sitemap debe preservar la fecha propia de Silver Palace (max RELEASE_DATE / verifiedAt)');
  assert.equal(report.carousels.length, 2, 'Debe planificar carruseles para anastasya y danica');

  // 2. Generar paquete de carrusel en carpeta temporal aislada y validar compatibilidad uploader.py
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'spirifly-carousel-test-'));
  try {
    const gen = runPython([
      'scripts/generate_tiktok_carousel.py',
      '--character', 'anastasya',
      '--version', '7.3',
      '--out-dir', tmpDir
    ]);
    assert.equal(gen.status, 0, `generate_tiktok_carousel falló: ${gen.stderr}`);
    const genRes = JSON.parse(gen.stdout);
    assert.equal(genRes.status, 'generated', 'Debe reportar status=generated');

    const mdPath = path.join(genRes.out_dir, '00_PUBLICACION_TIKTOK.md');
    const planPath = path.join(genRes.out_dir, 'carousel_plan.json');
    assert.ok(fs.existsSync(mdPath), 'Debe crearse 00_PUBLICACION_TIKTOK.md');
    assert.ok(fs.existsSync(planPath), 'Debe crearse carousel_plan.json');

    // Regex exacto de /home/seba/spirifly_tiktok/uploader.py
    const md = fs.readFileSync(mdPath, 'utf8');
    const match = md.match(/```(?:text)?\s*\r?\n([\s\S]*?)\r?\n```/);
    assert.ok(match, 'Debe existir un bloque ```text ... ``` compatible con uploader.py');
    const caption = match[1].trim();
    assert.ok(caption.length > 20, 'El caption no debe estar vacío');
    assert.ok(!caption.includes('spirifly.app'), 'El caption no debe contener spirifly.app');
    assert.ok(!caption.includes('Clave rápida'), 'El caption no debe usar frases plantilla como "Clave rápida"');
    assert.ok(!caption.includes('de la lámina'), 'El caption no debe usar frases plantilla como "de la lámina"');
    assert.ok(caption.includes('Anastasia'), 'El caption debe mencionar a Anastasia');
    assert.ok(caption.includes('7.3'), 'El caption debe mencionar la versión 7.3');
    assert.ok(caption.includes('Alba Argéntea'), 'El caption debe mencionar el arma principal (Alba Argéntea)');
    assert.ok(caption.includes('Advenimiento de una Época'), 'El caption debe mencionar el set principal');
    const tags = caption.match(/#[A-Za-z0-9_]+/g) || [];
    assert.equal(tags.length, 5, `El caption debe tener exactamente 5 hashtags (tiene ${tags.length}: ${tags.join(' ')})`);
    assert.equal(new Set(tags.map(t => t.toLowerCase())).size, 5, 'Los 5 hashtags deben ser únicos');

    assert.ok(md.includes('## 2. Primer comentario fijado'), 'Debe existir la sección del primer comentario fijado');
    const pinnedSection = md.split('## 2. Primer comentario fijado')[1] || '';
    assert.ok(pinnedSection.includes('spirifly.app/personajes/anastasya'), 'El primer comentario fijado debe enlazar a /personajes/anastasya');

    // Validar plan estructurado de 6 láminas y estándar visual
    const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));
    assert.equal(plan.slides.length, 6, 'El carrusel debe tener exactamente 6 láminas');
    assert.equal(plan.standard.width, 1080);
    assert.equal(plan.standard.height, 1920);
    assert.deepEqual(plan.standard.safe_top_px, [408, 435]);
    assert.deepEqual(plan.standard.safe_bottom_px, [1500, 1625]);
    for (let i = 0; i < 6; i++) {
      const expectedPrefix = String(i + 1).padStart(2, '0') + '_';
      assert.ok(plan.slides[i].filename.startsWith(expectedPrefix), `La lámina ${i + 1} debe iniciar con ${expectedPrefix}`);
      assert.ok(plan.slides[i].filename.endsWith('.png'), `La lámina ${i + 1} debe terminar en .png`);
      for (const str of collectStrings(plan.slides[i])) {
        assert.equal(hasSystemEmoji(str), false, `Texto de lámina ${i + 1} no debe contener emojis de sistema: ${str}`);
      }
    }

    // Re-ejecutar sin --overwrite no debe sobrescribir
    const sentinel = '\n<!-- SENTINEL -->\n';
    fs.appendFileSync(mdPath, sentinel, 'utf8');
    const rerun = runPython([
      'scripts/generate_tiktok_carousel.py',
      '--character', 'anastasya',
      '--version', '7.3',
      '--out-dir', tmpDir
    ]);
    assert.equal(rerun.status, 0, `Re-ejecución sin --overwrite falló: ${rerun.stderr}`);
    const rerunRes = JSON.parse(rerun.stdout);
    assert.equal(rerunRes.status, 'skipped_existing', 'Debe omitir carpeta existente sin --overwrite');
    assert.ok(fs.readFileSync(mdPath, 'utf8').includes('SENTINEL'), 'No debe sobrescribir el archivo existente');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  // 3. Coherencia actual del repositorio
  const charFiles = fs.readdirSync(path.join(root, 'personajes'))
    .filter(f => f.endsWith('.html') && f !== 'index.html');
  assert.equal(charFiles.length, 131, 'Deben existir 131 fichas en personajes/');

  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  assert.ok(
    sitemap.includes(`<url><loc>https://spirifly.app/silver-palace/</loc><lastmod>${spExpectedDate}</lastmod></url>`),
    `sitemap.xml debe conservar el lastmod propio de /silver-palace/ (${spExpectedDate})`
  );
  assert.ok(sitemap.includes('https://spirifly.app/personajes/anastasya'), 'sitemap.xml debe incluir anastasya');
  assert.ok(sitemap.includes('https://spirifly.app/personajes/danica'), 'sitemap.xml debe incluir danica');
  for (const file of charFiles) {
    const slug = file.replace(/\.html$/, '');
    assert.ok(sitemap.includes(`https://spirifly.app/personajes/${slug}`), `sitemap.xml debe incluir ${slug}`);
  }

  const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const personajesIndex = fs.readFileSync(path.join(root, 'personajes', 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('hasta la Versión 7.3'), 'index.html debe indicar Versión 7.3');
  assert.ok(indexHtml.includes('131 Guías y Builds del Meta 7.3'), 'index.html debe indicar 131 Guías y Builds del Meta 7.3');
  assert.ok(personajesIndex.includes('Versión 7.3'), 'personajes/index.html debe indicar Versión 7.3');
  assert.ok(personajesIndex.includes('"numberOfItems": 131'), 'personajes/index.html debe indicar 131 items en JSON-LD');

  // 4. Sin versiones ni fechas congeladas hardcodeadas en los scripts del pipeline
  for (const rel of [
    'scripts/generate_character_guides.py',
    'scripts/patch_index_seo.py',
    'scripts/update_sitemap.py',
    'scripts/patch_publish_pipeline.py'
  ]) {
    const src = fs.readFileSync(path.join(root, rel), 'utf8');
    assert.ok(!src.includes('7.2'), `${rel} no debe contener "7.2" hardcodeado`);
    assert.ok(!src.includes('2026-12-07'), `${rel} no debe contener "2026-12-07" hardcodeado`);
  }

  console.log('PASS: patch-content-pipeline (dry-run v7.3, carousel uploader.py compat, anti-overwrite, sitemap/SEO sync, no hardcoded v7.2/dates).');
}

main();
