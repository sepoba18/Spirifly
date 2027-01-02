const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const { webcrypto } = require("node:crypto");

const root = path.resolve(__dirname, "..");

async function run() {
  // 1. Validar sp_data.js y sp_items_data.js
  const spData = require(path.join(root, "silver-palace", "sp_data.js"));
  const spItems = require(path.join(root, "silver-palace", "sp_items_data.js"));
  assert.equal(spData.SP_CONSTANTS.CRYSTALS_PER_PULL, 160);
  assert.equal(spData.SP_CONSTANTS.VITALITY_MAX, 240);
  assert.equal(Object.keys(spData.SP_ELEMENTS).length, 7, "Deben existir los 7 atributos Reactor");
  assert.equal(Object.keys(spData.SP_IDENTITIES).length, 6, "Deben existir las 6 identidades");
  assert.equal(Object.keys(spData.SP_ROLES).length, 4, "Deben existir los 4 roles");
  assert.ok(spData.SP_CHARACTERS.length >= 20, "Debe incluir el roster base de lanzamiento");
  assert.ok(spItems.motives.length >= 60, "Debe incluir el catálogo de Motives con icono");
  assert.ok(spItems.implements.length >= 16, "Debe incluir los sets de Implements con icono");
  assert.ok(spItems.epiphanies.length >= 25, "Debe incluir las Epiphanies con icono");
  assert.ok(spItems.catalysts.length >= 20, "Debe incluir los Catalysts con icono");
  for (const listName of ["motives", "implements", "epiphanies", "catalysts"]) {
    const seenNames = new Set();
    const seenIcons = new Set();
    for (const item of spItems[listName]) {
      assert.ok(!seenNames.has(item.name), `Nombre duplicado en ${listName}: ${item.name}`);
      seenNames.add(item.name);
      assert.ok(item.icon, `Falta icono en ${listName}: ${item.name}`);
      assert.ok(!seenIcons.has(item.icon), `Icono duplicado en ${listName}: ${item.name} (${item.icon})`);
      seenIcons.add(item.icon);
      assert.ok(item.description && item.description.length > 0, `Falta descripción en ${listName}: ${item.name}`);
      assert.ok(item.descriptionEs && item.descriptionEs.length > 0, `Falta descripción ES en ${listName}: ${item.name}`);
      assert.ok(item.descriptionEn && item.descriptionEn.length > 0, `Falta descripción EN en ${listName}: ${item.name}`);
      assert.ok(!/[áéíóúñ¿¡]/i.test(item.descriptionEn), `Texto en español dentro de descriptionEn (${item.name})`);
      assert.ok(!/\b1 stacks\b/i.test(item.descriptionEn), `Grammar typo "1 stacks" en ${item.name}`);
    }
  }

  for (const el of Object.values(spData.SP_ELEMENTS)) assert.ok(el.icon, `Falta icono en elemento ${el.id}`);
  for (const idObj of Object.values(spData.SP_IDENTITIES)) assert.ok(idObj.icon, `Falta icono en identidad ${idObj.id}`);
  for (const role of Object.values(spData.SP_ROLES)) assert.ok(role.icon, `Falta icono en rol ${role.id}`);

  const seenIds = new Set();
  const validCharIds = new Set(spData.SP_CHARACTERS.map(c => c.id));
  for (const ch of spData.SP_CHARACTERS) {
    assert.ok(!seenIds.has(ch.id), `ID duplicado: ${ch.id}`);
    seenIds.add(ch.id);
    assert.ok(ch.image, `Falta imagen en ${ch.name}`);
    assert.ok(spData.SP_ELEMENTS[ch.element], `Elemento inválido en ${ch.name}: ${ch.element}`);
    assert.ok(spData.SP_IDENTITIES[ch.identity], `Identidad inválida en ${ch.name}: ${ch.identity}`);
    assert.ok(spData.SP_ROLES[ch.role], `Rol inválido en ${ch.name}: ${ch.role}`);
    assert.ok(ch.build && ch.build.motiveBis && ch.build.implements && ch.build.epiphany, `Build incompleta en ${ch.name}`);
    if (ch.id !== "bunsen") {
      for (const field of ["motiveBis", "motiveAlt"]) {
        const matchedMotives = spItems.motives.filter(m => ch.build[field].toLowerCase().includes(m.name.toLowerCase()));
        assert.ok(matchedMotives.length >= 1, `Motive no encontrado en catálogo para ${ch.name} (${field}): ${ch.build[field]}`);
        for (const m of matchedMotives) {
          assert.equal(m.identity, ch.identity, `Contradicción de Identidad en ${ch.name} (${ch.identity}): ${m.name} es ${m.identity}`);
        }
      }
      for (const [cat, field] of [["implements", "implements"], ["epiphanies", "epiphany"], ["catalysts", "catalysts"]]) {
        const matches = spItems[cat].filter(it => ch.build[field].toLowerCase().includes(it.name.toLowerCase()));
        assert.ok(matches.length >= 1, `Ítem ${cat} no encontrado en catálogo para ${ch.name} (${field}): ${ch.build[field]}`);
      }
    }
    assert.ok(Array.isArray(ch.build.teams) && ch.build.teams.length >= 1, `Faltan equipos recomendados en ${ch.name}`);
    for (const team of ch.build.teams) {
      assert.ok(team.label && Array.isArray(team.members) && team.members.length === 4, `Equipo inválido en ${ch.name}`);
      for (const memberId of team.members) {
        assert.ok(validCharIds.has(memberId), `Miembro de equipo desconocido en ${ch.name}: ${memberId}`);
      }
    }
  }

  assert.ok(Array.isArray(spData.SP_META_TEAMS) && spData.SP_META_TEAMS.length >= 5, "Debe incluir equipos meta 1.0");
  for (const team of spData.SP_META_TEAMS) {
    assert.ok(team.nameEs && team.nameEn && team.descEs && team.descEn, `Falta texto ES/EN en equipo ${team.id}`);
    assert.equal(team.members.length, 4, `El equipo ${team.id} debe tener 4 personajes`);
    for (const memberId of team.members) {
      assert.ok(validCharIds.has(memberId), `Miembro inválido en SP_META_TEAMS (${team.id}): ${memberId}`);
    }
  }

  // 2. Validar sp_sync.js (cálculos, aislamiento localStorage y Google Drive)
  const store = new Map();
  const mockStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: k => store.delete(k)
  };
  const driveFiles = new Map();
  const mockFetch = async (url, opts = {}) => {
    if (opts.method === "POST" || opts.method === "PATCH") {
      const boundary = opts.headers["Content-Type"].split("boundary=")[1];
      const sections = opts.body.split("--" + boundary).filter(s => s.includes("Content-Type:"));
      const meta = JSON.parse(sections[0].split("\r\n\r\n")[1].trim());
      const payload = JSON.parse(sections[1].split("\r\n\r\n")[1].trim());
      driveFiles.set(meta.name, { id: "sp_file_1", name: meta.name, payload, version: "1" });
      return new Response(JSON.stringify({ id: "sp_file_1" }));
    }
    if (url.includes("spaces=appDataFolder")) {
      const entry = driveFiles.get("spirifly_silver_palace_backup.json");
      return new Response(JSON.stringify({ files: entry ? [{ id: entry.id, name: entry.name, version: entry.version }] : [] }));
    }
    if (url.includes("alt=media")) {
      const entry = driveFiles.get("spirifly_silver_palace_backup.json");
      return new Response(JSON.stringify(entry ? entry.payload : null));
    }
    return new Response("{}");
  };

  const ctx = {
    console,
    localStorage: mockStorage,
    crypto: webcrypto,
    TextEncoder,
    fetch: mockFetch,
    setTimeout,
    clearTimeout
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(root, "assets", "spirifly_core.js"), "utf8"), ctx);
  vm.runInContext(fs.readFileSync(path.join(root, "silver-palace", "sp_sync.js"), "utf8"), ctx);
  const { SP_SYNC, SpiriflyCore } = ctx;

  assert.equal(SP_SYNC.GAME_ID, "silver_palace");
  assert.ok(SpiriflyCore.getGameAdapter("silver_palace"), "Debe registrar el adaptador silver_palace en SpiriflyCore");
  assert.equal(SP_SYNC.DRIVE_CONFIG.fileName, "spirifly_silver_palace_backup.json");
  const budget = SP_SYNC.computePullBudget({ reactorCrystals: 3300, repertoirePasses: 5, deductionShots: 2 });
  assert.equal(budget.pullsFromCrystals, 20);
  assert.equal(budget.remainderCrystals, 100);
  assert.equal(budget.crystalsForNextPull, 60);
  assert.equal(budget.repertoireTotalPulls, 25);
  assert.equal(budget.monologueTotalPulls, 22);

  const rep5050 = SP_SYNC.computePitySummary({ pity: 35, guaranteed: false }, "repertoire");
  assert.equal(rep5050.toNext5Star, 45);
  assert.equal(rep5050.toGuaranteedFeatured, 65);

  const repGuar = SP_SYNC.computePitySummary({ pity: 35, guaranteed: true }, "repertoire");
  assert.equal(repGuar.toNext5Star, 45);
  assert.equal(repGuar.toGuaranteedFeatured, 45);

  const mono = SP_SYNC.computePitySummary({ pity: 50, guaranteed: false }, "monologue");
  assert.equal(mono.toNext5Star, 30);
  assert.equal(mono.toGuaranteedFeatured, 30);

  // Guardado local y respaldo en Google Drive aislado (sesión compartida desde Genshin)
  mockStorage.setItem("gdrive_access_token", "token_ok");
  mockStorage.setItem("gdrive_token_timestamp", String(Date.now()));
  mockStorage.setItem("teyvat_drive_linked", "true");
  mockStorage.setItem("teyvat_drive_email", "usuario@test.com");
  assert.equal(SP_SYNC.SPDriveSync.isLinked(), true, "Debe detectar sesión vinculada desde Genshin");
  assert.equal(SP_SYNC.SPDriveSync.getEmail(), "usuario@test.com", "Debe leer el correo compartido desde Genshin");
  const s0 = SP_SYNC.createDefaultState();
  assert.equal(s0.game_id, "silver_palace");
  assert.equal(s0.game, "silver-palace");
  s0.resources.reactorCrystals = 1600;
  s0.banners.repertoire.pity = 42;
  s0.ownedCharacters = ["detective", "cinderella", "cinderella", "  "];
  s0.favoriteCharacters = ["cinderella", "tinsley"];
  s0.buildChecks = { cinderella: { motive: true, implements: true, epiphany: false, catalysts: false } };
  SP_SYNC.saveState(s0);
  const reloaded = SP_SYNC.loadState();
  assert.deepEqual(Array.from(reloaded.ownedCharacters), ["detective", "cinderella"], "Debe deduplicar y sanitizar ownedCharacters");
  assert.deepEqual(Array.from(reloaded.favoriteCharacters), ["cinderella", "tinsley"]);
  assert.equal(reloaded.buildChecks.cinderella.motive, true);
  assert.equal(reloaded.buildChecks.cinderella.implements, true);
  assert.equal(reloaded.buildChecks.cinderella.epiphany, false);
  assert.ok(store.has("spirifly_sp_state_v1"));
  assert.ok(!store.has("main-inventory"), "No debe tocar almacenamiento de Genshin");

  await SP_SYNC.SPDriveSync.syncWithDrive(true);
  assert.ok(driveFiles.has("spirifly_silver_palace_backup.json"));
  assert.ok(!driveFiles.has("spirifly_genshin_backup.json"), "No debe escribir en el archivo de Genshin");
  assert.equal(driveFiles.get("spirifly_silver_palace_backup.json").payload.banners.repertoire.pity, 42);
  assert.deepEqual(Array.from(driveFiles.get("spirifly_silver_palace_backup.json").payload.ownedCharacters), ["detective", "cinderella"]);
  assert.deepEqual(Array.from(driveFiles.get("spirifly_silver_palace_backup.json").payload.favoriteCharacters), ["cinderella", "tinsley"]);
  assert.equal(driveFiles.get("spirifly_silver_palace_backup.json").payload.buildChecks.cinderella.motive, true);

  // 3. Validar HTML/SEO de silver-palace/index.html
  const html = fs.readFileSync(path.join(root, "silver-palace", "index.html"), "utf8");
  assert.ok(!/sin\s+rng/i.test(html), "index.html no debe contener copy 'sin RNG'");
  assert.ok(!html.includes('id="panel-planner"') && !html.includes('id="panel-wishes"'), "Planificador y Deseos deben quedar fuera por ahora");
  assert.match(html, /<html lang="es">/i);
  assert.ok(html.includes('rel="canonical" href="https://spirifly.app/silver-palace/"'));
  assert.ok(html.includes('src="../assets/privacy.js?v=3"'));
  assert.ok(html.includes('src="../assets/spirifly_core.js?v=1.1.1"'), "Debe cargar el núcleo compartido spirifly_core.js");
  assert.ok(html.includes('id="spArtLightbox"'), "Debe incluir el lightbox de arte completo");
  assert.ok(html.includes('id="chkSpAutoResolve"'), "Debe incluir el toggle de auto-resolución de Drive");
  assert.ok(html.includes('https://accounts.google.com/gsi/client'));
  const localHtmlLinks = [...html.matchAll(/href=["']([^"']+\.html(?:[?#][^"']*)?)["']/gi)]
    .map(m => m[1])
    .filter(href => !href.startsWith("http://") && !href.startsWith("https://"));
  assert.equal(localHtmlLinks.length, 0, "No debe contener enlaces internos .html");
  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  assert.ok(ldMatch, "Debe incluir JSON-LD");
  JSON.parse(ldMatch[1]);
  assert.ok(html.includes('id="panel-tools"'), "Debe incluir pestaña Equipos y Diario (panel-tools)");
  assert.ok(html.includes('rel="manifest" href="/manifest.webmanifest"'), "Debe enlazar manifest.webmanifest");

  // 4. Validar manifest.webmanifest y las 20 guías SEO de Silver Palace
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"));
  assert.equal(manifest.short_name, "Spirifly");
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
  const spGuidesDir = path.join(root, "silver-palace", "personajes");
  assert.ok(fs.existsSync(path.join(spGuidesDir, "index.html")), "Debe existir silver-palace/personajes/index.html");
  for (const ch of spData.SP_CHARACTERS.filter(c => c.id !== "bunsen")) {
    const slug = ch.id.replace(/_/g, "-");
    const guideFile = path.join(spGuidesDir, `${slug}.html`);
    assert.ok(fs.existsSync(guideFile), `Falta guía SEO para ${ch.name}: ${slug}.html`);
    const gHtml = fs.readFileSync(guideFile, "utf8");
    assert.ok(gHtml.includes(`rel="canonical" href="https://spirifly.app/silver-palace/personajes/${slug}"`), `Canonical inválido en ${slug}.html`);
    const gLd = gHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    assert.ok(gLd, `Falta JSON-LD en ${slug}.html`);
    JSON.parse(gLd[1]);
    const gLocalLinks = [...gHtml.matchAll(/href=["']([^"']+\.html(?:[?#][^"']*)?)["']/gi)]
      .map(m => m[1])
      .filter(href => !href.startsWith("http://") && !href.startsWith("https://"));
    assert.equal(gLocalLinks.length, 0, `Enlace interno .html encontrado en ${slug}.html: ${gLocalLinks.join(",")}`);

    const enFile = path.join(root, "silver-palace", "en", "characters", `${slug}.html`);
    assert.ok(fs.existsSync(enFile), `Falta guía SEO EN para ${ch.name}: ${slug}.html`);
    const enHtml = fs.readFileSync(enFile, "utf8");
    assert.ok(enHtml.includes(`rel="canonical" href="https://spirifly.app/silver-palace/en/characters/${slug}"`), `Canonical EN inválido en ${slug}.html`);
    assert.ok(enHtml.includes(`hreflang="es" href="https://spirifly.app/silver-palace/personajes/${slug}"`), `Falta hreflang ES en guía EN ${slug}.html`);
    assert.ok(enHtml.includes(`og:image" content="https://spirifly.app/silver-palace/assets/og/chars/${slug}.webp"`), `Falta OG 1200x630 en guía EN ${slug}.html`);
  }

  // 5. Validar regeneración de Vitalidad y customTeams en SP_SYNC
  const regen = SP_SYNC.computeRegeneratedVitality({ val: 100, updated: 1000000 }, 1000000 + 10 * 6 * 60 * 1000);
  assert.equal(regen.current, 110, "Debe regenerar 10 puntos en 60 minutos");
  assert.equal(regen.isFull, false);
  const fullRegen = SP_SYNC.computeRegeneratedVitality({ val: 235, updated: 1000000 }, 1000000 + 60 * 60 * 1000);
  assert.equal(fullRegen.current, 240, "No debe superar 240");
  assert.equal(fullRegen.isFull, true);

  const sTeams = SP_SYNC.sanitizeState({
    ...s0,
    customTeams: [{ id: "t1", name: "Mi Equipo", members: ["cinderella", "tinsley"] }],
    claimedCodes: ["Shibuya", "Shibuya", "SP777", "  "]
  });
  assert.equal(sTeams.customTeams.length, 1);
  assert.equal(sTeams.customTeams[0].members.length, 4);
  assert.equal(sTeams.customTeams[0].members[0], "cinderella");
  assert.deepEqual(Array.from(sTeams.claimedCodes), ["Shibuya", "SP777"], "Debe deduplicar y sanitizar claimedCodes");

  // 6. Validar SP_REDEEM_CODES, SP_REDEEM_STEPS y computePullProbability
  assert.ok(Array.isArray(spData.SP_REDEEM_CODES) && spData.SP_REDEEM_CODES.length >= 6, "Debe incluir códigos de canje");
  const activeCodes = spData.SP_REDEEM_CODES.filter(c => c.status === "active");
  assert.ok(activeCodes.length >= 5, "Deben existir al menos 5 códigos activos");
  for (const c of activeCodes) {
    assert.ok(c.code && c.rewardsEs && c.rewardsEn, `Código incompleto: ${c.code}`);
    assert.ok(!/[áéíóúñ¿¡]/i.test(c.rewardsEn), `Texto en español dentro de rewardsEn (${c.code})`);
  }
  assert.ok(spData.SP_REDEEM_STEPS && Array.isArray(spData.SP_REDEEM_STEPS.es) && spData.SP_REDEEM_STEPS.es.length === 4);
  assert.ok(spData.SP_REDEEM_STEPS && Array.isArray(spData.SP_REDEEM_STEPS.en) && spData.SP_REDEEM_STEPS.en.length === 4);

  assert.ok(html.includes('id="panel-gacha"'), "Debe incluir pestaña Códigos y Tiradas (panel-gacha)");
  assert.ok(html.includes('data-tab="gacha"'), "Debe incluir botón de navegación data-tab=gacha");

  const prob0 = SP_SYNC.computePullProbability({ pity: 10, guaranteed: false }, 0, "repertoire");
  assert.equal(prob0.probabilityPct, 0);
  assert.equal(prob0.canGuarantee, false);
  const probGuar = SP_SYNC.computePullProbability({ pity: 20, guaranteed: true }, 60, "repertoire");
  assert.equal(probGuar.probabilityPct, 100);
  assert.equal(probGuar.canGuarantee, true);
  assert.equal(probGuar.deficitPulls, 0);
  const probMid = SP_SYNC.computePullProbability({ pity: 66, guaranteed: false }, 15, "repertoire");
  assert.equal(probMid.inSoftPity, true);
  assert.ok(probMid.probabilityPct > 0 && probMid.probabilityPct < 100, `Prob intermedia inválida: ${probMid.probabilityPct}`);

  // 7. Validar BANNERS EN, hreflang, logo webp, modal de confirmación, no-doble-render y CSS a11y/móvil
  for (const bKey of ["repertoire", "monologue", "standard"]) {
    const bMeta = spData.SP_CONSTANTS.BANNERS[bKey];
    assert.ok(bMeta, `Falta banner ${bKey} en SP_CONSTANTS.BANNERS`);
    for (const field of ["nameEn", "featuredCurrentEn", "noteEn"]) {
      assert.ok(bMeta[field] && bMeta[field].trim().length > 0, `Falta ${field} en banner ${bKey}`);
      assert.ok(!/[áéíóúñ¿¡]/i.test(bMeta[field]), `Texto en español dentro de ${field} (${bKey}): ${bMeta[field]}`);
    }
  }

  assert.ok(html.includes('rel="alternate" hreflang="es" href="https://spirifly.app/silver-palace/"'), "Falta hreflang=es en silver-palace/index.html");
  assert.ok(html.includes('rel="alternate" hreflang="x-default" href="https://spirifly.app/silver-palace/"'), "Falta hreflang=x-default en silver-palace/index.html");
  assert.ok(!/hreflang=["']en["']/i.test(html), "silver-palace/index.html no debe tener hreflang=en no recíproco");
  assert.ok(html.includes('src="/assets/ui/logo_spirifly.webp" alt="Spirifly Logo" width="32" height="32"'), "Header debe referenciar logo_spirifly.webp 32x32");
  assert.ok(html.includes('https://spirifly.app/assets/ui/logo_spirifly.jpg'), "JSON-LD debe conservar logo_spirifly.jpg");
  assert.ok(html.includes('id="spConfirmModal"') && html.includes('aria-modal="true"'), "Debe existir modal in-app #spConfirmModal");

  const spAppJs = fs.readFileSync(path.join(root, "silver-palace", "sp_app.js"), "utf8");
  assert.ok(!/window\.confirm\s*\(/.test(spAppJs), "sp_app.js no debe usar window.confirm()");
  assert.ok(/if\s*\(\s*status\s*===\s*"synced"\s*\)\s*\{[\s\S]{0,120}renderAll\s*\(\s*\)/.test(spAppJs), "onStatusChange synced debe llamar renderAll()");
  assert.ok(spAppJs.includes("bMeta.featuredCurrentEn") && spAppJs.includes("bMeta.noteEn") && spAppJs.includes("bMeta.nameEn"), "renderGachaCalculator debe usar campos EN de BANNERS");
  assert.ok(spAppJs.includes("scheduleResCommit") && spAppJs.includes("250"), "Inputs de recursos deben usar debounce ~250ms");
  assert.ok(!/commitState\s*\(\s*appState\s*\)\s*;\s*(?:renderCodesSection|renderGachaCalculator)\s*\(/.test(spAppJs), "No debe haber doble render tras commitState(appState)");
  assert.ok(spAppJs.includes("disconnectModalBody") && spAppJs.includes("Genshin Impact"), "Modal de desconexión debe advertir que la sesión es compartida con Genshin Impact");

  const spCss = fs.readFileSync(path.join(root, "silver-palace", "sp_styles.css"), "utf8");
  assert.ok(spCss.includes(":focus-visible") && spCss.includes("#93c5fd"), "sp_styles.css debe incluir :focus-visible de alto contraste");
  assert.ok(spCss.includes("prefers-reduced-motion: reduce"), "sp_styles.css debe incluir prefers-reduced-motion");
  assert.ok(/@media\s*\(\s*max-width:\s*768px\s*\)[\s\S]*min-height:\s*44px/.test(spCss), "sp_styles.css debe incluir tap targets >=44px en móvil");
  assert.ok(spCss.includes(".sp-codes-grid") && spCss.includes("min-height: 260px"), "sp_styles.css debe reservar min-height para reducir CLS en #gacha");

  // 8. Validar Fase C (UX-P2-01, UX-P2-08, UX-P2-09, UX-P2-20, UX-P3-02, UX-P3-08)
  const smallFonts = [];
  for (const m of spCss.matchAll(/font-size\s*:\s*([0-9.]+)(rem|px)/gi)) {
    const val = parseFloat(m[1]);
    const unit = m[2].toLowerCase();
    const px = unit === "rem" ? val * 16 : val;
    if (px < 12) smallFonts.push(m[0]);
  }
  assert.equal(smallFonts.length, 0, `sp_styles.css no debe tener font-size < 12px: ${smallFonts.join(", ")}`);
  assert.ok(!/\.sp-code-row\.is-claimed\s*\{[^}]*opacity\s*:\s*0\.58/i.test(spCss), ".is-claimed no debe usar opacity: 0.58 lavado");
  assert.ok(/\.sp-mini-toggle\s*\{[^}]*white-space\s*:\s*nowrap/i.test(spCss), ".sp-mini-toggle debe tener white-space: nowrap");
  assert.ok(/\.sp-topbar-inner\s*\{[^}]*flex-wrap\s*:\s*nowrap/i.test(spCss), ".sp-topbar-inner debe ir en 1 sola fila en desktop");
  assert.ok(/@media\s*\(\s*max-width:\s*768px\s*\)[\s\S]*\.sp-hero-notes\s*\{\s*display:\s*none;/i.test(spCss), "Hero debe compactarse en móvil <=768px");

  const numInputs = [...html.matchAll(/<input[^>]*type=["']number["'][^>]*>/gi)].map(m => m[0]);
  assert.equal(numInputs.length, 6, `Esperados 6 <input type="number">, encontrados ${numInputs.length}`);
  for (const inp of numInputs) {
    assert.ok(/inputmode=["']numeric["']/i.test(inp), `Falta inputmode="numeric" en: ${inp}`);
  }
  assert.ok(!/<selectedcontent\b/i.test(html), "index.html no debe incluir <selectedcontent> estático dentro de <select>");
  assert.ok(html.includes('id="spCodesLive"') && html.includes('aria-live="polite"'), "Debe existir live region aria-live=polite para códigos");

  const localScripts = [
    '<script src="../assets/spirifly_core.js?v=1.1.1" defer></script>',
    '<script src="sp_data.js?v=1.3.0" defer></script>',
    '<script src="sp_items_data.js?v=1.1.4" defer></script>',
    '<script src="sp_sync.js?v=1.5.0" defer></script>',
    '<script src="sp_app.js?v=1.6.0" defer></script>'
  ];
  let lastIdx = -1;
  for (const tag of localScripts) {
    const idx = html.indexOf(tag);
    assert.ok(idx > lastIdx, `Script local sin defer o fuera de orden: ${tag}`);
    lastIdx = idx;
  }

  const bunsen = spData.SP_CHARACTERS.find(c => c.id === "bunsen");
  assert.ok(bunsen && bunsen.isPreview === true && bunsen.previewBadge === "Preview v1.1" && bunsen.previewBadgeEn === "Preview v1.1", "Bunsen debe incluir badge Preview v1.1 ES/EN");

  assert.ok(spAppJs.includes("Intl.DateTimeFormat"), "sp_app.js debe formatear verifiedAt con Intl.DateTimeFormat");
  assert.ok(spAppJs.includes('execCommand("copy")') && spAppJs.includes(".select()"), "sp_app.js debe incluir fallback select()/execCommand('copy')");
  assert.ok(spAppJs.includes('scrollIntoView({ inline: "center", block: "nearest" })'), "switchTab debe centrar el tab activo con scrollIntoView");
  assert.ok(spAppJs.includes("CSS.supports") && spAppJs.includes('CSS.supports("appearance", "base-select")'), "rebuildSelect debe inyectar <selectedcontent> solo con base-select");
  assert.ok(spAppJs.includes("Todos al día · vuelve cuando haya nuevos códigos") && spAppJs.includes("All caught up · check back when new codes drop"), "Códigos debe mostrar subtítulo Todos al día cuando pending === 0");
  assert.ok(spAppJs.includes("sp-preview-badge"), "renderRoster debe renderizar badge Preview v1.1");

  console.log(`PASS: Silver Palace (${spData.SP_CHARACTERS.length} personajes, ${activeCodes.length} códigos activos, 20 guías SEO, manifest PWA, Vitalidad, customTeams, gacha, BANNERS EN, hreflang, a11y, Fase C y Drive aislado).`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
