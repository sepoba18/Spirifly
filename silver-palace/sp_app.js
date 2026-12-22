// =====================================================================
// INTERFAZ INTERACTIVA SILVER PALACE — MVP LANZAMIENTO v1.0
// =====================================================================
(function () {
  "use strict";

  const DATA = window.SP_DATA;
  const ITEMS = window.SP_ITEMS_DATA || { motives: [], implements: [], epiphanies: [], catalysts: [], categoryIcons: {} };
  const SYNC = window.SP_SYNC;
  if (!DATA || !SYNC) return;

  const {
    SP_CONSTANTS,
    SP_ELEMENTS,
    SP_IDENTITIES,
    SP_ROLES,
    SP_GEAR_PILLARS,
    SP_CHARACTERS,
    SP_META_TEAMS,
    DEFAULT_DAILIES
  } = DATA;

  const {
    SP_STORAGE_KEYS,
    loadState,
    saveState,
    computePullBudget,
    computePitySummary,
    SPDriveSync
  } = SYNC;

  let appState = loadState();
  let activeTab = "builds";
  let spLang = "es";
  try {
    const savedLang = localStorage.getItem("spirifly_sp_lang");
    if (savedLang === "en" || savedLang === "es") spLang = savedLang;
  } catch (_) {}
  let activeTierRole = "all";
  let activeBanner = "repertoire";
  let modalCharId = null;
  let toastTimer = null;

  const SP_UI_COPY = {
    es: {
      heroKicker: "Guía de Lanzamiento · Versión 1.0",
      heroTitle: "Guía de Builds, Motives e Ítems de Silver Palace",
      heroDesc: "Todo lo esencial para armar tus personajes y entender el equipamiento sin perder recursos en tus primeros días:",
      note1Title: "1. Regla de Identidad",
      note1Body: "La pasiva del Motive solo se activa si coincide con la Identidad del personaje (Hero, Guardian, Outlaw, Saviour, Witness o Victim).",
      note2Title: "2. Equipo en 4 Pilares",
      note2Body: "Combina 1 Motive, 4 Implements (bono de set), 1 Epiphany y hasta 3 Catalysts en tu Reactor.",
      note3Title: "3. Resonancia de Equipo",
      note3Body: "Llevar 2 o 3 personajes del mismo Atributo Reactor acelera la carga elemental junto a un Breaker y un Sustain.",
      tabBuilds: "Builds y Personajes",
      tabTierlist: "Tier List y Equipos",
      tabItems: "Motives e Ítems",
      tabMechanics: "Mecánicas 1.0",
      tabSync: "Google Drive",
      tierTitle: "Tier List de Lanzamiento (v1.0)",
      tierSub: "Clasificación basada en el rendimiento en endgame (Thought Experiment) a P0. Toca cualquier personaje para ver su build completa.",
      tierAllRole: "Todos",
      metaTeamsTitle: "Mejores Equipos Meta 1.0",
      metaTeamsSub: "Composiciones probadas de lanzamiento (Mobalytics, Prydwen, Silver Palace Meta) con opciones F2P y reemplazos recomendados. Toca cualquier retrato para abrir su build.",
      itemsTitle: "Armería e Ítems de Silver Palace (v1.0)",
      itemsSub: "Explora los Motives (armas), Implements (sets de 4 piezas), Epiphanies y Catalysts con sus efectos en español e inglés.",
      lblRarity: "Rareza",
      lblAttr: "Atributo",
      lblId: "Identidad (Motive)",
      lblRole: "Rol",
      lblSearchItem: "Buscar Ítem",
      lblCat: "Categoría",
      lblItemRarity: "Rareza",
      lblItemId: "Identidad (Motives)"
    },
    en: {
      heroKicker: "Global Launch Guide · Version 1.0",
      heroTitle: "Silver Palace Builds, Motives & Items Guide",
      heroDesc: "Everything essential to build your characters properly and understand gear synergies from day one:",
      note1Title: "1. Identity Match Rule",
      note1Body: "A Motive's passive only activates when equipped on a character sharing its exact Identity (Hero, Guardian, Outlaw, Saviour, Witness, or Victim).",
      note2Title: "2. Four Gear Pillars",
      note2Body: "Combine 1 Motive, 4 Implements (set bonus), 1 Epiphany, and up to 3 Catalysts in your Reactor.",
      note3Title: "3. Team Resonance",
      note3Body: "Running 2–3 teammates of the same Reactor Attribute speeds up Resonance gauge generation alongside a Breaker and Sustain.",
      tabBuilds: "Builds & Characters",
      tabTierlist: "Tier List & Teams",
      tabItems: "Motives & Items",
      tabMechanics: "Mechanics 1.0",
      tabSync: "Google Drive",
      tierTitle: "Launch Tier List (v1.0)",
      tierSub: "Ranked by endgame performance (Thought Experiment) at P0. Click any character to view their full build.",
      tierAllRole: "All",
      metaTeamsTitle: "Best Meta Teams (v1.0)",
      metaTeamsSub: "Proven launch lineups (Mobalytics, Prydwen, Silver Palace Meta) with F2P options and recommended substitutes. Click any portrait to open their build.",
      itemsTitle: "Silver Palace Armory & Items (v1.0)",
      itemsSub: "Browse Motives (weapons), Implements (4-piece sets), Epiphanies, and Catalysts with full effects in English & Spanish.",
      lblRarity: "Rarity",
      lblAttr: "Attribute",
      lblId: "Identity (Motive)",
      lblRole: "Role",
      lblSearchItem: "Search Item",
      lblCat: "Category",
      lblItemRarity: "Rarity",
      lblItemId: "Identity (Motives)"
    }
  };

  function applyLanguage() {
    const copy = SP_UI_COPY[spLang] || SP_UI_COPY.es;
    document.querySelectorAll("[data-sp-lang]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.spLang === spLang);
    });
    const navMap = { builds: copy.tabBuilds, tierlist: copy.tabTierlist, items: copy.tabItems, mechanics: copy.tabMechanics, sync: copy.tabSync };
    document.querySelectorAll(".sp-nav-btn").forEach(btn => {
      if (navMap[btn.dataset.tab]) btn.textContent = navMap[btn.dataset.tab];
    });
    const tEl = document.getElementById("spItemsTitle");
    const sEl = document.getElementById("spItemsSub");
    if (tEl) tEl.textContent = copy.itemsTitle;
    if (sEl) sEl.textContent = copy.itemsSub;
    const allRoleBtn = document.querySelector('[data-tier-role="all"]');
    if (allRoleBtn) allRoleBtn.textContent = copy.tierAllRole;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (copy[k]) el.textContent = copy[k];
    });
  }

  function escapeHtml(text) {
    if (window.SpiriflyCore && typeof window.SpiriflyCore.escapeHtml === "function") {
      return window.SpiriflyCore.escapeHtml(text);
    }
    if (text === null || text === undefined) return "";
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function showToast(msg) {
    const el = document.getElementById("spToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function commitState(nextState, reRender = true) {
    appState = saveState(nextState);
    if (reRender) renderAll();
  }

  function resolveItemMatches(category, text) {
    const list = Array.isArray(ITEMS[category]) ? ITEMS[category] : [];
    if (!text) return [];
    const lower = String(text).toLowerCase();
    return list.filter(item => lower.includes(item.name.toLowerCase()));
  }

  function resolveItemIcon(category, text, fallbackIcon) {
    const matches = resolveItemMatches(category, text);
    if (matches.length) return matches[0].icon;
    const cats = ITEMS.categoryIcons || {};
    return fallbackIcon || cats[category] || "";
  }

  function renderImgTag(src, alt, cls) {
    if (!src) return "";
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt || "")}" class="${escapeHtml(cls || "")}" loading="lazy" referrerpolicy="no-referrer" />`;
  }

  function switchTab(tabId) {
    const valid = ["builds", "tierlist", "items", "mechanics", "sync"];
    activeTab = valid.includes(tabId) ? tabId : "builds";
    try { localStorage.setItem(SP_STORAGE_KEYS.ACTIVE_TAB, activeTab); } catch (_) {}
    document.querySelectorAll(".sp-nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === activeTab);
    });
    document.querySelectorAll(".sp-panel").forEach(panel => {
      panel.classList.toggle("active", panel.id === `panel-${activeTab}`);
    });
  }

  // --- HERO KPIS ---
  function renderHeroStats() {}

  function createRichOption(value, text, iconUrl) {
    const opt = document.createElement("option");
    opt.value = value;
    if (iconUrl) {
      const img = document.createElement("img");
      img.src = iconUrl;
      img.alt = "";
      img.className = "sp-opt-icon";
      img.setAttribute("referrerpolicy", "no-referrer");
      opt.appendChild(img);
    }
    const span = document.createElement("span");
    span.textContent = text;
    opt.appendChild(span);
    return opt;
  }

  // --- TAB 1: BUILDS Y PERSONAJES ---
  function populateFilterSelects() {
    const elSelect = document.getElementById("filterElement");
    const tierElSelect = document.getElementById("filterTierElement");
    const idSelect = document.getElementById("filterIdentity");
    const itemIdSelect = document.getElementById("filterItemIdentity");
    const roleSelect = document.getElementById("filterRole");

    [elSelect, tierElSelect].forEach(sel => {
      if (sel && sel.options.length <= 1) {
        Object.values(SP_ELEMENTS).forEach(el => {
          sel.appendChild(createRichOption(el.id, `${el.label} (${el.tagEs})`, el.icon));
        });
      }
    });
    [idSelect, itemIdSelect].forEach(sel => {
      if (sel && sel.options.length <= 1) {
        Object.values(SP_IDENTITIES).forEach(idObj => {
          sel.appendChild(createRichOption(idObj.id, idObj.label, idObj.icon));
        });
      }
    });
    if (roleSelect && roleSelect.options.length <= 1) {
      Object.values(SP_ROLES).forEach(role => {
        roleSelect.appendChild(createRichOption(role.id, role.label, role.icon));
      });
    }
  }

  function renderRoster() {
    const grid = document.getElementById("spRosterGrid");
    if (!grid) return;

    const query = (document.getElementById("filterSearch")?.value || "").trim().toLowerCase();
    const rarity = document.getElementById("filterRarity")?.value || "all";
    const element = document.getElementById("filterElement")?.value || "all";
    const identity = document.getElementById("filterIdentity")?.value || "all";
    const role = document.getElementById("filterRole")?.value || "all";

    const filtered = SP_CHARACTERS.filter(c => {
      if (rarity !== "all" && String(c.rarity) !== rarity) return false;
      if (element !== "all" && c.element !== element) return false;
      if (identity !== "all" && c.identity !== identity) return false;
      if (role !== "all" && c.role !== role) return false;
      if (query) {
        const haystack = `${c.name} ${c.element} ${c.identity} ${c.role} ${c.build.motiveBis} ${c.build.implements}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const countEl = document.getElementById("spRosterCount");
    if (countEl) countEl.textContent = `${filtered.length} de ${SP_CHARACTERS.length} personajes`;

    if (!filtered.length) {
      grid.innerHTML = `<div class="sp-card"><p class="sp-muted">No hay personajes que coincidan con los filtros actuales.</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map(c => {
      const elInfo = SP_ELEMENTS[c.element] || { color: "#94a3b8", tagEs: c.element, icon: "" };
      const idInfo = SP_IDENTITIES[c.identity] || { label: c.identity, icon: "" };
      const roleInfo = SP_ROLES[c.role] || { label: c.role, icon: "" };
      const tierClass = c.tier === "SS" ? "tier-ss" : c.tier === "S" ? "tier-s" : c.tier === "A" ? "tier-a" : "";
      const inPlan = appState.plans.some(p => p.charId === c.id);
      const motiveIcon = resolveItemIcon("motives", c.build.motiveBis, idInfo.icon);
      const implIcon = resolveItemIcon("implements", c.build.implements, ITEMS.categoryIcons?.implements);
      return `
        <article class="sp-char-card">
          <div>
            <div class="sp-char-head">
              <div style="display:flex;gap:0.75rem;align-items:center;min-width:0;">
                <div class="sp-char-avatar-wrap rar-${c.rarity}">
                  ${renderImgTag(c.image, c.name, "sp-char-avatar")}
                </div>
                <div style="min-width:0;">
                  <div class="sp-char-name">${escapeHtml(c.name)}</div>
                  <div class="sp-char-rarity">${"★".repeat(c.rarity)} · ${escapeHtml(c.bannerType)}</div>
                </div>
              </div>
              <span class="sp-tier-badge ${tierClass}">Tier ${escapeHtml(c.tier)}</span>
            </div>
            <div class="sp-badges" style="margin:0.65rem 0;">
              <span class="sp-tag" style="border-color:${escapeHtml(elInfo.color)};color:${escapeHtml(elInfo.color)};">
                ${renderImgTag(elInfo.icon, c.element, "sp-inline-icon")}
                <span>${escapeHtml(c.element)} (${escapeHtml(elInfo.tagEs)})</span>
              </span>
              <span class="sp-tag">
                ${renderImgTag(idInfo.icon, c.identity, "sp-inline-icon")}
                <span>${escapeHtml(c.identity)}</span>
              </span>
              <span class="sp-tag">
                ${renderImgTag(roleInfo.icon, c.role, "sp-inline-icon")}
                <span>${escapeHtml(c.role)}</span>
              </span>
            </div>
            <p class="sp-muted" style="font-size:0.82rem;margin-bottom:0.65rem;">${escapeHtml(c.summary)}</p>
            <div class="sp-char-bis">
              <div class="sp-bis-row">
                ${renderImgTag(motiveIcon, c.build.motiveBis, "sp-item-thumb")}
                <div><strong>Motive BiS:</strong> ${escapeHtml(c.build.motiveBis)}</div>
              </div>
              <div class="sp-bis-row">
                ${renderImgTag(implIcon, c.build.implements, "sp-item-thumb")}
                <div><strong>Implements:</strong> ${escapeHtml(c.build.implements)}</div>
              </div>
            </div>
          </div>
          <div class="sp-btn-row">
            <button type="button" class="sp-btn sp-btn-primary" style="width:100%;" data-action="open-build" data-char="${escapeHtml(c.id)}">Ver Build Completa</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function openBuildModal(charId) {
    const ch = SP_CHARACTERS.find(c => c.id === charId);
    const modal = document.getElementById("spBuildModal");
    const body = document.getElementById("spBuildModalBody");
    if (!ch || !modal || !body) return;
    modalCharId = ch.id;
    const elInfo = SP_ELEMENTS[ch.element] || { color: "#94a3b8", resonanceName: "", tagEs: ch.element, icon: "" };
    const idInfo = SP_IDENTITIES[ch.identity] || { label: ch.identity, icon: "" };
    const roleInfo = SP_ROLES[ch.role] || { label: ch.role, icon: "" };
    const inPlan = appState.plans.some(p => p.charId === ch.id);

    const motiveBisIcon = resolveItemIcon("motives", ch.build.motiveBis, idInfo.icon);
    const motiveAltMatches = resolveItemMatches("motives", ch.build.motiveAlt);
    const implIcon = resolveItemIcon("implements", ch.build.implements, ITEMS.categoryIcons?.implements);
    const epiIcon = resolveItemIcon("epiphanies", ch.build.epiphany, ITEMS.categoryIcons?.epiphanies);
    const catMatches = resolveItemMatches("catalysts", ch.build.catalysts);
    const catIcon = catMatches.length ? catMatches[0].icon : ITEMS.categoryIcons?.catalysts;

    document.getElementById("spBuildModalTitle").textContent = `${ch.name} — Build Meta v1.0`;
    document.getElementById("spBuildModalSub").textContent = `${ch.rarity}★ · ${ch.element} (${elInfo.tagEs}) · Identidad ${ch.identity} · Rol ${ch.role} · Tier ${ch.tier}`;

    body.innerHTML = `
      <div class="sp-modal-hero">
        ${renderImgTag(ch.image, ch.name, "sp-modal-portrait")}
        <div style="flex:1;min-width:220px;">
          <div class="sp-badges" style="margin-bottom:0.5rem;">
            <span class="sp-tag" style="border-color:${escapeHtml(elInfo.color)};color:${escapeHtml(elInfo.color)};">${renderImgTag(elInfo.icon, ch.element, "sp-inline-icon")} ${escapeHtml(ch.element)}</span>
            <span class="sp-tag">${renderImgTag(idInfo.icon, ch.identity, "sp-inline-icon")} ${escapeHtml(ch.identity)}</span>
            <span class="sp-tag">${renderImgTag(roleInfo.icon, ch.role, "sp-inline-icon")} ${escapeHtml(ch.role)}</span>
          </div>
          <div class="sp-build-box" style="border-color:rgba(212,175,106,0.4);margin-bottom:0;">
            <h4>Regla de Identidad de Motive</h4>
            <p class="sp-muted"><strong>${escapeHtml(ch.name)}</strong> es <strong>${escapeHtml(ch.identity)}</strong>. Equípale un Motive también <strong>${escapeHtml(ch.identity)}</strong> para activar su pasiva (si no coinciden, solo da HP y ATK base).</p>
          </div>
        </div>
      </div>
      <div class="sp-grid-2">
        <div class="sp-build-box" style="display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(motiveBisIcon, ch.build.motiveBis, "sp-item-thumb-lg")}
          <div>
            <h4>Motive Recomendado</h4>
            <p><strong>BiS:</strong> ${escapeHtml(ch.build.motiveBis)}</p>
            <p class="sp-muted" style="margin-top:0.3rem;"><strong>Alternativa:</strong> ${escapeHtml(ch.build.motiveAlt)}</p>
            ${motiveAltMatches.length ? `<div style="display:flex;gap:0.35rem;margin-top:0.4rem;">${motiveAltMatches.slice(0, 3).map(m => renderImgTag(m.icon, m.name, "sp-item-thumb")).join("")}</div>` : ""}
          </div>
        </div>
        <div class="sp-build-box" style="display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(implIcon, ch.build.implements, "sp-item-thumb-lg")}
          <div>
            <h4>Implements (Set de 4 piezas)</h4>
            <p>${escapeHtml(ch.build.implements)}</p>
          </div>
        </div>
        <div class="sp-build-box" style="display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(epiIcon, ch.build.epiphany, "sp-item-thumb-lg")}
          <div>
            <h4>Epiphany</h4>
            <p>${escapeHtml(ch.build.epiphany)}</p>
          </div>
        </div>
        <div class="sp-build-box" style="display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(catIcon, ch.build.catalysts, "sp-item-thumb-lg")}
          <div>
            <h4>Catalysts (Reactor)</h4>
            <p>${escapeHtml(ch.build.catalysts)}</p>
            ${catMatches.length > 1 ? `<div style="display:flex;gap:0.35rem;margin-top:0.4rem;">${catMatches.map(m => renderImgTag(m.icon, m.name, "sp-item-thumb")).join("")}</div>` : ""}
          </div>
        </div>
      </div>
      <div class="sp-build-box">
        <h4>Prioridad de Stats y Habilidades</h4>
        <p><strong>Stats:</strong> ${escapeHtml(ch.build.statPriority.join(" > "))}</p>
        <p style="margin-top:0.35rem;"><strong>Skills:</strong> ${escapeHtml(ch.build.skillPriority.join(" > "))}</p>
      </div>
      <div class="sp-build-box">
        <h4>Equipos Recomendados</h4>
        <p class="sp-muted" style="font-size:0.78rem;margin-bottom:0.5rem;">Basados en guías de lanzamiento 1.0 (Mobalytics, Prydwen, Silver Palace Meta) y balance Striker + Breaker + Support + Sustain. Toca cualquier compañero para ver su build:</p>
        <div class="sp-teams-list">
          ${ch.build.teams.map(team => {
            const label = typeof team === "string" ? "Equipo" : team.label;
            const memberIds = typeof team === "string" ? [] : (team.members || []);
            return `
              <div class="sp-team-row">
                <div class="sp-team-label">${escapeHtml(label)}</div>
                <div class="sp-team-members">
                  ${memberIds.map(mid => {
                    const mate = SP_CHARACTERS.find(x => x.id === mid);
                    if (!mate) return "";
                    const mateEl = SP_ELEMENTS[mate.element] || { color: "#94a3b8" };
                    const isSelf = mate.id === ch.id;
                    return `
                      <button type="button" class="sp-team-member-btn ${isSelf ? "is-current" : ""}" data-team-char="${escapeHtml(mate.id)}" title="Ver build de ${escapeHtml(mate.name)}">
                        ${renderImgTag(mate.image, mate.name, `sp-team-avatar rar-${mate.rarity}`)}
                        <span class="sp-team-member-name">${escapeHtml(mate.name)}</span>
                        <span class="sp-team-member-role" style="color:${escapeHtml(mateEl.color)};">${escapeHtml(mate.element)} · ${escapeHtml(mate.role)}</span>
                      </button>
                    `;
                  }).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    body.querySelectorAll("[data-team-char]").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.teamChar;
        if (targetId && targetId !== ch.id) openBuildModal(targetId);
      });
    });

    modal.classList.add("open");
  }

  function closeBuildModal() {
    const modal = document.getElementById("spBuildModal");
    if (modal) modal.classList.remove("open");
    modalCharId = null;
  }

  function addCharacterToPlan(charId) {
    if (appState.plans.some(p => p.charId === charId)) {
      showToast("Este personaje ya está en tu planificador.");
      return;
    }
    const ch = SP_CHARACTERS.find(c => c.id === charId);
    if (!ch) return;
    const next = {
      ...appState,
      plans: [
        ...appState.plans,
        {
          charId: ch.id,
          owned: false,
          curLevel: 1,
          tarLevel: 60,
          motive: ch.build.motiveBis,
          checks: { motive: false, implements: false, epiphany: false, catalysts: false }
        }
      ]
    };
    commitState(next);
    showToast(`${ch.name} añadido a tu planificador.`);
  }

  // --- TAB 2: PLANIFICADOR & VITALIDAD ---
  function renderPlanner() {
    const vitVal = appState.vitality.val;
    const vitInput = document.getElementById("inputVitalityVal");
    const vitBar = document.getElementById("vitalityProgressBar");
    const vitLabel = document.getElementById("vitalityStatusLabel");
    if (vitInput) vitInput.value = String(vitVal);
    if (vitBar) vitBar.style.width = `${Math.min(100, Math.round((vitVal / 240) * 100))}%`;
    if (vitLabel) {
      vitLabel.textContent = vitVal >= 240
        ? "Vitalidad al máximo (240/240) — ¡Hora de farmear Implement Overhaul o jefes!"
        : `Disponible: ${vitVal} / 240 de Vitalidad`;
    }

    const r = appState.resources;
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el && document.activeElement !== el) el.value = String(val);
    };
    setVal("resReactorCrystals", r.reactorCrystals);
    setVal("resRepertoirePasses", r.repertoirePasses);
    setVal("resDeductionShots", r.deductionShots);
    setVal("resOunce", r.ounce);

    const notesEl = document.getElementById("spPlannerNotes");
    if (notesEl && document.activeElement !== notesEl) {
      notesEl.value = appState.notes || "";
    }

    // Dailies
    const dailiesWrap = document.getElementById("spDailiesList");
    if (dailiesWrap) {
      dailiesWrap.innerHTML = DEFAULT_DAILIES.map(item => {
        const checked = Boolean(appState.dailies[item.id]);
        return `
          <label class="sp-check-pill">
            <input type="checkbox" data-daily="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
            <span style="${checked ? "text-decoration:line-through;color:var(--sp-silver-muted);" : ""}">${escapeHtml(item.label)}</span>
          </label>
        `;
      }).join("");
    }

    // Plans
    const listWrap = document.getElementById("spPlansList");
    if (!listWrap) return;
    if (!appState.plans.length) {
      listWrap.innerHTML = `<p class="sp-muted">Aún no tienes personajes en tu planificador. Agrega uno arriba o desde la pestaña Builds.</p>`;
      return;
    }

    listWrap.innerHTML = appState.plans.map((plan, idx) => {
      const ch = SP_CHARACTERS.find(c => c.id === plan.charId) || {
        name: plan.charId,
        image: "",
        rarity: 5,
        element: "Gravitas",
        identity: "Hero",
        role: "Striker",
        build: { motiveBis: "", implements: "", epiphany: "", catalysts: "" }
      };
      const doneCount = Object.values(plan.checks || {}).filter(Boolean).length;
      const motiveIcon = resolveItemIcon("motives", plan.motive || ch.build.motiveBis, SP_IDENTITIES[ch.identity]?.icon);
      const implIcon = resolveItemIcon("implements", ch.build.implements, ITEMS.categoryIcons?.implements);
      const epiIcon = resolveItemIcon("epiphanies", ch.build.epiphany, ITEMS.categoryIcons?.epiphanies);
      const catIcon = resolveItemIcon("catalysts", ch.build.catalysts, ITEMS.categoryIcons?.catalysts);
      return `
        <div class="sp-plan-item" data-plan-idx="${idx}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.55rem;">
            <div style="display:flex;align-items:center;gap:0.65rem;">
              ${renderImgTag(ch.image, ch.name, "sp-plan-avatar")}
              <div>
                <strong style="color:#ffffff;font-size:1rem;">${escapeHtml(ch.name)}</strong>
                <div class="sp-muted" style="font-size:0.8rem;">${ch.rarity}★ · ${escapeHtml(ch.element)} · ${escapeHtml(ch.identity)} · ${escapeHtml(ch.role)}</div>
              </div>
            </div>
            <div class="sp-btn-row">
              <button type="button" class="sp-btn sp-btn-secondary" data-plan-action="build" data-char="${escapeHtml(plan.charId)}">Ver BiS</button>
              <button type="button" class="sp-btn sp-btn-danger" data-plan-action="remove" data-idx="${idx}">Quitar</button>
            </div>
          </div>

          <div class="sp-filters" style="margin-bottom:0.45rem;">
            <label style="display:flex;align-items:center;gap:0.45rem;font-size:0.84rem;padding-top:1.1rem;cursor:pointer;">
              <input type="checkbox" data-plan-field="owned" data-idx="${idx}" ${plan.owned ? "checked" : ""} />
              <span>Ya lo tengo en cuenta</span>
            </label>
            <div>
              <label class="sp-label">Nivel Actual</label>
              <input type="number" min="1" max="90" class="sp-input" data-plan-field="curLevel" data-idx="${idx}" value="${plan.curLevel}" />
            </div>
            <div>
              <label class="sp-label">Nivel Meta</label>
              <input type="number" min="1" max="90" class="sp-input" data-plan-field="tarLevel" data-idx="${idx}" value="${plan.tarLevel}" />
            </div>
            <div>
              <label class="sp-label">Motive objetivo / equipado</label>
              <input type="text" class="sp-input" data-plan-field="motive" data-idx="${idx}" value="${escapeHtml(plan.motive)}" placeholder="${escapeHtml(ch.build.motiveBis)}" />
            </div>
          </div>

          <div style="font-size:0.76rem;color:var(--sp-brass-bright);font-weight:700;margin-top:0.3rem;">Checklist de Equipo (${doneCount}/4 completado)</div>
          <div class="sp-check-grid">
            <label class="sp-check-pill">
              <input type="checkbox" data-plan-check="motive" data-idx="${idx}" ${plan.checks.motive ? "checked" : ""} />
              ${renderImgTag(motiveIcon, "Motive", "sp-inline-icon")}
              <span>Motive (${escapeHtml(ch.identity)})</span>
            </label>
            <label class="sp-check-pill">
              <input type="checkbox" data-plan-check="implements" data-idx="${idx}" ${plan.checks.implements ? "checked" : ""} />
              ${renderImgTag(implIcon, "Implements", "sp-inline-icon")}
              <span>Implements 4/4</span>
            </label>
            <label class="sp-check-pill">
              <input type="checkbox" data-plan-check="epiphany" data-idx="${idx}" ${plan.checks.epiphany ? "checked" : ""} />
              ${renderImgTag(epiIcon, "Epiphany", "sp-inline-icon")}
              <span>Epiphany</span>
            </label>
            <label class="sp-check-pill">
              <input type="checkbox" data-plan-check="catalysts" data-idx="${idx}" ${plan.checks.catalysts ? "checked" : ""} />
              ${renderImgTag(catIcon, "Catalysts", "sp-inline-icon")}
              <span>Catalysts 3/3</span>
            </label>
          </div>
        </div>
      `;
    }).join("");
  }

  // --- TAB 3: DESEOS & PITY (80/100) ---
  function renderWishes() {
    const bannerMeta = SP_CONSTANTS.BANNERS[activeBanner] || SP_CONSTANTS.BANNERS.repertoire;
    const bState = appState.banners[activeBanner] || { pity: 0, guaranteed: false, totalPulls: 0, history: [] };
    const summary = computePitySummary(bState, activeBanner);
    const budget = computePullBudget(appState.resources);

    document.querySelectorAll("[data-banner-btn]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.bannerBtn === activeBanner);
      btn.classList.toggle("sp-btn-primary", btn.dataset.bannerBtn === activeBanner);
      btn.classList.toggle("sp-btn-secondary", btn.dataset.bannerBtn !== activeBanner);
    });

    const titleEl = document.getElementById("wishBannerTitle");
    const noteEl = document.getElementById("wishBannerNote");
    if (titleEl) titleEl.textContent = bannerMeta.name;
    if (noteEl) noteEl.textContent = `${bannerMeta.featuredCurrent} — ${bannerMeta.note}`;

    const pityCountEl = document.getElementById("wishPityCount");
    const pityBarEl = document.getElementById("wishPityBar");
    const statusBadge = document.getElementById("wishGuaranteeStatus");
    const next5El = document.getElementById("wishToNext5");
    const featEl = document.getElementById("wishToFeatured");
    const totalEl = document.getElementById("wishTotalRegistered");
    const inputManualPity = document.getElementById("inputManualPity");

    if (pityCountEl) pityCountEl.textContent = `${summary.pity} / ${summary.pityCap}`;
    if (pityBarEl) pityBarEl.style.width = `${summary.progressPct}%`;
    if (statusBadge) {
      if (activeBanner === "repertoire") {
        statusBadge.textContent = summary.guaranteed ? "Próximo 5★ GARANTIZADO" : "En 50/50";
        statusBadge.style.color = summary.guaranteed ? "var(--sp-green)" : "var(--sp-brass-bright)";
      } else {
        statusBadge.textContent = "Banner directo (80 pity)";
        statusBadge.style.color = "var(--sp-accent)";
      }
    }
    if (next5El) next5El.textContent = `${summary.toNext5Star} tiradas`;
    if (featEl) featEl.textContent = `${summary.toGuaranteedFeatured} tiradas`;
    if (totalEl) totalEl.textContent = `${bState.totalPulls} tiradas`;
    if (inputManualPity && document.activeElement !== inputManualPity) {
      inputManualPity.value = String(bState.pity);
    }

    const chkGuaranteed = document.getElementById("chkManualGuaranteed");
    if (chkGuaranteed) {
      chkGuaranteed.checked = Boolean(bState.guaranteed);
      chkGuaranteed.disabled = activeBanner !== "repertoire";
    }

    const r = appState.resources;
    const setWishRes = (id, val) => {
      const el = document.getElementById(id);
      if (el && document.activeElement !== el) el.value = String(val);
    };
    setWishRes("wishResCrystals", r.reactorCrystals);
    setWishRes("wishResPasses", r.repertoirePasses);
    setWishRes("wishResShots", r.deductionShots);

    // Budget calculator output
    const calcSummary = document.getElementById("wishBudgetSummary");
    if (calcSummary) {
      const available = activeBanner === "monologue" ? budget.monologueTotalPulls : budget.repertoireTotalPulls;
      const missingFor5 = Math.max(0, summary.toNext5Star - available);
      const missingForFeat = Math.max(0, summary.toGuaranteedFeatured - available);
      calcSummary.innerHTML = `
        <div class="sp-build-box">
          <h4>Capacidad de Tiradas Actuales</h4>
          <p><strong>${budget.pullsFromCrystals}</strong> tiradas desde ${budget.crystals.toLocaleString("es-CL")} Reactor Crystals (160 c/u)</p>
          <p class="sp-muted">Resto hacia la siguiente tirada: faltan <strong>${budget.crystalsForNextPull}</strong> cristales.</p>
          <p style="margin-top:0.45rem;"><strong>Total Repertoire:</strong> ${budget.repertoireTotalPulls} tiradas (cristales + pases)</p>
          <p><strong>Total Monologue:</strong> ${budget.monologueTotalPulls} tiradas (cristales + Deduction Shots)</p>
        </div>
        <div class="sp-build-box">
          <h4>Proyección sobre ${escapeHtml(bannerMeta.shortName)}</h4>
          <p>${missingFor5 === 0
            ? `<span style="color:var(--sp-green);font-weight:700;">✅ Te alcanza para el próximo 5★ (sobran ${available - summary.toNext5Star} tiradas).</span>`
            : `Te faltan <strong>${missingFor5}</strong> tiradas (${(missingFor5 * 160).toLocaleString("es-CL")} cristales) para llegar al pity de 80.`
          }</p>
          <p style="margin-top:0.35rem;">${missingForFeat === 0
            ? `<span style="color:var(--sp-green);font-weight:700;">✅ Garantía dura cubierta (${summary.toGuaranteedFeatured} necesarias).</span>`
            : `Para garantía dura del promocional faltan <strong>${missingForFeat}</strong> tiradas (${(missingForFeat * 160).toLocaleString("es-CL")} cristales).`
          }</p>
        </div>
      `;
    }

    // Pull history
    const histEl = document.getElementById("wishHistoryList");
    if (histEl) {
      if (!bState.history.length) {
        histEl.innerHTML = `<p class="sp-muted">Sin 5★ registrados en ${escapeHtml(bannerMeta.shortName)} todavía.</p>`;
      } else {
        histEl.innerHTML = bState.history.map((item, idx) => `
          <div class="sp-history-row">
            <div>
              <strong style="color:${item.won5050 ? "var(--sp-brass-bright)" : "var(--sp-red)"};">${escapeHtml(item.name)}</strong>
              <span class="sp-muted" style="margin-left:0.45rem;">Pity ${item.pity} · ${item.won5050 ? "Promocional / Ganado" : "50/50 Perdido"} · ${escapeHtml(item.date)}</span>
            </div>
            <button type="button" class="sp-btn sp-btn-danger" style="padding:0.25rem 0.55rem;font-size:0.74rem;" data-del-wish="${idx}">Eliminar</button>
          </div>
        `).join("");
      }
    }
  }

  function addPulls(count) {
    const b = appState.banners[activeBanner];
    const next = {
      ...appState,
      banners: {
        ...appState.banners,
        [activeBanner]: {
          ...b,
          pity: Math.min(100, b.pity + count),
          totalPulls: b.totalPulls + count
        }
      }
    };
    commitState(next);
  }

  function register5Star(wonFeatured) {
    const b = appState.banners[activeBanner];
    const nameInput = document.getElementById("input5StarName");
    const customName = (nameInput?.value || "").trim() || (wonFeatured ? "5★ Promocional" : "5★ Permanente (50/50)");
    const pityUsed = Math.max(1, b.pity || 1);
    const entry = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: customName,
      pity: pityUsed,
      won5050: wonFeatured,
      date: new Date().toISOString().slice(0, 10)
    };
    const nextGuaranteed = activeBanner === "repertoire" ? !wonFeatured : false;
    const next = {
      ...appState,
      banners: {
        ...appState.banners,
        [activeBanner]: {
          ...b,
          pity: 0,
          guaranteed: nextGuaranteed,
          history: [entry, ...b.history]
        }
      }
    };
    if (nameInput) nameInput.value = "";
    commitState(next);
    showToast(`Registrado: ${customName} en pity ${pityUsed}.`);
  }

  // --- TAB 1B: MOTIVES E ÍTEMS ---
  function renderItemsGallery() {
    const grid = document.getElementById("spItemsGrid");
    if (!grid) return;

    const query = (document.getElementById("filterItemSearch")?.value || "").trim().toLowerCase();
    const category = document.getElementById("filterItemCategory")?.value || "all";
    const rarity = document.getElementById("filterItemRarity")?.value || "all";
    const identity = document.getElementById("filterItemIdentity")?.value || "all";

    const catMeta = [
      { key: "motives", label: "Motive" },
      { key: "implements", label: "Implement Set" },
      { key: "epiphanies", label: "Epiphany" },
      { key: "catalysts", label: "Catalyst" }
    ];

    const allItems = [];
    catMeta.forEach(c => {
      if (category !== "all" && category !== c.key) return;
      (ITEMS[c.key] || []).forEach(it => {
        if (rarity !== "all" && String(it.rarity) !== rarity) return;
        if (identity !== "all") {
          if (c.key !== "motives" || it.identity !== identity) return;
        }
        if (query) {
          const hay = `${it.name} ${c.label} ${it.identity || ""} ${it.mainStat || ""} ${it.subStat || ""} ${it.descriptionEs || ""} ${it.descriptionEn || it.description || ""}`.toLowerCase();
          if (!hay.includes(query)) return;
        }
        allItems.push({ ...it, categoryKey: c.key, categoryLabel: c.label });
      });
    });

    const countEl = document.getElementById("spItemsCount");
    const totalAll = (ITEMS.motives?.length || 0) + (ITEMS.implements?.length || 0) + (ITEMS.epiphanies?.length || 0) + (ITEMS.catalysts?.length || 0);
    if (countEl) countEl.textContent = spLang === "en" ? `${allItems.length} of ${totalAll} items` : `${allItems.length} de ${totalAll} ítems`;

    if (!allItems.length) {
      grid.innerHTML = `<div class="sp-card" style="grid-column:1/-1;"><p class="sp-muted">${spLang === "en" ? "No items match your filters." : "No hay ítems que coincidan con la búsqueda."}</p></div>`;
      return;
    }

    grid.innerHTML = allItems.map(it => {
      const idInfo = it.identity ? SP_IDENTITIES[it.identity] : null;
      const extraBadges = [];
      if (idInfo) {
        extraBadges.push(`<span class="sp-tag">${renderImgTag(idInfo.icon, idInfo.label, "sp-inline-icon")} ${escapeHtml(idInfo.label)}</span>`);
      }
      if (it.mainStat) {
        extraBadges.push(`<span class="sp-tag">Main: ${escapeHtml(it.mainStat)}</span>`);
      }
      if (it.subStat) {
        extraBadges.push(`<span class="sp-tag">Sub: ${escapeHtml(it.subStat)}</span>`);
      }
      const descText = spLang === "en"
        ? (it.descriptionEn || it.description || "Description pending.")
        : (it.descriptionEs || it.description || "Sin descripción registrada.");
      return `
        <article class="sp-item-card">
          <div class="sp-item-card-head">
            <div class="sp-item-card-img-box rar-${it.rarity}">
              ${renderImgTag(it.icon, it.name, "")}
            </div>
            <div style="min-width:0;">
              <div class="sp-item-card-name">${escapeHtml(it.name)}</div>
              <div class="sp-badges">
                <span class="sp-tag">${escapeHtml(it.categoryLabel)}</span>
                <span class="sp-tag" style="color:var(--sp-brass-bright);">${it.rarity}★</span>
                ${extraBadges.join("")}
              </div>
            </div>
          </div>
          <p class="sp-item-card-desc">${escapeHtml(descText)}</p>
        </article>
      `;
    }).join("");
  }

  // --- TAB: TIER LIST Y MEJORES EQUIPOS ---
  function renderTierList() {
    const matrixEl = document.getElementById("spTierMatrix");
    if (!matrixEl) return;

    const elFilter = document.getElementById("filterTierElement")?.value || "all";
    const tiers = [
      { key: "SS", sub: "T0 · Meta", cls: "tier-ss" },
      { key: "S+", sub: "T0.5 · Top", cls: "tier-splus" },
      { key: "S", sub: spLang === "en" ? "T1 · Strong" : "T1 · Fuerte", cls: "tier-s" },
      { key: "A", sub: spLang === "en" ? "T1.5 · Solid" : "T1.5 · Sólido", cls: "tier-a" },
      { key: "B", sub: spLang === "en" ? "T2 · Niche" : "T2 · Nicho", cls: "tier-b" },
      { key: "C", sub: spLang === "en" ? "T3 · Situational" : "T3 · Situacional", cls: "tier-c" }
    ];

    const roleCols = [
      { key: "Striker", title: "DPS", sub: "Striker", icon: SP_ROLES.Striker?.icon || "" },
      { key: "Breaker", title: "Breaker", sub: "Stunner", icon: SP_ROLES.Breaker?.icon || "" },
      { key: "Support", title: "Support", sub: "Amplifier", icon: SP_ROLES.Support?.icon || "" },
      { key: "Sustain", title: "Sustain", sub: "Healer", icon: SP_ROLES.Sustain?.icon || "" }
    ].filter(r => activeTierRole === "all" || r.key === activeTierRole);

    matrixEl.style.setProperty("--role-cols", String(roleCols.length));

    const pool = SP_CHARACTERS.filter(c => {
      if (c.tier === "Próximo") return false;
      if (elFilter !== "all" && c.element !== elFilter) return false;
      return true;
    });

    const headHtml = `
      <div class="sp-tier-grid-head">
        <div class="sp-tier-corner">${spLang === "en" ? "Tier \\ Role" : "Tier \\ Rol"}</div>
        ${roleCols.map(r => `
          <div class="sp-tier-role-head">
            ${renderImgTag(r.icon, r.title, "")}
            <div>
              <strong>${escapeHtml(r.title)}</strong>
              <span> (${escapeHtml(r.sub)})</span>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    const rowsHtml = tiers.map(t => {
      const tierChars = pool.filter(c => c.tier === t.key && roleCols.some(r => r.key === c.role));
      if (!tierChars.length && elFilter !== "all") return "";
      return `
        <div class="sp-tier-row-grid">
          <div class="sp-tier-label-cell ${t.cls}">
            <strong>${escapeHtml(t.key)}</strong>
            <span>${escapeHtml(t.sub)}</span>
          </div>
          ${roleCols.map(r => {
            const chars = tierChars.filter(c => c.role === r.key);
            return `
              <div class="sp-tier-cell ${chars.length ? "" : "is-empty"}">
                <span class="sp-tier-mobile-badge">${renderImgTag(r.icon, r.title, "sp-inline-icon")} ${escapeHtml(r.title)} (${escapeHtml(r.sub)})</span>
                ${chars.length ? chars.map(c => {
                  const elInfo = SP_ELEMENTS[c.element] || { icon: "" };
                  return `
                    <button type="button" class="sp-tier-char rar-${c.rarity}" data-tier-char="${escapeHtml(c.id)}" title="${escapeHtml(c.name)} — ${escapeHtml(r.title)}">
                      ${renderImgTag(c.image, c.name, "sp-tier-portrait")}
                      <span class="sp-tier-char-name">${escapeHtml(c.name)}</span>
                      <span class="sp-tier-char-meta">
                        ${renderImgTag(elInfo.icon, c.element, "sp-inline-icon")}
                        <span>${c.rarity}★</span>
                      </span>
                      ${c.tierTag ? `<span class="sp-tier-tag">${escapeHtml(c.tierTag)}</span>` : ""}
                    </button>
                  `;
                }).join("") : `<span class="sp-tier-empty-dash">—</span>`}
              </div>
            `;
          }).join("")}
        </div>
      `;
    }).join("");

    matrixEl.innerHTML = (rowsHtml ? headHtml + rowsHtml : `<div class="sp-card"><p class="sp-muted">${spLang === "en" ? "No characters match the selected role/attribute." : "No hay personajes para este filtro de rol/atributo."}</p></div>`);

    matrixEl.querySelectorAll("[data-tier-char]").forEach(btn => {
      btn.addEventListener("click", () => openBuildModal(btn.dataset.tierChar));
    });
  }

  function renderMetaTeams() {
    const grid = document.getElementById("spMetaTeamsGrid");
    if (!grid) return;
    const teams = Array.isArray(SP_META_TEAMS) ? SP_META_TEAMS : [];
    grid.innerHTML = teams.map(team => {
      const title = spLang === "en" ? team.nameEn : team.nameEs;
      const desc = spLang === "en" ? team.descEn : team.descEs;
      const altsLabel = spLang === "en" ? "Substitutes" : "Reemplazos";
      return `
        <article class="sp-meta-team-card">
          <div class="sp-meta-team-head">
            <div>
              <h3>${escapeHtml(title)}</h3>
              <span class="sp-muted" style="font-size:0.78rem;">${escapeHtml(team.synergy)}</span>
            </div>
            <span class="sp-tier-badge tier-s">${escapeHtml(team.badge)}</span>
          </div>
          <div class="sp-team-members">
            ${team.members.map(mid => {
              const mate = SP_CHARACTERS.find(x => x.id === mid);
              if (!mate) return "";
              const mateEl = SP_ELEMENTS[mate.element] || { color: "#94a3b8" };
              return `
                <button type="button" class="sp-team-member-btn" data-meta-char="${escapeHtml(mate.id)}" title="${escapeHtml(mate.name)}">
                  ${renderImgTag(mate.image, mate.name, `sp-team-avatar rar-${mate.rarity}`)}
                  <span class="sp-team-member-name">${escapeHtml(mate.name)}</span>
                  <span class="sp-team-member-role" style="color:${escapeHtml(mateEl.color)};">${escapeHtml(mate.element)} · ${escapeHtml(mate.role)}</span>
                </button>
              `;
            }).join("")}
          </div>
          <p class="sp-muted" style="font-size:0.83rem;line-height:1.48;">${escapeHtml(desc)}</p>
          <div class="sp-meta-team-alts"><strong>${escapeHtml(altsLabel)}:</strong> ${escapeHtml(team.alts)}</div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-meta-char]").forEach(btn => {
      btn.addEventListener("click", () => openBuildModal(btn.dataset.metaChar));
    });
  }

  // --- TAB 4: MECÁNICAS 1.0 ---
  function renderMechanics() {
    const gearWrap = document.getElementById("spGearPillarsGrid");
    if (gearWrap && !gearWrap.dataset.rendered) {
      gearWrap.dataset.rendered = "1";
      gearWrap.innerHTML = SP_GEAR_PILLARS.map(p => `
        <article class="sp-build-box" style="display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(p.icon, p.name, "sp-item-thumb-lg")}
          <div>
            <h4>${escapeHtml(p.name)}</h4>
            <p style="font-size:0.78rem;color:var(--sp-accent);font-weight:700;margin-bottom:0.35rem;">${escapeHtml(p.slots)} · ${escapeHtml(p.rule)}</p>
            <p class="sp-muted">${escapeHtml(p.summary)}</p>
          </div>
        </article>
      `).join("");
    }

    const elWrap = document.getElementById("spElementsGrid");
    if (elWrap && !elWrap.dataset.rendered) {
      elWrap.dataset.rendered = "1";
      elWrap.innerHTML = Object.values(SP_ELEMENTS).map(el => `
        <article class="sp-build-box" style="border-left:3px solid ${escapeHtml(el.color)};display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(el.icon, el.label, "sp-item-thumb")}
          <div>
            <h4 style="color:${escapeHtml(el.color)};">${escapeHtml(el.label)} (${escapeHtml(el.tagEs)}) — ${escapeHtml(el.resonanceName)}</h4>
            <p class="sp-muted">${escapeHtml(el.resonanceDesc)}</p>
          </div>
        </article>
      `).join("");
    }

    const idWrap = document.getElementById("spIdentitiesGrid");
    if (idWrap && !idWrap.dataset.rendered) {
      idWrap.dataset.rendered = "1";
      idWrap.innerHTML = Object.values(SP_IDENTITIES).map(idObj => `
        <article class="sp-build-box" style="display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(idObj.icon, idObj.label, "sp-item-thumb")}
          <div>
            <h4>${escapeHtml(idObj.label)}</h4>
            <p class="sp-muted">${escapeHtml(idObj.desc)}</p>
          </div>
        </article>
      `).join("");
    }
  }

  // --- TAB 5: GOOGLE DRIVE SYNC ---
  function renderDriveStatus(status, message) {
    const dot = document.getElementById("spDriveDot");
    const pillText = document.getElementById("spDrivePillText");
    const statusBox = document.getElementById("spSyncStatusText");
    const emailEl = document.getElementById("spDriveEmail");
    const lastSyncEl = document.getElementById("spDriveLastSync");
    const conflictBox = document.getElementById("spConflictBox");

    const st = status || SPDriveSync.status || "local";
    const labels = {
      local: "Solo local",
      synced: "Drive sincronizado",
      pending: "Cambios pendientes",
      syncing: "Sincronizando...",
      auth: "Reconectar Google",
      conflict: "Conflicto de copia",
      error: "Error de Drive"
    };

    if (dot) {
      dot.className = `sp-drive-dot ${st}`;
    }
    if (pillText) {
      pillText.textContent = labels[st] || "Drive";
    }
    if (statusBox) {
      statusBox.textContent = message || SPDriveSync.statusMessage || labels[st] || "Solo en navegador";
    }
    if (emailEl) {
      const email = localStorage.getItem("gdrive_user_email");
      emailEl.textContent = email ? `Cuenta conectada: ${email}` : "Ninguna cuenta de Google vinculada todavía.";
    }
    if (lastSyncEl) {
      const last = localStorage.getItem(SP_STORAGE_KEYS.LAST_SYNC);
      lastSyncEl.textContent = last ? `Última sincronización: ${last}` : "Aún no sincronizado con la nube.";
    }
    if (conflictBox) {
      conflictBox.style.display = st === "conflict" ? "block" : "none";
    }
  }

  function renderAll() {
    renderHeroStats();
    renderRoster();
    renderTierList();
    renderMetaTeams();
    renderItemsGallery();
    renderPlanner();
    renderWishes();
    renderMechanics();
    renderDriveStatus();
  }

  function bindEvents() {
    // Tabs
    document.querySelectorAll(".sp-nav-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Language toggle ES / EN
    document.querySelectorAll("[data-sp-lang]").forEach(btn => {
      btn.addEventListener("click", () => {
        spLang = btn.dataset.spLang === "en" ? "en" : "es";
        try { localStorage.setItem("spirifly_sp_lang", spLang); } catch (_) {}
        applyLanguage();
        renderTierList();
        renderMetaTeams();
        renderItemsGallery();
      });
    });

    // Tier List filters
    document.querySelectorAll("[data-tier-role]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTierRole = btn.dataset.tierRole || "all";
        document.querySelectorAll("[data-tier-role]").forEach(b => {
          b.classList.toggle("active", b.dataset.tierRole === activeTierRole);
        });
        renderTierList();
      });
    });
    document.getElementById("filterTierElement")?.addEventListener("change", renderTierList);

    // Quick Drive Pill
    document.getElementById("btnSpDrivePill")?.addEventListener("click", () => {
      if (localStorage.getItem(SP_STORAGE_KEYS.DRIVE_LINKED) === "true" && SPDriveSync.tokenIsFresh()) {
        SPDriveSync.syncWithDrive(true).catch(() => {});
      } else {
        switchTab("sync");
      }
    });

    // Filters
    ["filterSearch", "filterRarity", "filterElement", "filterIdentity", "filterRole"].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(id === "filterSearch" ? "input" : "change", renderRoster);
    });

    ["filterItemSearch", "filterItemCategory", "filterItemRarity", "filterItemIdentity"].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(id === "filterItemSearch" ? "input" : "change", renderItemsGallery);
    });
    document.getElementById("btnResetItemFilters")?.addEventListener("click", () => {
      const s = document.getElementById("filterItemSearch");
      if (s) s.value = "";
      ["filterItemCategory", "filterItemRarity", "filterItemIdentity"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "all";
      });
      renderItemsGallery();
    });

    document.getElementById("btnResetFilters")?.addEventListener("click", () => {
      ["filterSearch"].forEach(id => { const el = document.getElementById(id); if (el) el.value = ""; });
      ["filterRarity", "filterElement", "filterIdentity", "filterRole"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "all";
      });
      renderRoster();
    });

    // Roster actions
    document.getElementById("spRosterGrid")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const charId = btn.dataset.char;
      if (btn.dataset.action === "open-build") openBuildModal(charId);
      if (btn.dataset.action === "toggle-plan") {
        if (appState.plans.some(p => p.charId === charId)) {
          switchTab("planner");
        } else {
          addCharacterToPlan(charId);
        }
      }
    });

    // Modal close
    document.getElementById("btnCloseBuildModal")?.addEventListener("click", closeBuildModal);
    document.getElementById("spBuildModal")?.addEventListener("click", (e) => {
      if (e.target.id === "spBuildModal") closeBuildModal();
    });

    // Vitality quick buttons & input
    document.querySelectorAll("[data-vit-delta]").forEach(btn => {
      btn.addEventListener("click", () => {
        const delta = parseInt(btn.dataset.vitDelta, 10) || 0;
        const nextVal = Math.max(0, Math.min(240, appState.vitality.val + delta));
        commitState({ ...appState, vitality: { val: nextVal, max: 240, updated: Date.now() } });
      });
    });
    document.getElementById("btnVitFill")?.addEventListener("click", () => {
      commitState({ ...appState, vitality: { val: 240, max: 240, updated: Date.now() } });
    });
    document.getElementById("inputVitalityVal")?.addEventListener("change", (e) => {
      const val = Math.max(0, Math.min(240, parseInt(e.target.value, 10) || 0));
      commitState({ ...appState, vitality: { val, max: 240, updated: Date.now() } });
    });

    // Resource inputs (shared between planner & wish budget)
    const resourceMap = {
      resReactorCrystals: "reactorCrystals",
      resRepertoirePasses: "repertoirePasses",
      resDeductionShots: "deductionShots",
      resOunce: "ounce",
      wishResCrystals: "reactorCrystals",
      wishResPasses: "repertoirePasses",
      wishResShots: "deductionShots"
    };
    Object.entries(resourceMap).forEach(([elId, field]) => {
      document.getElementById(elId)?.addEventListener("input", (e) => {
        const val = Math.max(0, parseInt(e.target.value, 10) || 0);
        commitState({
          ...appState,
          resources: { ...appState.resources, [field]: val }
        }, true);
      });
    });

    // Add char to planner
    document.getElementById("btnPlannerAddChar")?.addEventListener("click", () => {
      const sel = document.getElementById("plannerAddCharSelect");
      if (sel && sel.value) addCharacterToPlan(sel.value);
    });

    // Plan items delegation
    const plansWrap = document.getElementById("spPlansList");
    plansWrap?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-plan-action]");
      if (!btn) return;
      if (btn.dataset.planAction === "build") openBuildModal(btn.dataset.char);
      if (btn.dataset.planAction === "remove") {
        const idx = parseInt(btn.dataset.idx, 10);
        const plans = appState.plans.filter((_, i) => i !== idx);
        commitState({ ...appState, plans });
      }
    });
    plansWrap?.addEventListener("change", (e) => {
      const target = e.target;
      const idx = parseInt(target.dataset.idx, 10);
      if (Number.isNaN(idx) || !appState.plans[idx]) return;
      const plans = appState.plans.map(p => ({ ...p, checks: { ...p.checks } }));
      if (target.dataset.planField) {
        const f = target.dataset.planField;
        if (f === "owned") plans[idx].owned = target.checked;
        else if (f === "curLevel" || f === "tarLevel") plans[idx][f] = Math.max(1, Math.min(90, parseInt(target.value, 10) || 1));
        else if (f === "motive") plans[idx].motive = target.value;
      } else if (target.dataset.planCheck) {
        plans[idx].checks[target.dataset.planCheck] = target.checked;
      }
      commitState({ ...appState, plans });
    });

    // Dailies & Notes
    document.getElementById("spDailiesList")?.addEventListener("change", (e) => {
      const key = e.target.dataset.daily;
      if (!key) return;
      commitState({
        ...appState,
        dailies: { ...appState.dailies, [key]: e.target.checked }
      });
    });
    document.getElementById("btnResetDailies")?.addEventListener("click", () => {
      commitState({
        ...appState,
        dailies: { d_vitality: false, d_commissions: false, d_freetime: false, w_breakthrough: false }
      });
      showToast("Checklist diario reiniciado.");
    });
    document.getElementById("spPlannerNotes")?.addEventListener("input", (e) => {
      commitState({ ...appState, notes: e.target.value }, false);
    });

    // Wishes
    document.querySelectorAll("[data-banner-btn]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeBanner = btn.dataset.bannerBtn;
        renderWishes();
      });
    });
    document.getElementById("btnPullOne")?.addEventListener("click", () => addPulls(1));
    document.getElementById("btnPullTen")?.addEventListener("click", () => addPulls(10));
    document.getElementById("btnReg5Win")?.addEventListener("click", () => register5Star(true));
    document.getElementById("btnReg5Lose")?.addEventListener("click", () => register5Star(false));
    document.getElementById("inputManualPity")?.addEventListener("change", (e) => {
      const cap = activeBanner === "repertoire" ? 100 : 80;
      const val = Math.max(0, Math.min(cap, parseInt(e.target.value, 10) || 0));
      const b = appState.banners[activeBanner];
      commitState({
        ...appState,
        banners: { ...appState.banners, [activeBanner]: { ...b, pity: val } }
      });
    });
    document.getElementById("chkManualGuaranteed")?.addEventListener("change", (e) => {
      const b = appState.banners[activeBanner];
      commitState({
        ...appState,
        banners: { ...appState.banners, [activeBanner]: { ...b, guaranteed: e.target.checked } }
      });
    });
    document.getElementById("wishHistoryList")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-del-wish]");
      if (!btn) return;
      const idx = parseInt(btn.dataset.delWish, 10);
      const b = appState.banners[activeBanner];
      commitState({
        ...appState,
        banners: {
          ...appState.banners,
          [activeBanner]: { ...b, history: b.history.filter((_, i) => i !== idx) }
        }
      });
    });

    // Google Drive sync actions
    document.getElementById("btnSpConnectDrive")?.addEventListener("click", () => SPDriveSync.connectGoogleDrive());
    document.getElementById("btnSpSyncNow")?.addEventListener("click", () => SPDriveSync.syncWithDrive(true).catch(() => {}));
    document.getElementById("btnSpDisconnectDrive")?.addEventListener("click", () => {
      SPDriveSync.disconnectGoogleDrive();
      showToast("Desconectado de Google Drive.");
    });
    document.getElementById("btnSpUseDrive")?.addEventListener("click", async () => {
      await SPDriveSync.resolveConflict("drive");
      appState = loadState();
      renderAll();
      showToast("Se cargó el respaldo desde Google Drive.");
    });
    document.getElementById("btnSpUseLocal")?.addEventListener("click", async () => {
      await SPDriveSync.resolveConflict("local");
      renderAll();
      showToast("Se subió tu respaldo local a Google Drive.");
    });

    // Export / Import / Reset
    document.getElementById("btnSpExportJson")?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `spirifly_silver_palace_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
    document.getElementById("btnSpImportJson")?.addEventListener("click", () => {
      document.getElementById("fileSpImportJson")?.click();
    });
    document.getElementById("fileSpImportJson")?.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const parsed = JSON.parse(evt.target.result);
          commitState(parsed);
          showToast("Respaldo de Silver Palace importado con éxito.");
        } catch (_) {
          showToast("El archivo JSON no es válido.");
        }
      };
      reader.readAsText(file);
    });
    document.getElementById("btnSpResetLocal")?.addEventListener("click", () => {
      if (!window.confirm("¿Seguro que quieres reiniciar tus datos locales de Silver Palace?")) return;
      commitState(SYNC.createDefaultState());
      showToast("Datos locales de Silver Palace reiniciados.");
    });
  }

  function init() {
    populateFilterSelects();
    applyLanguage();
    SPDriveSync.onStatusChange((status, message) => {
      renderDriveStatus(status, message);
      if (status === "synced") {
        appState = loadState();
        renderHeroStats();
        renderPlanner();
        renderWishes();
      }
    });

    try {
      const savedTab = localStorage.getItem(SP_STORAGE_KEYS.ACTIVE_TAB);
      if (savedTab) switchTab(savedTab);
    } catch (_) {}

    bindEvents();
    renderAll();

    if (localStorage.getItem(SP_STORAGE_KEYS.DRIVE_LINKED) === "true" && SPDriveSync.tokenIsFresh()) {
      SPDriveSync.syncWithDrive(false).catch(() => {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
