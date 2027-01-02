// =====================================================================
// GARANTÍA DEFENSIVA DE escapeHtml Y PUENTE RETROCOMPATIBLE DE ALMACENAMIENTO
// =====================================================================
if (typeof window !== "undefined" && typeof window.escapeHtml !== "function") {
  window.escapeHtml = function (text) {
    if (text === null || text === undefined) return "";
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };
}
if (typeof escapeHtml !== "function") {
  var escapeHtml = typeof window !== "undefined" ? window.escapeHtml : function (text) {
    if (text === null || text === undefined) return "";
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };
}

function getSpiriflyStorage(key, fallback) {
  if (fallback === undefined) fallback = null;
  try {
    const val = localStorage.getItem(`spirifly_${key}`);
    if (val !== null) return val;
    const legacyVal = localStorage.getItem(`teyvat_${key}`);
    if (legacyVal !== null) {
      try { localStorage.setItem(`spirifly_${key}`, legacyVal); } catch (_) {}
      return legacyVal;
    }
  } catch (_) {}
  return fallback;
}

function setSpiriflyStorage(key, value) {
  try {
    const strVal = String(value);
    localStorage.setItem(`spirifly_${key}`, strVal);
    localStorage.setItem(`teyvat_${key}`, strVal);
  } catch (_) {}
}

function parseSpiriflyStorage(key, fallback) {
  try {
    const raw = getSpiriflyStorage(key, null);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (_) {
    return fallback;
  }
}

function loadActiveAccountResin() {
  const activeAcc = (typeof AccountManager !== "undefined") ? AccountManager.getActiveAccountId() : (localStorage.getItem("account") || "main");
  try {
    const raw = localStorage.getItem(`${activeAcc}-resin`);
    if (raw) {
      const d = JSON.parse(raw);
      if (typeof d === "object" && d !== null) {
        return { val: d.val !== undefined ? Number(d.val) : 200, updated: d.updated ? Number(d.updated) : Date.now() };
      }
    }
  } catch (e) {}
  if (activeAcc === "main") {
    const legacyVal = parseInt(getSpiriflyStorage("resin_val", "200"), 10);
    const legacyTime = parseInt(getSpiriflyStorage("resin_updated_time", "0"), 10);
    return { val: !isNaN(legacyVal) ? legacyVal : 200, updated: legacyTime > 0 ? legacyTime : Date.now() };
  }
  return { val: 200, updated: Date.now() };
}

function saveActiveAccountResin(val, updatedTime) {
  const activeAcc = (typeof AccountManager !== "undefined") ? AccountManager.getActiveAccountId() : (localStorage.getItem("account") || "main");
  const data = { val: Math.max(0, Math.min(200, val)), updated: updatedTime || Date.now() };
  localStorage.setItem(`${activeAcc}-resin`, JSON.stringify(data));
  if (activeAcc === "main") {
    setSpiriflyStorage("resin_val", data.val);
    setSpiriflyStorage("resin_updated_time", data.updated);
  }
}
/* =====================================================================
   METADATA DEL INVENTARIO OFICIAL SEELIE (508 MATERIALES + RECURSOS)
   ===================================================================== */
const DEFAULT_SEELIE_OWNED = {};

if (typeof REAL_MASTER_MATERIALS !== "undefined" && !REAL_MASTER_MATERIALS["113021"]) {
  REAL_MASTER_MATERIALS["113021"] = {
    id: "113021",
    name: "Solvente de sueños",
    rank: 4,
    icon: "https://gi.yatta.moe/assets/UI/UI_ItemIcon_113021.png"
  };
}

function safeParseLocal(key, fallback) {
  try {
    let raw = localStorage.getItem(key);
    if (!raw && key.startsWith("teyvat_")) {
      const spiriKey = key.replace("teyvat_", "spirifly_");
      raw = localStorage.getItem(spiriKey);
    }
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed !== null && parsed !== undefined ? parsed : fallback;
  } catch (e) {
    console.warn(`Error al leer ${key} desde localStorage, usando respaldo seguro.`, e);
    return fallback;
  }
}

function getInitialRealOwned() {
  const activeAcc = (typeof AccountManager !== "undefined") ? AccountManager.getActiveAccountId() : (localStorage.getItem("account") || "main");
  const saved = safeParseLocal(`${activeAcc}-inventory`, null) || (activeAcc === "main" ? safeParseLocal("teyvat_real_owned_v1", null) : null);
  if (saved && typeof saved === "object" && Object.keys(saved).length > 0) {
    if (saved["223"] !== undefined && saved["113021"] === undefined) {
      saved["113021"] = saved["223"];
      delete saved["223"];
    }
    return Object.assign({}, DEFAULT_SEELIE_OWNED, saved);
  }
  return Object.assign({}, DEFAULT_SEELIE_OWNED);
}

const SEELIE_ORDER_112 = [
  112014, 112005, 112020, 112032, 112011, 112008, 112002, 112023, 112026, 112029,
  112035, 112038, 112041, 112044, 112047, 112050, 112053, 112056, 112059, 112062,
  112065, 112068, 112071, 112074, 112077, 112080, 112083, 112086, 112089, 112092,
  112095, 112098, 112101, 112104, 112107, 112110, 112113, 112116, 112119, 112122,
  112125, 112128, 112131, 112134, 112137, 112140, 112143, 112146, 112149, 112152,
  112155, 112158, 112017
];

function pushFamilyDescending(items, famSlice, cat, famId, extraFn) {
  const entries = famSlice.map((m, idx) => ({
    id: m.id,
    name: m.name,
    rarity: m.rank,
    cat: cat,
    family: famId,
    tier: idx + 1,
    icon: m.icon,
    ...(extraFn ? extraFn(m) : {})
  }));
  for (let k = entries.length - 1; k >= 0; k--) {
    items.push(entries[k]);
  }
}

function buildRealInventoryItems() {
  const mats = typeof REAL_MASTER_MATERIALS !== "undefined" ? REAL_MASTER_MATERIALS : {};
  const items = [];

  // 1. Enemigos Comunes y Élite (112), orden Genshin (mayor a menor rareza)
  const seen112 = new Set();
  SEELIE_ORDER_112.forEach((baseId) => {
    const famSlice = [];
    for (let s = 0; s < 3; s++) {
      const id = String(baseId + s);
      if (mats[id]) {
        famSlice.push(mats[id]);
        seen112.add(id);
      }
    }
    if (famSlice.length) {
      const cat = famSlice[0].rank === 1 ? "common" : "elite";
      const famId = "fam_" + baseId;
      pushFamilyDescending(items, famSlice, cat, famId);
    }
  });
  const extra112 = Object.values(mats)
    .filter((m) => parseInt(m.id) >= 112000 && parseInt(m.id) < 113000 && !seen112.has(String(m.id)))
    .sort((a, b) => parseInt(a.id) - parseInt(b.id));
  for (let i = 0; i < extra112.length; i += 3) {
    const famSlice = extra112.slice(i, i + 3);
    if (famSlice.length) {
      const cat = famSlice[0].rank === 1 ? "common" : "elite";
      pushFamilyDescending(items, famSlice, cat, "fam_" + famSlice[0].id);
    }
  }

  // 2. Materiales de Dominio de Armas (114), orden Genshin (mayor a menor rareza)
  const m114 = Object.values(mats).filter((m) => parseInt(m.id) >= 114000 && parseInt(m.id) < 115000);
  m114.sort((a, b) => parseInt(a.id) - parseInt(b.id));
  for (let i = 0; i < m114.length; i += 4) {
    const famSlice = m114.slice(i, i + 4);
    const famId = "fam_" + famSlice[0].id;
    pushFamilyDescending(items, famSlice, "domain", famId);
  }

  // 3. Jefes de Mundo (113 rank 4)
  const m113 = Object.values(mats).filter((m) => parseInt(m.id) >= 113000 && parseInt(m.id) < 114000);
  m113.filter((m) => m.rank < 5 && String(m.id) !== "113021" && String(m.id) !== "113063").sort((a, b) => parseInt(a.id) - parseInt(b.id)).forEach((m) => {
    items.push({
      id: m.id,
      name: m.name,
      rarity: m.rank,
      cat: "boss",
      family: null,
      tier: 1,
      icon: m.icon
    });
  });

  if (mats["113063"]) {
    const m = mats["113063"];
    items.push({id: m.id, name: m.name, rarity: m.rank, cat: "local", family: null, tier: 1, icon: m.icon});
  }

  // 4. Jefes Semanales (113 rank 5)
  m113.filter((m) => m.rank >= 5 && String(m.id) !== "113063").sort((a, b) => parseInt(a.id) - parseInt(b.id)).forEach((m) => {
    items.push({
      id: m.id,
      name: m.name,
      rarity: m.rank,
      cat: "weekly",
      family: null,
      tier: 1,
      icon: m.icon
    });
  });

  // 5. Gemas Elementales (1041), orden Genshin (mayor a menor rareza)
  const m1041 = Object.values(mats).filter((m) => parseInt(m.id) >= 104100 && parseInt(m.id) < 104200);
  m1041.sort((a, b) => parseInt(a.id) - parseInt(b.id));
  for (let i = 0; i < m1041.length; i += 4) {
    const famSlice = m1041.slice(i, i + 4);
    const famId = "fam_" + famSlice[0].id;
    pushFamilyDescending(items, famSlice, "gem", famId, (m) => ({
      nonCraftable: ["104101", "104102", "104103", "104104"].includes(String(m.id))
    }));
  }

  // 6. Libros de Talento (1043), orden Genshin (mayor a menor rareza)
  const m1043 = Object.values(mats).filter((m) => parseInt(m.id) >= 104300 && parseInt(m.id) < 104400 && m.id !== "104319");
  m1043.sort((a, b) => parseInt(a.id) - parseInt(b.id));
  for (let i = 0; i < m1043.length; i += 3) {
    const famSlice = m1043.slice(i, i + 3);
    const famId = "fam_" + famSlice[0].id;
    pushFamilyDescending(items, famSlice, "talent", famId);
  }
  // Corona de la Sabiduría
  if (mats["104319"]) {
    items.push({
      id: "104319",
      name: mats["104319"].name,
      rarity: 5,
      cat: "talent",
      family: null,
      tier: 1,
      icon: mats["104319"].icon
    });
  }

  // 7. Especialidades Locales (1000 & 1012)
  const mLocal = Object.values(mats).filter((m) => parseInt(m.id) >= 100000 && parseInt(m.id) < 104000);
  mLocal.sort((a, b) => parseInt(a.id) - parseInt(b.id));
  mLocal.forEach((m) => {
    items.push({
      id: m.id,
      name: m.name,
      rarity: m.rank,
      cat: "local",
      family: null,
      tier: 1,
      icon: m.icon
    });
  });

  return items;
}

const REAL_INVENTORY_ITEMS = buildRealInventoryItems();
const ACTIVE_INVENTORY = REAL_INVENTORY_ITEMS;

const state = {
  lang: getSpiriflyStorage("lang", "es"),
  activeTab: (() => {
    try {
      const hash = (window.location.hash || "").replace("#", "").replace("sec-", "");
      const tab = hash || localStorage.getItem("spirifly_active_tab") || "planner";
      const valid = ["planner", "farming", "inventory", "wishes", "theory", "sync"];
      return valid.includes(tab) ? tab : "planner";
    } catch (e) {
      return "planner";
    }
  })(),
  invCategory: "all",
  invSearch: "",
  invOnlyNeeded: Boolean(parseSpiriflyStorage("inv_only_needed", false)),
  selectedDayGroup: getTodayDayGroup(),
  farmingDay: new Date().getDay(),
  farmingResinFilter: "all",
  farmingCharFilter: "all",
  farmingMatFilter: "all",
  starredChars: Array.isArray(parseSpiriflyStorage("starred", [])) ? parseSpiriflyStorage("starred", []) : [],
  selectedElement: "ALL",
  selectedRole: "ALL",
  searchQuery: "",
  tcVisibleCount: 24,
  selectedBuildId: null,
  tcCatalogScrollY: 0,
  pendingBuildParam: null,
  autoResolveConflict: true,
  lastSyncTime: getSpiriflyStorage("last_sync", formatNow()),
  driveLinked: getSpiriflyStorage("drive_linked") === "true",
  userEmail: getSpiriflyStorage("drive_email", ""),
  wishData: parseSpiriflyStorage("wish_data", null) || JSON.parse(JSON.stringify(DEFAULT_WISH_DATA)),
  activeWishBanner: getSpiriflyStorage("active_wish_banner", "character"),
  wishTablePage: 1,
  wishTableRarityFilter: "ALL",
  wishTableSearch: "",
  activeWishUid: getSpiriflyStorage("active_wish_uid", "default"),
  rawWishes: [],
  topCurrency: parseSpiriflyStorage("top_currency", null) || getDefaultTopCurrency(),
  activePlans: (function() {
    const activeAcc = (typeof AccountManager !== "undefined") ? AccountManager.getActiveAccountId() : (localStorage.getItem("account") || "main");
    const raw = safeParseLocal(`${activeAcc}-goals`, null) || (activeAcc === "main" ? safeParseLocal("teyvat_active_plans_v4", null) : []);
    if (Array.isArray(raw)) {
      return raw;
    }
    return [];
  })(),
  realOwned: getInitialRealOwned(),
  tcCharKey: "Furina",
  tcTalentLevels: [9, 10, 10],
  // Filtros de la vista principal de Personajes
  mainCharFilter: {
    rarity: null,
    element: null,
    weapon: null,
    search: ""
  },
  // Filtros del Modal 1 (Catálogo de 113 Personajes en 5 columnas)
  rosterModalFilter: {
    rarity: null,
    element: null,
    weapon: null,
    hideAdded: false,
    search: ""
  },
  // Estado de edición temporal en el Modal 2 (Configuración del Personaje)
  cfgDraft: null,
  cfgActiveTab: "level",
  cfgOpenedFromRoster: false,

  // Filtros del Modal 1B (Catálogo de Armas Mejorables 4★ y 5★)
  weaponRosterFilter: {
    rarity: null,
    weapon: null,
    search: ""
  },
  // Estado de edición temporal en el Modal 2B (Configuración de Arma Independiente)
  soloWeapDraft: null,
  soloWeapOpenedFromRoster: false
};

function formatNow() {
  return new Date().toLocaleString("es-CL", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit"
  });
}

function updateSyncDisplay() {
  if (typeof renderMultiAccountUI === "function") {
    renderMultiAccountUI();
    return;
  }
  const t = (typeof I18N !== "undefined" && (I18N[state.lang] || I18N.es)) || {};
  const ts = t.sync || {};
  const isLinked = Boolean(state.driveLinked && state.userEmail);

  const badgeBox = document.getElementById("gdriveAutoSyncStatus");
  const badgeLbl = document.getElementById("lblDriveStatusBadge");
  if (badgeLbl) {
    badgeLbl.textContent = isLinked
      ? (ts.statusSyncedBadge || "Drive: Sincronizado")
      : (ts.statusLocalBadge || "Drive: Desvinculado (Modo Local)");
  }
  if (badgeBox) {
    badgeBox.style.borderColor = isLinked ? "rgba(74, 222, 128, 0.35)" : "rgba(148, 163, 184, 0.35)";
    badgeBox.style.color = isLinked ? "#86efac" : "#cbd5e1";
    badgeBox.style.background = isLinked ? "rgba(34, 197, 94, 0.12)" : "rgba(148, 163, 184, 0.12)";
  }

  const emailEl = document.getElementById("lblCurrentDriveEmail");
  if (emailEl) {
    emailEl.textContent = isLinked
      ? state.userEmail
      : (ts.noAccountLinked || "Sin cuenta vinculada (Solo guardado local)");
    emailEl.style.color = isLinked ? "#ffffff" : "#94a3b8";
  }

  const stateEl = document.getElementById("lblDriveSyncStateText");
  if (stateEl) {
    if (isLinked) {
      stateEl.style.color = "#4ade80";
      stateEl.innerHTML = `<img src="assets/ui/check.svg" style="width:14px;height:14px;" alt="" /> ${escapeHtml(ts.stateSynced || "Sincronizado con Google Drive")}`;
    } else {
      stateEl.style.color = "#fbbf24";
      stateEl.innerHTML = `<img src="assets/ui/lock.svg" style="width:14px;height:14px;" alt="" /> ${escapeHtml(ts.stateUnlinked || "Desconectado de Google Drive (Guardado Local Activo)")}`;
    }
  }

  const s1 = document.getElementById("seelieSyncTimestamp");
  if (s1) {
    s1.textContent = `${ts.lastSyncPrefix || "Última sincronización:"} ${state.lastSyncTime}`;
  }

  const btnChange = document.getElementById("lblBtnChangeDrive");
  if (btnChange) {
    btnChange.textContent = isLinked
      ? (ts.btnSelectChange || "Seleccionar / Cambiar Cuenta")
      : (ts.btnConnectAccount || "Vincular Cuenta Google");
  }

  const btnUnlink = document.getElementById("btnUnlinkDrive");
  if (btnUnlink) {
    btnUnlink.style.display = isLinked ? "" : "none";
  }
  const btnSyncNow = document.getElementById("btnSyncDriveNow");
  if (btnSyncNow) {
    btnSyncNow.style.display = isLinked ? "" : "none";
  }
}

function triggerDriveSyncStamp() {
  setSpiriflyStorage("data_last_modified", new Date().toISOString());
  if (typeof GoogleDriveSyncEngine !== "undefined") GoogleDriveSyncEngine.scheduleSync();
}

function getDefaultTopCurrency() {
  const map = {};
  TOP_CURRENCY_ITEMS.forEach((item) => { map[item.id] = item.owned; });
  return map;
}

function getDefaultInventoryOwned() {
  const map = {};
  ACTIVE_INVENTORY.forEach((item) => { map[item.id] = item.owned; });
  return map;
}

function getTodayDayGroup() {
  const day = new Date().getDay();
  if (day === 0) return 0;
  if (day === 1 || day === 4) return 1;
  if (day === 2 || day === 5) return 2;
  return 3;
}

function getPityClass(pity) {
  if (pity <= 44) return "low";
  if (pity <= 73) return "mid";
  return "high";
}

function getRequiredMaterialsMap() {
  const totalReq = {};
  state.activePlans.forEach((plan) => {
    if (plan.active === false) return;
    const planReq = computePlanRequirements(plan);
    Object.entries(planReq).forEach(([matId, qty]) => {
      totalReq[matId] = (totalReq[matId] || 0) + qty;
    });
  });
  return totalReq;
}

function showSynthToast(msg) {
  const el = document.getElementById("synthFeedbackMsg");
  if (!el) return;
  el.innerHTML = msg;
  el.style.display = "block";
  clearTimeout(showSynthToast._timer);
  showSynthToast._timer = setTimeout(() => {
    el.style.display = "none";
  }, 4500);
}

/**
 * Helper de diálogos in-app accesibles (reemplaza alert/confirm/prompt nativos).
 */
function openInAppDialog({ title = "Spirifly", message = "", mode = "alert", defaultValue = "", placeholder = "", inputMode = "", confirmText = "Aceptar", cancelText = "Cancelar" } = {}) {
  return new Promise((resolve) => {
    const prevFocus = document.activeElement;
    const backdrop = document.createElement("div");
    backdrop.className = "sp-dialog-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");

    const box = document.createElement("div");
    box.className = "sp-dialog-box";

    const h = document.createElement("h3");
    h.className = "sp-dialog-title";
    h.textContent = title;
    box.appendChild(h);

    const p = document.createElement("p");
    p.className = "sp-dialog-msg";
    p.textContent = message;
    box.appendChild(p);

    let inputEl = null;
    if (mode === "prompt") {
      inputEl = document.createElement("input");
      inputEl.type = "text";
      inputEl.className = "input-field sp-dialog-input";
      inputEl.value = defaultValue == null ? "" : String(defaultValue);
      if (placeholder) inputEl.placeholder = placeholder;
      if (inputMode) inputEl.setAttribute("inputmode", inputMode);
      box.appendChild(inputEl);
    }

    const actions = document.createElement("div");
    actions.className = "sp-dialog-actions";

    const cleanup = (val) => {
      document.removeEventListener("keydown", onKey, true);
      backdrop.remove();
      if (prevFocus && prevFocus.isConnected && typeof prevFocus.focus === "function") {
        prevFocus.focus({ preventScroll: true });
      }
      resolve(val);
    };

    const onKey = (ev) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        ev.stopPropagation();
        cleanup(mode === "prompt" ? null : false);
      } else if (ev.key === "Enter" && mode === "prompt" && ev.target === inputEl) {
        ev.preventDefault();
        cleanup(inputEl.value);
      }
    };

    if (mode === "confirm" || mode === "prompt") {
      const btnCancel = document.createElement("button");
      btnCancel.type = "button";
      btnCancel.className = "action-btn secondary btn-sm";
      btnCancel.textContent = cancelText;
      btnCancel.addEventListener("click", () => cleanup(mode === "prompt" ? null : false));
      actions.appendChild(btnCancel);
    }

    const btnOk = document.createElement("button");
    btnOk.type = "button";
    btnOk.className = "action-btn btn-sm";
    btnOk.textContent = confirmText;
    btnOk.addEventListener("click", () => {
      if (mode === "prompt") cleanup(inputEl.value);
      else cleanup(true);
    });
    actions.appendChild(btnOk);

    box.appendChild(actions);
    backdrop.appendChild(box);
    backdrop.addEventListener("click", (ev) => {
      if (ev.target === backdrop) cleanup(mode === "prompt" ? null : false);
    });

    document.body.appendChild(backdrop);
    document.addEventListener("keydown", onKey, true);
    if (inputEl) {
      inputEl.focus({ preventScroll: true });
      inputEl.select();
    } else {
      btnOk.focus({ preventScroll: true });
    }
  });
}

function spDialogAlert(message, title = "Spirifly") {
  return openInAppDialog({ title, message, mode: "alert", confirmText: "Entendido" });
}
function spDialogConfirm(message, title = "Confirmar acción", confirmText = "Confirmar", cancelText = "Cancelar") {
  return openInAppDialog({ title, message, mode: "confirm", confirmText, cancelText });
}
function spDialogPrompt(message, defaultValue = "", { title = "Spirifly", placeholder = "", inputMode = "", confirmText = "Guardar", cancelText = "Cancelar" } = {}) {
  return openInAppDialog({ title, message, mode: "prompt", defaultValue, placeholder, inputMode, confirmText, cancelText });
}

function populateWishManualCharDatalist() {
  const list = document.getElementById("wishManualCharList");
  if (!list || list.children.length > 0) return;
  if (typeof REAL_CHARACTERS === "undefined" || !REAL_CHARACTERS) return;
  const names = Object.keys(REAL_CHARACTERS).sort((a, b) => a.localeCompare(b));
  const frag = document.createDocumentFragment();
  names.forEach((name) => {
    const opt = document.createElement("option");
    opt.value = name;
    frag.appendChild(opt);
  });
  list.appendChild(frag);
}

/**
 * Calcula cuántos materiales de este ítem se pueden sintetizar al estilo Seelie.me.
 * Si aprietas en un nivel superior (ej. el más raro), calcula la cascada de síntesis
 * desde los niveles inferiores, asegurando que cada nivel inferior cubra primero
 * exactamente su requerimiento activo y permitiendo que todo el excedente ascienda
 * hacia el ítem seleccionado.
 */
function getSafeCraftableCount(item, reqMap) {
  if (!item || !item.family || item.nonCraftable || item.tier <= 1) return 0;
  const fam = REAL_INVENTORY_ITEMS
    .filter((x) => x.family === item.family && x.tier <= item.tier)
    .sort((a, b) => a.tier - b.tier);

  if (fam.length < 2) return 0;

  let availPool = 0;
  for (const it of fam) {
    if (it.tier < item.tier) {
      const owned = getRealOwned(it.id);
      const req = (reqMap && reqMap[it.id]) || 0;
      const tot = owned + availPool;
      const surplus = Math.max(0, tot - req);
      availPool = Math.floor(surplus / 3);
    } else {
      return availPool;
    }
  }
  return availPool;
}

function synthesizeSingleItem(targetItemId, maxSurplus = false) {
  const reqMap = getRequiredMaterialsMap();
  const targetItem = REAL_INVENTORY_ITEMS.find((x) => x.id === targetItemId);
  if (!targetItem || !targetItem.family || targetItem.nonCraftable || targetItem.tier <= 1) return;

  const fam = REAL_INVENTORY_ITEMS
    .filter((x) => x.family === targetItem.family && x.tier <= targetItem.tier)
    .sort((a, b) => a.tier - b.tier);

  if (fam.length < 2) return;

  const maxCraftable = getSafeCraftableCount(targetItem, reqMap);
  if (maxCraftable <= 0) {
    showSynthToast(`<img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> No hay materiales excedentes suficientes en los niveles inferiores para sintetizar "${targetItem.name}" protegiendo tus metas activas.`);
    return;
  }

  const ownedTarget = getRealOwned(targetItem.id);
  const reqTarget = (reqMap && reqMap[targetItem.id]) || 0;
  const missingTarget = Math.max(0, reqTarget - ownedTarget);

  let amountToCraft = 1;
  if (maxSurplus || missingTarget === 0) {
    amountToCraft = maxCraftable;
  } else {
    amountToCraft = Math.min(maxCraftable, missingTarget);
  }
  amountToCraft = Math.max(1, Math.min(amountToCraft, maxCraftable));

  // 1. Determinar cuánto debe entregar cada nivel inferior hacia arriba
  const transferUp = {};
  for (const it of fam) {
    transferUp[it.tier] = 0;
  }
  transferUp[targetItem.tier - 1] = amountToCraft * 3;

  for (let i = targetItem.tier - 1; i >= 2; i--) {
    const curIt = fam.find((x) => x.tier === i);
    if (!curIt) continue;
    const req_i = (reqMap && reqMap[curIt.id]) || 0;
    const needed_i = req_i + transferUp[i];
    const owned_i = getRealOwned(curIt.id);
    const shortfall = Math.max(0, needed_i - owned_i);
    transferUp[i - 1] = shortfall * 3;
  }

  // 2. Aplicar transferencias de abajo hacia arriba en el inventario real
  for (let i = 1; i < targetItem.tier; i++) {
    const curIt = fam.find((x) => x.tier === i);
    const nextIt = fam.find((x) => x.tier === i + 1);
    const consumed = transferUp[i];
    if (consumed > 0 && curIt && nextIt) {
      const produced = Math.floor(consumed / 3);
      state.realOwned[curIt.id] = Math.max(0, getRealOwned(curIt.id) - consumed);
      state.realOwned[nextIt.id] = getRealOwned(nextIt.id) + produced;
    }
  }

  saveRealOwned();
  triggerDriveSyncStamp();
  renderVisualInventory();
  renderCharacterWeaponPlanner();
  if (state.activeTab === "farming" && typeof renderFarming === "function") {
    renderFarming();
  }
  if (typeof refreshFarmingQuickInvIfOpen === "function") {
    refreshFarmingQuickInvIfOpen();
  }

  showSynthToast(`<img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> <strong>Alquimia Seelie:</strong> Sintetizaste +${amountToCraft} de "${targetItem.name}" ajustando los niveles inferiores para dejar cubiertas tus metas.`);
}

function synthesizeAllSafe() {
  let totalCrafted = 0;
  const reqMap = getRequiredMaterialsMap();

  // Agrupar familias de materiales
  const families = new Set(REAL_INVENTORY_ITEMS.filter((x) => x.family && !x.nonCraftable).map((x) => x.family));

  families.forEach((famId) => {
    const fam = REAL_INVENTORY_ITEMS
      .filter((x) => x.family === famId)
      .sort((a, b) => a.tier - b.tier);

    if (fam.length < 2) return;

    for (let t = 2; t <= fam.length; t++) {
      const targetItem = fam.find((x) => x.tier === t);
      if (!targetItem) continue;

      const owned = getRealOwned(targetItem.id);
      const req = (reqMap && reqMap[targetItem.id]) || 0;
      const missing = Math.max(0, req - owned);
      const craftable = getSafeCraftableCount(targetItem, reqMap);

      if (craftable > 0 && missing > 0) {
        const qty = Math.min(craftable, missing);
        if (qty > 0) {
          // Ejecutar síntesis de esta cantidad hacia targetItem
          const transferUp = {};
          for (const it of fam) transferUp[it.tier] = 0;
          transferUp[targetItem.tier - 1] = qty * 3;

          for (let i = targetItem.tier - 1; i >= 2; i--) {
            const curIt = fam.find((x) => x.tier === i);
            if (!curIt) continue;
            const req_i = (reqMap && reqMap[curIt.id]) || 0;
            const needed_i = req_i + transferUp[i];
            const owned_i = getRealOwned(curIt.id);
            const shortfall = Math.max(0, needed_i - owned_i);
            transferUp[i - 1] = shortfall * 3;
          }

          for (let i = 1; i < targetItem.tier; i++) {
            const curIt = fam.find((x) => x.tier === i);
            const nextIt = fam.find((x) => x.tier === i + 1);
            const consumed = transferUp[i];
            if (consumed > 0 && curIt && nextIt) {
              const produced = Math.floor(consumed / 3);
              state.realOwned[curIt.id] = Math.max(0, getRealOwned(curIt.id) - consumed);
              state.realOwned[nextIt.id] = getRealOwned(nextIt.id) + produced;
            }
          }
          totalCrafted += qty;
        }
      }
    }
  });

  saveRealOwned();
  triggerDriveSyncStamp();
  renderVisualInventory();
  renderCharacterWeaponPlanner();
  if (state.activeTab === "farming" && typeof renderFarming === "function") {
    renderFarming();
  }
  if (typeof refreshFarmingQuickInvIfOpen === "function") {
    refreshFarmingQuickInvIfOpen();
  }

  if (totalCrafted > 0) {
    showSynthToast(`<img src="assets/ui/check.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> <strong>¡Alquimia completada!</strong> Se sintetizaron ${totalCrafted} materiales de mayor rareza protegiendo todas las metas de tus niveles inferiores.`);
  } else {
    showSynthToast(`<img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> Todos tus materiales están ajustados a las metas de tus personajes o no hay excedentes combinables disponibles.`);
  }
}

const GUIDE_SLUGS = new Set([
  "aino","albedo","alhaitham","aloy","alyosha","amber","anastasya","arlecchino","ayaka","ayato","baizhu","barbara","beidou","bennett","candace","charlotte","chasca","chevreuse","chiori","chongyun","citlali","clorinde","collei","columbina","cyno","dahlia","danica","dehya","diluc","diona","dori","durin","emilie","escoffier","eula","faruzan","fischl","flins","freminet","furina","gaming","ganyu","gorou","heizou","hu-tao","iansan","ifa","illuga","ineffa","itto","jahoda","jean","kachina","kaeya","kaveh","kazuha","keqing","kinich","kirara","klee","kokomi","kuki-shinobu","lan-yan","lauma","layla","linnea","lisa","lohen","lynette","lyney","mavuika","mika","mitya","mizuki","mona","mualani","nahida","navia","nefer","neuvillette","nicole","nilou","ningguang","noelle","odette","ororon","prune","qiqi","raiden","razor","rosaria","sandrone","sara","sayu","sethos","shenhe","sigewinne","skirk","sucrose","tartaglia","thoma","tighnari","traveler-anemo","traveler-cryo","traveler-dendro","traveler-electro","traveler-geo","traveler-hydro","traveler-pyro","valeriy","varesa","varka","venti","vesna","vodyanitsa","wanderer","wriothesley","xiangling","xianyun","xiao","xilonen","xingqiu","xinyan","yae-miko","yanfei","yaoyao","yelan","yoimiya","yun-jin","zhongli","zibai"
]);

const GUIDE_TO_ROSTER_ALIAS = {
  alhaitham: "Alhacén",
  alhacen: "Alhacén",
  anastasia: "Anastasia",
  anastasya: "Anastasia",
  columbina: "Colombina",
  danica: "Dánica",
  kazuha: "Kaedehara Kazuha",
  raiden: "Shogun Raiden",
  raidenshogun: "Shogun Raiden",
  xingqiu: "Xingchiu",
  valeri: "Valeri",
  valeriy: "Valeri",
  marionette: "Sandrone",
  itto: "Arataki Itto",
  ayaka: "Kamisato Ayaka",
  ayato: "Kamisato Ayato",
  keqing: "Keching",
  layla: "Laila",
  kokomi: "Sangonomiya Kokomi",
  sucrose: "Sacarosa",
  wanderer: "Trotamundos",
  alyosha: "Aliosha",
  mizuki: "Yumemizuki Mizuki",
  heizou: "Shikanoin Heizou",
  ningguang: "Ninguang",
  sara: "Kujou Sara",
  tighnari: "Tignari",
  "traveler anemo": "Viajero",
  traveleranemo: "Viajero",
  "traveler geo": "Viajero",
  travelergeo: "Viajero",
  "traveler electro": "Viajero",
  travelerelectro: "Viajero",
  "traveler dendro": "Viajero",
  travelerdendro: "Viajero",
  "traveler hydro": "Viajero",
  travelerhydro: "Viajero",
  "traveler cryo": "Viajero",
  travelercryo: "Viajero",
  "traveler pyro": "Viajero",
  travelerpyro: "Viajero"
};

const ROSTER_TO_GUIDE_SLUG = {
  "alhacen": "alhaitham",
  "alhacen alhaitham": "alhaitham",
  "colombina": "columbina",
  "columbina damselette": "columbina",
  "anastasia": "anastasya",
  "anastasya": "anastasya",
  "danica": "danica",
  "kaedehara kazuha": "kazuha",
  "shogun raiden": "raiden",
  "raiden shogun": "raiden",
  "xingchiu": "xingqiu",
  "valeri": "valeriy",
  "valeriy": "valeriy",
  "sandrone marionette": "sandrone",
  "xianyun preservadora de nubes": "xianyun"
};

function normalizeCharLookupKey(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[()_\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getCharacterGuideSlug(ch) {
  if (!ch) return null;
  const hyphenId = String(ch.id || "").trim().toLowerCase().replace(/_/g, "-");
  if (hyphenId && GUIDE_SLUGS.has(hyphenId)) return hyphenId;
  const rawId = normalizeCharLookupKey(ch.id);
  if (GUIDE_SLUGS.has(rawId)) return rawId;
  if (ROSTER_TO_GUIDE_SLUG[rawId]) return ROSTER_TO_GUIDE_SLUG[rawId];
  const candidates = [ch.name && ch.name.es, ch.name && ch.name.en, ch.key];
  for (const cand of candidates) {
    const norm = normalizeCharLookupKey(cand);
    if (!norm) continue;
    if (GUIDE_SLUGS.has(norm)) return norm;
    if (ROSTER_TO_GUIDE_SLUG[norm]) return ROSTER_TO_GUIDE_SLUG[norm];
    const firstWord = norm.split(" ")[0];
    if (GUIDE_SLUGS.has(firstWord)) return firstWord;
  }
  return null;
}

function resolvePlannerCharKey(rawQuery) {
  const raw = String(rawQuery || "").trim();
  if (!raw) return null;
  const catalog = (typeof REAL_CHAR_BY_NAME !== "undefined" && REAL_CHAR_BY_NAME)
    ? REAL_CHAR_BY_NAME
    : ((typeof CHARACTER_CATALOG !== "undefined" && CHARACTER_CATALOG) ? CHARACTER_CATALOG : {});
  const keys = Object.keys(catalog);
  if (catalog[raw]) return raw;

  const norm = normalizeCharLookupKey(raw);
  const compact = norm.replace(/\s+/g, "");
  if (GUIDE_TO_ROSTER_ALIAS[compact] && catalog[GUIDE_TO_ROSTER_ALIAS[compact]]) {
    return GUIDE_TO_ROSTER_ALIAS[compact];
  }
  if (GUIDE_TO_ROSTER_ALIAS[norm] && catalog[GUIDE_TO_ROSTER_ALIAS[norm]]) {
    return GUIDE_TO_ROSTER_ALIAS[norm];
  }

  for (const k of keys) {
    if (normalizeCharLookupKey(k) === norm) return k;
  }
  const firstWord = norm.split(" ")[0];
  if (firstWord) {
    for (const k of keys) {
      if (normalizeCharLookupKey(k).split(" ")[0] === firstWord) return k;
    }
  }
  return null;
}

if (typeof window !== "undefined") {
  window.SpiriflyIntegration = {
    resolvePlannerCharKey,
    getCharacterGuideSlug
  };
}

/* =====================================================================
   CARGA BAJO DEMANDA DE BUNDLES PESADOS E I18N DE LOOTBAR
   ===================================================================== */
const _lazyScriptPromises = new Map();
let _buildsBundlePromise = null;

function loadScriptOnce(src) {
  if (_lazyScriptPromises.has(src)) return _lazyScriptPromises.get(src);
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      _lazyScriptPromises.delete(src);
      script.remove();
      reject(new Error(`No se pudo cargar ${src}`));
    };
    document.head.appendChild(script);
  });
  _lazyScriptPromises.set(src, promise);
  return promise;
}

function hasBuildsDataLoaded() {
  return typeof CHARACTER_BUILDS_DB !== "undefined" && Array.isArray(CHARACTER_BUILDS_DB) && CHARACTER_BUILDS_DB.length > 0;
}

function ensureBuildsBundlesLoaded() {
  if (hasBuildsDataLoaded()) return Promise.resolve();
  if (_buildsBundlePromise) return _buildsBundlePromise;
  _buildsBundlePromise = loadScriptOnce("assets/data/simulator-original.js?v=2.10.13")
    .then(() => loadScriptOnce("data_builds.js?v=2.10.16"))
    .then(() => {
      if (document.getElementById("tcSimCharSelect")) {
        populateTheorycraftSimulatorSelect();
        if (state.tcCharKey) loadCharacterRecommendedStats(state.tcCharKey);
      }
      initTheoryRotations();
    })
    .catch((err) => {
      _buildsBundlePromise = null;
      throw err;
    });
  return _buildsBundlePromise;
}

function showDiscreteLangToast(msg) {
  let toast = document.getElementById("spiriflyGlobalToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "spiriflyGlobalToast";
    toast.className = "spirifly-global-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("visible");
  clearTimeout(showDiscreteLangToast._timer);
  showDiscreteLangToast._timer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 2500);
}

function ensureI18nDictionaryLoaded() {
  if (typeof window !== "undefined" && typeof window.getWeaponTranslatedName === "function") {
    return Promise.resolve();
  }
  const langSelect = document.getElementById("langSelect");
  const loadingLabels = {
    es: "Cargando traducciones...",
    en: "Loading translations...",
    pt: "Carregando traduções...",
    ja: "翻訳を読み込み中...",
    ko: "번역을 불러오는 중..."
  };
  if (langSelect) {
    langSelect.disabled = true;
    langSelect.setAttribute("aria-busy", "true");
  }
  showDiscreteLangToast(loadingLabels[state.lang] || loadingLabels.es);
  return loadScriptOnce("i18n_dictionary.js?v=2.11.0").finally(() => {
    if (langSelect) {
      langSelect.disabled = false;
      langSelect.removeAttribute("aria-busy");
    }
  });
}

async function ensureAndRenderTheoryTab() {
  const container = document.getElementById("tcCardsContainer");
  if (!hasBuildsDataLoaded() && container && container.children.length === 0) {
    const loadingMsg = {
      es: "Cargando base de datos de builds...",
      en: "Loading builds database...",
      pt: "Carregando base de builds...",
      ja: "ビルドデータを読み込み中...",
      ko: "빌드 데이터를 불러오는 중..."
    };
    container.innerHTML = `<p style="color:var(--text-muted);padding:1.25rem;text-align:center;">${escapeHtml(loadingMsg[state.lang] || loadingMsg.es)}</p>`;
  }
  try {
    const tasks = [ensureBuildsBundlesLoaded()];
    if (state.lang !== "es") tasks.push(ensureI18nDictionaryLoaded().catch(() => {}));
    await Promise.all(tasks);
  } catch (err) {
    if (container && !hasBuildsDataLoaded()) {
      const errMsg = {
        es: "No se pudieron cargar las builds. Verifica tu conexión e inténtalo nuevamente.",
        en: "Could not load builds. Please check your connection and try again.",
        pt: "Não foi possível carregar as builds. Verifique sua conexão e tente novamente.",
        ja: "ビルドデータを読み込めませんでした。接続を確認して再試行してください。",
        ko: "빌드를 불러오지 못했습니다. 연결을 확인하고 다시 시도해 주세요."
      };
      container.innerHTML = `<p style="color:#fca5a5;padding:1.25rem;text-align:center;">${escapeHtml(errMsg[state.lang] || errMsg.es)}</p>`;
    }
    return;
  }
  renderTheorycraftFilters();
  renderTheorycraft();
  calculateFullCharacterTheorycraft();
  initTheoryRotations();
}

const LOOTBAR_BANNER_I18N = {
  es: {
    ariaLabel: "Recargas de Cristales Génesis en LootBar",
    title: "¿Te faltan deseos para el banner actual?",
    badge: "Enlace de afiliado",
    descBefore: "Recarga Cristales Génesis o Bendición Lunar en ",
    descAfter: " y apoya el mantenimiento gratuito de Spirifly sin costo extra.",
    cta: "Ver recargas en LootBar",
    newTabSr: " (se abre en una pestaña nueva)"
  },
  en: {
    ariaLabel: "Genesis Crystal top-ups on LootBar",
    title: "Short on wishes for the current banner?",
    badge: "Affiliate link",
    descBefore: "Top up Genesis Crystals or Welkin Moon on ",
    descAfter: " and support free Spirifly hosting at no extra cost.",
    cta: "View top-ups on LootBar",
    newTabSr: " (opens in a new tab)"
  },
  pt: {
    ariaLabel: "Recargas de Cristais Gênesis na LootBar",
    title: "Faltam desejos para o banner atual?",
    badge: "Link de afiliado",
    descBefore: "Recarregue Cristais Gênesis ou Bênção da Lua Nova na ",
    descAfter: " e apoie o Spirifly gratuito sem custo extra.",
    cta: "Ver recargas na LootBar",
    newTabSr: " (abre em uma nova aba)"
  },
  ja: {
    ariaLabel: "LootBarでの創世結晶チャージ",
    title: "現在のガチャに向けて原石が足りませんか？",
    badge: "アフィリエイト",
    descBefore: "",
    descAfter: " で創世結晶や空月の祝福をチャージすると、追加費用なしでSpiriflyの運営を支援できます。",
    cta: "LootBarでチャージを見る",
    newTabSr: " (新しいタブで開きます)"
  },
  ko: {
    ariaLabel: "LootBar 창세의 결정 충전",
    title: "이번 픽업에 기원이 부족하신가요?",
    badge: "제휴 링크",
    descBefore: "",
    descAfter: "에서 창세의 결정이나 공월의 축복을 충전하면 추가 비용 없이 Spirifly 무료 운영을 후원할 수 있습니다.",
    cta: "LootBar 충전 보기",
    newTabSr: " (새 탭에서 열림)"
  }
};

/* =====================================================================
   INICIALIZACIÓN DE LA APLICACIÓN
   ===================================================================== */
function initApp() {
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang && typeof I18N !== "undefined" && I18N[urlLang]) {
    state.lang = urlLang;
  }
  const langSelect = document.getElementById("langSelect");
  langSelect.value = state.lang;
  langSelect.addEventListener("change", (e) => {
    state.lang = e.target.value;
    setSpiriflyStorage("lang", state.lang);
    triggerDriveSyncStamp();
    document.documentElement.lang = state.lang;
    if (state.lang !== "es") {
      ensureI18nDictionaryLoaded().then(() => renderAll()).catch(() => renderAll());
    } else {
      renderAll();
    }
  });

  if (state.lang !== "es") {
    ensureI18nDictionaryLoaded().then(() => renderAll()).catch(() => {});
  }

  const tutorialLangSelect = document.getElementById("tutorialLangSelect");
  tutorialLangSelect.addEventListener("change", () => {
    langSelect.value = tutorialLangSelect.value;
    langSelect.dispatchEvent(new Event("change"));
  });

  // Pre-carga silenciosa de builds al acercar el cursor o enfocar la pestaña Builds
  const navTheoryBtn = document.getElementById("navTheory");
  if (navTheoryBtn) {
    const preloadBuilds = () => { ensureBuildsBundlesLoaded().catch(() => {}); };
    navTheoryBtn.addEventListener("pointerenter", preloadBuilds, { once: true });
    navTheoryBtn.addEventListener("focus", preloadBuilds, { once: true });
  }

  // Sincronizar estado visual de navegación inicial sin parpadeos
  document.querySelectorAll(".nav-btn").forEach((b) => {
    const isAct = b.dataset.tab === state.activeTab;
    b.classList.toggle("active", isAct);
    b.setAttribute("aria-selected", String(isAct));
  });
  document.querySelectorAll(".tool-section").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `sec-${state.activeTab}`);
  });
  document.documentElement.setAttribute("data-active-tab", state.activeTab);

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const wasSameTab = state.activeTab === btn.dataset.tab;
      state.activeTab = btn.dataset.tab;
      if (wasSameTab && btn.dataset.tab === "theory" && state.selectedBuildId && !state.pendingBuildParam) {
        state.selectedBuildId = null;
      }
      try {
        localStorage.setItem("spirifly_active_tab", state.activeTab);
      } catch (e) {}
      if (history.replaceState) {
        history.replaceState(null, null, `#${state.activeTab}`);
      }
      document.documentElement.setAttribute("data-active-tab", state.activeTab);
      document.querySelectorAll(".nav-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.querySelectorAll(".tool-section").forEach((sec) => {
        sec.classList.toggle("active", sec.id === `sec-${state.activeTab}`);
      });
      if (state.activeTab === "inventory") {
        renderVisualInventory();
      } else if (state.activeTab === "farming") {
        renderFarming();
      } else if (state.activeTab === "wishes") {
        renderWishesDashboard();
      } else if (state.activeTab === "theory") {
        ensureAndRenderTheoryTab();
      } else if (state.activeTab === "sync") {
        updateSyncDisplay();
        renderProfileManager();
      } else if (state.activeTab === "planner") {
        if (typeof renderCharacterWeaponPlanner === "function") {
          renderCharacterWeaponPlanner();
        }
      }
    });
  });

  const topPill = document.getElementById("topSyncPill");
  if (topPill) {
    topPill.addEventListener("click", () => {
      document.querySelector('[data-tab="sync"]').click();
    });
  }

  // Eventos de cuenta de Google Drive (Seleccionar/Cambiar cuenta, Sincronizar ahora, Quitar Drive)
  const btnOpenDriveForm = document.getElementById("btnOpenDriveAccountForm");
  const driveFormBox = document.getElementById("driveAccountFormBox");
  const inputDriveEmail = document.getElementById("inputDriveEmail");
  const btnSaveDriveEmail = document.getElementById("btnSaveDriveEmail");
  const btnCancelDriveEmail = document.getElementById("btnCancelDriveEmail");
  const btnSyncDriveNow = document.getElementById("btnSyncDriveNow");
  const btnUnlinkDrive = document.getElementById("btnUnlinkDrive");

  if (btnOpenDriveForm && driveFormBox) {
    btnOpenDriveForm.addEventListener("click", () => {
      const isHidden = driveFormBox.style.display === "none";
      driveFormBox.style.display = isHidden ? "block" : "none";
      if (isHidden && inputDriveEmail) {
        inputDriveEmail.value = state.driveLinked ? (state.userEmail || "") : "";
        inputDriveEmail.focus();
      }
    });
  }

  if (btnCancelDriveEmail && driveFormBox) {
    btnCancelDriveEmail.addEventListener("click", () => {
      driveFormBox.style.display = "none";
    });
  }

  if (btnSaveDriveEmail && inputDriveEmail && driveFormBox) {
    const saveEmailAction = () => {
      const val = inputDriveEmail.value.trim();
      if (!val || !val.includes("@")) {
        inputDriveEmail.focus();
        return;
      }
      setSpiriflyStorage("drive_email", val);
      driveFormBox.style.display = "none";
      connectGoogleDrive();
    };
    btnSaveDriveEmail.addEventListener("click", saveEmailAction);
    inputDriveEmail.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") saveEmailAction();
      if (ev.key === "Escape") driveFormBox.style.display = "none";
    });
  }

  // The Drive engine owns the sync button; clicking it is not a data edit.

  if (btnUnlinkDrive) {
    btnUnlinkDrive.addEventListener("click", () => {
      disconnectGoogleDrive();
      if (driveFormBox) driveFormBox.style.display = "none";
      updateSyncDisplay();
    });
  }

  // Buscador de Inventario (debounce 120ms, respuesta inmediata al limpiar)
  let invSearchTimer = null;
  document.getElementById("invSearchInput").addEventListener("input", (e) => {
    const val = e.target.value.trim().toLowerCase();
    clearTimeout(invSearchTimer);
    if (val === "") {
      state.invSearch = "";
      renderInventoryMatrix();
      return;
    }
    invSearchTimer = setTimeout(() => {
      state.invSearch = val;
      renderInventoryMatrix();
    }, 120);
  });

  // Botón Filtro Solo Necesarios
  const btnToggleNeeded = document.getElementById("btnToggleOnlyNeeded");
  if (btnToggleNeeded) {
    btnToggleNeeded.addEventListener("click", () => {
      state.invOnlyNeeded = !state.invOnlyNeeded;
      setSpiriflyStorage("inv_only_needed", JSON.stringify(state.invOnlyNeeded));
      triggerDriveSyncStamp();
      renderInventoryHeaderTabs();
      renderInventoryMatrix();
    });
  }

  document.getElementById("btnSmartSynthAll").addEventListener("click", synthesizeAllSafe);

  const helpBtn = document.getElementById("btnInvHelpModal");
  if (helpBtn) {
    helpBtn.addEventListener("click", () => {
      showSynthToast('<img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> <strong>Atajos de Inventario:</strong> "Solo Necesarios" filtra los materiales requeridos por tus metas. Shift+Clic en [+] o [-] cambia de 10 en 10. Clic en el número para editar con teclado. El botón de Alquimia sintetiza 3:1 usando excedentes.');
    });
  }

  // Validación inline en #modalAddAccount + Enter/Escape en #inputNewAccountUid
  const modalAddAcc = document.getElementById("modalAddAccount");
  const inpNewAccName = document.getElementById("inputNewAccountName");
  const inpNewAccUid = document.getElementById("inputNewAccountUid");
  const errNewAccName = document.getElementById("newAccountNameError");
  const btnConfirmAddAcc = document.getElementById("btnConfirmAddAccount");
  const clearAddAccError = () => {
    if (errNewAccName) errNewAccName.hidden = true;
    if (inpNewAccName) inpNewAccName.removeAttribute("aria-invalid");
  };
  if (inpNewAccName) {
    inpNewAccName.addEventListener("input", () => {
      if (inpNewAccName.value.trim()) clearAddAccError();
    });
  }
  if (btnConfirmAddAcc && inpNewAccName) {
    btnConfirmAddAcc.addEventListener("click", (e) => {
      if (!inpNewAccName.value.trim()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (errNewAccName) errNewAccName.hidden = false;
        inpNewAccName.setAttribute("aria-invalid", "true");
        inpNewAccName.focus();
      } else {
        clearAddAccError();
      }
    }, true);
  }
  if (inpNewAccUid) {
    inpNewAccUid.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (btnConfirmAddAcc) btnConfirmAddAcc.click();
      } else if (e.key === "Escape" && modalAddAcc) {
        modalAddAcc.classList.remove("open");
        clearAddAccError();
      }
    });
  }
  const btnCancelAddAcc = document.getElementById("btnCancelAddAccount");
  if (btnCancelAddAcc) btnCancelAddAcc.addEventListener("click", clearAddAccError);
  const btnOpenAddAcc = document.getElementById("btnOpenAddAccountModal");
  if (btnOpenAddAcc) btnOpenAddAcc.addEventListener("click", clearAddAccError);

  // Modal de Donaciones
  const donateModal = document.getElementById("seelieDonateModal");
  let donatePrevFocus = null;
  const openDonateModal = () => {
    if (!donateModal) return;
    donatePrevFocus = document.activeElement;
    donateModal.classList.add("open");
    const closeBtn = document.getElementById("btnCloseDonateModal");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  };
  const closeDonateModal = () => {
    if (!donateModal) return;
    donateModal.classList.remove("open");
    if (donatePrevFocus && donatePrevFocus.isConnected && typeof donatePrevFocus.focus === "function") {
      donatePrevFocus.focus({ preventScroll: true });
    }
  };
  const btnOpenDonate = document.getElementById("btnOpenDonateModal");
  if (btnOpenDonate) btnOpenDonate.addEventListener("click", openDonateModal);
  const footerDonate = document.getElementById("footerDonateLink");
  if (footerDonate) {
    footerDonate.addEventListener("click", (e) => {
      e.preventDefault();
      openDonateModal();
    });
  }
  const btnCloseDonate = document.getElementById("btnCloseDonateModal");
  if (btnCloseDonate) btnCloseDonate.addEventListener("click", closeDonateModal);
  if (donateModal) {
    donateModal.addEventListener("click", (e) => {
      if (e.target === donateModal) closeDonateModal();
    });
  }

  // Listener global Escape: cierra el modal superior activo y restaura foco
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    if (document.querySelector(".sp-dialog-backdrop")) return;
    const openPicker = document.getElementById("rotVisualPickerModal");
    if (openPicker && openPicker.style.display && openPicker.style.display !== "none") {
      const closePicker = document.getElementById("btnRotPickerClose");
      if (closePicker) closePicker.click();
      return;
    }
    const openModals = Array.from(document.querySelectorAll(".seelie-modal-backdrop.open"));
    if (openModals.length === 0) return;
    const topModal = openModals[openModals.length - 1];
    if (topModal.id === "modalInteractiveTutorial") return;
    if (topModal.id === "modalSyncConflict") {
      const cancelBtn = document.getElementById("btnConflictCancel");
      if (cancelBtn && !cancelBtn.disabled) cancelBtn.click();
      return;
    }
    if (topModal.id === "seelieDonateModal") {
      closeDonateModal();
      return;
    }
    const closeBtn = topModal.querySelector(".seelie-modal-close, [data-modal-close]");
    if (closeBtn) {
      closeBtn.click();
    } else {
      topModal.classList.remove("open");
    }
  });

  // Controles de la Vista Principal de Personajes y Modales Seelie.me
  initSeelieCharacterSystem();

  // Controles del Simulador Completo de Theorycraft (si está presente en el DOM)
  const simSelect = document.getElementById("tcSimCharSelect");
  if (simSelect) {
    populateTheorycraftSimulatorSelect();
    simSelect.addEventListener("change", (e) => {
      state.tcCharKey = e.target.value;
      loadCharacterRecommendedStats(state.tcCharKey);
      calculateFullCharacterTheorycraft();
    });
    const btnLoad = document.getElementById("btnLoadPresetStats");
    if (btnLoad) {
      btnLoad.addEventListener("click", () => {
        loadCharacterRecommendedStats(state.tcCharKey);
        calculateFullCharacterTheorycraft();
      });
    }

    [
      "tcSimHp", "tcSimAtk", "tcSimDef", "tcSimEm",
      "tcSimCr", "tcSimCd", "tcSimEr", "tcSimDmgBonus",
      "tcSimEnemyLv", "tcSimEnemyRes", "tcSimReaction",
      "tcSimTal1", "tcSimTal2", "tcSimTal3", "tcSimCharLv"
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", calculateFullCharacterTheorycraft);
        el.addEventListener("change", calculateFullCharacterTheorycraft);
      }
    });
  }

  document.getElementById("tcSearch").addEventListener("input", (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    state.tcVisibleCount = 24;
    state.selectedBuildId = null;
    renderTheorycraft();
  });

  // Wish Counter events
  initWishCounterEvents();
  initWishBannerSync();
  populateWishManualCharDatalist();
  if (hasBuildsDataLoaded()) {
    initTheoryRotations();
  }

  // Google Drive Sync toggle (button role="switch" aria-checked)
  const conflictSwitchEl = document.getElementById("toggleConflictSwitch");
  if (conflictSwitchEl) {
    conflictSwitchEl.setAttribute("aria-checked", String(Boolean(state.autoResolveConflict)));
    conflictSwitchEl.addEventListener("click", () => {
      state.autoResolveConflict = !state.autoResolveConflict;
      conflictSwitchEl.setAttribute("aria-checked", String(state.autoResolveConflict));
      const pill = document.getElementById("conflictSwitchPill");
      if (pill) pill.classList.toggle("off", !state.autoResolveConflict);
      triggerDriveSyncStamp();
    });
  }

  // Profile Manager events
  initProfileManagerEvents();

  if (document.getElementById("tcSimCharSelect")) {
    loadCharacterRecommendedStats(state.tcCharKey);
  }
  renderAll();

  window.addEventListener("hashchange", () => {
    const hashTab = (window.location.hash || "").replace("#", "").replace("sec-", "");
    if (hashTab && hashTab !== state.activeTab && document.querySelector(`[data-tab="${hashTab}"]`)) {
      document.querySelector(`[data-tab="${hashTab}"]`).click();
    }
  });

  // Inicializar tutorial interactivo
  initInteractiveTutorial();

  // Deep-links desde fichas de /personajes/ y enlaces compartidos (?lang=, ?plan=, ?build=)
  try {
    const params = new URLSearchParams(window.location.search);
    const langParam = (params.get("lang") || "").trim().toLowerCase();
    if (["es", "en", "pt", "ja", "ko"].includes(langParam) && typeof I18N !== "undefined" && I18N[langParam]) {
      state.lang = langParam;
      try { localStorage.setItem("teyvat_lang", langParam); } catch (_) {}
      const langSelectEl = document.getElementById("langSelect");
      if (langSelectEl) langSelectEl.value = langParam;
      document.documentElement.lang = langParam;
      if (typeof applyStaticTranslations === "function") applyStaticTranslations(I18N[langParam]);
    }
    const planParam = params.get("plan");
    const buildParam = params.get("build");
    if (planParam) {
      const planKey = resolvePlannerCharKey(planParam);
      if (planKey && typeof openCharConfigModal === "function") {
        document.querySelector('[data-tab="planner"]')?.click();
        openCharConfigModal(planKey, false);
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", "#planner");
        }
      }
    } else if (buildParam) {
      const tcSearch = document.getElementById("tcSearch");
      state.selectedElement = "ALL";
      state.selectedRole = "ALL";
      state.searchQuery = "";
      state.selectedBuildId = null;
      state.pendingBuildParam = buildParam;
      if (tcSearch) tcSearch.value = "";
      document.querySelector('[data-tab="theory"]')?.click();
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "#theory");
      }
    }
  } catch (e) {
    console.warn("[Spirifly] Error procesando parámetros de enlace:", e);
  }
}

function setTextIfPresent(id, text) {
  const el = document.getElementById(id);
  if (el && text !== undefined) el.textContent = text;
}

function applyStaticTranslations(t) {
  translateInteractiveTutorial(state.lang);
  // 1. Navegación y Hero
  setTextIfPresent("navPlanner", t.nav.planner);
  setTextIfPresent("navFarming", t.nav.farming);
  setTextIfPresent("navInventory", t.nav.inventory);
  setTextIfPresent("navWishes", t.nav.wishes);
  setTextIfPresent("navTheory", t.nav.theory);
  setTextIfPresent("navSync", t.nav.sync);
  setTextIfPresent("heroTitle", state.lang === "es" ? "Genshin Impact: Personajes, Farmeo, Inventario y Builds" : t.heroTitle);
  if (t.donateBtn) setTextIfPresent("lblDonateBtn", t.donateBtn);

  // 2. Inventario
  if (t.inventory) {
    setTextIfPresent("invTitle", t.inventory.title);
    const invSearch = document.getElementById("invSearchInput");
    if (invSearch && t.inventory.searchPlaceholder) invSearch.placeholder = t.inventory.searchPlaceholder;
    const neededBtnSpan = document.querySelector("#btnToggleOnlyNeeded span:not(.seelie-filter-badge)");
    if (neededBtnSpan && t.inventory.onlyNeeded) neededBtnSpan.textContent = t.inventory.onlyNeeded;
  }

  // 3. Personajes y Armas (Planner)
  if (t.planner) {
    const plannerH2 = document.querySelector("#sec-planner .seelie-char-title-group h2");
    if (plannerH2) plannerH2.textContent = t.planner.title;
    setTextIfPresent("btnOpenRosterModal", t.planner.addCharBtn);
    setTextIfPresent("btnOpenWeaponRosterModal", t.planner.addWeapBtn);
    const filterLbl = document.querySelector("#mainCharFilterBar .seelie-filter-lbl");
    if (filterLbl) filterLbl.textContent = t.planner.filterLbl;
    const charSearch = document.getElementById("mainCharSearchInput");
    if (charSearch) charSearch.placeholder = t.planner.searchPlaceholder;
    setTextIfPresent("btnResetMainCharFilters", t.planner.clearBtn);
  }

  // 4. Farmeo
  if (t.farming) {
    const kpiTitles = document.querySelectorAll("#seelieResinCalcBox .seelie-kpi-title");
    if (kpiTitles[0]) kpiTitles[0].textContent = t.farming.immResinTitle;
    if (kpiTitles[1]) kpiTitles[1].textContent = t.farming.planDemandTitle;

    const dayFilterTitle = document.querySelector(".seelie-day-filter-title span");
    if (dayFilterTitle) dayFilterTitle.textContent = t.farming.filterByDayTitle;

    const dayPills = document.getElementById("seelieDayPills");
    if (dayPills && Array.isArray(t.farming.days)) {
      const todayIdx = new Date().getDay();
      const todayName = t.farming.days[todayIdx] || "";
      const curDayText = document.getElementById("seelieCurrentDayText");
      if (curDayText) {
        curDayText.innerHTML = `${escapeHtml(t.farming.todayIsPrefix)} <strong id="seelieTodayName">${escapeHtml(todayName)}</strong>`;
      }
      const btnToday = dayPills.querySelector('[data-day-filter="today"]');
      if (btnToday) {
        btnToday.innerHTML = `<span class="day-dot-active"></span> <img src="assets/ui/bolt.svg" class="seelie-inline-icon" alt="" /> ${escapeHtml(t.farming.todayBtnPrefix)} (<span id="btnTodayLabel">${escapeHtml(todayName)}</span>)`;
      }
      [1, 2, 3, 4, 5, 6].forEach((dIdx) => {
        const b = dayPills.querySelector(`[data-day-filter="${dIdx}"]`);
        if (b && t.farming.days[dIdx]) b.textContent = t.farming.days[dIdx];
      });
      const bSun = dayPills.querySelector('[data-day-filter="0"]');
      if (bSun) bSun.textContent = t.farming.sundayAll;
      const bAll = dayPills.querySelector('[data-day-filter="all"]');
      if (bAll) bAll.innerHTML = `<img src="assets/ui/globe.svg" class="seelie-inline-icon" alt="" /> ${escapeHtml(t.farming.viewAllDaysBtn)}`;
    }

    const costTabs = document.getElementById("seelieCostTabs");
    if (costTabs) {
      const tAll = costTabs.querySelector('[data-seelie-tab="all"]');
      if (tAll) tAll.textContent = t.farming.tabAll;
      const tZero = costTabs.querySelector('[data-seelie-tab="0"]');
      if (tZero) tZero.innerHTML = `<img src="assets/ui/resin.png" class="seelie-tab-resin-icon zero" alt="0" /> ${escapeHtml(t.farming.tabZero)}`;
    }
    setTextIfPresent("lblTabSchedule", t.farming.tabSchedule);
    setTextIfPresent("lblScheduleSub", t.farming.scheduleSub);
    setTextIfPresent("lblFilterResin", t.farming.filterResinLbl);
    const rFilters = document.getElementById("resinCostFilterButtons");
    if (rFilters) {
      const rfAll = rFilters.querySelector('[data-resin-filter="all"]');
      if (rfAll) rfAll.textContent = t.farming.costAll;
      const rf20 = rFilters.querySelector('[data-resin-filter="20"]');
      if (rf20) rf20.textContent = t.farming.cost20;
      const rf40 = rFilters.querySelector('[data-resin-filter="40"]');
      if (rf40) rf40.textContent = t.farming.cost40;
      const rf30 = rFilters.querySelector('[data-resin-filter="30"]');
      if (rf30) rf30.textContent = t.farming.cost30;
    }
  }

  // 5. Builds (Theorycraft)
  if (t.theory) {
    const thH2 = document.querySelector("#sec-theory .section-header h2");
    const thP = document.querySelector("#sec-theory .section-header p");
    if (thH2) thH2.textContent = t.theory.title;
    if (thP) thP.textContent = t.theory.subtitle;
    const tcSearch = document.getElementById("tcSearch");
    if (tcSearch) tcSearch.placeholder = state.lang === "es" ? "Buscar personaje..." : t.theory.searchPlaceholder;
  }
  if (typeof SpiriflyShareCards !== "undefined" && SpiriflyShareCards.COPY) {
    const sc = SpiriflyShareCards.COPY[state.lang] || SpiriflyShareCards.COPY.es;
    const rotCardBtn = document.getElementById("btnRotShareCard");
    if (rotCardBtn) rotCardBtn.textContent = sc.rotBtn;
    const farmCardBtn = document.getElementById("btnFarmingShareCard");
    if (farmCardBtn) farmCardBtn.textContent = sc.farmBtn;
  }

  // 6. Contador de Deseos
  if (t.wishes) {
    setTextIfPresent("wishesMainTitle", t.wishes.title);
    setTextIfPresent("wishesMainSub", t.wishes.subtitle);
    setTextIfPresent("lblProfilePrefix", t.wishes.profilePrefix);
    setTextIfPresent("lblBtnImportWishes", t.wishes.importBtn);
    setTextIfPresent("lblBtnExportWishes", t.wishes.exportBtn);
    setTextIfPresent("lblBtnClearWishes", t.wishes.clearBtn);
    setTextIfPresent("lblTabImportPs", t.wishes.tabPs);
    setTextIfPresent("lblTabImportJson", t.wishes.tabJson);
    setTextIfPresent("lblTabImportManual", t.wishes.tabManual);
    const dzTitle = document.getElementById("lblDropzoneTitle");
    if (dzTitle) {
      dzTitle.innerHTML = `<strong>${escapeHtml(state.lang === "es" ? "Arrastra aquí tu archivo .xlsx, .json, .uigf o .csv" : t.wishes.dropzoneTitle)}</strong>`;
    }
    setTextIfPresent("lblDropzoneSub", t.wishes.dropzoneSub);
    setTextIfPresent("btnBrowseJson", t.wishes.browseBtn);
    setTextIfPresent("lblCsvPaste", t.wishes.csvPasteLbl);

    const wbNav = document.getElementById("wishBannerNav");
    if (wbNav) {
      const bChar = wbNav.querySelector('[data-banner="character"] .wb-title');
      const bWeap = wbNav.querySelector('[data-banner="weapon"] .wb-title');
      const bStd = wbNav.querySelector('[data-banner="standard"] .wb-title');
      const bChr = wbNav.querySelector('[data-banner="chronicled"] .wb-title');
      if (bChar) bChar.textContent = t.wishes.bannerChar;
      if (bWeap) bWeap.textContent = t.wishes.bannerWeap;
      if (bStd) bStd.textContent = t.wishes.bannerStd;
      if (bChr) bChr.textContent = t.wishes.bannerChr;
    }

    const wSearch = document.getElementById("wishSearchInput");
    if (wSearch) wSearch.placeholder = t.wishes.searchNamePlaceholder;
    const wRar = document.getElementById("wishRarityFilter");
    if (wRar && wRar.options.length >= 4) {
      wRar.options[0].textContent = t.wishes.rarityAll;
      wRar.options[1].textContent = t.wishes.rarity5;
      wRar.options[2].textContent = t.wishes.rarity4;
      wRar.options[3].textContent = t.wishes.rarity3;
    }
    const ths = document.querySelectorAll(".wish-data-table thead th");
    if (ths.length >= 6) {
      ths[0].textContent = t.wishes.thPity;
      ths[1].textContent = t.wishes.thRarity;
      ths[2].textContent = t.wishes.thName;
      ths[3].textContent = t.wishes.thType;
      ths[4].textContent = t.wishes.thDate;
      ths[5].textContent = t.wishes.thMech;
    }
    setTextIfPresent("btnWishPagePrev", t.wishes.prevBtn);
    setTextIfPresent("btnWishPageNext", t.wishes.nextBtn);
  }

  // 7. Configuración (Google Drive & Perfiles)
  if (t.sync) {
    setTextIfPresent("syncMainTitle", t.sync.title);
    setTextIfPresent("syncMainSub", t.sync.subtitle);
    const syncDesc = document.getElementById("syncDriveDesc");
    if (syncDesc) syncDesc.innerHTML = t.sync.driveDesc;
    setTextIfPresent("lblDriveAccountHeader", t.sync.accountHeader);
    setTextIfPresent("lblSyncStatePrefix", t.sync.statePrefix);
    setTextIfPresent("lblBtnSyncNow", t.sync.btnSyncNow);
    setTextIfPresent("lblBtnUnlinkDrive", t.sync.btnUnlink);
    setTextIfPresent("lblDriveInputPrompt", t.sync.inputPrompt);
    setTextIfPresent("lblBtnConnectDrive", t.sync.btnSaveEmail);
    setTextIfPresent("lblBtnCancelDrive", t.sync.btnCancelEmail);
    setTextIfPresent("lblAutoResolveConflict", t.sync.autoResolve);
    const footerP = document.querySelector(".site-footer p");
    if (footerP) footerP.textContent = t.sync.footerDisclaimer;
  }

  // 8. Textos estáticos adicionales (Drawer de Deseos, Gestor Multi-UID, Rol en Builds y Footer)
  const EXTRA_UI_I18N = {
    es: {
      roleLbl: "Rol:",
      psBannerStrong: "Método Rápido y Seguro (Solo PC):",
      psBannerSub: "Sin contraseñas ni permisos de administrador. Abre Genshin Impact (F3 ➔ Historial) antes de ejecutar el comando.",
      psStep1: "Abre Genshin Impact (F3 ➔ Historial), copia este comando y ejecútalo en Windows PowerShell",
      psStep2: "Pega el resultado copiado o enlace con authkey y pulsa Importar",
      optInLabel: "Contribuir de forma anónima a futuras estadísticas globales",
      optInDesc: "Opcional (desactivado por defecto). Solo envía resúmenes agregados por banner (tiradas, pity 5★ y 50/50) con hash irreversible. Nunca envía tu correo, token ni UID.",
      urlPlaceholder: "Haz clic en 'Pegar' o pega aquí tus deseos (Ctrl + V)...",
            btnPaste: "Pegar",
      btnImportNow: "Importar Deseos",
      btnPasteClip: "Pegar del Portapapeles",
      btnProcessCsv: "Procesar Texto Copiado",
      manBanner: "Banner",
      manName: "Nombre del deseo",
      manPity: "Pity objetivo (opcional)",
      manCond: "Condición 50/50",
      manAddBtn: "Añadir al Historial",
      pmTitle: "Gestor de Perfiles de Cuenta (Multi-UID)",
      pmDesc: "Maneja diferentes cuentas de Genshin Impact (UIDs) como perfiles separados. Cada cuenta mantiene su historial de deseos, pity y planificación sin mezclarse.",
      pmActiveLbl: "Cuenta / UID Activo:",
      pmBtnSwitch: "Activar UID",
      pmBtnRename: "Asignar UID",
      pmBtnDelete: "Eliminar",
      pmNewTitle: "Registrar Nueva Cuenta por UID:",
      pmAutoSrv: "Servidor: Auto-detectado por 1er dígito",
      pmUidPlaceholder: "Ingresa el UID (ej: 700123456 o 605123456)",
      pmBtnCreate: "Registrar Cuenta (UID)",
      pmRegionNote: "* Los UIDs determinan automáticamente tu región: 6 = América, 7 = Europa, 8 = Asia, 9 = TW/HK/MO.",
      ftPrivacy: "Política de Privacidad",
      ftTerms: "Términos de Uso",
      ftCookies: "Política de Cookies",
      ftDonate: "☕ Donación",
      ftMap: "Mapa Oficial HoYoLAB"
    },
    en: {
      roleLbl: "Role:",
      psBannerStrong: "Fast & Safe Method (PC Only):",
      psBannerSub: "No passwords or admin rights needed. Open Genshin Impact (F3 ➔ History) before running the command.",
      psStep1: "Open Genshin Impact (F3 ➔ History), copy this command and run it in Windows PowerShell",
      psStep2: "Paste the copied result or authkey link and click Import",
      optInLabel: "Anonymously contribute to future global statistics",
      optInDesc: "Optional (off by default). Only sends aggregated banner summaries (pulls, 5★ pity, and 50/50) with an irreversible hash. Never sends your email, token, or UID.",
      urlPlaceholder: "Click 'Paste' or paste your wishes here (Ctrl + V)...",
            btnPaste: "Paste",
      btnImportNow: "Import Wishes",
      btnPasteClip: "Paste from Clipboard",
      btnProcessCsv: "Process Copied Text",
      manBanner: "Banner",
      manName: "Wish name",
      manPity: "Target pity (optional)",
      manCond: "50/50 Status",
      manAddBtn: "Add to History",
      pmTitle: "Account Profile Manager (Multi-UID)",
      pmDesc: "Manage multiple Genshin Impact accounts (UIDs) as separate profiles. Each account keeps its own wish history, pity, and planner data isolated.",
      pmActiveLbl: "Active Account / UID:",
      pmBtnSwitch: "Activate UID",
      pmBtnRename: "Assign UID",
      pmBtnDelete: "Delete",
      pmNewTitle: "Register New Account by UID:",
      pmAutoSrv: "Server: Auto-detected from 1st digit",
      pmUidPlaceholder: "Enter UID (e.g. 700123456 or 605123456)",
      pmBtnCreate: "Register Account (UID)",
      pmRegionNote: "* UIDs automatically determine your server region: 6 = America, 7 = Europe, 8 = Asia, 9 = TW/HK/MO.",
      ftPrivacy: "Privacy Policy",
      ftTerms: "Terms of Use",
      ftCookies: "Cookie Policy",
      ftDonate: "☕ Donate",
      ftMap: "Official HoYoLAB Map"
    },
    pt: {
      roleLbl: "Função:",
      psBannerStrong: "Método Rápido e Seguro (Apenas PC):",
      psBannerSub: "Sem senhas ou permissões de administrador. Abra o Genshin Impact (F3 ➔ Histórico) antes de executar o comando.",
      psStep1: "Abra o Genshin Impact (F3 ➔ Histórico), copie este comando e execute no Windows PowerShell",
      psStep2: "Cole o resultado copiado ou link com authkey e clique em Importar",
      optInLabel: "Contribuir anonimamente para futuras estatísticas globais",
      optInDesc: "Opcional (desativado por padrão). Envia apenas resumos agregados por banner (orações, pity 5★ e 50/50) com hash irreversível. Nunca envia seu e-mail, token ou UID.",
      urlPlaceholder: "Clique em 'Colar' ou cole suas orações aqui (Ctrl + V)...",
            btnPaste: "Colar",
      btnImportNow: "Importar Orações",
      btnPasteClip: "Colar da Área de Transferência",
      btnProcessCsv: "Processar Texto Copiado",
      manBanner: "Banner",
      manName: "Nome do desejo",
      manPity: "Pity alvo (opcional)",
      manCond: "Condição 50/50",
      manAddBtn: "Adicionar ao Histórico",
      pmTitle: "Gerenciador de Perfis de Conta (Multi-UID)",
      pmDesc: "Gerencie diferentes contas de Genshin Impact (UIDs) como perfis separados. Cada conta mantém seu histórico de orações, pity e planejamento sem misturar.",
      pmActiveLbl: "Conta / UID Ativo:",
      pmBtnSwitch: "Ativar UID",
      pmBtnRename: "Atribuir UID",
      pmBtnDelete: "Excluir",
      pmNewTitle: "Registrar Nova Conta por UID:",
      pmAutoSrv: "Servidor: Auto-detectado pelo 1º dígito",
      pmUidPlaceholder: "Digite o UID (ex: 700123456 ou 605123456)",
      pmBtnCreate: "Registrar Conta (UID)",
      pmRegionNote: "* Os UIDs determinam automaticamente sua região: 6 = América, 7 = Europa, 8 = Ásia, 9 = TW/HK/MO.",
      ftPrivacy: "Política de Privacidade",
      ftTerms: "Termos de Uso",
      ftCookies: "Política de Cookies",
      ftDonate: "☕ Doação",
      ftMap: "Mapa Oficial HoYoLAB"
    },
    ja: {
      roleLbl: "ロール:",
      psBannerStrong: "高速＆安全なインポート (PC専用):",
      psBannerSub: "パスワードや管理者権限は不要です。コマンド実行前に原神を開き (F3 ➔ 履歴) を表示してください。",
      psStep1: "原神を開き (F3 ➔ 履歴)、下のコマンドをWindows PowerShellで実行します",
      psStep2: "コピーされた結果またはauthkeyリンクを貼り付けてインポートをクリックします",
      optInLabel: "将来のグローバル統計に匿名で協力する",
      optInDesc: "任意（初期設定はオフ）。不可逆ハッシュ付きでバナー別の集計概要（回数・★5天井・50/50）のみ送信します。メール・トークン・UIDは送信しません。",
      urlPlaceholder: "「貼り付け」をクリックするか、ここに祈願データを貼り付け (Ctrl + V)...",
            btnPaste: "貼り付け",
      btnImportNow: "祈願をインポート",
      btnPasteClip: "クリップボードから貼り付け",
      btnProcessCsv: "テキストを処理",
      manBanner: "祈願バナー",
      manName: "祈願の名前",
      manPity: "目標天井 (任意)",
      manCond: "50/50 判定",
      manAddBtn: "履歴に追加",
      pmTitle: "アカウントプロファイル管理 (マルチUID)",
      pmDesc: "複数の原神アカウント (UID) を別々のプロファイルとして管理します。祈願履歴・天井・育成計画はアカウントごとに完全分離されます。",
      pmActiveLbl: "有効なアカウント / UID:",
      pmBtnSwitch: "UIDを切替",
      pmBtnRename: "UIDを設定",
      pmBtnDelete: "削除",
      pmNewTitle: "新しいUIDアカウントを登録:",
      pmAutoSrv: "サーバー: 先頭数字から自動判定",
      pmUidPlaceholder: "UIDを入力 (例: 800123456 または 605123456)",
      pmBtnCreate: "アカウント登録 (UID)",
      pmRegionNote: "* UIDの先頭数字でリージョンが自動判定されます: 6 = America, 7 = Europe, 8 = Asia, 9 = TW/HK/MO。",
      ftPrivacy: "プライバシーポリシー",
      ftTerms: "利用規約",
      ftCookies: "Cookieポリシー",
      ftDonate: "☕ 寄付",
      ftMap: "HoYoLAB公式テイワットマップ"
    },
    ko: {
      roleLbl: "역할:",
      psBannerStrong: "빠르고 안전한 가져오기 (PC 전용):",
      psBannerSub: "비밀번호나 관리자 권한이 필요 없습니다. 명령 실행 전에 원신을 열고 (F3 ➔ 내역)을 확인하세요.",
      psStep1: "원신을 열고 (F3 ➔ 내역) 아래 명령을 Windows PowerShell에서 실행하세요",
      psStep2: "복사된 결과 또는 authkey 링크를 붙여넣고 가져오기를 누르세요",
      optInLabel: "향후 글로벌 통계에 익명으로 기여하기",
      optInDesc: "선택 사항(기본 꺼짐). 복구 불가능한 해시와 함께 배너별 요약(뽑기 수, 5★ 천장, 50/50)만 전송합니다. 이메일, 토큰, UID는 절대 전송하지 않습니다.",
      urlPlaceholder: "'붙여넣기'를 클릭하거나 여기에 기원 데이터를 붙여넣기 (Ctrl + V)...",
            btnPaste: "붙여넣기",
      btnImportNow: "기원 가져오기",
      btnPasteClip: "클립보드에서 붙여넣기",
      btnProcessCsv: "복사한 텍스트 처리",
      manBanner: "기원 배너",
      manName: "기원 이름",
      manPity: "목표 천장 (선택)",
      manCond: "50/50 상태",
      manAddBtn: "내역에 추가",
      pmTitle: "계정 프로필 관리 (멀티 UID)",
      pmDesc: "여러 원신 계정(UID)을 개별 프로필로 관리합니다. 각 계정의 기원 내역, 천장 및 육성 계획은 섞이지 않고 안전하게 분리됩니다.",
      pmActiveLbl: "활성 계정 / UID:",
      pmBtnSwitch: "UID 활성화",
      pmBtnRename: "UID 지정",
      pmBtnDelete: "삭제",
      pmNewTitle: "새 UID 계정 등록:",
      pmAutoSrv: "서버: 첫 자리 숫자로 자동 감지",
      pmUidPlaceholder: "UID 입력 (예: 800123456 또는 605123456)",
      pmBtnCreate: "계정 등록 (UID)",
      pmRegionNote: "* UID 첫 숫자로 서버가 자동 결정됩니다: 6 = America, 7 = Europe, 8 = Asia, 9 = TW/HK/MO.",
      ftPrivacy: "개인정보 처리방침",
      ftTerms: "이용약관",
      ftCookies: "쿠키 정책",
      ftDonate: "☕ 후원하기",
      ftMap: "HoYoLAB 공식 티바트 월드맵"
    }
  };
  const ex = EXTRA_UI_I18N[state.lang] || EXTRA_UI_I18N.es;

  const roleBtnBox = document.getElementById("tcRoleButtons");
  if (roleBtnBox && roleBtnBox.previousElementSibling) {
    roleBtnBox.previousElementSibling.textContent = ex.roleLbl;
  }

  const psBanner = document.querySelector("#importPanelPs .stepper-banner-info");
  if (psBanner) {
    psBanner.innerHTML = `<strong style="color:var(--gold-bright);display:inline-flex;align-items:center;gap:4px;"><img src="assets/ui/sparkle.svg" class="seelie-inline-icon" alt="" /> ${escapeHtml(ex.psBannerStrong)}</strong> <span>${escapeHtml(ex.psBannerSub)}</span>`;
  }
  const stepBodies = document.querySelectorAll("#importPanelPs .wish-step-body > strong");
  if (stepBodies[0]) stepBodies[0].textContent = ex.psStep1;
  if (stepBodies[1]) stepBodies[1].textContent = ex.psStep2;
  if (ex.optInLabel) setTextIfPresent("lblWishStatsOptIn", ex.optInLabel);
  const optInDescEl = document.getElementById("wishStatsOptInDesc");
  if (optInDescEl && ex.optInDesc) {
    optInDescEl.innerHTML = `${escapeHtml(ex.optInDesc)} <a href="/privacy">${escapeHtml(ex.ftPrivacy || "Política de privacidad")}</a>.`;
  }

  const urlInp = document.getElementById("wishUrlInput");
  if (urlInp) urlInp.placeholder = ex.urlPlaceholder;
  const setBtnLabelWithIcon = (id, label) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    const img = btn.querySelector("img");
    btn.innerHTML = (img ? img.outerHTML + " " : "") + escapeHtml(label);
  };
  setBtnLabelWithIcon("btnPasteClipboard", ex.btnPaste);
  setBtnLabelWithIcon("btnParseWishUrl", ex.btnImportNow);
  setBtnLabelWithIcon("btnPasteTextClipboard", ex.btnPasteClip);
  setBtnLabelWithIcon("btnProcessCsvPaste", ex.btnProcessCsv);
  setBtnLabelWithIcon("btnAddManual5", ex.manAddBtn);

  const lblManBanner = document.querySelector('label[for="manualBanner"]');
  if (lblManBanner) lblManBanner.textContent = ex.manBanner;
  const lblManName = document.querySelector('label[for="manualCharName"]');
  if (lblManName) lblManName.textContent = ex.manName;
  const lblManPity = document.querySelector('label[for="manualCharPity"]');
  if (lblManPity) lblManPity.textContent = ex.manPity;
  const lblManCond = document.querySelector('label[for="manualWon5050"]');
  if (lblManCond) lblManCond.textContent = ex.manCond;

  const pmCard = document.getElementById("cardProfileManager");
  if (pmCard) {
    const h3 = pmCard.querySelector("h3");
    if (h3) h3.innerHTML = `<img src="assets/ui/user.svg" style="width:20px;height:20px;" alt="" /> ${escapeHtml(ex.pmTitle)}`;
    const descP = pmCard.querySelector("p");
    if (descP) descP.textContent = ex.pmDesc;
    const activeLbl = pmCard.querySelector('label[for="profileSelectDropdown"]');
    if (activeLbl) activeLbl.textContent = ex.pmActiveLbl;
    setBtnLabelWithIcon("btnSwitchProfile", ex.pmBtnSwitch);
    setBtnLabelWithIcon("btnRenameProfile", ex.pmBtnRename);
    setBtnLabelWithIcon("btnDeleteActiveProfile", ex.pmBtnDelete);
    setBtnLabelWithIcon("btnCreateNewProfile", ex.pmBtnCreate);
    const srvBadge = document.getElementById("newProfileServerBadge");
    if (srvBadge) {
      srvBadge.textContent = ex.pmAutoSrv;
      if (srvBadge.previousElementSibling) {
        srvBadge.previousElementSibling.innerHTML = `<img src="assets/ui/sparkle.svg" style="width:14px;height:14px;" alt="" /> ${escapeHtml(ex.pmNewTitle)}`;
      }
    }
    const uidInp = document.getElementById("newProfileUid");
    if (uidInp) uidInp.placeholder = ex.pmUidPlaceholder;
    const allPs = pmCard.querySelectorAll("p");
    if (allPs.length > 1) allPs[allPs.length - 1].textContent = ex.pmRegionNote;
  }

  const ftPriv = document.querySelector('.site-footer .footer-links a[href="/privacy"], .site-footer .footer-links a[href="privacy.html"]');
  if (ftPriv) ftPriv.textContent = ex.ftPrivacy;
  const ftTerms = document.querySelector('.site-footer .footer-links a[href="/terms"], .site-footer .footer-links a[href="terms.html"]');
  if (ftTerms) ftTerms.textContent = ex.ftTerms;
  const ftCookies = document.querySelector('.site-footer .footer-links a[href="/cookies"], .site-footer .footer-links a[href="cookies.html"]');
  if (ftCookies) ftCookies.textContent = ex.ftCookies;
  const ftDonate = document.getElementById("footerDonateLink");
  if (ftDonate) ftDonate.textContent = ex.ftDonate;
  const ftMap = document.querySelector('.site-footer .footer-links a[href*="hoyolab.com"]');
  if (ftMap) ftMap.textContent = ex.ftMap;
  const ftGuides = document.querySelector('.site-footer .footer-links a[href="/personajes/"]');
  if (ftGuides) {
    const guidesMap = { es: "Guías y Builds Meta 7.3", en: "Meta 7.3 Guides & Builds", pt: "Guias e Builds Meta 7.3", ja: "Meta 7.3 ビルドガイド", ko: "메타 7.3 캐릭터 가이드" };
    ftGuides.textContent = guidesMap[state.lang] || guidesMap.es;
  }

  const lb = LOOTBAR_BANNER_I18N[state.lang] || LOOTBAR_BANNER_I18N.es;
  const lbBanner = document.getElementById("wishLootbarBanner");
  if (lbBanner) lbBanner.setAttribute("aria-label", lb.ariaLabel);
  setTextIfPresent("wishLootbarTitle", lb.title);
  setTextIfPresent("wishLootbarBadge", lb.badge);
  const lbDesc = document.getElementById("wishLootbarDesc");
  if (lbDesc) {
    lbDesc.innerHTML = `${escapeHtml(lb.descBefore)}<strong>LootBar</strong>${escapeHtml(lb.descAfter)}`;
  }
  setTextIfPresent("linkWishLootbarText", lb.cta);
  setTextIfPresent("linkWishLootbarSr", lb.newTabSr);
  const guideCount = Object.keys(typeof REAL_CHARACTERS !== "undefined" && REAL_CHARACTERS ? REAL_CHARACTERS : {}).length || 131;

  const siteIntroEl = document.getElementById("siteIntroText");
  if (siteIntroEl) {
    const introMap = {
      es: '1. Elige tus personajes o armas &rarr; 2. Revisa qué dominios tocan hoy en Farmeo &rarr; 3. Toca cualquier icono de material para actualizar tu inventario al instante. Sin cuenta obligatoria (respaldo opcional en Google Drive). <a href="/guide">Guía completa</a> &middot; <a href="/personajes/">Catálogo de Builds</a>.',
      en: '1. Pick your characters or weapons &rarr; 2. Check today\'s open domains in Farming &rarr; 3. Tap any material icon to update your inventory instantly. No account required (optional Google Drive backup). <a href="/guide">Full guide</a> &middot; <a href="/en/characters/">Builds catalog</a>.',
      pt: '1. Escolha seus personagens ou armas &rarr; 2. Veja quais domínios abrem hoje em Farmeo &rarr; 3. Toque em qualquer ícone de material para atualizar o inventário na hora. Sem conta obrigatória (backup opcional no Google Drive). <a href="/guide">Guia completo</a> &middot; <a href="/pt/personagens/">Catálogo de Builds</a>.',
      ja: '1. キャラや武器を選択 &rarr; 2. ファーミングで今日の秘境を確認 &rarr; 3. 素材アイコンをタップして在庫を即時更新。アカウント不要（Google ドライブ連携は任意）。 <a href="/guide">詳細ガイド</a> &middot; <a href="/en/characters/">ビルド一覧</a>。',
      ko: '1. 캐릭터나 무기 선택 &rarr; 2. 파밍에서 오늘 열린 비경 확인 &rarr; 3. 재료 아이콘을 눌러 인벤토리를 즉시 업데이트. 계정 불필요(Google Drive 백업 선택). <a href="/guide">전체 가이드</a> &middot; <a href="/en/characters/">빌드 목록</a>.'
    };
    siteIntroEl.innerHTML = introMap[state.lang] || introMap.es;
  }

  const kbMap = {
    es: {
      eyebrow: "Documentación Oficial del Hub",
      title: "Mecánicas de Juego, Probabilidades y Optimización de Farmeo en Spirifly",
      lead: "Spirifly reúne herramientas de cálculo determinista para planificar tu progreso en Genshin Impact. A continuación se desglosan las fórmulas matemáticas de probabilidad, la economía de resina y las mecánicas del meta actual (hasta la Versión 7.3) implementadas en nuestro motor.",
      ctaText: "¿Buscas guías detalladas de equipamiento, artefactos y materiales para personajes específicos?",
      ctaLink: `Explorar el Catálogo de ${guideCount} Guías y Builds del Meta 7.3 →`,
      href: "/personajes/"
    },
    en: {
      eyebrow: "Official Hub Documentation",
      title: "Game Mechanics, Probabilities & Farming Optimization in Spirifly",
      lead: "Spirifly brings together deterministic calculators to plan your Genshin Impact progress. Below are the pity math formulas, resin economy, and current meta mechanics (up to Version 7.3) powered by our engine.",
      ctaText: "Looking for detailed gear, artifact, and material guides for specific characters?",
      ctaLink: `Explore the Catalog of ${guideCount} Meta 7.3 Guides & Builds →`,
      href: "/en/characters/"
    },
    pt: {
      eyebrow: "Documentação Oficial do Hub",
      title: "Mecânicas de Jogo, Probabilidades e Otimização de Farmeo no Spirifly",
      lead: "O Spirifly reúne ferramentas de cálculo determinístico para planejar seu progresso em Genshin Impact. Abaixo estão as fórmulas de probabilidade, economia de resina e mecânicas do meta atual (até a Versão 7.3).",
      ctaText: "Procurando guias detalhados de equipamentos, artefatos e materiais para personagens específicos?",
      ctaLink: `Explorar o Catálogo de ${guideCount} Guias e Builds do Meta 7.3 →`,
      href: "/pt/personagens/"
    },
    ja: {
      eyebrow: "公式ハブドキュメント",
      title: "Spiriflyのゲーム計算・祈願確率・育成最適化ガイド",
      lead: "Spiriflyは原神の育成計画を立てるための決定論的計算ツールを集約しています。確率計算式、樹脂効率、Ver.7.3までの最新メタ仕様を解説します。",
      ctaText: "キャラクター別の装備・聖遺物・育成素材の詳細ガイドをお探しですか？",
      ctaLink: `${guideCount}件のMeta 7.3詳細ガイド＆ビルドを見る →`,
      href: "/en/characters/"
    },
    ko: {
      eyebrow: "공식 허브 문서",
      title: "Spirifly 게임 메커니즘, 확률 및 파밍 최적화 가이드",
      lead: "Spirifly는 원신 진행도를 계획하기 위한 결정론적 계산 도구를 제공합니다. 기원 확률 공식, 레진 경제 및 버전 7.3 메타 메커니즘을 확인해 보세요.",
      ctaText: "특정 캐릭터의 장비, 성유물 및 육성 재료 상세 가이드를 찾고 계신가요?",
      ctaLink: `${guideCount}개 메타 7.3 상세 가이드 & 빌드 보기 →`,
      href: "/en/characters/"
    }
  };
  const kb = kbMap[state.lang] || kbMap.es;
  setTextIfPresent("seoKbEyebrow", kb.eyebrow);
  setTextIfPresent("seoKbTitle", kb.title);
  setTextIfPresent("seoKbLead", kb.lead);
  setTextIfPresent("seoKbCtaText", kb.ctaText);
  const kbLink = document.getElementById("seoKbCtaLink");
  if (kbLink) {
    kbLink.href = kb.href;
    const sp = kbLink.querySelector("span");
    if (sp) sp.textContent = kb.ctaLink;
    else kbLink.textContent = kb.ctaLink;
  }
}

function renderAll() {
  const t = I18N[state.lang] || I18N.es;
  document.title = t.siteTitle;

  applyStaticTranslations(t);

  updateSyncDisplay();
  if (state.activeTab === "theory" || hasBuildsDataLoaded()) {
    renderTheorycraftFilters();
  }

  if (state.activeTab === "inventory") {
    renderVisualInventory();
    renderProfileManager();
  } else if (state.activeTab === "farming") {
    renderFarming();
    renderProfileManager();
  } else if (state.activeTab === "wishes") {
    Promise.resolve(renderWishesDashboard()).then(() => {
      renderProfileManager();
    });
  } else if (state.activeTab === "theory") {
    ensureAndRenderTheoryTab().then(() => {
      renderProfileManager();
    });
  } else if (state.activeTab === "sync") {
    renderProfileManager();
  } else {
    renderCharacterWeaponPlanner();
    renderProfileManager();
  }
}

/* =====================================================================
   RENDERIZADO DE INVENTARIO VISUAL (RÉPLICA EXACTA DE SEELIE.ME)
   ===================================================================== */
const INVENTORY_CATEGORIES = [
  { key: "all", label: "Todo", icon: '<img src="assets/ui/tab_all.png" class="seelie-tab-icon-img" alt="Todo" />' },
  { key: "common", label: "Común", icon: '<img src="assets/ui/tab_common.png" class="seelie-tab-icon-img" alt="Común" />' },
  { key: "elite", label: "Superior", icon: '<img src="assets/ui/tab_elite.png" class="seelie-tab-icon-img" alt="Superior" />' },
  { key: "domain", label: "Dominio", icon: '<img src="assets/ui/tab_domain.png" class="seelie-tab-icon-img" alt="Dominio" />' },
  { key: "boss", label: "Jefe", icon: '<img src="assets/ui/tab_boss.png" class="seelie-tab-icon-img" alt="Jefe" />' },
  { key: "weekly", label: "Semanal", icon: '<img src="assets/ui/tab_weekly.png" class="seelie-tab-icon-img" alt="Semanal" />' },
  { key: "gem", label: "Gema", icon: '<img src="assets/ui/tab_gem.png" class="seelie-tab-icon-img" alt="Gema" />' },
  { key: "talent", label: "Talento", icon: '<img src="assets/ui/tab_talent.png" class="seelie-tab-icon-img" alt="Talento" />' },
  { key: "local", label: "Flores y Locales", icon: '<img src="assets/ui/local_specialty.png" class="seelie-tab-icon-img" alt="Flores y Locales" />' }
];

function formatNumberDots(num) {
  return String(num == null ? 0 : num).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function wireInlineTopInput(contentBox, matId, formatDots) {
  contentBox.addEventListener("click", (e) => {
    if (e.target && e.target.closest(".seelie-top-target-pill")) return;
    if (contentBox.querySelector(".seelie-top-input")) return;
    const numDisplay = contentBox.querySelector(".seelie-top-num-display");
    const currentVal = getRealOwned(matId);
    const input = document.createElement("input");
    input.type = "number";
    input.className = "seelie-top-input";
    input.value = currentVal;
    input.min = "0";

    let closed = false;
    const saveAndClose = () => {
      if (closed) return;
      closed = true;
      const newVal = Math.max(0, parseInt(input.value || "0", 10) || 0);
      state.realOwned[matId] = newVal;
      saveRealOwned();
      triggerDriveSyncStamp();
      if (input.parentNode) input.remove();
      renderTopCurrencySection();
      renderCharacterWeaponPlanner();
      renderInventoryMatrix();
    };

    input.addEventListener("blur", saveAndClose);
    input.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        input.blur();
      } else if (ev.key === "Escape") {
        closed = true;
        if (numDisplay) numDisplay.style.display = "";
        input.remove();
      }
    });

    if (numDisplay) numDisplay.style.display = "none";
    contentBox.insertBefore(input, numDisplay);
    input.focus();
    input.select();
  });
}

function getMaterialUsersMap() {
  const map = {};
  if (!state.activePlans) return map;
  state.activePlans.forEach((plan) => {
    if (plan.active === false) return;
    const reqs = computePlanRequirements(plan);
    Object.keys(reqs).forEach((matId) => {
      if (!map[matId]) map[matId] = [];
      const label = plan.kind === "weapon" ? `Arma: ${plan.key}` : plan.key;
      if (!map[matId].includes(label)) map[matId].push(label);
    });
  });
  return map;
}

function renderInventoryHeaderTabs() {
  const tabsWrap = document.getElementById("seelieInvTabs");
  if (!tabsWrap) return;
  tabsWrap.innerHTML = "";

  const reqMap = getRequiredMaterialsMap();
  const t = (typeof I18N !== "undefined" && (I18N[state.lang] || I18N.es)) || {};
  const catTrans = (t.inventory && t.inventory.cats) || {};

  INVENTORY_CATEGORIES.forEach((cat) => {
    const neededFamilies = new Set();
    REAL_INVENTORY_ITEMS.forEach((it) => {
      if (reqMap && (reqMap[it.id] || 0) > 0 && it.family) {
        neededFamilies.add(it.family);
      }
    });

    let pool = REAL_INVENTORY_ITEMS;
    if (state.invOnlyNeeded) {
      pool = pool.filter((i) => (reqMap && (reqMap[i.id] || 0) > 0) || (i.family && neededFamilies.has(i.family)));
    }
    const count = cat.key === "all"
      ? pool.length
      : pool.filter((i) => i.cat === cat.key).length;

    const translatedLabel = catTrans[cat.key] || cat.label;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `seelie-inv-tab ${state.invCategory === cat.key ? "active" : ""}`;
    btn.innerHTML = `<span>${cat.icon}</span> ${escapeHtml(translatedLabel)} <small style="opacity:0.65;font-size:0.75rem;">(${count})</small>`;
    btn.addEventListener("click", () => {
      state.invCategory = cat.key;
      renderInventoryHeaderTabs();
      renderInventoryMatrix();
    });
    tabsWrap.appendChild(btn);
  });
}

function formatCompactExpAmount(expVal) {
  const n = Math.max(0, Number(expVal) || 0);
  if (n >= 1000000) {
    return `${(n / 1000000).toFixed(2).replace(/\.?0+$/, "")}M`;
  }
  if (n >= 1000) {
    return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return String(n);
}

function getExpPoolSummaryLabels(poolKey) {
  const lang = state.lang || "es";
  const isBooks = poolKey === "exp_books";
  const dict = {
    es: {
      unit: isBooks ? "morados equiv." : "místicos equiv.",
      ratio: isBooks ? "4 rojos = 1 morado" : "5 finos = 1 místico",
      missingPrefix: "Faltan",
      covered: (over) => (over > 0 ? `✓ Cubierto (+${over})` : "✓ Cubierto"),
      title: isBooks ? "Equivalencia total de Libros de EXP" : "Equivalencia total de Minerales de Arma",
      clickHint: "Clic para editar los 3 niveles"
    },
    en: {
      unit: isBooks ? "purple equiv." : "mystic equiv.",
      ratio: isBooks ? "4 blue = 1 purple" : "5 fine = 1 mystic",
      missingPrefix: "Need",
      covered: (over) => (over > 0 ? `✓ Covered (+${over})` : "✓ Covered"),
      title: isBooks ? "Combined EXP Book Equivalent" : "Combined Weapon Ore Equivalent",
      clickHint: "Click to edit all 3 tiers"
    },
    pt: {
      unit: isBooks ? "roxos equiv." : "místicos equiv.",
      ratio: isBooks ? "4 azuis = 1 roxo" : "5 finos = 1 místico",
      missingPrefix: "Faltam",
      covered: (over) => (over > 0 ? `✓ Coberto (+${over})` : "✓ Coberto"),
      title: isBooks ? "Equivalência total de Livros EXP" : "Equivalência total de Minérios",
      clickHint: "Clique para editar os 3 níveis"
    },
    ja: {
      unit: isBooks ? "紫本換算" : "仕上げ用換算",
      ratio: isBooks ? "青4 = 紫1" : "良5 = 仕上げ1",
      missingPrefix: "不足",
      covered: (over) => (over > 0 ? `✓ 達成 (+${over})` : "✓ 達成"),
      title: isBooks ? "経験値本の合計換算" : "武器鉱石の合計換算",
      clickHint: "クリックして3種類を編集"
    },
    ko: {
      unit: isBooks ? "보라 환산" : "마법광 환산",
      ratio: isBooks ? "파랑 4 = 보라 1" : "정제 5 = 마법 1",
      missingPrefix: "부족",
      covered: (over) => (over > 0 ? `✓ 충족 (+${over})` : "✓ 충족"),
      title: isBooks ? "경험치 책 환산 합계" : "무기 광물 환산 합계",
      clickHint: "클릭하여 3단계 수정"
    }
  };
  return dict[lang] || dict.es;
}

function buildTopCurrencySlot(matId, name, iconUrl, bgStyle, formatDots, reqMap, fallbackImg = null, precomputedPool = null) {
  const owned = getRealOwned(matId);
  const rawRequired = (reqMap && reqMap[matId]) || 0;
  const poolKey = ["104001", "104002", "104003"].includes(matId)
    ? "exp_books"
    : (["104011", "104012", "104013"].includes(matId) ? "weapon_ores" : null);
  const pool = precomputedPool || (poolKey && typeof computeExpPoolSummary === "function"
    ? computeExpPoolSummary(poolKey, reqMap, state.realOwned)
    : null);

  const isPoolTop = !!(pool && matId === pool.topId);
  const isPoolSub = !!(pool && matId !== pool.topId);

  const fmt = (v) => (formatDots ? formatNumberDots(v) : String(v));
  const fmtInt = (v) => formatNumberDots(v);

  let goalVal = rawRequired;
  let missingVal = Math.max(0, rawRequired - owned);
  let pct = rawRequired > 0 ? Math.min(100, (owned / rawRequired) * 100) : 0;
  let showMetaBlock = rawRequired > 0;

  if (isPoolTop) {
    goalVal = pool.reqTopEquiv;
    missingVal = pool.missingTopEquiv;
    showMetaBlock = pool.totalReqExp > 0;
    pct = pool.totalReqExp > 0 ? Math.min(100, (pool.totalOwnExp / pool.totalReqExp) * 100) : 0;
  } else if (isPoolSub) {
    // En la vista estilo Seelie, la meta combinada y lo que falta viven en la tarjeta del libro/mineral mayor
    showMetaBlock = false;
  }

  const slot = document.createElement("div");
  slot.className = `seelie-top-card ${showMetaBlock ? (missingVal <= 0 ? "is-complete" : "is-needed") : "is-compact"}`;
  slot.dataset.topMatId = matId;

  let tooltip = `${name}\nTienes: ${fmtInt(owned)}`;
  if (isPoolTop && pool) {
    const lbl = getExpPoolSummaryLabels(pool.poolKey);
    const totalEquiv = fmtInt(pool.totalTopEquiv);
    if (pool.totalReqExp > 0) {
      tooltip = `${name}\nPropios: ${fmtInt(owned)} · Total equiv.: ${totalEquiv} / ${fmtInt(pool.reqTopEquiv)} ${lbl.unit}\nEXP: ${formatCompactExpAmount(pool.totalOwnExp)} / ${formatCompactExpAmount(pool.totalReqExp)}\n${pool.missingTopEquiv > 0 ? `Faltan: ${fmtInt(pool.missingTopEquiv)}` : `✓ Cubierto (+${fmtInt(pool.surplusTopEquiv)} extra)`}`;
    } else {
      tooltip = `${name}\nPropios: ${fmtInt(owned)} · Total equiv.: ${totalEquiv} ${lbl.unit} (${formatCompactExpAmount(pool.totalOwnExp)} EXP)`;
    }
  } else if (isPoolSub && pool) {
    const lbl = getExpPoolSummaryLabels(pool.poolKey);
    const topUnitWord = pool.poolKey === "exp_books" ? "morados" : "místicos";
    const eqVal = matId === pool.midId ? pool.midDirectAsTop : pool.lowDirectAsTop;
    const eqTxt = eqVal > 0 ? ` (= ${fmtInt(eqVal)} ${topUnitWord})` : "";
    tooltip = `${name}\nTienes: ${fmtInt(owned)}${eqTxt}\n${lbl.ratio}`;
  } else if (rawRequired > 0) {
    tooltip += `\nMeta: ${fmtInt(rawRequired)}`;
    tooltip += missingVal > 0 ? ` (Faltan: ${fmtInt(missingVal)})` : " (✓ Meta cubierta)";
  }

  let metaBlockHtml = "";
  if (showMetaBlock) {
    const flagSvg = `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 1.75a.75.75 0 0 1 .75.75v.75h8.2a.55.55 0 0 1 .44.88L10.6 6.5l1.79 2.37a.55.55 0 0 1-.44.88H3.75v4.5a.75.75 0 0 1-1.5 0V2.5A.75.75 0 0 1 3 1.75Z"/></svg>`;
    const alertSvg = `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm0 3.25a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0V5.5A.75.75 0 0 1 8 4.75Zm0 6.5a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7Z"/></svg>`;
    const checkSvg = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>`;

    const statusPillHtml = missingVal > 0
      ? `<span class="seelie-top-miss-pill">${alertSvg}<span>${escapeHtml(fmt(missingVal))}</span></span>`
      : `<span class="seelie-top-ok-pill">${checkSvg}</span>`;

    metaBlockHtml = `
      <div class="seelie-top-meta-col">
        <div class="seelie-top-pills-row">
          <span class="seelie-top-goal-pill">${flagSvg}<span>${escapeHtml(fmt(goalVal))}</span></span>
          ${statusPillHtml}
        </div>
        <div class="seelie-top-progress-track">
          <div class="seelie-top-progress-fill" style="width:${pct.toFixed(1)}%;"></div>
        </div>
      </div>
    `;
  }

  const numId = matId === "202" ? "dispTopMora" : (matId === "113021" ? "dispTopSolvent" : (matId === "104003" ? "dispExpPurple" : (matId === "104002" ? "dispExpBlue" : (matId === "104001" ? "dispExpGreen" : (matId === "104013" ? "dispOrePurple" : (matId === "104012" ? "dispOreBlue" : "dispOreGray"))))));

  slot.title = tooltip;
  slot.innerHTML = `
    <div class="seelie-top-icon-box" style="${bgStyle}">
      <img src="${iconUrl}" alt="${escapeHtml(name)}" onerror="this.style.opacity='0.25';" />
    </div>
    ${metaBlockHtml}
    <div class="seelie-top-num-box">
      <div class="seelie-top-num-display" id="${numId}" title="${escapeHtml(name)}: Haz clic para editar">${escapeHtml(fmt(owned))}</div>
    </div>
  `;

  if (fallbackImg) {
    const imgEl = slot.querySelector("img");
    if (imgEl) imgEl.onerror = () => { imgEl.src = fallbackImg; };
  }

  wireInlineTopInput(slot.querySelector(".seelie-top-num-box"), matId, formatDots);
  return slot;
}

function renderTopCurrencySection() {
  const container = document.getElementById("seelieTopResources");
  if (!container) return;
  container.innerHTML = "";

  const reqMap = getRequiredMaterialsMap();

  // Renglón 1: Mora y Solvente de sueños
  const row1 = document.createElement("div");
  row1.className = "seelie-top-row";
  row1.appendChild(buildTopCurrencySlot("202", "Mora", "assets/ui/mora.png", "background:#4a3b1a;", true, reqMap, "https://gi.yatta.moe/assets/UI/UI_ItemIcon_202.png"));
  row1.appendChild(buildTopCurrencySlot("113021", "Solvente de sueños", "https://gi.yatta.moe/assets/UI/UI_ItemIcon_113021.png", "background:#4d3b69;", false, reqMap, "https://enka.network/ui/UI_ItemIcon_113021.png"));
  container.appendChild(row1);

  // Renglón 2: Libros de EXP (Ingenio del Héroe, EXP Aventurero, Consejo Errante)
  const expPool = typeof computeExpPoolSummary === "function" ? computeExpPoolSummary("exp_books", reqMap, state.realOwned) : null;
  const row2 = document.createElement("div");
  row2.className = "seelie-top-row";
  row2.appendChild(buildTopCurrencySlot("104003", "Ingenio del Héroe", "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104003.png", "background:#4d3b69;", false, reqMap, null, expPool));
  row2.appendChild(buildTopCurrencySlot("104002", "EXP Aventurero", "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104002.png", "background:#294c71;", false, reqMap, null, expPool));
  row2.appendChild(buildTopCurrencySlot("104001", "Consejo Errante", "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104001.png", "background:#2b5046;", false, reqMap, null, expPool));
  container.appendChild(row2);

  // Renglón 3: Minerales de Refinamiento (Mineral Místico, Mineral Fino, Mineral Normal)
  const orePool = typeof computeExpPoolSummary === "function" ? computeExpPoolSummary("weapon_ores", reqMap, state.realOwned) : null;
  const row3 = document.createElement("div");
  row3.className = "seelie-top-row";
  row3.appendChild(buildTopCurrencySlot("104013", "Mineral Místico", "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104013.png", "background:#4d3b69;", false, reqMap, null, orePool));
  row3.appendChild(buildTopCurrencySlot("104012", "Mineral Fino", "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104012.png", "background:#294c71;", false, reqMap, null, orePool));
  row3.appendChild(buildTopCurrencySlot("104011", "Mineral Normal", "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104011.png", "background:#444c5c;", false, reqMap, null, orePool));
  container.appendChild(row3);
}

function refreshInventoryFamilyTiles(familyId, reqMap, usersMap, catLabels) {
  const matrix = document.getElementById("seelieMatrix");
  if (!matrix || !familyId) return;
  REAL_INVENTORY_ITEMS
    .filter((x) => x.family === familyId)
    .forEach((famItem) => {
      const existing = matrix.querySelector(`.seelie-card-tile[data-mat-id="${famItem.id}"]`);
      if (existing) {
        existing.replaceWith(createInventoryTile(famItem, reqMap, usersMap, catLabels));
      }
    });
}

function createInventoryTile(item, reqMap, usersMap, catLabels) {
  const owned = getRealOwned(item.id);
  const required = (reqMap && reqMap[item.id]) || 0;
  const missing = Math.max(0, required - owned);
  const safeCraftable = getSafeCraftableCount(item, reqMap);
  const hasTarget = required > 0;
  const targetOk = hasTarget && owned >= required;
  const craftOk = hasTarget && !targetOk && (owned + safeCraftable >= required);
  const effectiveMissing = Math.max(0, required - (owned + safeCraftable));
  const users = (usersMap && usersMap[item.id]) || [];

  const tile = document.createElement("div");
  tile.className = `seelie-card-tile ${hasTarget ? "needed" : ""} ${targetOk ? "complete" : (craftOk ? "craft-complete" : "")}`;
  tile.dataset.matId = item.id;

  let metaLine = "Sin requerimiento activo";
  if (required > 0) {
    if (targetOk) {
      metaLine = `Meta actual: ${required} (Completo)`;
    } else if (craftOk) {
      metaLine = `Meta actual: ${required} (Completo con síntesis: ${owned} + ${safeCraftable} sintetizables)`;
    } else if (safeCraftable > 0) {
      metaLine = `Meta actual: ${required} (Con síntesis: ${owned + safeCraftable}, faltan: ${effectiveMissing})`;
    } else {
      metaLine = `Meta actual: ${required} (Faltan: ${missing})`;
    }
  }

  const tooltipLines = [
    `${item.name}`,
    `${item.rarity}★ • ${catLabels[item.cat] || item.cat}`,
    `Tienes: ${owned}`,
    metaLine
  ];
  if (users.length) {
    tooltipLines.push(`Usado por: ${users.join(", ")}`);
  }
  tile.title = tooltipLines.join("\n");

  const synthBtnHtml = safeCraftable > 0
    ? `<button type="button" class="seelie-card-synth-btn" data-synth-id="${item.id}" title="Alquimia: Sintetizar +${safeCraftable} seguro (Shift: todos)"><img src="assets/ui/sparkle.svg" style="width:10px;height:10px;vertical-align:-1px;margin-right:2px;" alt="" />+${safeCraftable}</button>`
    : "";

  let statusHtml = `<span class="seelie-card-status"><img src="assets/ui/check.svg" style="width:10px;height:10px;vertical-align:-1px;margin-right:2px;" alt="" /> 0</span>`;
  if (hasTarget) {
    if (targetOk) {
      statusHtml = `<span class="seelie-card-status target-ok" title="¡Meta cubierta!"><img src="assets/ui/check.svg" style="width:10px;height:10px;vertical-align:-1px;margin-right:2px;" alt="" /> ${required}</span>`;
    } else if (craftOk) {
      statusHtml = `<span class="seelie-card-status craft-ok" title="¡Meta cubierta con síntesis (+${safeCraftable})!"><img src="assets/ui/check.svg" style="width:10px;height:10px;vertical-align:-1px;margin-right:2px;" alt="" /> ${required}</span>`;
    } else {
      statusHtml = `<span class="seelie-card-status has-target" title="Faltan ${effectiveMissing}"><img src="assets/ui/sparkle.svg" style="width:10px;height:10px;vertical-align:-1px;margin-right:2px;" alt="" /> ${required}</span>`;
    }
  }

  tile.innerHTML = `
    <div class="seelie-card-head rar-${item.rarity}">
      ${synthBtnHtml}
      <img class="seelie-card-img" src="${item.icon}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.style.opacity='0.25';" />
    </div>
    ${statusHtml}
    <div class="seelie-card-qty-row" data-qty-box="1" title="Haz clic para escribir la cantidad exacta">
      <span class="seelie-card-qty-num">${owned}</span>
    </div>
    <div class="seelie-card-stepper">
      <button type="button" class="seelie-stepper-btn" data-step="-1" title="Restar 1 (Shift: -10)">-</button>
      <div class="seelie-stepper-divider"></div>
      <button type="button" class="seelie-stepper-btn" data-step="1" title="Sumar 1 (Shift: +10)">+</button>
    </div>
  `;

  // Botón de síntesis rápida individual
  const synthBtn = tile.querySelector("[data-synth-id]");
  if (synthBtn) {
    synthBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      synthesizeSingleItem(item.id, e.shiftKey);
    });
  }

  // Botones stepper [-] y [+]
  tile.querySelectorAll(".seelie-stepper-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const delta = parseInt(btn.dataset.step, 10);
      const multiplier = e.shiftKey ? 10 : (e.ctrlKey ? 100 : 1);
      const cur = getRealOwned(item.id);
      const next = Math.max(0, cur + (delta * multiplier));
      state.realOwned[item.id] = next;
      saveRealOwned();

      if (item.family && !item.nonCraftable) {
        refreshInventoryFamilyTiles(item.family, reqMap, usersMap, catLabels);
      } else {
        tile.querySelector(".seelie-card-qty-num").textContent = next;
        const newOk = hasTarget && next >= required;
        tile.classList.toggle("complete", newOk);
        const statusEl = tile.querySelector(".seelie-card-status");
        if (hasTarget && statusEl) {
          if (newOk) {
            statusEl.className = "seelie-card-status target-ok";
            statusEl.innerHTML = `<img src="assets/ui/check.svg" style="width:10px;height:10px;vertical-align:-1px;margin-right:2px;" alt="" /> ${required}`;
          } else {
            statusEl.className = "seelie-card-status has-target";
            statusEl.innerHTML = `<img src="assets/ui/sparkle.svg" style="width:10px;height:10px;vertical-align:-1px;margin-right:2px;" alt="" /> ${required}`;
          }
        }
      }
      renderCharacterWeaponPlanner();
    });
  });

  // Clic directo en el número de cantidad para editar inline
  const qtyRow = tile.querySelector("[data-qty-box]");
  qtyRow.addEventListener("click", () => {
    if (qtyRow.querySelector("input")) return;
    const currentVal = getRealOwned(item.id);
    const input = document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.className = "seelie-card-qty-input";
    input.value = currentVal;

    const numSpan = qtyRow.querySelector(".seelie-card-qty-num");
    numSpan.style.display = "none";
    qtyRow.appendChild(input);
    input.focus();
    input.select();

    let closed = false;
    const finishEdit = () => {
      if (closed) return;
      closed = true;
      const parsed = Math.max(0, parseInt(input.value || "0", 10) || 0);
      state.realOwned[item.id] = parsed;
      saveRealOwned();
      numSpan.textContent = parsed;
      numSpan.style.display = "";
      input.remove();
      renderVisualInventory();
      renderCharacterWeaponPlanner();
    };

    input.addEventListener("blur", finishEdit);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        input.blur();
      } else if (e.key === "Escape") {
        closed = true;
        numSpan.style.display = "";
        input.remove();
      }
    });
  });

  return tile;
}

function updateOnlyNeededButton() {
  const btn = document.getElementById("btnToggleOnlyNeeded");
  const badge = document.getElementById("neededMatsBadge");
  if (!btn) return;

  const reqMap = getRequiredMaterialsMap();
  const neededFamilies = new Set();
  REAL_INVENTORY_ITEMS.forEach((i) => {
    if (reqMap && (reqMap[i.id] || 0) > 0) {
      if (i.family) neededFamilies.add(i.family);
    }
  });

  const totalNeededCount = REAL_INVENTORY_ITEMS.filter((i) => {
    const directNeeded = (reqMap && (reqMap[i.id] || 0) > 0);
    const familyNeeded = i.family && neededFamilies.has(i.family);
    return directNeeded || familyNeeded;
  }).length;

  if (badge) {
    badge.textContent = totalNeededCount;
  }

  btn.classList.toggle("active", Boolean(state.invOnlyNeeded));
  if (state.invOnlyNeeded) {
    btn.title = `Filtro ACTIVO: Mostrando solo ${totalNeededCount} materiales necesarios para los personajes y armas que estás subiendo. Haz clic para ver todo el inventario.`;
  } else {
    btn.title = `Ver solo materiales necesarios (${totalNeededCount} requeridos por tus metas activas de personajes y armas).`;
  }
}

function renderInventoryMatrix() {
  const container = document.getElementById("seelieMatrix");
  if (!container) return;
  container.innerHTML = "";

  updateOnlyNeededButton();

  const reqMap = getRequiredMaterialsMap();
  const usersMap = getMaterialUsersMap();

  const neededFamilies = new Set();
  REAL_INVENTORY_ITEMS.forEach((i) => {
    if (reqMap && (reqMap[i.id] || 0) > 0) {
      if (i.family) neededFamilies.add(i.family);
    }
  });

  const isItemNeeded = (item) => {
    const directNeeded = (reqMap && (reqMap[item.id] || 0) > 0);
    const familyNeeded = item.family && neededFamilies.has(item.family);
    return directNeeded || familyNeeded;
  };

  const totalNeededInAll = REAL_INVENTORY_ITEMS.filter((item) => isItemNeeded(item)).length;

  const filteredItems = REAL_INVENTORY_ITEMS.filter((item) => {
    const matchesCat = state.invCategory === "all" || item.cat === state.invCategory;
    const matchesSearch = !state.invSearch || item.name.toLowerCase().includes(state.invSearch);
    const matchesNeeded = !state.invOnlyNeeded || isItemNeeded(item);
    return matchesCat && matchesSearch && matchesNeeded;
  });

  const INV_EXTRA_I18N = {
    es: {
      showingPrefix: "Mostrando",
      showingSuffix: "materiales necesarios para los personajes y armas que estás subiendo",
      viewAllBtn: "Ver todo el inventario",
      emptyTitle: "No hay materiales necesarios en este momento",
      emptyDesc: "Actualmente no tienes personajes o armas con metas de mejora pendientes (o todos ya alcanzaron su nivel objetivo).",
      goPlannerBtn: "Ir a Personajes y Armas",
      noCatPrefix: "Sin materiales necesarios en",
      noCatDesc1: "Tus personajes y armas no necesitan materiales de esta categoría en este momento. Hay",
      noCatDesc2: "materiales necesarios en otras categorías.",
      viewAllCatsBtn: "Ver todas las categorías",
      noMatchFilter: "No se encontraron materiales con el filtro actual.",
      flowersTitle: "Flores y Especialidades Locales",
      flowersSub: "Flores, plantas y recolectables de mundo para ascensión de personajes (recolección en campo)."
    },
    en: {
      showingPrefix: "Showing",
      showingSuffix: "materials needed for the characters and weapons you are upgrading",
      viewAllBtn: "View full inventory",
      emptyTitle: "No materials needed right now",
      emptyDesc: "You currently have no characters or weapons with pending upgrade goals (or all have reached their target level).",
      goPlannerBtn: "Go to Characters & Weapons",
      noCatPrefix: "No needed materials in",
      noCatDesc1: "Your characters and weapons don't need materials from this category right now. There are",
      noCatDesc2: "needed materials in other categories.",
      viewAllCatsBtn: "View all categories",
      noMatchFilter: "No materials found matching the current filter.",
      flowersTitle: "Flowers & Local Specialties",
      flowersSub: "Flowers, plants, and open-world collectibles for character ascension (field gathering)."
    },
    pt: {
      showingPrefix: "Mostrando",
      showingSuffix: "materiais necessários para os personagens e armas que você está melhorando",
      viewAllBtn: "Ver todo o inventário",
      emptyTitle: "Nenhum material necessário no momento",
      emptyDesc: "Atualmente você não tem personagens ou armas com metas de melhoria pendentes (ou todos já atingiram o nível alvo).",
      goPlannerBtn: "Ir para Personagens e Armas",
      noCatPrefix: "Sem materiais necessários em",
      noCatDesc1: "Seus personagens e armas não precisam de materiais desta categoria agora. Há",
      noCatDesc2: "materiais necessários em outras categorias.",
      viewAllCatsBtn: "Ver todas as categorias",
      noMatchFilter: "Nenhum material encontrado com o filtro atual.",
      flowersTitle: "Flores e Especialidades Locais",
      flowersSub: "Flores, plantas e itens coletáveis do mundo para ascensão de personagens (coleta em campo)."
    },
    ja: {
      showingPrefix: "現在育成中のキャラ・武器に必要な素材を",
      showingSuffix: "件表示中",
      viewAllBtn: "全インベントリを表示",
      emptyTitle: "現在必要な素材はありません",
      emptyDesc: "育成目標が設定されたキャラクターや武器がないか、すべて目標レベルに到達しています。",
      goPlannerBtn: "キャラ＆武器へ移動",
      noCatPrefix: "このカテゴリに必要な素材はありません:",
      noCatDesc1: "現在このカテゴリの素材は必要ありません。他のカテゴリに",
      noCatDesc2: "件の必要素材があります。",
      viewAllCatsBtn: "全カテゴリを表示",
      noMatchFilter: "現在のフィルターに一致する素材が見つかりません。",
      flowersTitle: "特産品・地域の植物",
      flowersSub: "キャラクター突破用の特産品・植物・フィールド採集アイテム。"
    },
    ko: {
      showingPrefix: "현재 육성 중인 캐릭터 및 무기에 필요한 재료",
      showingSuffix: "개 표시 중",
      viewAllBtn: "전체 인벤토리 보기",
      emptyTitle: "현재 필요한 재료가 없습니다",
      emptyDesc: "육성 목표가 설정된 캐릭터나 무기가 없거나, 모두 목표 레벨에 도달했습니다.",
      goPlannerBtn: "캐릭터 & 무기로 이동",
      noCatPrefix: "필요한 재료 없음:",
      noCatDesc1: "현재 이 카테고리의 재료는 필요하지 않습니다. 다른 카테고리에",
      noCatDesc2: "개의 필요한 재료가 있습니다.",
      viewAllCatsBtn: "모든 카테고리 보기",
      noMatchFilter: "현재 필터와 일치하는 재료를 찾을 수 없습니다.",
      flowersTitle: "특산물 및 채집물",
      flowersSub: "캐릭터 돌파를 위한 월드 꽃, 식물 및 지역 특산물 (필드 채집)."
    }
  };
  const ie = INV_EXTRA_I18N[state.lang] || INV_EXTRA_I18N.es;
  const ti = (typeof I18N !== "undefined" && I18N[state.lang] && I18N[state.lang].inventory) || {};
  const catNames = ti.cats || {};

  if (state.invOnlyNeeded && totalNeededInAll > 0 && filteredItems.length > 0) {
    const banner = document.createElement("div");
    banner.className = "seelie-needed-filter-banner";
    banner.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.5rem;">
        <img src="assets/ui/sparkle.svg" class="seelie-inline-icon" alt="" />
        <span>${escapeHtml(ie.showingPrefix)} <strong>${filteredItems.length}</strong> ${escapeHtml(ie.showingSuffix)}</span>
      </div>
      <button type="button" class="seelie-banner-reset-btn" id="btnResetNeededFilter">
        ${escapeHtml(ie.viewAllBtn)}
      </button>
    `;
    const resetBtn = banner.querySelector("#btnResetNeededFilter");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.invOnlyNeeded = false;
        setSpiriflyStorage("inv_only_needed", JSON.stringify(false));
        renderInventoryHeaderTabs();
        renderInventoryMatrix();
      });
    }
    container.appendChild(banner);
  }

  if (!filteredItems.length) {
    if (state.invOnlyNeeded && totalNeededInAll === 0) {
      container.innerHTML = `
        <div class="seelie-empty-needed-state">
          <img src="assets/ui/icon_primogem.png" style="width:48px;height:48px;margin:0 auto 0.5rem auto;display:block;" alt="" />
          <h3>${escapeHtml(ie.emptyTitle)}</h3>
          <p>${escapeHtml(ie.emptyDesc)}</p>
          <button type="button" class="seelie-btn-add" id="btnGoToPlannerFromInv" style="margin:0 auto; display:inline-flex; align-items:center; gap:0.4rem;">
            <img src="assets/ui/clipboard.svg" class="seelie-inline-icon" alt="" /> ${escapeHtml(ie.goPlannerBtn)}
          </button>
        </div>
      `;
      const goBtn = container.querySelector("#btnGoToPlannerFromInv");
      if (goBtn) {
        goBtn.addEventListener("click", () => {
          document.querySelector('[data-tab="planner"]').click();
        });
      }
      return;
    }

    if (state.invOnlyNeeded && totalNeededInAll > 0 && state.invCategory !== "all") {
      const catObj = INVENTORY_CATEGORIES.find((c) => c.key === state.invCategory);
      const catLabel = catNames[state.invCategory] || (catObj ? catObj.label : state.invCategory);
      container.innerHTML = `
        <div class="seelie-empty-needed-state">
          <img src="assets/ui/icon_primogem.png" style="width:48px;height:48px;margin:0 auto 0.5rem auto;display:block;" alt="" />
          <h3>${escapeHtml(ie.noCatPrefix)} "${escapeHtml(catLabel)}"</h3>
          <p>${escapeHtml(ie.noCatDesc1)} <strong>${totalNeededInAll}</strong> ${escapeHtml(ie.noCatDesc2)}</p>
          <button type="button" class="seelie-inv-tab active" id="btnShowAllNeededFromEmpty" style="margin:0 auto; padding:0.45rem 1rem; font-size:0.85rem;">
            ${escapeHtml(ie.viewAllCatsBtn)} (${totalNeededInAll})
          </button>
        </div>
      `;
      const allBtn = container.querySelector("#btnShowAllNeededFromEmpty");
      if (allBtn) {
        allBtn.addEventListener("click", () => {
          state.invCategory = "all";
          renderInventoryHeaderTabs();
          renderInventoryMatrix();
        });
      }
      return;
    }

    container.innerHTML = `<div style="text-align:center;color:#94a3b8;padding:2.5rem;">${escapeHtml(ie.noMatchFilter)}</div>`;
    return;
  }

  const catLabels = {
    common: catNames.common || "Común",
    elite: catNames.elite || "Superior",
    domain: catNames.domain || "Dominio",
    boss: catNames.boss || "Jefe",
    weekly: catNames.weekly || "Semanal",
    gem: catNames.gem || "Gema",
    talent: catNames.talent || "Talento",
    local: catNames.local || "Flor / Local"
  };

  const itemsMain = filteredItems.filter((item) => item.cat !== "local");
  const itemsLocal = filteredItems.filter((item) => item.cat === "local");

  // Cuadrícula 1: Materiales Principales (Enemigos, Dominio, Jefes, Gemas, Talentos)
  if (itemsMain.length > 0) {
    const mainGrid = document.createElement("div");
    mainGrid.className = "seelie-inv-matrix";
    itemsMain.forEach((item) => {
      mainGrid.appendChild(createInventoryTile(item, reqMap, usersMap, catLabels));
    });
    container.appendChild(mainGrid);
  }

  // Sección 2: Flores y Especialidades Locales (Apartado abajo, más separado)
  if (itemsLocal.length > 0) {
    const localSection = document.createElement("div");
    localSection.className = "seelie-flowers-section";

    const showHeader = state.invCategory === "all" || state.invCategory === "local" || itemsMain.length > 0;
    if (showHeader) {
      localSection.innerHTML = `
        <div class="seelie-flowers-header">
          <div class="seelie-flowers-title">
            <img src="assets/ui/local_specialty.png" class="seelie-flowers-title-icon" alt="" />
            <h3>${escapeHtml(ie.flowersTitle)}</h3>
            <span class="seelie-sec-count">${itemsLocal.length}</span>
          </div>
          <p class="seelie-flowers-sub">${escapeHtml(ie.flowersSub)}</p>
        </div>
        <div class="seelie-inv-matrix seelie-inv-matrix-flowers"></div>
      `;
    } else {
      localSection.innerHTML = `<div class="seelie-inv-matrix seelie-inv-matrix-flowers"></div>`;
    }

    const flowersGrid = localSection.querySelector(".seelie-inv-matrix-flowers");
    itemsLocal.forEach((item) => {
      flowersGrid.appendChild(createInventoryTile(item, reqMap, usersMap, catLabels));
    });

    container.appendChild(localSection);
  }
}

function renderVisualInventory() {
  renderInventoryHeaderTabs();
  renderTopCurrencySection();
  renderInventoryMatrix();
}

/* =====================================================================
   SISTEMA SEELIE.ME: MENÚ DE 113 PERSONAJES + MODAL CONFIGURACIÓN (FOTOS 1 Y 2)
   ===================================================================== */
function initSeelieCharacterSystem() {
  // Botón azul "+ Personaje" abre el Modal 1 (Catálogo de 113 personajes en 5 columnas)
  document.getElementById("btnOpenRosterModal").addEventListener("click", () => {
    openRosterModal();
  });

  // Botón violeta "+ Arma" abre el Modal 1B (Catálogo de armas mejorables de 4★ y 5★)
  const btnWeapRoster = document.getElementById("btnOpenWeaponRosterModal");
  if (btnWeapRoster) {
    btnWeapRoster.addEventListener("click", () => {
      openWeaponRosterModal();
    });
  }

  // Filtros de la barra principal "FILTRAR" en la vista de Personajes
  document.querySelectorAll("[data-main-rar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rar = parseInt(btn.dataset.mainRar, 10);
      state.mainCharFilter.rarity = state.mainCharFilter.rarity === rar ? null : rar;
      document.querySelectorAll("[data-main-rar]").forEach((b) =>
        b.classList.toggle("active", parseInt(b.dataset.mainRar, 10) === state.mainCharFilter.rarity)
      );
      renderCharacterWeaponPlanner();
    });
  });

  document.querySelectorAll("[data-main-el]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const el = btn.dataset.mainEl;
      state.mainCharFilter.element = state.mainCharFilter.element === el ? null : el;
      document.querySelectorAll("[data-main-el]").forEach((b) =>
        b.classList.toggle("active", b.dataset.mainEl === state.mainCharFilter.element)
      );
      renderCharacterWeaponPlanner();
    });
  });

  document.querySelectorAll("[data-main-wp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const wp = btn.dataset.mainWp;
      state.mainCharFilter.weapon = state.mainCharFilter.weapon === wp ? null : wp;
      document.querySelectorAll("[data-main-wp]").forEach((b) =>
        b.classList.toggle("active", b.dataset.mainWp === state.mainCharFilter.weapon)
      );
      renderCharacterWeaponPlanner();
    });
  });

  let mainCharSearchTimer = null;
  document.getElementById("mainCharSearchInput").addEventListener("input", (e) => {
    const val = e.target.value.trim().toLowerCase();
    clearTimeout(mainCharSearchTimer);
    if (val === "") {
      state.mainCharFilter.search = "";
      renderCharacterWeaponPlanner();
      return;
    }
    mainCharSearchTimer = setTimeout(() => {
      state.mainCharFilter.search = val;
      renderCharacterWeaponPlanner();
    }, 120);
  });

  document.getElementById("btnResetMainCharFilters").addEventListener("click", () => {
    state.mainCharFilter = { rarity: null, element: null, weapon: null, search: "" };
    document.getElementById("mainCharSearchInput").value = "";
    document.querySelectorAll("#mainCharFilterBar .seelie-icon-filter").forEach((b) => b.classList.remove("active"));
    renderCharacterWeaponPlanner();
  });

  // Eventos del Modal 1: Catálogo de 113 Personajes en 5 Columnas
  document.getElementById("btnCloseRosterModal").addEventListener("click", closeRosterModal);
  document.getElementById("seelieRosterModal").addEventListener("click", (e) => {
    if (e.target.id === "seelieRosterModal") closeRosterModal();
  });

  document.querySelectorAll("[data-mod-el]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const el = btn.dataset.modEl;
      state.rosterModalFilter.element = state.rosterModalFilter.element === el ? null : el;
      document.querySelectorAll("[data-mod-el]").forEach((b) =>
        b.classList.toggle("active", b.dataset.modEl === state.rosterModalFilter.element)
      );
      renderRosterModalGrid();
    });
  });

  document.querySelectorAll("[data-mod-wp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const wp = btn.dataset.modWp;
      state.rosterModalFilter.weapon = state.rosterModalFilter.weapon === wp ? null : wp;
      document.querySelectorAll("[data-mod-wp]").forEach((b) =>
        b.classList.toggle("active", b.dataset.modWp === state.rosterModalFilter.weapon)
      );
      renderRosterModalGrid();
    });
  });

  document.querySelectorAll("[data-mod-rar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rar = parseInt(btn.dataset.modRar, 10);
      state.rosterModalFilter.rarity = state.rosterModalFilter.rarity === rar ? null : rar;
      document.querySelectorAll("[data-mod-rar]").forEach((b) =>
        b.classList.toggle("active", parseInt(b.dataset.modRar, 10) === state.rosterModalFilter.rarity)
      );
      renderRosterModalGrid();
    });
  });

  document.getElementById("btnToggleHideAddedChars").addEventListener("click", () => {
    state.rosterModalFilter.hideAdded = !state.rosterModalFilter.hideAdded;
    document.getElementById("btnToggleHideAddedChars").classList.toggle("active", state.rosterModalFilter.hideAdded);
    renderRosterModalGrid();
  });

  let rosterSearchTimer = null;
  document.getElementById("rosterModalSearch").addEventListener("input", (e) => {
    const val = e.target.value.trim().toLowerCase();
    clearTimeout(rosterSearchTimer);
    if (val === "") {
      state.rosterModalFilter.search = "";
      renderRosterModalGrid();
      return;
    }
    rosterSearchTimer = setTimeout(() => {
      state.rosterModalFilter.search = val;
      renderRosterModalGrid();
    }, 120);
  });

  // Eventos del Modal 2: Configuración del Personaje (Foto 1)
  document.getElementById("btnCfgBackToRoster").addEventListener("click", () => {
    closeCharConfigModal(true);
    openRosterModal();
  });

  document.getElementById("btnCfgCloseModal").addEventListener("click", () => closeCharConfigModal(true));
  document.getElementById("seelieCharConfigModal").addEventListener("click", (e) => {
    if (e.target.id === "seelieCharConfigModal") closeCharConfigModal(true);
  });

  document.getElementById("btnCfgToggleActive").addEventListener("click", () => {
    if (!state.cfgDraft) return;
    state.cfgDraft.active = !state.cfgDraft.active;
    updateCharConfigModalUI();
  });

  const btnCfgShare = document.getElementById("btnCfgSharePlan");
  if (btnCfgShare) {
    btnCfgShare.addEventListener("click", () => {
      if (!state.cfgDraft || !state.cfgDraft.key) return;
      const shareUrl = `${window.location.origin}/?plan=${encodeURIComponent(state.cfgDraft.key)}#planner`;
      spiriflyShareUrl(
        shareUrl,
        `${state.cfgDraft.key} — Spirifly`,
        `🔗 Enlace de planificación de <strong>${escapeHtml(state.cfgDraft.key)}</strong> copiado`
      );
    });
  }

  document.getElementById("btnCfgDeleteChar").addEventListener("click", () => {
    if (!state.cfgDraft) return;
    const charKey = state.cfgDraft.key;
    const existingIdx = state.activePlans.findIndex(
      (p) => p.kind === "character" && p.key === charKey
    );
    let removedPlan = null;
    if (existingIdx !== -1) {
      removedPlan = state.activePlans.splice(existingIdx, 1)[0];
      savePlansToStorage();
    }
    closeCharConfigModal(false);
    if (removedPlan) {
      const undoLabel = `Se quitó a ${charKey} del plan`;
      const onUndo = () => {
        const exists = state.activePlans.some((p) => p.kind === "character" && p.key === charKey);
        if (!exists) {
          state.activePlans.splice(Math.min(existingIdx, state.activePlans.length), 0, removedPlan);
          savePlansToStorage();
          if (typeof renderCharacterWeaponPlanner === "function") renderCharacterWeaponPlanner();
        }
      };
      if (typeof window.showPlanUndoToast === "function") {
        window.showPlanUndoToast(undoLabel, onUndo);
      } else {
        showSynthToast(`${escapeHtml(undoLabel)}.`);
      }
    }
  });

  document.getElementById("btnCfgToggleStar").addEventListener("click", () => {
    if (!state.cfgDraft) return;
    const k = state.cfgDraft.key;
    if (state.starredChars.includes(k)) {
      state.starredChars = state.starredChars.filter((x) => x !== k);
    } else {
      state.starredChars.push(k);
    }
    setSpiriflyStorage("starred", JSON.stringify(state.starredChars));
    triggerDriveSyncStamp();
    updateCharConfigModalUI();
  });

  // Cambio de las 3 pestañas internas del Modal 2: NIVEL | TALENTOS | ARMA
  document.querySelectorAll("[data-cfgtab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      if (typeof closeAllLevelPopovers === "function") closeAllLevelPopovers();
      state.cfgActiveTab = tabBtn.dataset.cfgtab;
      document.querySelectorAll("[data-cfgtab]").forEach((b) =>
        b.classList.toggle("active", b.dataset.cfgtab === state.cfgActiveTab)
      );
      ["level", "talents", "weapon"].forEach((paneKey) => {
        const pane = document.getElementById(`cfgTabPane-${paneKey}`);
        if (pane) pane.style.display = paneKey === state.cfgActiveTab ? "block" : "none";
      });
    });
  });

  // Eventos del modal de configuracion (popover de 14 niveles, talentos, arma, guardar)
  initCfgModalExtras();

  // Eventos del Modal 1B: Catálogo de Armas Mejorables
  const closeWeapRosterBtn = document.getElementById("btnCloseWeaponRosterModal");
  if (closeWeapRosterBtn) closeWeapRosterBtn.addEventListener("click", closeWeaponRosterModal);
  const weapRosterModal = document.getElementById("seelieWeaponRosterModal");
  if (weapRosterModal) {
    weapRosterModal.addEventListener("click", (e) => {
      if (e.target.id === "seelieWeaponRosterModal") closeWeaponRosterModal();
    });
  }

  document.querySelectorAll("[data-weap-rar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rar = parseInt(btn.dataset.weapRar, 10);
      state.weaponRosterFilter.rarity = state.weaponRosterFilter.rarity === rar ? null : rar;
      document.querySelectorAll("[data-weap-rar]").forEach((b) =>
        b.classList.toggle("active", parseInt(b.dataset.weapRar, 10) === state.weaponRosterFilter.rarity)
      );
      renderWeaponRosterModalGrid();
    });
  });

  document.querySelectorAll("[data-weap-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.weapType;
      state.weaponRosterFilter.weapon = state.weaponRosterFilter.weapon === type ? null : type;
      document.querySelectorAll("[data-weap-type]").forEach((b) =>
        b.classList.toggle("active", b.dataset.weapType === state.weaponRosterFilter.weapon)
      );
      renderWeaponRosterModalGrid();
    });
  });

  const weapSearchInp = document.getElementById("weaponRosterModalSearch");
  if (weapSearchInp) {
    weapSearchInp.addEventListener("input", (e) => {
      state.weaponRosterFilter.search = e.target.value.trim().toLowerCase();
      renderWeaponRosterModalGrid();
    });
  }

  // Inicializar eventos de configuración de arma independiente (Modal 2B)
  if (typeof initSoloWeaponConfigEvents === "function") {
    initSoloWeaponConfigEvents();
  }

  // Inicializar eventos del creador de personajes base / personalizados (Modal 3)
  if (typeof initCustomCharEvents === "function") {
    initCustomCharEvents();
  }
  if (typeof initCustomWeaponEvents === "function") initCustomWeaponEvents();
}

function savePlansToStorage() {
  const activeAcc = (typeof AccountManager !== "undefined") ? AccountManager.getActiveAccountId() : (localStorage.getItem("account") || "main");
  localStorage.setItem(`${activeAcc}-goals`, JSON.stringify(state.activePlans));
  if (activeAcc === "main") {
    setSpiriflyStorage("active_plans_v4", JSON.stringify(state.activePlans));
  }
  try { triggerDriveSyncStamp(); } catch (e) { console.error(e); }
  try { renderCharacterWeaponPlanner(); } catch (e) { console.error(e); }
  try { renderVisualInventory(); } catch (e) { console.error(e); }
  try { renderFarming(); } catch (e) { console.error(e); }
}

function openRosterModal() {
  if (typeof closeAllLevelPopovers === "function") closeAllLevelPopovers();
  document.getElementById("seelieRosterModal").classList.add("open");
  renderRosterModalGrid();
}

function closeRosterModal() {
  if (typeof closeAllLevelPopovers === "function") closeAllLevelPopovers();
  document.getElementById("seelieRosterModal").classList.remove("open");
}

/* =====================================================================
   SIMULADOR COMPLETO DE THEORYCRAFT (TODAS LAS ESTADÍSTICAS + TALENTOS 1-13)
   ===================================================================== */
function populateTheorycraftSimulatorSelect() {
  const sel = document.getElementById("tcSimCharSelect");
  if (!sel) return;

  if (typeof CHARACTER_BUILDS_DB !== "undefined") {
    CHARACTER_BUILDS_DB.forEach((build) => {
      const charKey = build.name.es;
      if (build.originalSource && CHARACTER_CATALOG[charKey]) {
        Object.assign(CHARACTER_CATALOG[charKey], {
          baseStats: build.baseStats, talentsData: build.talentsData,
          originalSource: build.originalSource
        });
      }
      if (!CHARACTER_CATALOG[charKey]) {
        CHARACTER_CATALOG[charKey] = {
          id: build.id,
          type: "character",
          element: build.element,
          rarity: build.rarity,
          icon: build.icon,
          scalingType: build.scalingType,
          scalingLabel: build.scalingLabel,
          baseStats: build.baseStats,
          recommendedPanel: build.recommendedPanel,
          talentsData: build.talentsData
        };
      }
    });
  }

  const sortedKeys = Object.keys(CHARACTER_CATALOG).sort((a, b) => a.localeCompare(b));
  sel.innerHTML = sortedKeys
    .map((k) => `<option value="${k}">${k} (${CHARACTER_CATALOG[k].element})</option>`)
    .join("");

  if (state.tcCharKey && CHARACTER_CATALOG[state.tcCharKey]) {
    sel.value = state.tcCharKey;
  }
}

function loadCharacterRecommendedStats(charKey) {
  if (!document.getElementById("tcSimHp")) return;
  const ch = CHARACTER_CATALOG[charKey];
  if (!ch || !ch.recommendedPanel) return;
  const p = ch.recommendedPanel;
  const panelNumber = (value, fallback) => {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    const match = String(value ?? "").replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
    return match ? Number(match[0]) : fallback;
  };
  document.getElementById("tcSimHp").value = panelNumber(p.hp, 20000);
  document.getElementById("tcSimAtk").value = panelNumber(p.atk, 2000);
  document.getElementById("tcSimDef").value = panelNumber(p.def, 800);
  document.getElementById("tcSimEm").value = panelNumber(p.em, 80);
  document.getElementById("tcSimCr").value = panelNumber(p.cr, 70);
  document.getElementById("tcSimCd").value = panelNumber(p.cd, 160);
  document.getElementById("tcSimEr").value = panelNumber(p.er, 130);
  document.getElementById("tcSimDmgBonus").value = panelNumber(p.dmgBonus, 80);
}

function calculateFullCharacterTheorycraft() {
  if (!document.getElementById("tcSimTalentsTableBody")) return;
  const ch = CHARACTER_CATALOG[state.tcCharKey];
  if (!ch) return;

  const charLv = parseInt(document.getElementById("tcSimCharLv")?.value || "90", 10);
  if (!ch.baseStats || !ch.talentsData || charLv > 90) {
    const message = charLv > 90
      ? "Cálculo no disponible: faltan estadísticas y multiplicadores verificados para este nivel."
      : "Cálculo no disponible: faltan estadísticas y talentos específicos de este personaje.";
    document.getElementById("tcSimTalentsTableBody").innerHTML = `<tr><td colspan="5">${escapeHtml(message)}</td></tr>`;
    document.getElementById("tcSimBaseInfo").textContent = message;
    const title = document.getElementById("tcStellaTitle");
    const desc = document.getElementById("tcStellaDesc");
    const badge = document.getElementById("tcStellaDefBonus");
    if (title) title.textContent = "Datos pendientes de verificación";
    if (desc) desc.textContent = message;
    if (badge) badge.textContent = "—";
    document.getElementById("valCvScore").textContent = "—";
    return;
  }
  const hp = parseFloat(document.getElementById("tcSimHp").value || "20000");
  const atk = parseFloat(document.getElementById("tcSimAtk").value || "2000");
  const def = parseFloat(document.getElementById("tcSimDef").value || "850");
  const em = parseFloat(document.getElementById("tcSimEm").value || "100");
  const cr = parseFloat(document.getElementById("tcSimCr").value || "75");
  const cd = parseFloat(document.getElementById("tcSimCd").value || "180");
  const er = parseFloat(document.getElementById("tcSimEr").value || "130");
  const dmgBonus = parseFloat(document.getElementById("tcSimDmgBonus").value || "90");
  const enemyLv = parseFloat(document.getElementById("tcSimEnemyLv").value || "90");
  const enemyRes = parseFloat(document.getElementById("tcSimEnemyRes").value || "-26");
  const reactionMode = document.getElementById("tcSimReaction").value;

  const lvT1 = parseInt(document.getElementById("tcSimTal1").value || "9", 10);
  const lvT2 = parseInt(document.getElementById("tcSimTal2").value || "10", 10);
  const lvT3 = parseInt(document.getElementById("tcSimTal3").value || "10", 10);

  // Factor de escala de estadísticas base por Nivel (90 vs 95 vs 100)
  const statFactor = charLv === 100 ? 1.075 : (charLv === 95 ? 1.035 : 1.0);
  const hp90 = ch.baseStats?.hp90 ?? 12000;
  const atk90 = ch.baseStats?.atk90 ?? 250;
  const def90 = ch.baseStats?.def90 ?? 750;
  const curBaseHp = Math.round(hp90 * statFactor);
  const curBaseAtk = Math.round(atk90 * statFactor);
  const curBaseDef = Math.round(def90 * statFactor);

  const ascVal = ch.baseStats?.ascVal ?? "19.2%";
  const ascStat = ch.baseStats?.ascStat ?? "Crítico";
  const scalingLbl = ch.scalingLabel || "Escalado balanceado";

  const stellaBadge = charLv === 100 ? "Nivel 100 (3 Estelas)" : (charLv === 95 ? "Nivel 95 (1 Estela)" : "Nivel 90 (Fase 6)");

  document.getElementById("tcSimBaseInfo").innerHTML = `
    <img src="${ch.icon}" alt="${state.tcCharKey}" style="width:42px;height:42px;border-radius:10px;background:var(--rar-5);" onerror="this.style.display='none'" />
    <div>
      <strong style="color:var(--gold-bright);font-size:1rem;">${state.tcCharKey} — ${stellaBadge}</strong>
      <div style="font-size:0.76rem;color:var(--text-muted);">
        Base HP: <strong>${curBaseHp.toLocaleString()}</strong> ${charLv > 90 ? `<span style="color:#86efac;">(+${((statFactor-1)*100).toFixed(1)}%)</span>` : ""} • 
        Base ATQ: <strong>${curBaseAtk}</strong> • 
        Base DEF: <strong>${curBaseDef}</strong> • 
        Ascensión: <strong>+${ascVal} ${ascStat}</strong>
      </div>
      <div style="font-size:0.75rem;color:#7dd3fc;display:flex;align-items:center;gap:0.3rem;"><img src="assets/ui/sparkle.svg" style="width:11px;height:11px;" alt="" /> ${scalingLbl}</div>
    </div>
  `;

  // Multiplicador de Defensa del Enemigo (CharLv vs EnemyLv)
  // Fórmula oficial: (CharLv + 100) / ( (CharLv + 100) + (EnemyLv + 100) )
  const defMult = (charLv + 100) / ((charLv + 100) + (enemyLv + 100));
  const defMult90 = (90 + 100) / ((90 + 100) + (enemyLv + 100));
  const defGainPct = (((defMult / defMult90) - 1) * 100).toFixed(2);

  // Multiplicador de Resistencia del Enemigo (Fórmula oficial HoYoverse)
  const resDecimal = enemyRes / 100;
  let resMult = 1 - resDecimal;
  if (resDecimal < 0) resMult = 1 - resDecimal / 2;
  else if (resDecimal >= 0.75) resMult = 1 / (4 * resDecimal + 1);

  const clampedCr = Math.min(100, Math.max(0, cr)) / 100;
  const critHitMult = 1 + cd / 100;
  const avgCritMult = 1 + clampedCr * (cd / 100);
  const dmgBonusMult = 1 + dmgBonus / 100;

  // Actualización del Banner Dinámico de Estelas Sin Nombre
  const bannerTitle = document.getElementById("tcStellaTitle");
  const bannerDesc = document.getElementById("tcStellaDesc");
  const bannerDefBonus = document.getElementById("tcStellaDefBonus");
  if (bannerTitle && bannerDesc && bannerDefBonus) {
    if (charLv === 90) {
      bannerTitle.textContent = "Fase de Ascensión: Nivel 90 Estándar";
      bannerDesc.textContent = `Requiere 0 Estelas sin nombre. Mitigación DEF enemigo: ${(defMult * 100).toFixed(2)}% (vs enemigo Nv. ${enemyLv}). Daño base de reacción: 1446.85.`;
      bannerDefBonus.textContent = "+0.00% (Base Nv. 90)";
      bannerDefBonus.style.color = "var(--text-muted)";
    } else if (charLv === 95) {
      bannerTitle.innerHTML = `<img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> Ascensión Especial: Nivel 95 (1 Estela sin nombre)`;
      bannerDesc.textContent = `Consumida 1 Estela sin nombre (obtenida por duplicado C7+ en gachapón). +3.5% Stats base. Mitigación DEF: ${(defMult * 100).toFixed(2)}%. Reacción base: 1767.87 (+22.2%).`;
      bannerDefBonus.textContent = `+${defGainPct}% Daño Neto DEF`;
      bannerDefBonus.style.color = "#86efac";
    } else {
      bannerTitle.innerHTML = `<img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:2px;" alt="" /><img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> Ascensión Suprema: Nivel 100 (3 Estelas sin nombre en total)`;
      bannerDesc.textContent = `Consumidas 3 Estelas sin nombre en total (duplicados C7+). +7.5% Stats base. Mitigación DEF: ${(defMult * 100).toFixed(2)}%. Reacción base: 2145.43 (+48.3%).`;
      bannerDefBonus.textContent = `+${defGainPct}% Daño Neto DEF`;
      bannerDefBonus.style.color = "#86efac";
    }
  }

  // Multiplicador de Reacción Amplificadora o Catalítica (Base de nivel escala a Nv. 95/100)
  const reactionBaseLv = charLv === 100 ? 2145.43 : (charLv === 95 ? 1767.87 : 1446.85);
  const emAmpBonus = (2.78 * em) / (em + 1400);
  const emCatBonus = (5 * em) / (em + 1200);
  let ampMult = 1.0;
  let flatAggravate = 0;

  if (reactionMode === "vape15") ampMult = 1.5 * (1 + emAmpBonus);
  else if (reactionMode === "melt20") ampMult = 2.0 * (1 + emAmpBonus);
  else if (reactionMode === "aggravate") flatAggravate = reactionBaseLv * 1.15 * (1 + emCatBonus);
  else if (reactionMode === "spread") flatAggravate = reactionBaseLv * 1.25 * (1 + emCatBonus);

  // Si el personaje está en Nv. 95 o Nv. 100, el pool de estadísticas total del panel recibe el incremento proporcional de base stat
  const effectiveHp = hp + (curBaseHp - hp90) * 1.85;
  const effectiveAtk = atk + (curBaseAtk - atk90) * 2.15;
  const effectiveDef = def + (curBaseDef - def90) * 1.85;

  const defaultTalents = {
    normal: { name: "Ataque Normal", scaleStat: "ATK", unit: "% ATQ", mvByLevel: [50, 54, 58, 63, 67, 72, 78, 84, 90, 97, 104, 111, 118] },
    skill: { name: "Habilidad Elemental", scaleStat: "ATK", unit: "% ATQ", mvByLevel: [120, 130, 140, 150, 160, 175, 190, 205, 220, 240, 260, 280, 300] },
    burst: { name: "Definitiva", scaleStat: "ATK", unit: "% ATQ", mvByLevel: [300, 325, 350, 380, 410, 440, 480, 520, 560, 610, 660, 710, 770] }
  };
  const tData = ch.talentsData || defaultTalents;

  const talentsList = [
    { key: "normal", lv: lvT1, data: tData.normal || defaultTalents.normal, badge: "Talento 1 (Normal/Cargado)" },
    { key: "skill", lv: lvT2, data: tData.skill || defaultTalents.skill, badge: "Talento 2 (Elemental E)" },
    { key: "burst", lv: lvT3, data: tData.burst || defaultTalents.burst, badge: "Talento 3 (Definitiva Q)" }
  ];

  const rowsHtml = talentsList
    .map((tObj) => {
      if (tObj.data.native) {
        const {labels, parameters} = tObj.data.native;
        return labels.map((label, index) => {
          const [name, template = ""] = label.split("|");
          const formatted = template.replace(/\{(param\d+):([^}]+)\}/g, (token, key, format) => {
            const value = parameters[key]?.[tObj.lv - 1];
            if (!Number.isFinite(value)) return "—";
            const percent = format.includes("P");
            const number = percent ? value * 100 : value;
            return `${Number(number.toFixed(2)).toLocaleString(state.lang || 'es')}${percent ? "%" : ""}`;
          }).replace(/<[^>]*>/g, "");
          return `<tr><td><strong>${escapeHtml(tObj.data.name)}</strong><div>${escapeHtml(name)} · Nv. ${tObj.lv}</div></td><td>${escapeHtml(formatted)}</td><td colspan="3" title="Parámetro del talento; el daño final requiere su fórmula específica">${index === 0 ? "Parámetros del talento original" : "—"}</td></tr>`;
        }).join("");
      }
      if (!["ATK", "HP", "DEF"].includes(tObj.data.scaleStat) || /\+|curaci|healing|escudo|shield/i.test(`${tObj.data.unit} ${tObj.data.name}`)) {
        return `<tr><td>${escapeHtml(tObj.data.name)}</td><td colspan="4">Fórmula especial pendiente de verificación.</td></tr>`;
      }
      const mvPct = tObj.data.mvByLevel[tObj.lv - 1] || tObj.data.mvByLevel[9];
      let statPool = effectiveAtk;
      if (tObj.data.scaleStat === "HP") statPool = effectiveHp;
      else if (tObj.data.scaleStat === "DEF") statPool = effectiveDef;

      const rawBaseDmg = statPool * (mvPct / 100) + flatAggravate;
      const nonCrit = Math.round(rawBaseDmg * dmgBonusMult * defMult * resMult * ampMult);
      const avgDmg = Math.round(nonCrit * avgCritMult);
      const critDmg = Math.round(nonCrit * critHitMult);

      return `
        <tr>
          <td>
            <strong style="color:var(--gold-bright);">${tObj.data.name}</strong>
            <div style="font-size:0.72rem;color:var(--text-muted);">${tObj.badge} • Nivel ${tObj.lv}</div>
          </td>
          <td style="color:#7dd3fc;font-weight:800;">${mvPct.toFixed(1)}${tObj.data.unit}</td>
          <td style="color:var(--text-muted);">${nonCrit.toLocaleString()}</td>
          <td style="color:#fde047;font-size:0.95rem;">${avgDmg.toLocaleString()}</td>
          <td style="color:#4ade80;font-size:1rem;font-weight:900;"><img src="assets/ui/sparkle.svg" style="width:12px;height:12px;vertical-align:-1px;margin-right:4px;" alt="" />${critDmg.toLocaleString()}</td>
        </tr>
      `;
    })
    .join("");

  document.getElementById("tcSimTalentsTableBody").innerHTML = rowsHtml;
  const cv = (cr * 2 + cd).toFixed(1);
  document.getElementById("valCvScore").textContent = `${cv} CV (ER: ${er}%)`;
}

/* =====================================================================
   TARJETAS ENCICLOPÉDICAS DE THEORYCRAFTING
   ===================================================================== */
function renderTheorycraftFilters() {
  const TC_FILTER_I18N = {
    es: { allEl: "Todos los Elementos", allRole: "Todos los Roles", main: "Main DPS", sub: "Sub-DPS Off-Field", sup: "Soporte / Buffer", heal: "Healer / Escudo" },
    en: { allEl: "All Elements", allRole: "All Roles", main: "Main DPS", sub: "Off-Field Sub-DPS", sup: "Support / Buffer", heal: "Healer / Shielder" },
    pt: { allEl: "Todos os Elementos", allRole: "Todas as Funções", main: "DPS Principal", sub: "Sub-DPS Off-Field", sup: "Suporte / Buffer", heal: "Healer / Escudo" },
    ja: { allEl: "全元素", allRole: "全ロール", main: "メインアタッカー", sub: "サブアタッカー", sup: "サポーター / バッファー", heal: "ヒーラー / シールダー" },
    ko: { allEl: "모든 원소", allRole: "모든 역할", main: "메인 딜러", sub: "서브 딜러 (오프필드)", sup: "서포터 / 버퍼", heal: "힐러 / 보호막" }
  };
  const tf = TC_FILTER_I18N[state.lang] || TC_FILTER_I18N.es;

  const elements = [
    { key: "ALL", label: tf.allEl, icon: null },
    { key: "Pyro", label: "Pyro", icon: "assets/elements/pyro.png" },
    { key: "Hydro", label: "Hydro", icon: "assets/elements/hydro.png" },
    { key: "Cryo", label: "Cryo", icon: "assets/elements/cryo.png" },
    { key: "Electro", label: "Electro", icon: "assets/elements/electro.png" },
    { key: "Anemo", label: "Anemo", icon: "assets/elements/anemo.png" },
    { key: "Dendro", label: "Dendro", icon: "assets/elements/dendro.png" },
    { key: "Geo", label: "Geo", icon: "assets/elements/geo.png" }
  ];
  const elContainer = document.getElementById("tcElementButtons");
  if (elContainer) {
    elContainer.innerHTML = "";
    elements.forEach((el) => {
      const btn = document.createElement("button");
      btn.className = `chip-btn tc-el-filter-btn ${state.selectedElement === el.key ? "active" : ""}`;
      if (el.icon) {
        btn.innerHTML = `<img src="${el.icon}" alt="${el.label}" class="tc-el-filter-icon" /><span>${el.label}</span>`;
      } else {
        btn.innerHTML = `<span>${el.label}</span>`;
      }
      btn.addEventListener("click", () => {
        state.selectedElement = el.key;
        state.tcVisibleCount = 24;
        state.selectedBuildId = null;
        renderTheorycraftFilters();
        renderTheorycraft();
      });
      elContainer.appendChild(btn);
    });
  }

  const roles = [
    { key: "ALL", label: tf.allRole },
    { key: "main_dps", label: tf.main },
    { key: "sub_dps", label: tf.sub },
    { key: "support", label: tf.sup },
    { key: "healer_shielder", label: tf.heal }
  ];
  const roleContainer = document.getElementById("tcRoleButtons");
  if (roleContainer) {
    roleContainer.innerHTML = "";
    roles.forEach((r) => {
      const btn = document.createElement("button");
      btn.className = `chip-btn ${state.selectedRole === r.key ? "active" : ""}`;
      btn.textContent = r.label;
      btn.addEventListener("click", () => {
        state.selectedRole = r.key;
        state.tcVisibleCount = 24;
        state.selectedBuildId = null;
        renderTheorycraftFilters();
        renderTheorycraft();
      });
      roleContainer.appendChild(btn);
    });
  }
}

// =====================================================================
// DICCIONARIOS Y HELPERS DE ICONOS VISUALES PARA BUILDS (ARMAS Y ARTEFACTOS)
// =====================================================================
const THREE_STAR_WEAPONS = {
  "espada del alba": { icon: "https://enka.network/ui/UI_EquipIcon_Sword_Dawn.png", rarity: 3, type: "Sword" },
  "harbinger of dawn": { icon: "https://enka.network/ui/UI_EquipIcon_Sword_Dawn.png", rarity: 3, type: "Sword" },
  "borla blanca": { icon: "https://enka.network/ui/UI_EquipIcon_Pole_Ruby.png", rarity: 3, type: "Polearm" },
  "white tassel": { icon: "https://enka.network/ui/UI_EquipIcon_Pole_Ruby.png", rarity: 3, type: "Polearm" },
  "borla negra": { icon: "https://enka.network/ui/UI_EquipIcon_Pole_Noire.png", rarity: 3, type: "Polearm" },
  "black tassel": { icon: "https://enka.network/ui/UI_EquipIcon_Pole_Noire.png", rarity: 3, type: "Polearm" },
  "cuento de cazadores de dragones": { icon: "https://enka.network/ui/UI_EquipIcon_Catalyst_Pulpfic.png", rarity: 3, type: "Catalyst" },
  "cuentos de cazadores de dragones": { icon: "https://enka.network/ui/UI_EquipIcon_Catalyst_Pulpfic.png", rarity: 3, type: "Catalyst" },
  "thrilling tales of dragon slayers": { icon: "https://enka.network/ui/UI_EquipIcon_Catalyst_Pulpfic.png", rarity: 3, type: "Catalyst" },
  "guía mágica": { icon: "https://enka.network/ui/UI_EquipIcon_Catalyst_Intro.png", rarity: 3, type: "Catalyst" },
  "guia magica": { icon: "https://enka.network/ui/UI_EquipIcon_Catalyst_Intro.png", rarity: 3, type: "Catalyst" },
  "magic guide": { icon: "https://enka.network/ui/UI_EquipIcon_Catalyst_Intro.png", rarity: 3, type: "Catalyst" },
  "tirachinas": { icon: "https://enka.network/ui/UI_EquipIcon_Bow_Sling.png", rarity: 3, type: "Bow" },
  "slingshot": { icon: "https://enka.network/ui/UI_EquipIcon_Bow_Sling.png", rarity: 3, type: "Bow" },
  "arco recurvo": { icon: "https://enka.network/ui/UI_EquipIcon_Bow_Curve.png", rarity: 3, type: "Bow" },
  "recurve bow": { icon: "https://enka.network/ui/UI_EquipIcon_Bow_Curve.png", rarity: 3, type: "Bow" },
  "gran espada de hierro blanco": { icon: "https://enka.network/ui/UI_EquipIcon_Claymore_Tin.png", rarity: 3, type: "Claymore" }
};

const EXTRA_WEAPONS_DIRECT = {
  // Signatures Nod-Krai, Snezhnaya, Fontaine, Natlan & Nuevos (Iconos Oficiales Yatta/Enka)
  "nocturne's curtain call": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Brisingamen.png", rarity: 5, type: "Catalyst" },
  "nocturnes curtain call": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Brisingamen.png", rarity: 5, type: "Catalyst" },
  "nocturno tras el velo": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Brisingamen.png", rarity: 5, type: "Catalyst" },
  "a teaspoon of transcendence": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_CrystallineSword.png", rarity: 5, type: "Claymore" },
  "llave de la trascendencia": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_CrystallineSword.png", rarity: 5, type: "Claymore" },
  "flame-forged insight": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Polilith.png", rarity: 4, type: "Claymore" },
  "sabiduria fraguada": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Polilith.png", rarity: 4, type: "Claymore" },
  "bloodsoaked ruins": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_TummaLyhty.png", rarity: 5, type: "Polearm" },
  "ruinas ensangrentadas": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_TummaLyhty.png", rarity: 5, type: "Polearm" },
  "nightweaver's looking glass": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_MenulisRing.png", rarity: 5, type: "Catalyst" },
  "espejo tejenoches": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_MenulisRing.png", rarity: 5, type: "Catalyst" },
  "beyond the chrysalis": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Samosvist.png", rarity: 5, type: "Sword" },
  "allende la crisalida": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Samosvist.png", rarity: 5, type: "Sword" },
  "hymn of the maelstrom": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Bludnye.png", rarity: 5, type: "Catalyst" },
  "himno del vortice": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Bludnye.png", rarity: 5, type: "Catalyst" },
  "azurelight": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_OuterSword.png", rarity: 5, type: "Sword" },
  "fulgor ceruleo": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_OuterSword.png", rarity: 5, type: "Sword" },
  "athame artis": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Motsognir.png", rarity: 5, type: "Sword" },
  "gest of the mighty wolf": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_EnsisAquilonis.png", rarity: 5, type: "Claymore" },
  "cantar de gesta del lobo": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_EnsisAquilonis.png", rarity: 5, type: "Claymore" },
  "sunny morning sleep-in": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_SakuraFan.png", rarity: 5, type: "Catalyst" },
  "hibernacion matutina de ano nuevo": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_SakuraFan.png", rarity: 5, type: "Catalyst" },
  "fractured halo": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Perdix.png", rarity: 5, type: "Polearm" },
  "halo fracturado": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Perdix.png", rarity: 5, type: "Polearm" },
  "golden frostbound oath": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Alkonost.png", rarity: 5, type: "Bow" },
  "rama del juramento escarchado": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Alkonost.png", rarity: 5, type: "Bow" },
  "reliquary of truth": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Sistrum.png", rarity: 5, type: "Catalyst" },
  "relicario de la verdad": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Sistrum.png", rarity: 5, type: "Catalyst" },
  "whitelake frostfeather": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Swanlake.png", rarity: 5, type: "Sword" },
  "pluma invernal lagoblanco": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Swanlake.png", rarity: 5, type: "Sword" },
  "vivid notions": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_VaresaTransformer.png", rarity: 5, type: "Catalyst" },
  "reflexion iridiscente": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_VaresaTransformer.png", rarity: 5, type: "Catalyst" },
  "lightbearing moonshard": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_SilverwareSaw.png", rarity: 5, type: "Sword" },
  "refulgencia de la luna": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_SilverwareSaw.png", rarity: 5, type: "Sword" },
  "symphonist of scents": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Trident.png", rarity: 5, type: "Polearm" },
  "sinfonista de aromas": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Trident.png", rarity: 5, type: "Polearm" },
  "disaster and remorse": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Carbine.png", rarity: 5, type: "Polearm" },
  "desastre y arrepentimiento": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Carbine.png", rarity: 5, type: "Polearm" },
  "angelos' heptades": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_FairyGarden.png", rarity: 5, type: "Catalyst" },
  "angelos heptades": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_FairyGarden.png", rarity: 5, type: "Catalyst" },
  "heptadas de los angeles": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_FairyGarden.png", rarity: 5, type: "Catalyst" },
  "exaiphanes blade": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_WeaponQuestSnezhnaya.png", rarity: 5, type: "Sword" },
  "hoja de exaifanes": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_WeaponQuestSnezhnaya.png", rarity: 5, type: "Sword" },
  "the daybreak chronicles": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Arianna.png", rarity: 5, type: "Bow" },
  "albores de la historia": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Arianna.png", rarity: 5, type: "Bow" },
  "starcaller's watch": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Figurines.png", rarity: 5, type: "Catalyst" },
  "voz de la calavera estelar": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Figurines.png", rarity: 5, type: "Catalyst" },
  "vigia de las estrellas": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Figurines.png", rarity: 5, type: "Catalyst" },
  "a thousand blazing suns": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_RadianceSword.png", rarity: 5, type: "Claymore" },
  "mil soles abrasadores": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_RadianceSword.png", rarity: 5, type: "Claymore" },
  "astral vulture's crimson plumage": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Qoyllorsnova.png", rarity: 5, type: "Bow" },
  "pluma carmesi del buitre astral": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Qoyllorsnova.png", rarity: 5, type: "Bow" },
  "silvershower heartstrings": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Arcdange.png", rarity: 5, type: "Bow" },
  "reposo de la pureza": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Arcdange.png", rarity: 5, type: "Bow" },
  "the first great magic": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Pledge.png", rarity: 5, type: "Bow" },
  "el primer gran truco magico": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Pledge.png", rarity: 5, type: "Bow" },
  "huella del arcoiris": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Isikhulu.png", rarity: 4, type: "Polearm" },
  "footprint of the rainbow": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Isikhulu.png", rarity: 4, type: "Polearm" },
  "earth shaker": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Isikhulu.png", rarity: 4, type: "Claymore" },
  "hacha de la mota del bosque": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Isikhulu.png", rarity: 4, type: "Claymore" },
  "chain breaker": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Isikhulu.png", rarity: 4, type: "Bow" },
  "rompecadenas": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Isikhulu.png", rarity: 4, type: "Bow" },
  "song of stillness": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Vorpal.png", rarity: 4, type: "Bow" },
  "cancion del silencio": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Vorpal.png", rarity: 4, type: "Bow" },
  "vado del rio ceniciento": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Machination.png", rarity: 4, type: "Sword" },
  "espada de madera": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Arakalari.png", rarity: 4, type: "Sword" },
  "sapwood blade": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Arakalari.png", rarity: 4, type: "Sword" },
  "espada real del bosque": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Arakalari.png", rarity: 4, type: "Claymore" },
  "flor aeromarina": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Fleurfair.png", rarity: 4, type: "Claymore" },
  "fierro floriorlado": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Fleurfair.png", rarity: 4, type: "Claymore" },
  "mailed flower": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Fleurfair.png", rarity: 4, type: "Claymore" },
  "gran espada de favonius": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Zephyrus.png", rarity: 4, type: "Claymore" },
  "gran espada del sacrificio": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Fossil.png", rarity: 4, type: "Claymore" },
  "gran espada de sacrificio": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Fossil.png", rarity: 4, type: "Claymore" },
  "diluvio de aguamarina": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Pleroma.png", rarity: 4, type: "Claymore" },
  "majaira aguamarina": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Pleroma.png", rarity: 4, type: "Claymore" },
  "oda a los pinos": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Widsith.png", rarity: 5, type: "Claymore" },
  "arco del sacrificio": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Fossil.png", rarity: 4, type: "Bow" },
  "arco de sacrificio": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Fossil.png", rarity: 4, type: "Bow" },
  "espada del sacrificio": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Fossil.png", rarity: 4, type: "Sword" },
  "espada de sacrificio": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Fossil.png", rarity: 4, type: "Sword" },
  "memorias de sacrificio": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Fossil.png", rarity: 4, type: "Catalyst" },
  "luz de las olas": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Narukami.png", rarity: 5, type: "Polearm" },
  "engulfing lightning": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Narukami.png", rarity: 5, type: "Polearm" },
  "luz del segador": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Narukami.png", rarity: 5, type: "Polearm" },
  "absolución": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Estoc.png", rarity: 5, type: "Sword" },
  "absolucion": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Estoc.png", rarity: 5, type: "Sword" },
  "llamada del eco": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_MountainGale.png", rarity: 5, type: "Catalyst" },
  "estrella polar": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Worldbane.png", rarity: 5, type: "Bow" },
  "esplendor de las mil lluvias": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Regalis.png", rarity: 5, type: "Sword" },
  "centelleo jadecaido": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Morax.png", rarity: 5, type: "Catalyst" },
  "esplendor del jade caido": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Morax.png", rarity: 5, type: "Catalyst" },
  "anillo de yaxche": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Isikhulu.png", rarity: 4, type: "Catalyst" },
  "fluente pureza": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Vorpal.png", rarity: 4, type: "Catalyst" },
  "fluencia impoluta": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Vorpal.png", rarity: 4, type: "Catalyst" },
  "mil soles flotantes": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Ayus.png", rarity: 5, type: "Catalyst" },
  "atlas del cielo": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Dvalin.png", rarity: 5, type: "Catalyst" },
  "alba argentea": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Ullr.png", rarity: 5, type: "Bow" },
  "silverdawn": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Ullr.png", rarity: 5, type: "Bow" },
  "marea de la primavera": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Anchor.png", rarity: 5, type: "Claymore" },
  "torrents of spring": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Anchor.png", rarity: 5, type: "Claymore" },
  "colmillo leoardiente": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_NatlanEventVennessa.png", rarity: 4, type: "Claymore" },
  "blazing lionfang": { icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_NatlanEventVennessa.png", rarity: 4, type: "Claymore" }
};

const WEAPON_NAME_ALIASES = {
  "urakusugiri": "Cortatelones de Urakusai",
  "semblanza de la luna carmesí": "Semblante de la Luna Carmesí",
  "semblanza de la luna carmesi": "Semblante de la Luna Carmesí",
  "canción patrullera de las cumbres": "Himno de las Cumbres",
  "cancion patrullera de las cumbres": "Himno de las Cumbres",
  "aleta cortamareas": "Aleta Cortaolas",
  "supervisión del tesoro": "Supervisor Flujoáurico",
  "supervision del tesoro": "Supervisor Flujoáurico",
  "reminiscencia de tulaytullah": "Reminiscencia de Tulaytulah",
  "hora del surf": "Hora de Surfear",
  "arco del prototipo crescendo": "Prototipo Luz de Luna"
};

function getWeaponFallbackIcon(type = "Sword") {
  return `assets/weapon_types/${String(type).toLowerCase()}.png`;
}

function getWeaponDisplayData(rawName, fallbackRarity = 5, charWeaponType = "Sword", weaponId = null) {
  if (weaponId && typeof REAL_WEAPONS_DB !== "undefined") {
    const exact = REAL_WEAPONS_DB.find(w => String(w.id) === String(weaponId) && w.type === charWeaponType);
    if (exact) return { icon: exact.icon, rarity: exact.rarity, name: exact.name };
  }
  const fallbackIcon = getWeaponFallbackIcon(charWeaponType);
  if (!rawName) return { icon: fallbackIcon, rarity: fallbackRarity, name: "Arma" };
  const clean = rawName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s*\([^)]*\)/g, "").replace(/\s*r[1-5]/gi, "").trim();

  // 1. Chequeo de 3★ respetando el tipo de arma del personaje
  for (const [k, v] of Object.entries(THREE_STAR_WEAPONS)) {
    if (charWeaponType && v.type && v.type.toLowerCase() !== charWeaponType.toLowerCase()) continue;
    const kClean = k.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (clean.includes(kClean) || kClean.includes(clean)) return { icon: v.icon, rarity: v.rarity, name: rawName };
  }

  // 2. Chequeo de armas directas / Firmas respetando el tipo de arma del personaje
  for (const [k, v] of Object.entries(EXTRA_WEAPONS_DIRECT)) {
    if (charWeaponType && v.type && v.type.toLowerCase() !== charWeaponType.toLowerCase()) continue;
    const kClean = k.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (clean.includes(kClean) || kClean.includes(clean)) return { icon: v.icon, rarity: v.rarity, name: rawName };
  }

  // 3. Normalizar por alias
  let targetName = clean;
  for (const [k, v] of Object.entries(WEAPON_NAME_ALIASES)) {
    const kClean = k.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (clean.includes(kClean)) { targetName = v.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); break; }
  }

  // 4. Buscar en REAL_WEAPONS_DB priorizando estrictamente el tipo de arma del personaje
  if (typeof REAL_WEAPONS_DB !== "undefined" && Array.isArray(REAL_WEAPONS_DB)) {
    let candidateWeapons = charWeaponType 
      ? REAL_WEAPONS_DB.filter(w => !charWeaponType || w.type.toLowerCase() === charWeaponType.toLowerCase())
      : REAL_WEAPONS_DB;
    if (candidateWeapons.length === 0) candidateWeapons = REAL_WEAPONS_DB;

    let found = candidateWeapons.find(w => w.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === targetName);
    if (!found) {
      const parts = clean.split("/");
      for (const p of parts) {
        const sub = p.trim();
        if (!sub) continue;
        found = candidateWeapons.find(w => {
          const wn = w.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
          return wn.includes(sub) || sub.includes(wn);
        });
        if (found) break;
      }
    }
    if (!found) {
      found = candidateWeapons.find(w => {
        const wn = w.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        return wn.includes(targetName) || targetName.includes(wn);
      });
    }
    if (found) {
      return { icon: found.icon, rarity: found.rarity || fallbackRarity, name: found.name };
    }
  }

  return { icon: fallbackIcon, rarity: fallbackRarity, name: rawName };
}

// Diccionario Oficial y Verificado de Sets de Artefactos de Genshin Impact (Flores de la Vida en Enka/Yatta CDN)
const ARTIFACT_SETS_ICONS = {
  // Sets 5★ Clásicos y Universales
  "gladiador": "assets/artifacts/UI_RelicIcon_15001_4.png", // Final del Gladiador
  "gladiator": "assets/artifacts/UI_RelicIcon_15001_4.png",
  "gladeador": "assets/artifacts/UI_RelicIcon_15001_4.png",
  "orquesta del errante": "assets/artifacts/UI_RelicIcon_15003_4.png", // Orquesta del Errante
  "orquesta": "assets/artifacts/UI_RelicIcon_15003_4.png",
  "wanderer": "assets/artifacts/UI_RelicIcon_15003_4.png",
  "ritual antiguo de la nobleza": "assets/artifacts/UI_RelicIcon_15007_4.png", // Ritual Antiguo de la Nobleza
  "nobleza obligada": "assets/artifacts/UI_RelicIcon_15007_4.png",
  "nobleza": "assets/artifacts/UI_RelicIcon_15007_4.png",
  "noblesse": "assets/artifacts/UI_RelicIcon_15007_4.png",
  "caballeria sanguinaria": "assets/artifacts/UI_RelicIcon_15008_4.png", // Caballería Sanguinaria
  "caballeria": "assets/artifacts/UI_RelicIcon_15008_4.png",
  "bloodstained": "assets/artifacts/UI_RelicIcon_15008_4.png",

  // Sets Mondstadt & Liyue
  "sombra verde esmeralda": "assets/artifacts/UI_RelicIcon_15002_4.png", // Sombra Verde Esmeralda
  "sombra verde": "assets/artifacts/UI_RelicIcon_15002_4.png",
  "viridescent": "assets/artifacts/UI_RelicIcon_15002_4.png",
  "furia del trueno": "assets/artifacts/UI_RelicIcon_15005_4.png", // Furia del Trueno
  "thundering fury": "assets/artifacts/UI_RelicIcon_15005_4.png",
  "domador de truenos": "assets/artifacts/UI_RelicIcon_14002_4.png", // Domador de Truenos
  "thundersoother": "assets/artifacts/UI_RelicIcon_14002_4.png",
  "bruja carmesi en llamas": "assets/artifacts/UI_RelicIcon_15006_4.png", // Bruja Carmesí en Llamas
  "bruja carmesi": "assets/artifacts/UI_RelicIcon_15006_4.png",
  "crimson witch": "assets/artifacts/UI_RelicIcon_15006_4.png",
  "virtuoso corredor de lava": "assets/artifacts/UI_RelicIcon_14003_4.png", // Virtuoso Corredor de Lava
  "corredor de lava": "assets/artifacts/UI_RelicIcon_14003_4.png",
  "lavawalker": "assets/artifacts/UI_RelicIcon_14003_4.png",
  "petra arcaica": "assets/artifacts/UI_RelicIcon_15014_4.png", // Petra Arcaica
  "archaic petra": "assets/artifacts/UI_RelicIcon_15014_4.png",
  "retroceso del meteorito": "assets/artifacts/UI_RelicIcon_15015_4.png", // Retroceso del Meteorito
  "meteorito": "assets/artifacts/UI_RelicIcon_15015_4.png",
  "bolide": "assets/artifacts/UI_RelicIcon_15015_4.png",
  "doncella amada": "assets/artifacts/UI_RelicIcon_14004_4.png", // Doncella Amada
  "maiden": "assets/artifacts/UI_RelicIcon_14004_4.png",

  // Espinadragón & Inazuma
  "nomada del invierno": "assets/artifacts/UI_RelicIcon_14001_4.png", // Nómada del Invierno
  "blizzard strayer": "assets/artifacts/UI_RelicIcon_14001_4.png",
  "blizzard": "assets/artifacts/UI_RelicIcon_14001_4.png",
  "corazon de las profundidades": "assets/artifacts/UI_RelicIcon_15016_4.png", // Corazón de las Profundidades
  "heart of depth": "assets/artifacts/UI_RelicIcon_15016_4.png",
  "tenacidad de la geoarmada": "assets/artifacts/UI_RelicIcon_15017_4.png", // Tenacidad de la Geoarmada
  "tenacidad": "assets/artifacts/UI_RelicIcon_15017_4.png",
  "millelith": "assets/artifacts/UI_RelicIcon_15017_4.png",
  "llamas albinas": "assets/artifacts/UI_RelicIcon_15018_4.png", // Llamas Albinas
  "llama albina": "assets/artifacts/UI_RelicIcon_15018_4.png",
  "pale flame": "assets/artifacts/UI_RelicIcon_15018_4.png",
  "reminiscencia de la purificacion": "assets/artifacts/UI_RelicIcon_15019_4.png", // Reminiscencia de la Purificación
  "reminiscencia": "assets/artifacts/UI_RelicIcon_15019_4.png",
  "shimenawa": "assets/artifacts/UI_RelicIcon_15019_4.png",
  "emblema del destino": "assets/artifacts/UI_RelicIcon_15020_4.png", // Emblema del Destino
  "emblema": "assets/artifacts/UI_RelicIcon_15020_4.png",
  "emblem": "assets/artifacts/UI_RelicIcon_15020_4.png",
  "cascara de suenos opulentos": "assets/artifacts/UI_RelicIcon_15021_4.png", // Cáscara de Sueños Opulentos
  "cascara de suenos": "assets/artifacts/UI_RelicIcon_15021_4.png",
  "opulent": "assets/artifacts/UI_RelicIcon_15021_4.png",
  "husk": "assets/artifacts/UI_RelicIcon_15021_4.png",
  "perla oceanica": "assets/artifacts/UI_RelicIcon_15022_4.png", // Perla Oceánica
  "ocean-hued": "assets/artifacts/UI_RelicIcon_15022_4.png",
  "clam": "assets/artifacts/UI_RelicIcon_15022_4.png",

  // Sima & Sumeru
  "deceso del cinabrio": "assets/artifacts/UI_RelicIcon_15023_4.png", // Deceso del Cinabrio
  "cinabrio": "assets/artifacts/UI_RelicIcon_15023_4.png",
  "vermillion": "assets/artifacts/UI_RelicIcon_15023_4.png",
  "eco del sacrificio": "assets/artifacts/UI_RelicIcon_15024_4.png", // Eco del Sacrificio
  "echoes": "assets/artifacts/UI_RelicIcon_15024_4.png",
  "recuerdos del bosque": "assets/artifacts/UI_RelicIcon_15025_4.png", // Recuerdos del Bosque
  "deepwood": "assets/artifacts/UI_RelicIcon_15025_4.png",
  "suenos aureos": "assets/artifacts/UI_RelicIcon_15026_4.png", // Sueños Áureos
  "gilded": "assets/artifacts/UI_RelicIcon_15026_4.png",
  "pabellon del desierto": "assets/artifacts/UI_RelicIcon_15027_4.png", // Épica del Pabellón del Desierto
  "desert pavilion": "assets/artifacts/UI_RelicIcon_15027_4.png",
  "flor del paraiso perdido": "assets/artifacts/UI_RelicIcon_15028_4.png", // Flor del Paraíso Perdido
  "flor olvidada del paraiso": "assets/artifacts/UI_RelicIcon_15028_4.png",
  "paraiso perdido": "assets/artifacts/UI_RelicIcon_15028_4.png",
  "paradise lost": "assets/artifacts/UI_RelicIcon_15028_4.png",
  "sueno de la ninfa": "assets/artifacts/UI_RelicIcon_15029_4.png", // Sueño de la Ninfa
  "nymph": "assets/artifacts/UI_RelicIcon_15029_4.png",
  "fulgor de vurukasha": "assets/artifacts/UI_RelicIcon_15030_4.png", // Fulgor de Vurukasha
  "vurukasha": "assets/artifacts/UI_RelicIcon_15030_4.png",
  "vourukasha": "assets/artifacts/UI_RelicIcon_15030_4.png",

  // Fontaine
  "cazador sombrio": "assets/artifacts/UI_RelicIcon_15031_4.png", // Cazador Sombrío / Marechaussee
  "cazador fantasmal": "assets/artifacts/UI_RelicIcon_15031_4.png",
  "marechaussee": "assets/artifacts/UI_RelicIcon_15031_4.png",
  "compania dorada": "assets/artifacts/UI_RelicIcon_15032_4.png", // Compañía Dorada
  "golden troupe": "assets/artifacts/UI_RelicIcon_15032_4.png",
  "cancion de dias preteritos": "assets/artifacts/UI_RelicIcon_15033_4.png", // Canción de Días Pretéritos
  "sonata de dias preteritos": "assets/artifacts/UI_RelicIcon_15033_4.png",
  "dias preteritos": "assets/artifacts/UI_RelicIcon_15033_4.png",
  "son de antano": "assets/artifacts/UI_RelicIcon_15033_4.png",
  "song of days": "assets/artifacts/UI_RelicIcon_15033_4.png",
  "murmullo del bosque en la noche ecoica": "assets/artifacts/UI_RelicIcon_15034_4.png",
  "murmullo del bosque reverberante": "assets/artifacts/UI_RelicIcon_15034_4.png",
  "murmullo del bosque": "assets/artifacts/UI_RelicIcon_15034_4.png",
  "noche ecoica": "assets/artifacts/UI_RelicIcon_15034_4.png",
  "nighttime whispers": "assets/artifacts/UI_RelicIcon_15034_4.png",
  "fragmento de la armonia fantasmal": "assets/artifacts/UI_RelicIcon_15035_4.png", // Fragmento de la Armonía Fantasiosa
  "armonia fantasmal": "assets/artifacts/UI_RelicIcon_15035_4.png",
  "armonia fantas": "assets/artifacts/UI_RelicIcon_15035_4.png",
  "harmonic whimsy": "assets/artifacts/UI_RelicIcon_15035_4.png",
  "whimsy": "assets/artifacts/UI_RelicIcon_15035_4.png",
  "ensonacion inacabada": "assets/artifacts/UI_RelicIcon_15036_4.png", // Ensoñación Inacabada
  "suenos inacabados": "assets/artifacts/UI_RelicIcon_15036_4.png",
  "unfinished reverie": "assets/artifacts/UI_RelicIcon_15036_4.png",
  "reverie": "assets/artifacts/UI_RelicIcon_15036_4.png",

  // Natlan
  "pergamino del heroe de la ciudad de las cenizas": "assets/artifacts/UI_RelicIcon_15037_4.png",
  "pergamino del heroe": "assets/artifacts/UI_RelicIcon_15037_4.png",
  "cinder city": "assets/artifacts/UI_RelicIcon_15037_4.png",
  "hero of cinder": "assets/artifacts/UI_RelicIcon_15037_4.png",
  "codice de obsidiana": "assets/artifacts/UI_RelicIcon_15038_4.png", // Códice de Obsidiana
  "obsidian codex": "assets/artifacts/UI_RelicIcon_15038_4.png",

  // Sets Nuevos Oficiales (15039 - 15048: Nod-Krai, Snezhnaya & Hexerei)
  "long night's oath": "assets/artifacts/UI_RelicIcon_15039_4.png",
  "long night": "assets/artifacts/UI_RelicIcon_15039_4.png",
  "juramento de la noche": "assets/artifacts/UI_RelicIcon_15039_4.png",
  "finale of the deep galleries": "assets/artifacts/UI_RelicIcon_15040_4.png",
  "finale of the deep": "assets/artifacts/UI_RelicIcon_15040_4.png",
  "deep galleries": "assets/artifacts/UI_RelicIcon_15040_4.png",
  "requiem del corredor": "assets/artifacts/UI_RelicIcon_15040_4.png",
  "night of the sky's unveiling": "assets/artifacts/UI_RelicIcon_15041_4.png",
  "sky's unveiling": "assets/artifacts/UI_RelicIcon_15041_4.png",
  "revelacion del cielo": "assets/artifacts/UI_RelicIcon_15041_4.png",
  "silken moon's serenade": "assets/artifacts/UI_RelicIcon_15042_4.png",
  "serenata de la luna tejida": "assets/artifacts/UI_RelicIcon_15042_4.png",
  "serenata de la luna": "assets/artifacts/UI_RelicIcon_15042_4.png",
  "luna tejida": "assets/artifacts/UI_RelicIcon_15042_4.png",
  "silken moon": "assets/artifacts/UI_RelicIcon_15042_4.png",
  "aubade of morningstar and moon": "assets/artifacts/UI_RelicIcon_15043_4.png",
  "aubade": "assets/artifacts/UI_RelicIcon_15043_4.png",
  "morningstar": "assets/artifacts/UI_RelicIcon_15043_4.png",
  "alborada de la estrella": "assets/artifacts/UI_RelicIcon_15043_4.png",
  "a day carved from rising winds": "assets/artifacts/UI_RelicIcon_15044_4.png",
  "rising winds": "assets/artifacts/UI_RelicIcon_15044_4.png",
  "vientos alzantes": "assets/artifacts/UI_RelicIcon_15044_4.png",
  "dia de los vientos alzantes": "assets/artifacts/UI_RelicIcon_15044_4.png",
  "celestial gift": "assets/artifacts/UI_RelicIcon_15045_4.png",
  "dadiva celestial": "assets/artifacts/UI_RelicIcon_15045_4.png",
  "desencanto en las sombras profundas": "assets/artifacts/UI_RelicIcon_15046_4.png",
  "desencanto en las sombras": "assets/artifacts/UI_RelicIcon_15046_4.png",
  "desencanto": "assets/artifacts/UI_RelicIcon_15046_4.png",
  "desilusion congelada en las sombras": "assets/artifacts/UI_RelicIcon_15046_4.png",
  "desilusion congelada": "assets/artifacts/UI_RelicIcon_15046_4.png",
  "disenchantment in deep shadows": "assets/artifacts/UI_RelicIcon_15046_4.png",
  "disenchantment": "assets/artifacts/UI_RelicIcon_15046_4.png",
  "deep shadow": "assets/artifacts/UI_RelicIcon_15046_4.png",
  "scarlet proof": "assets/artifacts/UI_RelicIcon_15047_4.png",
  "testimonio escarlata": "assets/artifacts/UI_RelicIcon_15047_4.png",
  "heart of the furnace": "assets/artifacts/UI_RelicIcon_15048_4.png",
  "corazon forjado": "assets/artifacts/UI_RelicIcon_15048_4.png",
  "advenimiento de una epoca": "assets/artifacts/UI_RelicIcon_15049_4.png",
  "epochal advent": "assets/artifacts/UI_RelicIcon_15049_4.png",
  "travesia empirea": "assets/artifacts/UI_RelicIcon_15050_4.png",
  "empyrean sojourn": "assets/artifacts/UI_RelicIcon_15050_4.png",

  // Sets 4★ Esenciales
  "instructor": "assets/artifacts/UI_RelicIcon_10007_4.png",
  "exiliado": "assets/artifacts/UI_RelicIcon_10009_4.png",
  "berserker": "assets/artifacts/UI_RelicIcon_10005_4.png"
};

function getArtifactSetIcon(setName) {
  const fallback = "";
  if (!setName) return fallback;
  const normalize = value => String(value).toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "").trim();
  const clean = normalize(setName);
  // Priorizar el primer set de la combinación; si solo indica una estadística, usar un set real compatible.
  const primary = clean.split(/\s+\+\s+/)[0];
  const matches = Object.entries(ARTIFACT_SETS_ICONS)
    .map(([key, icon]) => ({ key: normalize(key), icon }))
    .filter(entry => primary.includes(entry.key))
    .sort((left, right) => right.key.length - left.key.length);
  if (matches.length) return matches[0].icon;
  const statIcons = [
    [/\bvida\b|\bhp\b/, "15017"],
    [/maestria|\bem\b/, "15003"],
    [/\batq\b|\batk\b/, "15001"],
    [/recarga|\ber\b/, "15020"],
    [/dendro/, "15025"],
    [/hydro/, "15016"]
  ];
  const statMatch = statIcons.find(([pattern]) => pattern.test(primary));
  return statMatch ? `assets/artifacts/UI_RelicIcon_${statMatch[1]}_4.png` : fallback;
}

const ARTIFACT_TWO_PIECE_SETS = {
  "10009": {name:"Exiliado", stat:"Recarga de Energía", amount:"20%"},
  "14001": {name:"Nómada del Invierno", stat:"Bono Cryo", amount:"15%"},
  "15001": {name:"Gladiador", stat:"ATQ", amount:"18%"},
  "15003": {name:"Orquesta del Errante", stat:"Maestría Elemental", amount:"80"},
  "15005": {name:"Furia del Trueno", stat:"Bono Electro", amount:"15%"},
  "15007": {name:"Nobleza Obligada", stat:"burst", amount:"20%"},
  "15008": {name:"Caballería Sanguinaria", stat:"Bono Físico", amount:"25%"},
  "15014": {name:"Petra Arcaica", stat:"Bono Geo", amount:"15%"},
  "15016": {name:"Corazón de las Profundidades", stat:"Bono Hydro", amount:"15%"},
  "15017": {name:"Tenacidad de la Geoarmada", stat:"Vida", amount:"20%"},
  "15018": {name:"Llamas Albinas", stat:"Bono Físico", amount:"25%"},
  "15019": {name:"Reminiscencia de la Purificación", stat:"ATQ", amount:"18%"},
  "15020": {name:"Emblema del Destino", stat:"Recarga de Energía", amount:"20%"},
  "15025": {name:"Recuerdos del Bosque", stat:"Bono Dendro", amount:"15%"},
  "15026": {name:"Sueños Áureos", stat:"Maestría Elemental", amount:"80"},
  "15030": {name:"Fulgor de Vurukasha", stat:"Vida", amount:"20%"},
  "15032": {name:"Compañía Dorada", stat:"skill", amount:"20%"},
  "15049": {name:"Advenimiento de una Época", stat:"ATQ", amount:"18%"},
  "15050": {name:"Travesía Empírea", stat:"Recarga de Energía", amount:"20%"}
};

function getArtifactPieceGroups(setName) {
  if (!/2\s*(?:p|piezas|pieces)/i.test(setName || "")) return [];
  const parts = String(setName).split(/\s+\+\s+/);
  const groups = parts.map(part => {
    const id = getArtifactSetIcon(part).match(/UI_RelicIcon_(\d+)_/)?.[1];
    return id && ARTIFACT_TWO_PIECE_SETS[id] ? {id, ...ARTIFACT_TWO_PIECE_SETS[id]} : null;
  });
  if (groups.some(group => !group)) return [];
  if (groups.length === 2 && groups[0].id === groups[1].id) {
    const alternative = {"15003":"15026", "15017":"15030", "15001":"15019", "15020":"10009"}[groups[0].id];
    if (alternative) groups[1] = {id:alternative, ...ARTIFACT_TWO_PIECE_SETS[alternative]};
  }
  return groups;
}

function getArtifactPieceCopy(lang) {
  return ({
    es:{title:"Combinación de 2 + 2 piezas", example:"Ejemplo compatible:", burst:"Daño de Habilidad Definitiva", skill:"Daño de Habilidad Elemental"},
    en:{title:"2 + 2-piece combination", example:"Compatible example:", burst:"Elemental Burst DMG", skill:"Elemental Skill DMG"},
    pt:{title:"Combinação de 2 + 2 peças", example:"Exemplo compatível:", burst:"Dano do Supremo", skill:"Dano da Habilidade Elemental"},
    ja:{title:"2セット＋2セット", example:"組み合わせ例：", burst:"元素爆発ダメージ", skill:"元素スキルダメージ"},
    ko:{title:"2세트 + 2세트 조합", example:"조합 예시:", burst:"원소폭발 피해", skill:"원소전투 스킬 피해"}
  })[lang] || getArtifactPieceCopy("es");
}

function renderArtifactPieceDetails(groups, lang) {
  if (!groups.length) return "";
  const copy = getArtifactPieceCopy(lang);
  return `<div class="tc-artifact-combination">${groups.length === 2 ? `<p>${escapeHtml(copy.example)}</p>` : ""}${groups.map(group => {
    const name = (typeof getArtifactTranslatedName === "function") ? getArtifactTranslatedName(group.name, lang) : group.name;
    const stat = copy[group.stat] || getBaseAscensionLabel(group.stat, lang);
    return `<div><span>2p ${escapeHtml(name)}</span><strong>+${escapeHtml(group.amount)} ${escapeHtml(stat)}</strong></div>`;
  }).join("")}</div>`;
}

function getCharacterTeammateAvatar(rawName) {
  if (!rawName) return null;
  const clean = rawName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  if (typeof CHARACTER_BUILDS_DB !== "undefined" && Array.isArray(CHARACTER_BUILDS_DB)) {
    const travelerElement = clean.match(/(?:viajer[oa]|traveler)\s*\(?\s*(anemo|geo|electro|dendro|hydro|pyro|cryo)/);
    if (travelerElement) {
      const traveler = CHARACTER_BUILDS_DB.find(c => c.id === `traveler_${travelerElement[1]}`);
      if (traveler) return traveler.icon;
    }
    const exact = CHARACTER_BUILDS_DB.find(c => [c.name?.es, c.name?.en].some(n => String(n || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') === clean));
    if (exact?.icon) return exact.icon;
    const foundBuild = CHARACTER_BUILDS_DB.find(c => {
      const es = (c.name?.es || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const en = (c.name?.en || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return es === clean || en === clean || es.includes(clean) || clean.includes(es) || en.includes(clean) || clean.includes(en);
    });
    if (foundBuild && foundBuild.icon) return foundBuild.icon;
  }
  if (typeof CHARACTER_CATALOG !== "undefined" && CHARACTER_CATALOG[rawName.trim()]) {
    return CHARACTER_CATALOG[rawName.trim()].icon;
  }
  if (typeof CHARACTER_CATALOG !== "undefined") {
    const k = Object.keys(CHARACTER_CATALOG).find(key => {
      const kc = key.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return kc.includes(clean) || clean.includes(kc);
    });
    if (k) return CHARACTER_CATALOG[k].icon;
  }
  return null;
}

function formatOriginalTalentAttribute(template, parameters, level, lang) {
  return String(template || "").replace(/\{(param\d+):([^}]+)\}/g, (token, key, format) => {
    const value = parameters[key]?.[level - 1];
    if (!Number.isFinite(value)) return "—";
    const percent = format.includes("P");
    const number = percent ? value * 100 : value;
    return `${Number(number.toFixed(2)).toLocaleString(lang || 'es')}${percent ? "%" : ""}`;
  }).replace(/<[^>]*>/g, "");
}

const BASE_STATS_I18N = {
  es: {title:"Datos del juego: estadísticas base", level:"Nivel 90", hp:"Vida", atk:"ATQ", def:"DEF", asc:"Ascensión"},
  en: {title:"Game data: base stats", level:"Level 90", hp:"HP", atk:"ATK", def:"DEF", asc:"Ascension"},
  pt: {title:"Dados do jogo: atributos base", level:"Nível 90", hp:"Vida", atk:"ATQ", def:"DEF", asc:"Ascensão"},
  ja: {title:"ゲームデータ：基礎ステータス", level:"レベル90", hp:"HP", atk:"攻撃力", def:"防御力", asc:"突破ステータス"},
  ko: {title:"게임 데이터: 기초 능력치", level:"레벨 90", hp:"HP", atk:"공격력", def:"방어력", asc:"돌파 능력치"}
};

function getBaseAscensionLabel(rawStat, lang) {
  const normalized = String(rawStat || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const language = Math.max(0, ["es", "en", "pt", "ja", "ko"].indexOf(lang));
  const elements = {rock:"Geo",wind:"Anemo",fire:"Pyro",ice:"Cryo",grass:"Dendro",water:"Hydro",elec:"Electro"};
  const nativeElement = normalized.match(/fight_prop_(rock|wind|fire|ice|grass|water|elec)_add_hurt/);
  const element = nativeElement ? elements[nativeElement[1]] : normalized.match(/geo|anemo|pyro|cryo|dendro|hydro|electro/i)?.[0];
  if (element) {
    const name = element[0].toUpperCase() + element.slice(1);
    return [`Bono de Daño ${name}`, `${name} DMG Bonus`, `Bônus de Dano ${name}`, `${name}元素ダメージ`, `${name} 원소 피해 보너스`][language];
  }
  const definitions = [
    [/prob.*crit/, ["Prob. Crítica", "CRIT Rate", "Taxa Crítica", "会心率", "치명타 확률"]],
    [/dano.*crit/, ["Daño Crítico", "CRIT DMG", "Dano Crítico", "会心ダメージ", "치명타 피해"]],
    [/recarga/, ["Recarga de Energía", "Energy Recharge", "Recarga de Energia", "元素チャージ効率", "원소 충전 효율"]],
    [/maestria/, ["Maestría Elemental", "Elemental Mastery", "Proficiência Elemental", "元素熟知", "원소 마스터리"]],
    [/curacion/, ["Bono de Curación", "Healing Bonus", "Bônus de Cura", "与える治療効果", "주는 치유 보너스"]],
    [/fisico/, ["Bono de Daño Físico", "Physical DMG Bonus", "Bônus de Dano Físico", "物理ダメージ", "물리 피해 보너스"]],
    [/vida/, ["Vida", "HP", "Vida", "HP", "HP"]],
    [/atq/, ["ATQ", "ATK", "ATQ", "攻撃力", "공격력"]],
    [/def/, ["DEF", "DEF", "DEF", "防御力", "방어력"]]
  ];
  const entry = definitions.find(([pattern]) => pattern.test(normalized));
  return entry ? entry[1][language] : rawStat;
}

function renderOriginalBuildFacts(build) {
  const stats = build.baseStats;
  const labels = BASE_STATS_I18N[state.lang] || BASE_STATS_I18N.es;
  const format = value => Number(value).toLocaleString(state.lang || "es", { maximumFractionDigits: 2 });
  const ascStat = getBaseAscensionLabel(stats.ascStat, state.lang);
  return `<p class="tc-base-stats-level">${escapeHtml(labels.level)}</p><dl class="tc-base-stats">
    <div><dt>${escapeHtml(labels.hp)}</dt><dd>${format(stats.hp90)}</dd></div>
    <div><dt>${escapeHtml(labels.atk)}</dt><dd>${format(stats.atk90)}</dd></div>
    <div><dt>${escapeHtml(labels.def)}</dt><dd>${format(stats.def90)}</dd></div>
    <div><dt>${escapeHtml(labels.asc)}</dt><dd>${escapeHtml(ascStat)} +${escapeHtml(String(stats.ascVal))}</dd></div>
  </dl>`;
}

function renderTheorycraft() {
  const container = document.getElementById("tcCardsContainer");
  if (!container) return;
  container.innerHTML = "";
  const statusEl = document.getElementById("tcCatalogStatus");

  const hasFullBuildsDb = typeof CHARACTER_BUILDS_DB !== "undefined" && CHARACTER_BUILDS_DB.length > 0;
  const db = hasFullBuildsDb ? CHARACTER_BUILDS_DB : THEORYCRAFT_DB;

  const EL_COLORS = {
    Pyro: "#ef4444",
    Hydro: "#3b82f6",
    Cryo: "#06b6d4",
    Electro: "#a855f7",
    Dendro: "#22c55e",
    Anemo: "#14b8a6",
    Geo: "#f59e0b"
  };

  function getTierRank(tierStr) {
    const t = String(tierStr || "").toUpperCase();
    if (/^T0\s*\(SS\)|^T0\b(?!\.)/.test(t)) return 0;
    if (/^T0\.5\b/.test(t)) return 1;
    if (/^T1\b(?!\.)/.test(t)) return 2;
    if (/^T1\.5\b/.test(t)) return 3;
    if (/^T2\b/.test(t)) return 4;
    if (/^T3\b/.test(t)) return 5;
    if (/^T4\b/.test(t)) return 6;
    return 99;
  }

  const SEARCH_ALIASES = {
    "aether": ["traveler_"],
    "lumine": ["traveler_"],
    "viajera": ["traveler_"],
    "columbina": ["colombina", "damselette", "fatui"],
    "colombina": ["columbina", "damselette", "fatui"],
    "sandrone": ["marionette", "marioneta", "fatui"],
    "marionette": ["sandrone", "marioneta", "fatui"],
    "capitano": ["captain", "il capitano", "capitan", "fatui"],
    "arlecchino": ["arlechino", "peruere", "father", "padre", "fatui"],
    "arlechino": ["arlecchino", "father"],
    "scaramouche": ["trotamundos", "wanderer", "scara", "kunikuzushi"],
    "trotamundos": ["scaramouche", "wanderer", "scara"],
    "childe": ["tartaglia", "ajax", "fatui"],
    "tartaglia": ["childe", "ajax", "fatui"],
    "baal": ["raiden", "ei", "shogun"],
    "raiden": ["baal", "ei", "shogun", "inazuma"],
    "alhaitham": ["alhacen", "haitham"],
    "alhacen": ["alhaitham", "haitham"],
    "anastasia": ["anastasya", "tsaritsa", "zarina", "arconte cryo", "snezhnaya"],
    "anastasya": ["anastasia", "tsaritsa", "zarina", "arconte cryo", "snezhnaya"],
    "tsaritsa": ["anastasia", "anastasya"],
    "zarina": ["anastasia", "anastasya"],
    "danica": ["danica", "dánica"],
    "valeriy": ["valeri"],
    "valeri": ["valeriy"],
    "sucrose": ["sacarosa"],
    "sacarosa": ["sucrose"],
    "traveler cryo": ["viajero cryo"],
    "viajero cryo": ["traveler cryo"],
    "mizuki": ["yumemizuki", "yumemizuki mizuki"],
    "kokomi": ["sangonomiya kokomi", "sangonomiya"],
    "kazuha": ["kaedehara kazuha", "kaedehara"],
    "ayaka": ["kamisato ayaka"],
    "ayato": ["kamisato ayato"],
    "itto": ["arataki itto"],
    "mavuika": ["arconte pyro", "natlan", "fuego"],
    "furina": ["focalors", "arconte hydro", "fontaine"],
    "nahida": ["kusanali", "arconte dendro", "sumeru"],
    "zhongli": ["morax", "rex lapis", "arconte geo", "liyue"],
    "venti": ["barbatos", "arconte anemo", "mondstadt"],
    "citlali": ["citlali", "citlali"],
    "emilie": ["emilie", "émilie"],
    "ororon": ["olorun"]
  };

  function normalizeSearch(str) {
    if (!str) return "";
    return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[()_]/g, " ").replace(/\s+/g, " ").trim();
  }

  function normBuildKey(str) {
    return normalizeSearch(String(str || "").replace(/-/g, " "));
  }

  if (state.pendingBuildParam && hasFullBuildsDb) {
    const rawParam = String(state.pendingBuildParam).trim();
    const normParam = normBuildKey(rawParam);
    const slugParam = rawParam.toLowerCase().replace(/_/g, "-");
    const exactMatch = db.find((ch) => {
      const chIdNorm = normBuildKey(ch.id || "");
      const chSlug = (getCharacterGuideSlug(ch) || "").toLowerCase();
      const nameEsNorm = normBuildKey((ch.name && ch.name.es) || "");
      const nameEnNorm = normBuildKey((ch.name && ch.name.en) || "");
      return (normParam && (chIdNorm === normParam || nameEsNorm === normParam || nameEnNorm === normParam))
        || (slugParam && chSlug && chSlug === slugParam);
    });
    state.pendingBuildParam = null;
    if (exactMatch) {
      state.selectedBuildId = exactMatch.id;
    } else {
      const cleanQ = rawParam.replace(/[-_]+/g, " ").trim();
      state.selectedBuildId = null;
      state.searchQuery = cleanQ.toLowerCase();
      const tcSearchEl = document.getElementById("tcSearch");
      if (tcSearchEl) tcSearchEl.value = cleanQ;
    }
  }

  const rawQ = (state.searchQuery || "").trim();
  const q = normalizeSearch(rawQ);

  const filtered = db.filter((ch) => {
    const matchesEl = state.selectedElement === "ALL" || ch.element === state.selectedElement;
    const matchesRole = !state.selectedRole || state.selectedRole === "ALL" || ch.roleCategory === state.selectedRole;
    
    if (!matchesEl || !matchesRole) return false;
    if (!q) return true;

    const nameEs = normalizeSearch(ch.name.es || "");
    const nameEn = normalizeSearch(ch.name.en || "");
    const idStr = normalizeSearch(ch.id || "");
    const roleStr = normalizeSearch(typeof ch.role === "string" ? ch.role : (ch.role.es || ""));
    const weapStr = normalizeSearch(ch.weaponType || "");
    const elStr = normalizeSearch(ch.element || "");
    const tierStr = normalizeSearch(ch.tier || "");

    const baseMatch = nameEs.includes(q) || nameEn.includes(q) || idStr.includes(q) || 
                      roleStr.includes(q) || weapStr.includes(q) || elStr.includes(q) || tierStr.includes(q);

    if (baseMatch) return true;

    // Búsqueda cruzada por alias (ej: Columbina <-> Colombina, Arlechino <-> Arlecchino)
    const aliases = SEARCH_ALIASES[q] || [];
    const aliasMatched = aliases.some((al) => {
      const cleanAl = normalizeSearch(al);
      return nameEs.includes(cleanAl) || nameEn.includes(cleanAl) || idStr.includes(cleanAl);
    }) || Object.entries(SEARCH_ALIASES).some(([k, list]) => {
      const cleanK = normalizeSearch(k);
      if (!cleanK.startsWith(q) && !q.includes(cleanK)) return false;
      return list.some((al) => {
        const cleanAl = normalizeSearch(al);
        return nameEs.includes(cleanAl) || nameEn.includes(cleanAl) || idStr.includes(cleanAl);
      });
    });

    return aliasMatched;
  });

  const TC_CARD_I18N = {
    es: {
      noMatchTitle: "No se encontraron personajes con los filtros seleccionados.",
      noMatchSub: "Prueba cambiando el elemento, el rol o el término de búsqueda.",
      bestWeaps: "Mejores Armas Recomendadas",
      bestArts: "Sets de Artefactos Óptimos",
      mainStats: "Estadísticas Principales por Pieza (Main Stats)",
      sands: "Arenas del Tiempo (Sands)",
      goblet: "Cáliz de Eonothem (Goblet)",
      circlet: "Tiara de Logos (Circlet)",
      talPrio: "Prioridad de Subida de Talentos",
      talSub: "Orden de Inversión y Coronas:",
      subPrio: "Prioridad de Substats en Artefactos",
      benchmarks: "Objetivos de Estadísticas Meta (Benchmarks)",
      teams: "Mejores Sinergias y Equipos Meta",
      bmHp: "Vida (HP)",
      bmAtk: "Ataque (ATQ)",
      bmDef: "Defensa (DEF)",
      bmEm: "Maestría (ME)",
      bmEr: "Recarga (RE)",
      recBadge: "Recomendada",
      optBadge: "Óptimo",
      planBtn: (n) => `+ Planificar a ${n}`,
      guideBtn: "Ver guía completa y materiales →",
      shareBtn: "Compartir",
      backBtn: "← Volver a todos los personajes",
      catalogStatus: (n) => `Mostrando ${n} ${n === 1 ? "personaje" : "personajes"} · Haz clic en cualquiera para ver su build completa`
    },
    en: {
      noMatchTitle: "No characters found matching the selected filters.",
      noMatchSub: "Try changing the element, role, or search query.",
      bestWeaps: "Best Recommended Weapons",
      bestArts: "Optimal Artifact Sets",
      mainStats: "Main Stats by Piece",
      sands: "Sands of Eon",
      goblet: "Goblet of Eonothem",
      circlet: "Circlet of Logos",
      talPrio: "Talent Upgrade Priority",
      talSub: "Investment & Crown Order:",
      subPrio: "Artifact Substat Priority",
      benchmarks: "Target Stat Benchmarks",
      teams: "Best Synergies & Meta Teams",
      bmHp: "HP",
      bmAtk: "ATK",
      bmDef: "DEF",
      bmEm: "Elemental Mastery (EM)",
      bmEr: "Energy Recharge (ER)",
      recBadge: "Recommended",
      optBadge: "Optimal",
      planBtn: (n) => `+ Plan ${n}`,
      guideBtn: "Full guide & materials →",
      shareBtn: "Share",
      backBtn: "← Back to all characters",
      catalogStatus: (n) => `Showing ${n} ${n === 1 ? "character" : "characters"} · Click any character to view the full build`
    },
    pt: {
      noMatchTitle: "Nenhum personagem encontrado com os filtros selecionados.",
      noMatchSub: "Tente alterar o elemento, a função ou o termo de busca.",
      bestWeaps: "Melhores Armas Recomendadas",
      bestArts: "Conjuntos de Artefatos Ideais",
      mainStats: "Atributos Principais por Peça (Main Stats)",
      sands: "Areias do Tempo (Sands)",
      goblet: "Cálice de Eonothem (Goblet)",
      circlet: "Tiara de Logos (Circlet)",
      talPrio: "Prioridade de Talentos",
      talSub: "Ordem de Investimento e Coroas:",
      subPrio: "Prioridade de Sub-atributos em Artefatos",
      benchmarks: "Metas de Atributos (Benchmarks)",
      teams: "Melhores Sinergias e Equipes Meta",
      bmHp: "Vida (HP)",
      bmAtk: "Ataque (ATQ)",
      bmDef: "Defesa (DEF)",
      bmEm: "Proficiência (EM)",
      bmEr: "Recarga (ER)",
      recBadge: "Recomendada",
      optBadge: "Ideal",
      planBtn: (n) => `+ Planejar ${n}`,
      guideBtn: "Ver guia completo e materiais →",
      shareBtn: "Compartilhar",
      backBtn: "← Voltar para todos os personagens",
      catalogStatus: (n) => `Mostrando ${n} ${n === 1 ? "personagem" : "personagens"} · Clique em qualquer um para ver a build completa`
    },
    ja: {
      noMatchTitle: "選択した条件に一致するキャラクターが見つかりません。",
      noMatchSub: "元素・ロール・検索キーワードを変更してみてください。",
      bestWeaps: "おすすめ最適武器",
      bestArts: "おすすめ聖遺物セット",
      mainStats: "部位別メインステータス",
      sands: "時の砂 (時計)",
      goblet: "空の杯 (杯)",
      circlet: "理の冠 (冠)",
      talPrio: "天賦強化の優先度",
      talSub: "育成順序と知恵の冠:",
      subPrio: "聖遺物サブステータス優先度",
      benchmarks: "目標ステータス目安 (ベンチマーク)",
      teams: "おすすめ編成＆シナジー",
      bmHp: "HP",
      bmAtk: "攻撃力",
      bmDef: "防御力",
      bmEm: "元素熟知",
      bmEr: "元素チャージ効率",
      recBadge: "おすすめ",
      optBadge: "最適",
      planBtn: (n) => `+ ${n}を育成計画へ`,
      guideBtn: "詳細ガイド・素材を見る →",
      shareBtn: "共有",
      backBtn: "← キャラ一覧に戻る",
      catalogStatus: (n) => `${n}人のキャラクターを表示中 · クリックして詳細ビルドを見る`
    },
    ko: {
      noMatchTitle: "선택한 필터와 일치하는 캐릭터가 없습니다.",
      noMatchSub: "원소, 역할 또는 검색어를 변경해 보세요.",
      bestWeaps: "추천 종결 및 대체 무기",
      bestArts: "최적 성유물 세트",
      mainStats: "부위별 주옵션 (Main Stats)",
      sands: "시간의 모래 (시계)",
      goblet: "공간의 성배 (성배)",
      circlet: "이성의 왕관 (왕관)",
      talPrio: "특성 육성 우선순위",
      talSub: "투자 순서 및 왕관:",
      subPrio: "성유물 부옵션 우선순위",
      benchmarks: "목표 스탯 기준 (Benchmarks)",
      teams: "최적 시너지 및 메타 파티",
      bmHp: "체력 (HP)",
      bmAtk: "공격력 (ATK)",
      bmDef: "방어력 (DEF)",
      bmEm: "원소 마스터리 (EM)",
      bmEr: "원소 충전 효율 (ER)",
      recBadge: "추천",
      optBadge: "최적",
      planBtn: (n) => `+ ${n} 육성 계획하기`,
      guideBtn: "상세 가이드 & 재료 보기 →",
      shareBtn: "공유",
      backBtn: "← 전체 캐릭터 목록으로",
      catalogStatus: (n) => `${n}명의 캐릭터 표시 중 · 클릭하여 전체 빌드 보기`
    }
  };
  const tc = TC_CARD_I18N[state.lang] || TC_CARD_I18N.es;

  function trBuildStr(text) {
    if (typeof window.trBuildStr === "function") {
      return window.trBuildStr(text, state.lang);
    }
    if (!text || state.lang === "es") return text || "";
    let s = String(text);
    const map = {
      en: [
        [/4 piezas/gi, "4-Piece"],
        [/2 piezas/gi, "2-Piece"],
        [/Mejor F2P/gi, "Best F2P"],
        [/Opciones 5★/gi, "5★ Options"],
        [/Opciones 4★/gi, "4★ Options"],
        [/Arma BiS/gi, "BiS Weapon"],
        [/Prob\. Crítica/gi, "CRIT Rate"],
        [/Daño Crítico/gi, "CRIT DMG"],
        [/Recarga de Energía%/gi, "Energy Recharge%"],
        [/Recarga%/gi, "ER%"],
        [/Maestría Elemental/gi, "Elemental Mastery"],
        [/Bono Daño/gi, "DMG Bonus"],
        [/Bono Curación/gi, "Healing Bonus"],
        [/Habilidad Elemental/gi, "Elemental Skill"],
        [/Definitiva/gi, "Elemental Burst"],
        [/Ataques Normales/gi, "Normal Attacks"],
        [/Ataque Normal/gi, "Normal Attack"],
        [/Escala con/gi, "Scales with"],
        [/Cualquiera/gi, "Any"],
        [/ATQ%/g, "ATK%"],
        [/Vida%/gi, "HP%"]
      ],
      pt: [
        [/4 piezas/gi, "4 Peças"],
        [/2 piezas/gi, "2 Peças"],
        [/Mejor F2P/gi, "Melhor F2P"],
        [/Opciones 5★/gi, "Opções 5★"],
        [/Opciones 4★/gi, "Opções 4★"],
        [/Prob\. Crítica/gi, "Taxa Crítica"],
        [/Daño Crítico/gi, "Dano Crítico"],
        [/Recarga de Energía%/gi, "Recarga de Energia%"],
        [/Maestría Elemental/gi, "Proficiência Elemental"],
        [/Bono Daño/gi, "Bônus de Dano"],
        [/Bono Curación/gi, "Bônus de Cura"],
        [/Habilidad Elemental/gi, "Habilidade Elemental"],
        [/Definitiva/gi, "Supremo"],
        [/Ataques Normales/gi, "Ataques Normais"],
        [/Cualquiera/gi, "Qualquer"]
      ],
      ja: [
        [/4 piezas/gi, "4セット"],
        [/2 piezas/gi, "2セット"],
        [/Mejor F2P/gi, "無課金最適"],
        [/Opciones 5★/gi, "★5候補"],
        [/Opciones 4★/gi, "★4候補"],
        [/Prob\. Crítica/gi, "会心率"],
        [/Daño Crítico/gi, "会心ダメージ"],
        [/Recarga de Energía%/gi, "元素チャージ効率%"],
        [/Recarga%/gi, "元チャ効率%"],
        [/Maestría Elemental/gi, "元素熟知"],
        [/Bono Daño/gi, "ダメージバフ"],
        [/Bono Curación/gi, "与える治療効果"],
        [/Habilidad Elemental/gi, "元素スキル"],
        [/Definitiva/gi, "元素爆発"],
        [/Ataques Normales/gi, "通常攻撃"],
        [/Ataque Normal/gi, "通常攻撃"],
        [/Cualquiera/gi, "自由"],
        [/ATQ%/g, "攻撃力%"],
        [/Vida%/gi, "HP%"]
      ],
      ko: [
        [/4 piezas/gi, "4세트"],
        [/2 piezas/gi, "2세트"],
        [/Mejor F2P/gi, "무과금 종결"],
        [/Opciones 5★/gi, "5★ 옵션"],
        [/Opciones 4★/gi, "4★ 옵션"],
        [/Prob\. Crítica/gi, "치명타 확률"],
        [/Daño Crítico/gi, "치명타 피해"],
        [/Recarga de Energía%/gi, "원소 충전 효율%"],
        [/Recarga%/gi, "원충%"],
        [/Maestría Elemental/gi, "원소 마스터리"],
        [/Bono Daño/gi, "피해 보너스"],
        [/Bono Curación/gi, "치유 보너스"],
        [/Habilidad Elemental/gi, "원소전투 스킬"],
        [/Definitiva/gi, "원소폭발"],
        [/Ataques Normales/gi, "일반 공격"],
        [/Ataque Normal/gi, "일반 공격"],
        [/Cualquiera/gi, "자유"],
        [/ATQ%/g, "공격력%"],
        [/Vida%/gi, "HP%"]
      ]
    }[state.lang] || [];
    map.forEach(([rgx, rep]) => { s = s.replace(rgx, rep); });
    return s;
  }

  const selectedChar = state.selectedBuildId ? db.find((c) => c.id === state.selectedBuildId) : null;
  if (state.selectedBuildId && !selectedChar) {
    state.selectedBuildId = null;
  }

  if (!selectedChar) {
    const dbOrder = new Map(db.map((item, idx) => [item, idx]));
    const sorted = filtered.slice().sort((a, b) => {
      const rankDiff = getTierRank(a.tier) - getTierRank(b.tier);
      if (rankDiff !== 0) return rankDiff;
      return (dbOrder.get(a) || 0) - (dbOrder.get(b) || 0);
    });

    if (sorted.length === 0) {
      if (statusEl) {
        statusEl.textContent = "";
      }
      container.innerHTML = `
        <div style="text-align:center;padding:2.5rem 1rem;background:var(--bg-card);border-radius:12px;color:var(--text-muted);border:1px dashed rgba(255,255,255,0.15);">
          <p style="font-size:1.15rem;font-weight:700;color:var(--gold-bright);display:flex;align-items:center;justify-content:center;gap:0.45rem;"><img src="assets/ui/sparkle.svg" style="width:16px;height:16px;" alt="" /> ${escapeHtml(tc.noMatchTitle)}</p>
          <p style="font-size:0.86rem;margin-top:0.35rem;">${escapeHtml(tc.noMatchSub)}</p>
        </div>
      `;
      return;
    }

    if (statusEl) {
      statusEl.textContent = tc.catalogStatus(sorted.length);
    }

    const grid = document.createElement("div");
    grid.className = "tc-catalog-grid";
    sorted.forEach((ch) => {
      const cName = ch.name[state.lang] || ch.name.es || ch.name.en;
      const rawRole = typeof ch.role === "object" ? (ch.role[state.lang] || ch.role.es || ch.role.en) : ch.role;
      const cRole = trBuildStr(rawRole);
      const elColor = EL_COLORS[ch.element] || "#3b82f6";
      const elIcon = `assets/elements/${String(ch.element || "Pyro").toLowerCase()}.png`;

      const cardBtn = document.createElement("button");
      cardBtn.type = "button";
      cardBtn.className = "tc-catalog-card";
      cardBtn.style.setProperty("--tc-el-color", elColor);
      cardBtn.dataset.buildId = ch.id;
      cardBtn.setAttribute("aria-label", `${cName} — ${ch.element || ""}${ch.tier ? `, ${ch.tier}` : ""}`);
      cardBtn.innerHTML = `
        <div class="tc-catalog-avatar">
          <img src="${escapeHtml(ch.icon || "")}" alt="${escapeHtml(cName)}" loading="lazy" decoding="async" onerror="this.style.display='none'" />
        </div>
        <div class="tc-catalog-body">
          <h3 class="tc-catalog-name">${escapeHtml(cName)}</h3>
          <div class="tc-catalog-meta">
            <span class="tc-catalog-el"><img src="${escapeHtml(elIcon)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'" />${escapeHtml(ch.element || "")}</span>
            ${ch.tier ? `<span class="tc-catalog-tier">${escapeHtml(ch.tier)}</span>` : ""}
          </div>
          <p class="tc-catalog-role">${escapeHtml(cRole)}</p>
        </div>
      `;
      cardBtn.addEventListener("click", () => {
        state.tcCatalogScrollY = window.scrollY || 0;
        state.selectedBuildId = ch.id;
        renderTheorycraft();
        const panel = document.getElementById("theoryBuildsPanel") || container;
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
        const backBtn = container.querySelector(".tc-back-btn");
        if (backBtn) backBtn.focus({ preventScroll: true });
      });
      grid.appendChild(cardBtn);
    });
    container.appendChild(grid);
    return;
  }

  if (statusEl) {
    statusEl.textContent = "";
  }

  const topbar = document.createElement("div");
  topbar.className = "tc-detail-topbar";
  const detailCtxParts = [selectedChar.element, selectedChar.tier].filter(Boolean);
  topbar.innerHTML = `
    <button type="button" class="tc-back-btn">${escapeHtml(tc.backBtn)}</button>
    ${detailCtxParts.length ? `<span class="tc-detail-context">${escapeHtml(detailCtxParts.join(" · "))}</span>` : ""}
  `;
  const backBtnEl = topbar.querySelector(".tc-back-btn");
  if (backBtnEl) {
    backBtnEl.addEventListener("click", () => {
      state.selectedBuildId = null;
      const restoreY = state.tcCatalogScrollY || 0;
      renderTheorycraft();
      window.scrollTo({ top: restoreY, behavior: "smooth" });
    });
  }
  container.appendChild(topbar);

  const embedSlot = document.createElement("div");
  embedSlot.className = "tc-guide-embed-slot";
  container.appendChild(embedSlot);

  const renderFallbackCard = () => {
    embedSlot.innerHTML = "";
    const pageItems = [selectedChar];

    pageItems.forEach((ch) => {
    const cName = ch.name[state.lang] || ch.name.es || ch.name.en;
    const rawRole = typeof ch.role === "object" ? (ch.role[state.lang] || ch.role.es || ch.role.en) : ch.role;
    const cRole = trBuildStr(rawRole);

    // Armas recomendadas con Foto y Rareza Oficial
    let weaponsHtml = "";
    if (ch.bestWeapons && ch.bestWeapons.length > 0) {
      weaponsHtml = ch.bestWeapons.map((w) => {
        const meta = getWeaponDisplayData(w.name, w.rarity || 5, ch.weaponType, w.weaponId);
        const starsStr = "★".repeat(meta.rarity || 5);
        const dispWName = (typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(w.name, state.lang) : w.name;
        return `
          <div class="tc-weapon-item">
            <div class="tc-weap-icon-wrap rar-${meta.rarity || 5}" title="${meta.rarity || 5}★">
              <img src="${meta.icon}" alt="${dispWName}" class="tc-weap-img" loading="lazy" decoding="async" onerror="this.src='${getWeaponFallbackIcon(ch.weaponType)}'" />
              <span class="tc-weap-stars">${starsStr}</span>
            </div>
            <div class="tc-weap-content">
              <div class="tc-weapon-header">
                <span class="tc-weapon-name">${dispWName}</span>
                <span class="tc-weapon-badge ${w.type && w.type.includes('BiS') ? 'bis' : ''}">${trBuildStr((w.type || tc.recBadge).replace(/\s*Game8\b/gi, '').trim() || tc.recBadge)}</span>
              </div>
              <div class="tc-weapon-note">${trBuildStr(w.reviewedNote === false ? '' : (w.note || ''))}</div>
            </div>
          </div>
        `;
      }).join("");
    } else if (ch.weaponRanking) {
      weaponsHtml = ch.weaponRanking.map((w) => {
        const meta = getWeaponDisplayData(w.weapon, 5, ch.weaponType);
        const dispWName = (typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(w.weapon, state.lang) : w.weapon;
        return `
          <div class="tc-weapon-item">
            <div class="tc-weap-icon-wrap rar-${meta.rarity || 5}">
              <img src="${meta.icon}" alt="${dispWName}" class="tc-weap-img" loading="lazy" decoding="async" onerror="this.src='${getWeaponFallbackIcon(ch.weaponType)}'" />
              <span class="tc-weap-stars">${'★'.repeat(meta.rarity || 5)}</span>
            </div>
            <div class="tc-weap-content">
              <div class="tc-weapon-header">
                <span class="tc-weapon-name">${dispWName}</span>
                <span class="tc-weapon-badge">${trBuildStr(w.dps)}</span>
              </div>
              <div class="tc-weapon-note">${trBuildStr(w.reviewedNote === false ? '' : (w.note || ''))}</div>
            </div>
          </div>
        `;
      }).join("");
    }

    // Sets de Artefactos con Foto de la Flor/Reliquia y Bonos
    let artifactsHtml = "";
    if (ch.bestArtifacts && ch.bestArtifacts.length > 0) {
      artifactsHtml = ch.bestArtifacts.map((a) => {
        const aIcon = getArtifactSetIcon(a.set);
        const pieceGroups = getArtifactPieceGroups(a.set);
        const pieceBadge = pieceGroups.length === 2 ? "2p+2p" : pieceGroups.length === 1 ? "2p" : "4p";
        const dispASet = pieceGroups.length === 2 ? getArtifactPieceCopy(state.lang).title : (typeof getArtifactTranslatedName === "function") ? getArtifactTranslatedName(a.set, state.lang) : trBuildStr(a.set);
        return `
          <div class="tc-artifact-set-item">
            <div class="tc-arti-icon-wrap" title="${dispASet}">
              <img src="${aIcon}" alt="${dispASet}" class="tc-arti-img" loading="lazy" decoding="async" onerror="this.onerror=null;this.style.display='none'" />
              <span class="tc-arti-piece-badge">${pieceBadge}</span>
            </div>
            <div class="tc-arti-content">
              <div class="tc-artifact-set-title">
                <strong>${dispASet}</strong>
                <span class="tc-arti-role-badge">${trBuildStr(/indiscutible|absoluto|oficial/i.test(a.type || '') ? 'Opción por rol' : (a.type || a.role || tc.optBadge))}</span>
              </div>
              ${renderArtifactPieceDetails(pieceGroups, state.lang)}
              <div class="tc-artifact-set-desc">${trBuildStr(a.reviewedBonus === false ? '' : (a.bonus || a.dps || ''))}</div>
            </div>
          </div>
        `;
      }).join("");
    } else if (ch.artifactRanking) {
      artifactsHtml = ch.artifactRanking.map((a) => {
        const aIcon = getArtifactSetIcon(a.set);
        const pieceGroups = getArtifactPieceGroups(a.set);
        const dispASet = pieceGroups.length === 2 ? getArtifactPieceCopy(state.lang).title : (typeof getArtifactTranslatedName === "function") ? getArtifactTranslatedName(a.set, state.lang) : trBuildStr(a.set);
        return `
          <div class="tc-artifact-set-item">
            <div class="tc-arti-icon-wrap">
              <img src="${aIcon}" alt="${dispASet}" class="tc-arti-img" loading="lazy" decoding="async" onerror="this.onerror=null;this.style.display='none'" />
              <span class="tc-arti-piece-badge">${pieceGroups.length === 2 ? "2p+2p" : pieceGroups.length === 1 ? "2p" : "4p"}</span>
            </div>
            <div class="tc-arti-content">
              <div class="tc-artifact-set-title">
                <strong>${dispASet}</strong>
                <span class="tc-arti-role-badge">${trBuildStr(a.dps)}</span>
              </div>
              ${renderArtifactPieceDetails(pieceGroups, state.lang)}
            </div>
          </div>
        `;
      }).join("");
    }

    // Main Stats con soporte para mainStats y statPriority, y fallback inteligente por tipo de escalado
    const mStats = ch.mainStats || ch.statPriority || {};
    const defaultSands = (ch.scalingType === "HP" || ch.scalingType === "Vida")
      ? "Vida%"
      : ((ch.scalingType === "DEF" || ch.scalingType === "Defensa")
        ? "DEF%"
        : ((ch.scalingType === "EM" || ch.scalingType === "Maestría Elemental")
          ? "Maestría Elemental"
          : "ATQ%"));
    const sands = trBuildStr(mStats.sands || defaultSands);
    const goblet = trBuildStr(mStats.goblet || (mStats.cup) || `Bono Daño ${ch.element}%`);
    const circlet = trBuildStr(mStats.circlet || (mStats.crown) || "Prob. Crítica / Daño Crítico");

    // Substats Priority
    let substatsHtml = "";
    if (ch.substatsPriority && ch.substatsPriority.length > 0) {
      substatsHtml = ch.substatsPriority.map((s) => `
        <div class="tc-substat-row ${(s.includes('❌') || s.includes('✕')) ? 'dead-stat' : ''}">${trBuildStr(s.replace(/❌/g, '✕'))}</div>
      `).join("");
    }

    // Talent Priority
    const talentPrio = trBuildStr(ch.talentPriority || "Prioridad pendiente de contraste para este rol");
    const travelerTalentNotes = {
      es: "Talento adicional de Nod-Krai: se desbloquea al completar la misión de Arconte «Luna verdadera». Cada elemento con el que hayas resonado aporta estadísticas adicionales y habilita un ataque cargado especial con condiciones propias. Ajusta las estadísticas del equipo según los bonos ya desbloqueados.",
      en: "Nod-Krai additional talent: unlocked by completing the Archon Quest ‘True Moon’. Each element you have resonated with grants extra stats, and each elemental form has a special Charged Attack with its own conditions. Adjust your build for the bonuses you have unlocked.",
      pt: "Talento adicional de Nod-Krai: desbloqueado ao concluir a Missão do Arconte ‘Lua Verdadeira’. Cada elemento com que você ressoou concede atributos extras, e cada forma elemental tem um Ataque Carregado especial com suas próprias condições. Ajuste a build aos bônus desbloqueados.",
      ja: "ナド・クライの追加天賦：魔神任務「真月」クリア後に解放。共鳴した元素ごとにステータスが上昇し、元素ごとに条件の異なる特殊な重撃を使用できます。解放済みの効果に合わせて装備を調整してください。",
      ko: "노드크라이 추가 특성: 마신 임무 ‘진월’ 완료 후 해금됩니다. 공명한 원소마다 추가 능력치를 얻고, 원소별 조건을 충족하면 특별한 강공격을 사용할 수 있습니다. 해금한 보너스에 맞춰 세팅을 조정하세요."
    };
    const travelerTalentNote = ch.id.startsWith("traveler_") ? (travelerTalentNotes[state.lang] || travelerTalentNotes.es) : "";

    // Benchmarks (con soporte seguro para benchmarks y recommendedPanel)
    let benchmarksHtml = "";
    const bmData = ch.benchmarks || ch.recommendedPanel;
    if (bmData && !ch.review?.hideUnverifiedBenchmarks) {
      const bHp = bmData.hp || bmData.VIDA || bmData.HP || 'Cualquiera';
      const bAtk = bmData.atk || bmData.ATQ || bmData.ATK || 'Base';
      const bDef = bmData.def || bmData.DEF || bmData.DEFENSA || 'Base';
      const bEm = bmData.em || bmData.EM || bmData.MAESTRÍA || bmData.MAESTRIA || '0';
      const bEr = bmData.er || bmData.RECARGA || bmData.ER || '120%';
      const bCrit = bmData.crit || bmData.CRÍTICOS || bmData.CRÍTICO || bmData['DAÑO CRÍTICO'] || '60/120';

      benchmarksHtml = `
        <div class="tc-benchmarks-list">
          <div class="tc-bm-pill"><div class="tc-bm-lbl">${escapeHtml(tc.bmHp)}</div><div class="tc-bm-val">${trBuildStr(bHp)}</div></div>
          <div class="tc-bm-pill"><div class="tc-bm-lbl">${escapeHtml(tc.bmAtk)}</div><div class="tc-bm-val">${trBuildStr(bAtk)}</div></div>
          <div class="tc-bm-pill"><div class="tc-bm-lbl">${escapeHtml(tc.bmDef)}</div><div class="tc-bm-val">${trBuildStr(bDef)}</div></div>
          <div class="tc-bm-pill"><div class="tc-bm-lbl">${escapeHtml(tc.bmEm)}</div><div class="tc-bm-val">${trBuildStr(bEm)}</div></div>
          <div class="tc-bm-pill"><div class="tc-bm-lbl">${escapeHtml(tc.bmEr)}</div><div class="tc-bm-val">${trBuildStr(bEr)}</div></div>
          <div class="tc-bm-pill"><div class="tc-bm-lbl">CRIT Rate/DMG</div><div class="tc-bm-val">${trBuildStr(bCrit)}</div></div>
        </div>
      `;
    }


    // Meta Teams con mini avatares
    let teamsHtml = "";
    if (ch.metaTeams && ch.metaTeams.length > 0) {
      teamsHtml = ch.metaTeams.map(tm => {
        const members = Array.isArray(tm.members)
          ? tm.members
          : (tm.comp ? tm.comp.split(/[•·,/]| {2,}/).map(s => s.trim()).filter(Boolean) : []);
        const membersHtml = members.map(mem => {
          const avatar = getCharacterTeammateAvatar(mem);
          const dispMem = (typeof getCharacterTranslatedName === "function") ? getCharacterTranslatedName(mem, state.lang) : mem;
          return `
            <div class="tc-team-member" title="${dispMem}">
              ${avatar ? `<img src="${avatar}" alt="${dispMem}" class="tc-team-avatar" loading="lazy" decoding="async" onerror="this.style.display='none'" />` : ''}
              <span class="tc-team-mem-name">${dispMem}</span>
            </div>
          `;
        }).join("");

        return `
          <div class="tc-team-row">
            <span class="tc-team-name"><img src="assets/weapon_types/sword.png" style="width:13px;height:13px;vertical-align:-1px;margin-right:4px;" alt="" />${trBuildStr(tm.name)}</span>
            <div class="tc-team-members-row">${membersHtml}</div>${tm.note ? `<p class="tc-review-note">${escapeHtml(tm.note)}</p>` : ""}
          </div>
        `;
      }).join("");
    }

    const weapBadgeText = (typeof getWeaponTypeLabel === "function") ? getWeaponTypeLabel(ch.weaponType || "Sword") : (ch.weaponType || "Sword");

    const card = document.createElement("div");
    card.className = "tc-card";
    card.innerHTML = `
      <div class="tc-char-header">
        <div class="tc-avatar-group">
          <img src="${ch.icon}" alt="${cName}" class="tc-avatar" loading="lazy" decoding="async" onerror="this.style.display='none'" />
          <div>
            <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
              <span class="book-title" style="font-size:1.35rem;">${cName}</span>
              <span class="el-badge el-${ch.element}"><img src="assets/elements/${(ch.element || 'Pyro').toLowerCase()}.png" alt="${ch.element}" class="tc-card-el-icon" loading="lazy" decoding="async" />${ch.element}</span>
            </div>
            <div style="font-size:0.84rem;color:var(--text-muted);margin-top:0.15rem;">${cRole}</div>
            <span class="scaling-pill scale-${ch.scalingType}"><img src="assets/ui/sparkle.svg" style="width:11px;height:11px;vertical-align:-1px;margin-right:4px;" alt="" loading="lazy" decoding="async" />${trBuildStr(ch.scalingLabel)}</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span class="tc-card-wpn-badge">
            <img src="assets/weapon_types/${(ch.weaponType || 'Sword').toLowerCase()}.png" alt="${ch.weaponType}" class="tc-card-wpn-icon" loading="lazy" decoding="async" />
            <span>${escapeHtml(weapBadgeText)}</span>
          </span>
        </div>
      </div>

      ${ch.baseStats ? `<details class="tc-original-facts"><summary>${escapeHtml((BASE_STATS_I18N[state.lang] || BASE_STATS_I18N.es).title)}</summary><div class="tc-original-values">${renderOriginalBuildFacts(ch)}</div></details>` : ""}

      <div class="tc-build-grid">
        <!-- COLUMNA 1: EQUIPAMIENTO ÓPTIMO (ARMAS Y ARTEFACTOS) -->
        <div>
          <div class="tc-block-title"><img src="assets/weapon_types/sword.png" style="width:16px;height:16px;vertical-align:-2px;margin-right:4px;" alt="" /> ${escapeHtml(tc.bestWeaps)}</div>
          ${weaponsHtml}

          <div class="tc-block-title" style="margin-top:0.9rem;"><img src="assets/ui/tab_domain.png" style="width:16px;height:16px;vertical-align:-2px;margin-right:4px;" alt="" /> ${escapeHtml(tc.bestArts)}</div>
          ${artifactsHtml}

          <div class="tc-block-title" style="margin-top:0.9rem;"><img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> ${escapeHtml(tc.mainStats)}</div>
          <div class="tc-main-stats-grid">
            <div class="tc-stat-slot">
              <div class="tc-stat-slot-label"><img src="assets/ui/clock.svg" style="width:13px;height:13px;vertical-align:-1px;margin-right:3px;" alt="" /> ${escapeHtml(tc.sands)}</div>
              <div class="tc-stat-slot-val">${sands}</div>
            </div>
            <div class="tc-stat-slot">
              <div class="tc-stat-slot-label">${escapeHtml(tc.goblet)}</div>
              <div class="tc-stat-slot-val">${goblet}</div>
            </div>
            <div class="tc-stat-slot">
              <div class="tc-stat-slot-label"><img src="assets/ui/icon_crown.png" style="width:14px;height:14px;vertical-align:-2px;margin-right:3px;" alt="" /> ${escapeHtml(tc.circlet)}</div>
              <div class="tc-stat-slot-val">${circlet}</div>
            </div>
          </div>
        </div>

        <!-- COLUMNA 2: TALENTOS, SUBSTATS, BENCHMARKS Y EQUIPOS -->
        <div>
          <div class="tc-block-title"><img src="assets/ui/tab_talent.png" style="width:16px;height:16px;vertical-align:-2px;margin-right:4px;" alt="" /> ${escapeHtml(tc.talPrio)}</div>
          <div class="tc-talent-box">
            <div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(tc.talSub)}</div>
            <div class="tc-talent-arrow-flow">${talentPrio}</div>
            ${travelerTalentNote ? `<p class="tc-review-note">${escapeHtml(travelerTalentNote)}</p>` : ""}
          </div>

          <div class="tc-block-title"><img src="assets/ui/clipboard.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> ${escapeHtml(tc.subPrio)}</div>
          <div class="tc-substats-chip-list">
            ${substatsHtml}
          </div>

          ${benchmarksHtml ? `<div class="tc-block-title"><img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> ${escapeHtml(tc.benchmarks)}</div>${benchmarksHtml}` : ""}

          <div class="tc-block-title" style="margin-top:0.75rem;"><img src="assets/ui/user.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> ${escapeHtml(tc.teams)}</div>
          <div class="tc-teams-container">
            ${teamsHtml}
          </div>
        </div>
      </div>
      ${(() => {
        const rosterKey = resolvePlannerCharKey(ch.name && ch.name.es) || resolvePlannerCharKey(ch.id) || resolvePlannerCharKey(cName);
        const guideSlug = getCharacterGuideSlug(ch);
        const guideBase = state.lang === "en"
          ? "/en/characters/"
          : (state.lang === "pt" ? "/pt/personagens/" : "/personajes/");
        const guideHref = guideSlug ? `${guideBase}${escapeHtml(guideSlug)}` : null;
        const shareHref = guideSlug
          ? `${window.location.origin}${guideBase}${guideSlug}`
          : `${window.location.origin}/?build=${encodeURIComponent(ch.id)}#theory`;
        return `
          <div class="tc-card-actions">
            ${rosterKey ? `<button type="button" class="tc-action-btn primary" data-tc-plan-key="${escapeHtml(rosterKey)}">${escapeHtml(tc.planBtn(cName))}</button>` : ""}
            ${guideHref ? `<a href="${guideHref}" class="tc-action-btn secondary">${escapeHtml(tc.guideBtn)}</a>` : ""}
            <button type="button" class="tc-action-btn secondary" data-tc-share-url="${escapeHtml(shareHref)}" data-tc-share-name="${escapeHtml(cName)}">🔗 ${escapeHtml(tc.shareBtn || "Compartir")}</button>
          </div>
        `;
      })()}
    `;

    const planBtn = card.querySelector("[data-tc-plan-key]");
    if (planBtn) {
      planBtn.addEventListener("click", () => {
        const key = planBtn.dataset.tcPlanKey;
        document.querySelector('[data-tab="planner"]')?.click();
        if (typeof openCharConfigModal === "function") openCharConfigModal(key, false);
      });
    }
    const shareBtn = card.querySelector("[data-tc-share-url]");
    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        const url = shareBtn.dataset.tcShareUrl;
        const cname = shareBtn.dataset.tcShareName || "Spirifly";
        spiriflyShareUrl(url, `Build de ${cname} — Spirifly`, `🔗 Enlace de la build de <strong>${escapeHtml(cname)}</strong> copiado`);
      });
    }

    embedSlot.appendChild(card);
  });
  };

  const selectedGuideSlug = getCharacterGuideSlug(selectedChar);
  if (selectedGuideSlug && typeof fetch === "function" && typeof DOMParser === "function") {
    loadAndEmbedCharacterGuide({
      ch: selectedChar,
      guideSlug: selectedGuideSlug,
      lang: state.lang,
      db,
      targetEl: embedSlot,
      fallbackElColor: EL_COLORS[selectedChar.element] || "#3b82f6",
      onFallback: renderFallbackCard
    });
  } else {
    renderFallbackCard();
  }
}

const tcGuideHtmlCache = new Map();
let tcGuideRequestId = 0;

function extractGuideSlugFromHref(href) {
  if (!href) return null;
  const clean = String(href).split(/[?#]/)[0];
  if (!/\/(?:personajes|en\/characters|pt\/personagens)\/[^/]+/i.test(clean)) return null;
  const seg = clean.replace(/\.html$/i, "").split("/").filter(Boolean).pop();
  if (!seg || seg === "personajes" || seg === "characters" || seg === "personagens") return null;
  return seg.toLowerCase();
}

function hydrateEmbeddedGuide(targetEl, parsedData, opts) {
  const { ch, guideSlug, guideBase, db, fallbackElColor } = opts;
  const cName = (ch.name && (ch.name[state.lang] || ch.name.es || ch.name.en)) || ch.id;
  const canonicalUrl = `${window.location.origin}${guideBase}/${guideSlug}`;

  const wrap = document.createElement("div");
  wrap.className = "tc-guide-embed";
  wrap.style.setProperty("--el-color", parsedData.elColor || fallbackElColor || "#3b82f6");
  wrap.innerHTML = parsedData.html;

  // Quitar elementos redundantes fuera de contexto (ya hay topbar y pestaña Builds)
  wrap.querySelectorAll("nav.breadcrumb, p.info-kicker, script").forEach((el) => el.remove());
  wrap.querySelectorAll('.char-hero-actions a[href*="?build="], .char-hero-actions a[href*="#theory"]').forEach((el) => el.remove());

  // Normalizar rutas relativas de imágenes (../ o ../../) a raíz (/)
  wrap.querySelectorAll("img[src]").forEach((img) => {
    const rawSrc = img.getAttribute("src") || "";
    if (/^(?:\.\.\/)+/.test(rawSrc)) {
      img.setAttribute("src", "/" + rawSrc.replace(/^(?:\.\.\/)+/, ""));
    }
  });

  // Cablear botón Compartir Guía con toast nativo de Spirifly
  wrap.querySelectorAll(".char-hero-actions button").forEach((btn) => {
    btn.removeAttribute("onclick");
    btn.addEventListener("click", (ev) => {
      ev.preventDefault();
      spiriflyShareUrl(
        canonicalUrl,
        `Build de ${cName} — Spirifly`,
        `🔗 Enlace de la guía de <strong>${escapeHtml(cName)}</strong> copiado`
      );
    });
  });

  // Interceptar clics dentro de la ficha embebida (compañeros y + Planificar)
  wrap.addEventListener("click", (ev) => {
    const link = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!link) return;
    if (ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;

    const href = link.getAttribute("href") || "";

    // 1. Enlaces de Planificador (?plan=... o /#planner)
    if (href.includes("?plan=") || href === "/#planner" || href === "#planner") {
      ev.preventDefault();
      let planVal = "";
      try {
        planVal = new URL(href, window.location.origin).searchParams.get("plan") || "";
      } catch (_) {}
      const planKey = resolvePlannerCharKey(planVal)
        || resolvePlannerCharKey(ch.name && ch.name.es)
        || resolvePlannerCharKey(ch.id)
        || resolvePlannerCharKey(cName);
      document.querySelector('[data-tab="planner"]')?.click();
      if (planKey && typeof openCharConfigModal === "function") {
        openCharConfigModal(planKey, false);
      }
      return;
    }

    // 2. Enlaces a otros personajes (ej. tarjetas de Composiciones de Equipo)
    const targetSlug = extractGuideSlugFromHref(href);
    if (targetSlug) {
      const targetChar = db.find((c) => {
        const cSlug = (getCharacterGuideSlug(c) || "").toLowerCase();
        const cIdSlug = String(c.id || "").trim().toLowerCase().replace(/_/g, "-");
        return cSlug === targetSlug || cIdSlug === targetSlug;
      });
      if (targetChar) {
        ev.preventDefault();
        state.selectedBuildId = targetChar.id;
        renderTheorycraft();
        const panel = document.getElementById("theoryBuildsPanel") || document.getElementById("tcCardsContainer");
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });

  targetEl.innerHTML = "";
  targetEl.appendChild(wrap);
}

async function loadAndEmbedCharacterGuide({ ch, guideSlug, lang, db, targetEl, fallbackElColor, onFallback }) {
  const guideBase = lang === "en"
    ? "/en/characters"
    : (lang === "pt" ? "/pt/personagens" : "/personajes");
  const cacheKey = `${guideBase}/${guideSlug}`;
  const reqId = ++tcGuideRequestId;

  if (tcGuideHtmlCache.has(cacheKey)) {
    hydrateEmbeddedGuide(targetEl, tcGuideHtmlCache.get(cacheKey), { ch, guideSlug, guideBase, db, fallbackElColor });
    return;
  }

  const loadingLabels = {
    es: "Cargando guía completa del personaje...",
    en: "Loading full character guide...",
    pt: "Carregando guia completo do personagem...",
    ja: "詳細ガイドを読み込み中...",
    ko: "상세 가이드를 불러오는 중..."
  };
  targetEl.innerHTML = `<div class="tc-guide-embed-loading">${escapeHtml(loadingLabels[lang] || loadingLabels.es)}</div>`;

  try {
    let res = await fetch(`${guideBase}/${guideSlug}.html`, { credentials: "same-origin" });
    if (!res.ok) {
      res = await fetch(`${guideBase}/${guideSlug}`, { credentials: "same-origin" });
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const htmlText = await res.text();
    const doc = new DOMParser().parseFromString(htmlText, "text/html");
    const mainEl = doc.querySelector("main.info-main");
    if (!mainEl) throw new Error("Missing main.info-main");

    let elColor = fallbackElColor || "#3b82f6";
    const styleText = Array.from(doc.querySelectorAll("style")).map((s) => s.textContent || "").join("\n");
    const colorMatch = styleText.match(/--el-color\s*:\s*([^;}\s]+)/i);
    if (colorMatch && colorMatch[1]) elColor = colorMatch[1].trim();

    const parsedData = { html: mainEl.innerHTML, elColor };
    tcGuideHtmlCache.set(cacheKey, parsedData);

    if (reqId !== tcGuideRequestId || state.selectedBuildId !== ch.id) return;
    hydrateEmbeddedGuide(targetEl, parsedData, { ch, guideSlug, guideBase, db, fallbackElColor });
  } catch (err) {
    if (reqId !== tcGuideRequestId || state.selectedBuildId !== ch.id) return;
    console.warn("[Spirifly] No se pudo embeber la ficha del personaje, usando tarjeta fallback:", err);
    onFallback();
  }
}

function loadBuildIntoSimulator(charKey) {
  state.tcCharKey = charKey;
  const sel = document.getElementById("tcSimCharSelect");
  if (sel) sel.value = charKey;
  loadCharacterRecommendedStats(charKey);
  calculateFullCharacterTheorycraft();
  document.getElementById("sec-theory").scrollIntoView({ behavior: "smooth" });
  showSynthToast(`¡Cargadas estadísticas meta de ${escapeHtml(charKey)} en el Simulador de Daño!`);
}


/* =====================================================================
   PAIMON.MOE + UIGF v4.0 WISH COUNTER DASHBOARD (PASO 3)
   ===================================================================== */

let cachedFullWishResults = null;

function initWishCounterEvents() {
  document.getElementById("btnShareWishes").addEventListener("click", () => WishShare.open(cachedFullWishResults, state.lang, { uid: state.activeWishUid }));
  // 1. Abrir y Cerrar Drawer
  const btnToggle = document.getElementById("btnToggleImport");
  const drawer = document.getElementById("importDrawer");
  const btnClose = document.getElementById("btnCloseImportDrawer");

  const selectImportTab = (target) => {
    const tabBtnsAll = document.querySelectorAll(".import-tab-btn");
    tabBtnsAll.forEach((b) => {
      const active = b.dataset.importTab === target;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    const psPanel = document.getElementById("importPanelPs");
    const jsonPanel = document.getElementById("importPanelJson");
    const manualPanel = document.getElementById("importPanelManual");
    const optInBox = document.getElementById("wishStatsOptInBox");
    if (psPanel) psPanel.style.display = target === "powershell" ? "block" : "none";
    if (jsonPanel) jsonPanel.style.display = target === "json" ? "block" : "none";
    if (manualPanel) manualPanel.style.display = target === "manual" ? "block" : "none";
    if (optInBox) optInBox.style.display = target === "manual" ? "none" : "block";
  };

  // Inicializar switch opt-in (apagado por defecto + mejora progresiva si no hay atributo nativo switch)
  const optInInput = document.getElementById("wishStatsOptIn");
  if (optInInput) {
    optInInput.checked = isWishStatsOptInEnabled();
    if (!("switch" in HTMLInputElement.prototype)) {
      optInInput.setAttribute("role", "switch");
      optInInput.classList.add("is-fallback-switch");
    }
    optInInput.addEventListener("change", () => {
      try {
        localStorage.setItem(WISH_STATS_OPT_IN_KEY, optInInput.checked ? "true" : "false");
      } catch (e) {}
    });
  }

  if (btnToggle && drawer) {
    btnToggle.addEventListener("click", () => {
      drawer.classList.toggle("open");
      const fileWarn = document.getElementById("fileProtocolWarning");
      if (fileWarn) {
        fileWarn.style.display = (window.location.protocol === "file:") ? "block" : "none";
      }
    });
  }
  if (btnClose && drawer) {
    btnClose.addEventListener("click", () => drawer.classList.remove("open"));
  }

  // 2. Tabs del Drawer de Importación (PC, Archivo, Manual)
  const tabBtns = document.querySelectorAll(".import-tab-btn");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectImportTab(btn.dataset.importTab);
    });
  });
  document.querySelectorAll("[data-switch-import]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectImportTab(btn.dataset.switchImport);
    });
  });

  // 3. Copiar comando de PowerShell
  const btnCopy = document.getElementById("btnCopyPs");
  if (btnCopy) {
    btnCopy.addEventListener("click", () => {
      const code = document.getElementById("psCommandText").textContent;
      navigator.clipboard.writeText(code).then(() => {
        btnCopy.innerHTML = '<img src="assets/ui/check.svg" style="width:13px;height:13px;vertical-align:-2px;margin-right:4px;" alt="" /> ¡Copiado!';
        setTimeout(() => { btnCopy.innerHTML = '<img src="assets/ui/clipboard.svg" style="width:14px;height:14px;" alt="" />'; }, 2000);
      });
    });
  }

  // Helper de pegado inteligente (PC)
  const btnPaste = document.getElementById("btnPasteClipboard");
  const wishUrlInp = document.getElementById("wishUrlInput");
  if (btnPaste && wishUrlInp) {
    btnPaste.addEventListener("click", async () => {
      const msgEl = document.getElementById("importStatusMsg");
      try {
        const text = await navigator.clipboard.readText();
        const trimmed = (text || "").trim();
        const isJson = trimmed.startsWith("{") || trimmed.startsWith("[") || trimmed.includes('"uigf_version"') || trimmed.includes('"list"');
        const isUrl = trimmed.includes("authkey=");

        if (isJson || isUrl) {
          wishUrlInp.value = trimmed;
          wishUrlInp.removeAttribute("aria-invalid");
          if (msgEl) {
            msgEl.style.color = "#4ade80";
            if (isJson) {
              msgEl.innerHTML = '<img src="assets/ui/check.svg" style="width:13px;height:13px;vertical-align:-2px;margin-right:4px;" alt="" /> ¡Deseos detectados en el portapapeles! Pulsa <strong>Importar Deseos</strong>.';
            } else {
              msgEl.innerHTML = '<img src="assets/ui/check.svg" style="width:13px;height:13px;vertical-align:-2px;margin-right:4px;" alt="" /> Enlace con authkey detectado. Pulsa <strong>Importar Deseos</strong>.';
            }
          }
        } else if (msgEl) {
          msgEl.style.color = "#f87171";
          msgEl.textContent = "El portapapeles no contiene tiradas ni un enlace con authkey=. Ejecuta primero el comando de PowerShell (Paso 1).";
        }
      } catch (err) {
        if (msgEl) {
          msgEl.style.color = "#facc15";
          msgEl.textContent = "Permiso de portapapeles no concedido por el navegador. Usa Ctrl + V para pegar.";
        }
      }
    });
  }

  // Detección al pegar y limpieza de aria-invalid al editar
  if (wishUrlInp) {
    wishUrlInp.addEventListener("input", () => {
      wishUrlInp.removeAttribute("aria-invalid");
    });
    wishUrlInp.addEventListener("paste", () => {
      setTimeout(() => {
        const val = (wishUrlInp.value || "").trim();
        const msgEl = document.getElementById("importStatusMsg");
        if (!msgEl || !val) return;
        const isJson = val.startsWith("{") || val.startsWith("[") || val.includes('"uigf_version"') || val.includes('"list"');
        const isUrl = val.includes("authkey=");
        if (isJson || isUrl) {
          wishUrlInp.removeAttribute("aria-invalid");
          msgEl.style.color = "#4ade80";
          msgEl.textContent = isJson
            ? "Datos JSON detectados. Pulsa Importar Deseos para cargarlos."
            : "Enlace con authkey detectado. Pulsa Importar Deseos para descargar tu historial.";
        }
      }, 0);
    });
  }

  // 4b. Cargar deseos recién extraídos por el script
  const btnLoadRecent = document.getElementById("btnLoadRecentWishes");
  if (btnLoadRecent) {
    btnLoadRecent.addEventListener("click", handleLoadRecentWishes);
  }

  // 5. Envío del formulario de importación (PC)
  const pcImportForm = document.getElementById("wishUrlImportForm");
  if (pcImportForm) {
    pcImportForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleWishUrlImport("wishUrlInput", "btnParseWishUrl");
    });
  } else {
    const btnParse = document.getElementById("btnParseWishUrl");
    if (btnParse) {
      btnParse.addEventListener("click", () => handleWishUrlImport("wishUrlInput", "btnParseWishUrl"));
    }
  }

  // 5b. Borrado del historial de deseos
  const btnHeaderClear = document.getElementById("btnHeaderClearWishes");
  if (btnHeaderClear) {
    btnHeaderClear.addEventListener("click", handleClearWishes);
  }

  // 6. Subir archivo Excel / JSON / CSV (Paimon.moe / UIGF v4.0)
  const jsonInput = document.getElementById("jsonFileInput");
  const btnBrowse = document.getElementById("btnBrowseJson");
  const dropzone = document.getElementById("jsonDropzone");
  if (btnBrowse && jsonInput) {
    btnBrowse.addEventListener("click", () => jsonInput.click());
  }
  if (jsonInput) {
    jsonInput.addEventListener("change", handleFileUpload);
  }
  if (dropzone) {
    dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("dragover"); });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        processWishFile(e.dataTransfer.files[0]);
      }
    });
  }

  // 6b. Pegar texto/CSV copiado desde Paimon.moe
  const btnProcessCsv = document.getElementById("btnProcessCsvPaste");
  const btnPasteClipboardText = document.getElementById("btnPasteTextClipboard");
  if (btnProcessCsv) {
    btnProcessCsv.addEventListener("click", handlePasteCsvImport);
  }
  if (btnPasteClipboardText) {
    btnPasteClipboardText.addEventListener("click", async () => {
      try {
        const text = await navigator.clipboard.readText();
        const area = document.getElementById("csvPasteInput");
        if (area && text) {
          area.value = text;
        }
      } catch (err) {
        console.warn("No se pudo leer del portapapeles:", err);
      }
    });
  }

  // 7. Exportar backup UIGF v4.0
  const btnExport = document.getElementById("btnExportJson");
  if (btnExport) {
    btnExport.addEventListener("click", handleExportUIGF);
  }

  // 8. Registro Manual (5★, 4★ y 3★)
  const manualRarityEl = document.getElementById("manualRarity");
  const manualBannerEl = document.getElementById("manualBanner");
  if (manualRarityEl) manualRarityEl.addEventListener("change", syncManualFormFields);
  if (manualBannerEl) manualBannerEl.addEventListener("change", syncManualFormFields);
  syncManualFormFields();

  const btnManual = document.getElementById("btnAddManual5");
  if (btnManual) {
    btnManual.addEventListener("click", handleAddManual5Star);
  }

  // 9. Selector de Banners (Pestañas)
  const bannerTabs = document.querySelectorAll(".wish-banner-tab");
  bannerTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      bannerTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.activeWishBanner = tab.dataset.banner;
      setSpiriflyStorage("active_wish_banner", state.activeWishBanner);
      triggerDriveSyncStamp();
      state.wishTablePage = 1;
      renderWishesDashboard();
    });
  });

  // 10. Filtros y Búsqueda en la Tabla
  const searchInput = document.getElementById("wishSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.wishTableSearch = e.target.value.trim().toLowerCase();
      state.wishTablePage = 1;
      renderWishHistoryTable();
    });
  }
  const raritySelect = document.getElementById("wishRarityFilter");
  if (raritySelect) {
    raritySelect.addEventListener("change", (e) => {
      state.wishTableRarityFilter = e.target.value;
      state.wishTablePage = 1;
      renderWishHistoryTable();
    });
  }

  // 11. Paginación de Tabla
  const btnPrev = document.getElementById("btnWishPagePrev");
  const btnNext = document.getElementById("btnWishPageNext");
  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      if (state.wishTablePage > 1) {
        state.wishTablePage--;
        renderWishHistoryTable();
      }
    });
  }
  if (btnNext) {
    btnNext.addEventListener("click", () => {
      state.wishTablePage++;
      renderWishHistoryTable();
    });
  }

  // 12. Acceso directo a Perfiles (en panel Google Drive)
  const btnGoProfiles = document.getElementById("btnGoToProfiles");
  if (btnGoProfiles) {
    btnGoProfiles.addEventListener("click", () => {
      const navSync = document.getElementById("navSync");
      if (navSync) navSync.click();
      const card = document.getElementById("cardProfileManager");
      if (card) card.scrollIntoView({ behavior: "smooth" });
    });
  }
}

/**
 * Genera el set semilla inicial desde DEFAULT_WISH_DATA para que la web
 * inicie con estadísticas de prueba ricas y coherentes.
 */
function getSeedWishesFromDefaultData() {
  const seed = [];
  const baseTime = new Date("2026-01-01T10:00:00Z").getTime();
  let counter = 0;

  // Personajes
  const charHistory = DEFAULT_WISH_DATA.character.history5 || [];
  let totalPullAcc = 0;
  for (let i = 0; i < charHistory.length; i++) {
    const h = charHistory[i];
    // Rellenar tiradas intermedias (3★ y 4★)
    for (let p = 1; p < h.pity; p++) {
      totalPullAcc++;
      counter++;
      const isFour = (p % 8 === 0);
      seed.push({
        id: "seed_char_" + counter,
        uid: "700123456",
        gacha_type: "301",
        item_id: "",
        count: "1",
        time: new Date(baseTime + totalPullAcc * 3600000).toISOString().replace("T", " ").substring(0, 19),
        name: isFour ? "Bennett" : "Garrote del Debate",
        lang: "es-es",
        item_type: isFour ? "Personaje" : "Arma",
        rank_type: isFour ? "4" : "3"
      });
    }
    // La tirada 5★
    totalPullAcc++;
    counter++;
    seed.push({
      id: "seed_char_" + counter,
      uid: "700123456",
      gacha_type: "301",
      item_id: "",
      count: "1",
      time: new Date(baseTime + totalPullAcc * 3600000).toISOString().replace("T", " ").substring(0, 19),
      name: h.name,
      lang: "es-es",
      item_type: "Personaje",
      rank_type: "5"
    });
  }

  // Tiradas actuales acumuladas sin 5★
  for (let p = 1; p <= DEFAULT_WISH_DATA.character.pity5; p++) {
    totalPullAcc++;
    counter++;
    const isFour = (p === DEFAULT_WISH_DATA.character.pity4);
    seed.push({
      id: "seed_char_" + counter,
      uid: "700123456",
      gacha_type: "301",
      item_id: "",
      count: "1",
      time: new Date(baseTime + totalPullAcc * 3600000).toISOString().replace("T", " ").substring(0, 19),
      name: isFour ? "Xingchiu" : "Espada de Hierro Blanco",
      lang: "es-es",
      item_type: isFour ? "Personaje" : "Arma",
      rank_type: isFour ? "4" : "3"
    });
  }

  // Armas
  const weapHistory = DEFAULT_WISH_DATA.weapon.history5 || [];
  for (let i = 0; i < weapHistory.length; i++) {
    const h = weapHistory[i];
    for (let p = 1; p < h.pity; p++) {
      counter++;
      seed.push({
        id: "seed_weap_" + counter,
        uid: "700123456",
        gacha_type: "302",
        item_id: "",
        count: "1",
        time: new Date(baseTime + counter * 3600000).toISOString().replace("T", " ").substring(0, 19),
        name: (p % 9 === 0) ? "Óxido" : "Tirachinas",
        lang: "es-es",
        item_type: "Arma",
        rank_type: (p % 9 === 0) ? "4" : "3"
      });
    }
    counter++;
    seed.push({
      id: "seed_weap_" + counter,
      uid: "700123456",
      gacha_type: "302",
      item_id: "",
      count: "1",
      time: new Date(baseTime + counter * 3600000).toISOString().replace("T", " ").substring(0, 19),
      name: h.name,
      lang: "es-es",
      item_type: "Arma",
      rank_type: "5"
    });
  }

  return seed;
}

/**
 * Renderizado maestro del Contador de Deseos y Tracker de Pity
 */
async function renderWishesDashboard() {
  if (!document.getElementById("sec-wishes")) return;

  // 1. Cargar deseos crudos estrictamente para el UID de la cuenta activa
  if (typeof WishEngine !== "undefined") {
    const activeUid = state.activeWishUid || "default";
    const stored = await WishEngine.loadWishesFromStorage(activeUid);
    state.rawWishes = stored || [];
  } else {
    state.rawWishes = [];
  }

  // Asegurar catálogo de banners cargado para sincronizar tiempos reales y Senda Divina
  ensureBannersCatalogLoaded();

  // 2. Procesar con WishEngine
  const fullResult = WishEngine.processFullHistory(state.rawWishes);
  const categorizedRaw = WishEngine.categorizeWishes(state.rawWishes);
  const activeServerKey = resolveActiveServerKey();
  const savedFateState = loadSavedWeaponFate(state.activeWishUid);
  const weaponState = (typeof WishEngine.evaluateWeaponBannerState === "function")
    ? WishEngine.evaluateWeaponBannerState(categorizedRaw.weapon, cachedBannersCatalog, {
        serverKey: activeServerKey,
        nowMs: Date.now(),
        manualFateState: savedFateState
      })
    : {
        server: activeServerKey,
        activeBannerInfo: { status: "unavailable" },
        hasActiveBanner: false,
        isFeaturedGuaranteed: Boolean(fullResult.weapon.stats.isGuaranteed),
        fatePoints: 0,
        remainingParts: null
      };

  // Sincronizar Senda Divina real (expira automáticamente al terminar/cambiar el banner)
  fullResult.weapon.stats.fatePoints = weaponState.fatePoints;
  if (savedFateState && (!weaponState.hasActiveBanner || savedFateState.bannerId !== weaponState.activeBannerInfo.bannerId)) {
    clearSavedWeaponFate(state.activeWishUid);
  }

  cachedFullWishResults = fullResult;
  WishShare.update(fullResult, state.lang);

  // 3. Actualizar Selector de Cuentas / UIDs
  const accSelect = document.getElementById("wishAccountSelect");
  if (accSelect) {
    const accounts = WishEngine.getStoredAccounts();
    if (accounts.length === 0) accounts.push(state.activeWishUid || "default");
    accSelect.innerHTML = accounts.map((uid) => `<option value="${escapeHtml(uid)}" ${uid === state.activeWishUid ? "selected" : ""}>UID: ${escapeHtml(uid)}</option>`).join("");
  }

  // 4. Actualizar subtítulos en las 4 pestañas de banner
  const bChar = fullResult.character.stats;
  const bWeap = fullResult.weapon.stats;
  const bStd = fullResult.standard.stats;
  const bChr = fullResult.chronicled.stats;

  const guarShort = { es: "Garantizado ↑", en: "Guaranteed ↑", pt: "Garantido ↑", ja: "確定 ↑", ko: "확정 ↑" }[state.lang] || "Garantizado ↑";
  const fpShort = { es: "Senda 1/1 ↑", en: "1 Fate Pt ↑", pt: "1 Ponto ↑", ja: "命定値1 ↑", ko: "운명 1pt ↑" }[state.lang] || "Senda 1/1 ↑";
  const promo7525Short = { es: "Promo 75/25 ↑", en: "Promo 75/25 ↑", pt: "Promo 75/25 ↑", ja: "PU 75/25 ↑", ko: "픽업 75/25 ↑" }[state.lang] || "Promo 75/25 ↑";
  const charBadge = document.getElementById("wbBadgeChar");
  if (charBadge) {
    charBadge.textContent = `Pity: ${bChar.currentPity5} | ${bChar.isGuaranteed ? guarShort : "50/50"}`;
  }
  const weapBadge = document.getElementById("wbBadgeWeap");
  if (weapBadge) {
    if (weaponState.fatePoints === 1 && weaponState.hasActiveBanner) {
      weapBadge.textContent = `Pity: ${bWeap.currentPity5} | ${fpShort}`;
    } else if (weaponState.isFeaturedGuaranteed) {
      weapBadge.textContent = `Pity: ${bWeap.currentPity5} | ${promo7525Short}`;
    } else {
      weapBadge.textContent = `Pity: ${bWeap.currentPity5} | 75/25`;
    }
  }
  const stdBadge = document.getElementById("wbBadgeStd");
  if (stdBadge) {
    stdBadge.textContent = `Pity: ${bStd.currentPity5} | Hard: 90`;
  }
  const chrBadge = document.getElementById("wbBadgeChr");
  if (chrBadge) {
    chrBadge.textContent = `Pity: ${bChr.currentPity5} | Hard: 90`;
  }

  // 5. Renderizar Banner Activo
  const activeData = fullResult[state.activeWishBanner] || fullResult.character;
  const stats = activeData.stats;
  const config = WishEngine.PITY_CONFIG[state.activeWishBanner] || WishEngine.PITY_CONFIG.character;

  // 6. Tarjetas KPI
  const t = (typeof I18N !== "undefined" && (I18N[state.lang] || I18N.es)) || {};
  const tw = t.wishes || {};
  const kpiGrid = document.getElementById("wishKpiGrid");
  if (kpiGrid) {
    const pctToHard = Math.min(100, (stats.currentPity5 / config.hardPity) * 100);
    const pctTo4 = Math.min(100, (stats.currentPity4 / 10) * 100);
    const isWeaponTab = state.activeWishBanner === "weapon";

    let guarBadge;
    let pitySubExtra = "";
    if (isWeaponTab) {
      if (weaponState.fatePoints === 1 && weaponState.hasActiveBanner) {
        const remTxt = formatBannerRemaining(weaponState.remainingParts);
        const verTag = `v${weaponState.activeBannerInfo.version} F${weaponState.activeBannerInfo.phase}`;
        guarBadge = `<span class="wish-status-badge badge-guar-active">↑ Senda Divina 1/1</span>`;
        pitySubExtra = `<div style="font-size:0.71rem;color:#fde68a;margin-top:0.35rem;">Vence en ${escapeHtml(remTxt)} · ${escapeHtml(verTag)} (${escapeHtml(getServerDisplayLabel(weaponState.server))})</div>`;
      } else if (weaponState.isFeaturedGuaranteed) {
        guarBadge = `<span class="wish-status-badge badge-promo7525-active">↑ Promocional 75/25</span>`;
        pitySubExtra = `<div style="font-size:0.71rem;color:#7dd3fc;margin-top:0.35rem;">Se hereda entre banners (50/50 entre las 2 promocionales).</div>`;
      } else {
        guarBadge = `<span class="wish-status-badge badge-5050-active">75/25 Activo</span>`;
      }
    } else {
      guarBadge = stats.isGuaranteed
        ? `<span class="wish-status-badge badge-guar-active">${escapeHtml(tw.kpiGuar || "↑ 100% Garantizado")}</span>`
        : `<span class="wish-status-badge badge-5050-active">${escapeHtml(tw.kpi5050 || "50/50 Activo")}</span>`;
    }

    const card4RateHtml = isWeaponTab
      ? `<span style="color:#34d399;font-weight:800;">75/25: ${stats.win7525Pct}%</span>`
      : `<span style="color:#34d399;font-weight:800;">50/50: ${stats.win5050Pct}%</span>`;
    const card4SubHtml = isWeaponTab
      ? `75/25 Ganados: <strong>${stats.won7525Count}</strong> | Perdidos: <strong>${stats.lost7525Count}</strong>`
      : `${escapeHtml(tw.kpiWon || "50/50 Ganados:")} <strong>${stats.won5050Count}</strong> | ${escapeHtml(tw.kpiLost || "Perdidos:")} <strong>${stats.lost5050Count}</strong>`;

    kpiGrid.innerHTML = `
      <div class="wish-kpi-card gold">
        <div class="wish-kpi-header"><span>${escapeHtml(tw.kpi5Title || "5★ Pity Actual")}</span>${guarBadge}</div>
        <div class="wish-kpi-value-row">
          <span class="wish-kpi-big-num" style="color:#fbbf24;">${stats.currentPity5}</span>
          <span style="font-size:0.95rem;color:var(--text-muted);font-weight:700;">/ ${config.hardPity}</span>
        </div>
        <div class="wish-kpi-subtext">${escapeHtml(tw.kpiToSoft || "Faltan")} <strong>${stats.pullsToSoft}</strong> ${escapeHtml(tw.kpiForSoft || "para Soft Pity")} (${config.softPity})</div>
        <div class="wish-kpi-progress"><div class="wish-kpi-progress-fill fill-gold" style="width:${pctToHard}%;"></div></div>
        ${pitySubExtra}
      </div>

      <div class="wish-kpi-card purple">
        <div class="wish-kpi-header"><span>${escapeHtml(tw.kpi4Title || "4★ Pity Actual")}</span><span style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(tw.kpi4Guar || "Garantizado a 10")}</span></div>
        <div class="wish-kpi-value-row">
          <span class="wish-kpi-big-num" style="color:var(--fourstar-purple);">${stats.currentPity4}</span>
          <span style="font-size:0.95rem;color:var(--text-muted);font-weight:700;">/ 10</span>
        </div>
        <div class="wish-kpi-subtext">${escapeHtml(tw.kpi4Total || "Total 4★ obtenidos:")} <strong>${stats.fourStarsCount}</strong></div>
        <div class="wish-kpi-progress"><div class="wish-kpi-progress-fill fill-purple" style="width:${pctTo4}%;"></div></div>
      </div>

      <div class="wish-kpi-card blue">
        <div class="wish-kpi-header"><span>${escapeHtml(tw.kpiTotalPulls || "Tiradas Totales")}</span><span style="color:#60a5fa;font-weight:800;">✦</span></div>
        <div class="wish-kpi-value-row">
          <span class="wish-kpi-big-num" style="color:#ffffff;">${stats.totalPulls}</span>
          <span style="font-size:0.95rem;color:var(--text-muted);font-weight:700;">${escapeHtml(tw.kpiWishesWord || "deseos")}</span>
        </div>
        <div class="wish-kpi-subtext">${escapeHtml(tw.kpiInvest || "Inversión:")} <strong style="color:#93c5fd;">✦ ${stats.primoCost.toLocaleString()}</strong> ${escapeHtml(tw.kpiPrimos || "protogemas")}</div>
        <div style="font-size:0.72rem;color:var(--text-muted);margin-top:0.4rem;">${escapeHtml(tw.kpiEquiv || "Equivalente a")} ${Math.floor(stats.primoCost / 160)} ${escapeHtml(tw.kpiFates || "Destinos Entrelazados")}</div>
      </div>

      <div class="wish-kpi-card green">
        <div class="wish-kpi-header"><span>${escapeHtml(tw.kpiLuckTitle || "Rendimiento y Suerte")}</span>${card4RateHtml}</div>
        <div class="wish-kpi-value-row">
          <span class="wish-kpi-big-num" style="color:#34d399;">${stats.avg5Pity}</span>
          <span style="font-size:0.95rem;color:var(--text-muted);font-weight:700;">${escapeHtml(tw.kpiPullsPer5 || "tiradas / 5★")}</span>
        </div>
        <div class="wish-kpi-subtext">${card4SubHtml}</div>
        <div style="font-size:0.72rem;color:var(--text-muted);margin-top:0.4rem;">${escapeHtml(tw.kpiNextProb || "Probabilidad tirada")} #${stats.currentPity5 + 1}: <strong>${stats.nextPullProb}%</strong></div>
      </div>
    `;
  }

  // 7. Histograma de Suerte
  const luckCard = document.getElementById("cardLuckDistribution");
  if (luckCard && tw.luckDistTitle) {
    const hdrSpan = luckCard.querySelector(".paimon-card-header span");
    const hdrSmall = luckCard.querySelector(".paimon-card-header small");
    if (hdrSpan) hdrSpan.innerHTML = `<img src="assets/ui/sparkle.svg" class="seelie-inline-icon" alt="" /> ${escapeHtml(tw.luckDistTitle)}`;
    if (hdrSmall) hdrSmall.textContent = tw.luckDistSub || "";
  }
  const monthlyCard = document.getElementById("cardMonthlyTrend");
  if (monthlyCard && tw.monthlyTitle) {
    const mSpan = monthlyCard.querySelector(".paimon-card-header span:first-child");
    if (mSpan) mSpan.innerHTML = `<img src="assets/ui/calendar.svg" class="seelie-inline-icon" alt="" /> ${escapeHtml(tw.monthlyTitle)}`;
  }

  const histEl = document.getElementById("wishLuckHistogram");
  if (histEl) {
    const total5 = Math.max(1, stats.fiveStarsCount);
    const bEarlyPct = ((stats.luckBuckets.early / total5) * 100).toFixed(1);
    const bMidPct = ((stats.luckBuckets.mid / total5) * 100).toFixed(1);
    const bSoftPct = ((stats.luckBuckets.soft / total5) * 100).toFixed(1);
    const bHardPct = ((stats.luckBuckets.hard / total5) * 100).toFixed(1);

    histEl.innerHTML = `
      <div class="wish-histogram-row">
        <span class="wish-histogram-lbl"><img src="assets/ui/sparkle.svg" class="seelie-inline-icon" alt="" /> Early (1-30):</span>
        <div class="wish-histogram-track"><div class="wish-histogram-bar bar-early" style="width:${bEarlyPct}%;"></div></div>
        <span class="wish-histogram-count" style="color:#34d399;">${stats.luckBuckets.early} (${bEarlyPct}%)</span>
      </div>
      <div class="wish-histogram-row">
        <span class="wish-histogram-lbl"><img src="assets/ui/calendar.svg" class="seelie-inline-icon" alt="" /> Mid (${state.activeWishBanner === 'weapon' ? '31-62' : '31-73'}):</span>
        <div class="wish-histogram-track"><div class="wish-histogram-bar bar-mid" style="width:${bMidPct}%;"></div></div>
        <span class="wish-histogram-count" style="color:#60a5fa;">${stats.luckBuckets.mid} (${bMidPct}%)</span>
      </div>
      <div class="wish-histogram-row">
        <span class="wish-histogram-lbl"><img src="assets/ui/bolt.svg" class="seelie-inline-icon" alt="" /> Soft (${state.activeWishBanner === 'weapon' ? '63-73' : '74-82'}):</span>
        <div class="wish-histogram-track"><div class="wish-histogram-bar bar-soft" style="width:${bSoftPct}%;"></div></div>
        <span class="wish-histogram-count" style="color:#fbbf24;">${stats.luckBuckets.soft} (${bSoftPct}%)</span>
      </div>
      <div class="wish-histogram-row">
        <span class="wish-histogram-lbl"><img src="assets/ui/clock.svg" class="seelie-inline-icon" alt="" /> Hard (${state.activeWishBanner === 'weapon' ? '74-80' : '83-90'}):</span>
        <div class="wish-histogram-track"><div class="wish-histogram-bar bar-hard" style="width:${bHardPct}%;"></div></div>
        <span class="wish-histogram-count" style="color:#f87171;">${stats.luckBuckets.hard} (${bHardPct}%)</span>
      </div>
    `;
  }

  // 8. Gráfico Mensual SVG
  const chartEl = document.getElementById("wishMonthlyChartContainer");
  if (chartEl) {
    chartEl.innerHTML = buildMonthlyChartSvg(stats.monthlyChart);
  }

  // 9. Vitrina de 5★
  const countBadge = document.getElementById("wish5CountBadge");
  if (countBadge) {
    countBadge.textContent = `${stats.fiveStarsCount} ${tw.obtainedWord || "obtenidos"}`;
    const prevSpan = countBadge.previousElementSibling;
    if (prevSpan && tw.showcaseTitle) {
      prevSpan.innerHTML = `<img src="assets/ui/icon_primogem.png" style="width:18px;height:18px;" alt="" /> ${escapeHtml(tw.showcaseTitle)}`;
    }
  }

  const WISH_EXTRA_I18N = {
    es: {
      empty5: "No hay registros 5★ en este banner aún.",
      guar: "Garantizado",
      won: "Ganado",
      lost: "Perdido",
      won50: "Ganado 50/50",
      lost50: "Perdido 50/50",
      noPullsMatch: "No hay tiradas que coincidan con los filtros.",
      typeChar: "Personaje",
      typeWeap: "Arma",
      noMonthly: "No hay suficientes datos mensuales registrados.",
      avgPrefix: "Promedio:",
      perMonth: "tiradas/mes",
      recPrefix: "Récord:",
      pullsWord: "tiradas"
    },
    en: {
      empty5: "No 5★ records in this banner yet.",
      guar: "Guaranteed",
      won: "Won",
      lost: "Lost",
      won50: "Won 50/50",
      lost50: "Lost 50/50",
      noPullsMatch: "No pulls match the current filters.",
      typeChar: "Character",
      typeWeap: "Weapon",
      noMonthly: "Not enough monthly data recorded.",
      avgPrefix: "Average:",
      perMonth: "pulls/mo",
      recPrefix: "Record:",
      pullsWord: "pulls"
    },
    pt: {
      empty5: "Nenhum registro 5★ neste banner ainda.",
      guar: "Garantido",
      won: "Ganho",
      lost: "Perdido",
      won50: "Ganho 50/50",
      lost50: "Perdido 50/50",
      noPullsMatch: "Nenhuma oração corresponde aos filtros.",
      typeChar: "Personagem",
      typeWeap: "Arma",
      noMonthly: "Não há dados mensais suficientes registrados.",
      avgPrefix: "Média:",
      perMonth: "orações/mês",
      recPrefix: "Recorde:",
      pullsWord: "orações"
    },
    ja: {
      empty5: "この祈願にはまだ★5履歴がありません。",
      guar: "確定枠",
      won: "すり抜けなし",
      lost: "すり抜け",
      won50: "50/50 勝利",
      lost50: "すり抜け",
      noPullsMatch: "条件に一致する祈願履歴がありません。",
      typeChar: "キャラクター",
      typeWeap: "武器",
      noMonthly: "月別データがまだ十分ではありません。",
      avgPrefix: "月平均:",
      perMonth: "回/月",
      recPrefix: "最高記録:",
      pullsWord: "回"
    },
    ko: {
      empty5: "이 배너에는 아직 5★ 기록이 없습니다.",
      guar: "확정 천장",
      won: "픽뚫 없음",
      lost: "픽뚫",
      won50: "50/50 승리",
      lost50: "50/50 패배",
      noPullsMatch: "필터와 일치하는 기원 내역이 없습니다.",
      typeChar: "캐릭터",
      typeWeap: "무기",
      noMonthly: "월별 데이터가 충분하지 않습니다.",
      avgPrefix: "월 평균:",
      perMonth: "회/월",
      recPrefix: "최고 기록:",
      pullsWord: "회"
    }
  };
  const we = WISH_EXTRA_I18N[state.lang] || WISH_EXTRA_I18N.es;

  const showcaseEl = document.getElementById("wish5StarShowcase");
  if (showcaseEl) {
    if (stats.fiveStarHistory.length === 0) {
      showcaseEl.innerHTML = `<span style="font-size:0.8rem;color:var(--text-muted);font-style:italic;">${escapeHtml(we.empty5)}</span>`;
    } else {
      showcaseEl.innerHTML = stats.fiveStarHistory.map((h) => {
        let condBadge = "";
        if (h.isCapturingRadiance) {
          condBadge = `<span class="badge-mechanic radiance"><img src="assets/ui/sparkle.svg" style="width:11px;height:11px;vertical-align:-1px;margin-right:2px;" alt="" /> Radiance</span>`;
        } else if (h.isGuaranteed) {
          condBadge = `<span class="badge-mechanic guar">${escapeHtml(we.guar)}</span>`;
        } else if (h.isWon5050 === true || h.isWon7525 === true) {
          condBadge = `<span class="badge-mechanic won"><img src="assets/ui/check.svg" style="width:10px;height:10px;vertical-align:-1px;margin-right:2px;" alt="" /> ${escapeHtml(we.won)}</span>`;
        } else if (h.isWon5050 === false || h.isWon7525 === false) {
          condBadge = `<span class="badge-mechanic lost">${escapeHtml(we.lost)}</span>`;
        }
        return `
          <span class="h-pill">
            <strong>${escapeHtml(h.name)}</strong>
            <span class="p-num ${getPityClass(h.pity)}">${h.pity}</span>
            ${condBadge}
          </span>
        `;
      }).join("");
    }
  }

  // 10. Tabla de Historial Paginada
  renderWishHistoryTable();

  // 11. Renderizar showcase visual de banners activos, stats globales y mantener sync de Senda Divina
  renderActiveBannersShowcase();
  if (typeof refreshGlobalCommunityStats === "function") {
    refreshGlobalCommunityStats();
  }
  if (typeof window.refreshWishBannerSync === "function") {
    window.refreshWishBannerSync(true);
  }
}

/**
 * Renderizado de la tabla paginada y filtrada del historial de deseos
 */
function renderWishHistoryTable() {
  if (!cachedFullWishResults) return;

  const t = (typeof I18N !== "undefined" && (I18N[state.lang] || I18N.es)) || {};
  const tw = t.wishes || {};
  const WISH_TBL_I18N = {
    es: { guar: "Garantizado", won50: "Ganado 50/50", lost50: "Perdido 50/50", noMatch: "No hay tiradas que coincidan con los filtros.", char: "Personaje", weap: "Arma" },
    en: { guar: "Guaranteed", won50: "Won 50/50", lost50: "Lost 50/50", noMatch: "No pulls match the filters.", char: "Character", weap: "Weapon" },
    pt: { guar: "Garantido", won50: "Ganho 50/50", lost50: "Perdido 50/50", noMatch: "Nenhuma oração corresponde aos filtros.", char: "Personagem", weap: "Arma" },
    ja: { guar: "確定枠", won50: "50/50 勝利", lost50: "すり抜け", noMatch: "条件に一致する履歴がありません。", char: "キャラクター", weap: "武器" },
    ko: { guar: "확정 천장", won50: "50/50 승리", lost50: "50/50 패배", noMatch: "필터와 일치하는 내역이 없습니다.", char: "캐릭터", weap: "무기" }
  };
  const wt = WISH_TBL_I18N[state.lang] || WISH_TBL_I18N.es;

  const activeData = cachedFullWishResults[state.activeWishBanner] || cachedFullWishResults.character;
  const list = activeData.processedList || [];

  // Filtrado
  const search = state.wishTableSearch || "";
  const rarity = state.wishTableRarityFilter || "ALL";

  const filtered = list.filter((item) => {
    if (rarity !== "ALL" && String(item.rank_type) !== rarity) return false;
    if (search && !item.name.toLowerCase().includes(search)) return false;
    return true;
  });

  const countEl = document.getElementById("wishTableCount");
  if (countEl) {
    countEl.textContent = `(${filtered.length} ${tw.pullsWord || "tiradas"})`;
    const titleSpan = countEl.previousElementSibling;
    if (titleSpan && tw.tableTitle) {
      titleSpan.innerHTML = `<img src="assets/ui/clipboard.svg" class="seelie-inline-icon" alt="" /> ${escapeHtml(tw.tableTitle)}`;
    }
  }

  // Paginación (20 por página)
  const pageSize = 20;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  if (state.wishTablePage > totalPages) state.wishTablePage = totalPages;
  if (state.wishTablePage < 1) state.wishTablePage = 1;

  const pageIndicator = document.getElementById("wishPageIndicator");
  if (pageIndicator) {
    pageIndicator.textContent = `${tw.pageWord || "Página"} ${state.wishTablePage} ${tw.ofWord || "de"} ${totalPages}`;
  }

  const btnPrev = document.getElementById("btnWishPagePrev");
  const btnNext = document.getElementById("btnWishPageNext");
  if (btnPrev) btnPrev.disabled = state.wishTablePage <= 1;
  if (btnNext) btnNext.disabled = state.wishTablePage >= totalPages;

  const startIndex = (state.wishTablePage - 1) * pageSize;
  const pageItems = filtered.slice(startIndex, startIndex + pageSize);

  const tbody = document.getElementById("wishTableBody");
  if (!tbody) return;

  if (pageItems.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--text-muted);font-style:italic;">${escapeHtml(wt.noMatch)}</td></tr>`;
    return;
  }

  tbody.innerHTML = pageItems.map((wish) => {
    const rank = String(wish.rank_type || "3");
    let rarityBadge = `<span class="badge-rarity star3">3★</span>`;
    if (rank === "5") rarityBadge = `<span class="badge-rarity star5">5★</span>`;
    if (rank === "4") rarityBadge = `<span class="badge-rarity star4">4★</span>`;

    let pityDisplay = "-";
    if (rank === "5") {
      let pClass = "mid";
      if (wish.pity <= 30) pClass = "early";
      else if (wish.pity <= 73) pClass = "mid";
      else if (wish.pity <= 82) pClass = "soft";
      else pClass = "hard";
      pityDisplay = `<span class="pity-pill-highlight ${pClass}">${wish.pity}</span>`;
    } else if (rank === "4") {
      pityDisplay = `<span style="font-weight:700;color:var(--fourstar-purple);">${wish.pity4}</span>`;
    }

    let mechBadge = "";
    if (rank === "5") {
      if (wish.isCapturingRadiance) {
        mechBadge = `<span class="badge-mechanic radiance"><img src="assets/ui/sparkle.svg" style="width:11px;height:11px;vertical-align:-1px;margin-right:2px;" alt="" /> Radiance (5.0+)</span>`;
      } else if (wish.isGuaranteed) {
        mechBadge = `<span class="badge-mechanic guar">${escapeHtml(wt.guar)}</span>`;
      } else if (wish.isWon5050 === true || wish.isWon7525 === true) {
        mechBadge = `<span class="badge-mechanic won"><img src="assets/ui/check.svg" style="width:10px;height:10px;vertical-align:-1px;margin-right:2px;" alt="" /> ${escapeHtml(wt.won50)}</span>`;
      } else if (wish.isWon5050 === false || wish.isWon7525 === false) {
        mechBadge = `<span class="badge-mechanic lost">${escapeHtml(wt.lost50)}</span>`;
      }
    }

    const itemNameStyle = rank === "5" ? "color:#fbbf24;font-weight:800;" : (rank === "4" ? "color:var(--fourstar-purple);font-weight:700;" : "color:#e2e8f0;");
    const rawType = wish.item_type || (rank === "5" ? "Personaje" : "Arma");
    const localizedType = (rawType === "Personaje" || rawType === "Character") ? wt.char : ((rawType === "Arma" || rawType === "Weapon") ? wt.weap : rawType);

    return `
      <tr>
        <td style="font-weight:800;font-size:0.82rem;color:var(--text-muted);">${pityDisplay}</td>
        <td>${rarityBadge}</td>
        <td style="${itemNameStyle}">${escapeHtml(wish.name)}</td>
        <td style="color:var(--text-muted);font-size:0.78rem;">${escapeHtml(localizedType)}</td>
        <td style="color:var(--text-muted);font-size:0.75rem;font-family:Consolas,monospace;">${escapeHtml(wish.time || '-')}</td>
        <td style="text-align:right;">${mechBadge}</td>
      </tr>
    `;
  }).join("");
}

function buildMonthlyChartSvg(monthlyData) {
  const CHART_I18N = {
    es: { noData: "No hay suficientes datos mensuales registrados.", avg: "Promedio:", perMo: "tiradas/mes", rec: "Récord:", pulls: "tiradas" },
    en: { noData: "Not enough monthly data recorded.", avg: "Average:", perMo: "pulls/mo", rec: "Record:", pulls: "pulls" },
    pt: { noData: "Não há dados mensais suficientes.", avg: "Média:", perMo: "orações/mês", rec: "Recorde:", pulls: "orações" },
    ja: { noData: "月別データがまだ十分ではありません。", avg: "月平均:", perMo: "回/月", rec: "最高記録:", pulls: "回" },
    ko: { noData: "월별 데이터가 충분하지 않습니다.", avg: "월 평균:", perMo: "회/월", rec: "최고 기록:", pulls: "회" }
  };
  const ci = CHART_I18N[state.lang] || CHART_I18N.es;

  if (!monthlyData || monthlyData.length === 0) {
    return `<div style="text-align:center;padding:2rem;color:var(--text-muted);font-size:0.85rem;">${escapeHtml(ci.noData)}</div>`;
  }

  // Dimensiones responsivas sobrias
  const width = 560;
  const height = 185;
  const padLeft = 38;
  const padBottom = 30;
  const padTop = 18;
  const padRight = 18;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxVal = Math.max(50, ...monthlyData.map((d) => d.pulls || 0));
  const yTicksCount = 4;
  const yStep = Math.ceil(maxVal / yTicksCount / 25) * 25 || 25;
  const yMax = yStep * yTicksCount;

  const monthNames = {
    "01": "01", "02": "02", "03": "03", "04": "04",
    "05": "05", "06": "06", "07": "07", "08": "08",
    "09": "09", "10": "10", "11": "11", "12": "12"
  };
  if (state.lang === "es" || state.lang === "pt") {
    Object.assign(monthNames, { "01": "Ene", "02": "Feb", "03": "Mar", "04": "Abr", "05": "May", "06": "Jun", "07": "Jul", "08": "Ago", "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dic" });
  } else if (state.lang === "en") {
    Object.assign(monthNames, { "01": "Jan", "02": "Feb", "03": "Mar", "04": "Apr", "05": "May", "06": "Jun", "07": "Jul", "08": "Aug", "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dec" });
  }

  const points = monthlyData.map((d, i) => {
    const x = padLeft + (i / Math.max(1, monthlyData.length - 1)) * plotW;
    const y = padTop + plotH - ((d.pulls || 0) / yMax) * plotH;
    const parts = (d.month || "").split("-");
    const mLabel = (monthNames[parts[1]] || parts[1]) + "/" + (parts[0] ? parts[0].substring(2) : "");
    return {
      x, y,
      month: d.month,
      label: mLabel,
      pulls: d.pulls || 0,
      star5: d.star5 || 0,
      star4: d.star4 || 0
    };
  });

  // Generar curva suave SVG (Spline cúbica suave)
  let pathD = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  if (points.length === 1) {
    pathD += ` L ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  } else {
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i === 0 ? 0 : i - 1];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      pathD += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
  }

  const lastPt = points[points.length - 1];
  const areaD = `${pathD} L ${lastPt.x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  // Líneas de cuadrícula horizontales
  let gridLinesSvg = "";
  for (let step = 0; step <= yTicksCount; step++) {
    const val = step * yStep;
    const yPos = padTop + plotH - (val / yMax) * plotH;
    gridLinesSvg += `
      <line x1="${padLeft}" y1="${yPos.toFixed(1)}" x2="${width - padRight}" y2="${yPos.toFixed(1)}" stroke="rgba(255, 255, 255, 0.07)" stroke-dasharray="3,3" />
      <text x="${padLeft - 8}" y="${(yPos + 3.5).toFixed(1)}" fill="#94a3b8" font-size="9" text-anchor="end" font-family="Consolas, monospace">${val}</text>
    `;
  }

  // Selección espaciada de etiquetas del eje X para evitar CUALQUIER superposición
  const totalMonths = points.length;
  const labelStep = Math.max(1, Math.ceil(totalMonths / 6));
  let xLabelsSvg = "";
  points.forEach((p, idx) => {
    const isFirst = idx === 0;
    const isLast = idx === totalMonths - 1;
    const isStep = idx % labelStep === 0;

    if ((isStep && (totalMonths - 1 - idx) > Math.floor(labelStep / 2)) || isFirst || isLast) {
      xLabelsSvg += `
        <text x="${p.x.toFixed(1)}" y="${height - 8}" fill="#94a3b8" font-size="9" font-weight="600" text-anchor="middle">${p.label}</text>
        <line x1="${p.x.toFixed(1)}" y1="${padTop + plotH}" x2="${p.x.toFixed(1)}" y2="${padTop + plotH + 4}" stroke="rgba(255, 255, 255, 0.2)" />
      `;
    }
  });

  // Marcadores de puntos y estrellas doradas de 5★
  let pointsSvg = "";
  points.forEach((p) => {
    const has5 = p.star5 > 0;
    const strokeColor = has5 ? "#fbbf24" : "#60a5fa";
    const fillColor = has5 ? "#fbbf24" : "#1e293b";
    const radius = has5 ? 4.2 : 3.0;

    pointsSvg += `
      <g class="chart-point-group">
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${radius}" fill="${fillColor}" stroke="${strokeColor}" stroke-width="1.8">
          <title>${p.month}: ${p.pulls} ${escapeHtml(ci.pulls)}</title>
        </circle>
        ${has5 ? `<text x="${p.x.toFixed(1)}" y="${(p.y - 7).toFixed(1)}" fill="#fbbf24" font-size="9" font-weight="900" text-anchor="middle">★${p.star5 > 1 ? p.star5 : ''}</text>` : ""}
      </g>
    `;
  });

  const recordMonth = [...points].sort((a, b) => b.pulls - a.pulls)[0];
  const totalPullsSum = points.reduce((acc, curr) => acc + curr.pulls, 0);
  const avgMonthly = Math.round(totalPullsSum / Math.max(1, points.length));

  return `
    <div class="chart-header-summary">
      <div class="chart-stat-pill"><span class="chart-stat-dot blue"></span> ${escapeHtml(ci.avg)} <strong>~${avgMonthly} ${escapeHtml(ci.perMo)}</strong></div>
      <div class="chart-stat-pill"><span class="chart-stat-dot gold"></span> ${escapeHtml(ci.rec)} <strong>${recordMonth ? recordMonth.label : "-"} (${recordMonth ? recordMonth.pulls : 0} ${escapeHtml(ci.pulls)})</strong></div>
    </div>
    <div class="chart-svg-wrapper">
      <svg viewBox="0 0 ${width} ${height}" class="modern-monthly-svg">
        <defs>
          <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.0" />
          </linearGradient>
          <filter id="glowLine" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="2.5" flood-color="#3b82f6" flood-opacity="0.3"/>
          </filter>
        </defs>

        <!-- Cuadrícula horizontal -->
        ${gridLinesSvg}

        <!-- Área degradada -->
        <path d="${areaD}" fill="url(#chartAreaGrad)" />

        <!-- Línea curva suave -->
        <path d="${pathD}" fill="none" stroke="#60a5fa" stroke-width="2.2" filter="url(#glowLine)" />

        <!-- Puntos y marcadores -->
        ${pointsSvg}

        <!-- Etiquetas de meses -->
        ${xLabelsSvg}
      </svg>
    </div>
  `;
}

/**
 * Carga directa en 1 clic del archivo 'deseos_recientes.json' generado por Get-GenshinWishes.ps1
 */
async function handleLoadRecentWishes() {
  const msgEl = document.getElementById("importStatusMsg");
  const progressWrapper = document.getElementById("importProgressWrapper");
  const progressFill = document.getElementById("importProgressFill");
  const progressText = document.getElementById("importProgressText");

  if (progressWrapper) progressWrapper.style.display = "block";
  if (progressFill) progressFill.style.width = "40%";
  if (progressText) progressText.textContent = "Leyendo deseos_recientes.json...";

  if (msgEl) {
    msgEl.style.color = "#60a5fa";
    msgEl.innerHTML = '<img src="assets/ui/clock.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> Leyendo tiradas oficiales desde "deseos_recientes.json"...';
  }

  try {
    const resp = await fetch("deseos_recientes.json?t=" + Date.now());
    if (!resp.ok) {
      throw new Error("No se pudo cargar 'deseos_recientes.json'. Ejecuta primero 'Extraer-Deseos.bat' o el script PowerShell.");
    }

    if (progressFill) progressFill.style.width = "75%";
    const jsonText = await resp.text();
    const importedWishes = WishEngine.importFromUniversalJSON(jsonText);

    if (!importedWishes || importedWishes.length === 0) {
      throw new Error("El archivo 'deseos_recientes.json' no contiene tiradas.");
    }

    let rawFileUid = importedWishes[0].uid;
    let fileUid = (rawFileUid && rawFileUid !== "Spirifly_User") ? String(rawFileUid) : (state.activeWishUid || "default");
    const existingForUid = (fileUid && fileUid !== "default") ? ((await WishEngine.loadWishesFromStorage(fileUid)) || []) : [];
    state.activeWishUid = fileUid;
    WishEngine.setActiveAccountUid(fileUid);
    if (typeof AccountManager !== "undefined" && fileUid !== "default") {
      AccountManager.setAccountUid(AccountManager.getActiveAccountId(), fileUid);
    }

    // Auto-registrar perfil con UID oficial y servidor detectado
    WishEngine.saveProfile({
      uid: fileUid,
      name: "UID: " + fileUid,
      server: WishEngine.detectServerFromUid(fileUid),
      createdAt: new Date().toISOString()
    });

    const isOnlySeed = existingForUid.length > 0 && existingForUid.every((w) => w.id && w.id.startsWith("seed_"));
    state.rawWishes = isOnlySeed ? importedWishes : WishEngine.mergeWishes(existingForUid, importedWishes);
    syncActiveAccountServerFromUid(fileUid);
    await WishEngine.saveWishesToStorage(fileUid, state.rawWishes);

    if (progressFill) progressFill.style.width = "100%";
    if (progressText) progressText.textContent = `¡${importedWishes.length.toLocaleString()} tiradas cargadas!`;

    if (msgEl) {
      msgEl.style.color = "#4ade80";
      msgEl.innerHTML = `<img src="assets/ui/check.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> ¡${importedWishes.length.toLocaleString()} deseos del UID ${escapeHtml(fileUid)} cargados con éxito! Pity y estadísticas actualizados.`;
    }

    setTimeout(() => { if (progressWrapper) progressWrapper.style.display = "none"; }, 1200);

    triggerDriveSyncStamp();
    renderWishesDashboard();
    if (typeof renderProfileManager === "function") renderProfileManager();
    maybeSubmitAnonymousWishStats(fileUid, state.rawWishes);
  } catch (err) {
    console.warn("Fallo lectura fetch:", err);
    if (progressWrapper) progressWrapper.style.display = "none";
    if (msgEl) {
      msgEl.style.color = "#f87171";
      msgEl.innerHTML = `<img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> ${escapeHtml(err.message)}<br><span style="font-size:0.75rem;color:#94a3b8;">Si abres la web directamente como archivo local (file://), arrastra <strong>deseos_recientes.json</strong> o <strong>deseos_genshin_backup.json</strong> desde tu Escritorio a la pestaña de Archivos.</span>`;
    }
  }
}

const WISH_STATS_OPT_IN_KEY = "spirifly_stats_opt_in_v1";
let cachedBannersCatalog = null;

function isWishStatsOptInEnabled() {
  try {
    return localStorage.getItem(WISH_STATS_OPT_IN_KEY) === "true";
  } catch (e) {
    return false;
  }
}

async function loadBannersCatalogCached() {
  if (cachedBannersCatalog) return cachedBannersCatalog;
  const catalogPromise = fetch("/banners_catalog.json", { cache: "default" }).then((res) => {
    if (!res.ok) throw new Error(`No se pudo cargar el catálogo (${res.status})`);
    return res.json();
  });
  const livePromise = (window.location.protocol !== "file:")
    ? fetch("/api/banners/active", { cache: "default" })
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null)
    : Promise.resolve(null);

  const [baseCatalog, livePayload] = await Promise.all([catalogPromise, livePromise]);
  if (
    livePayload &&
    livePayload.ok &&
    Array.isArray(livePayload.banners) &&
    typeof WishEngine !== "undefined" &&
    typeof WishEngine.mergeLiveBannersIntoCatalog === "function"
  ) {
    cachedBannersCatalog = WishEngine.mergeLiveBannersIntoCatalog(baseCatalog, livePayload);
  } else {
    cachedBannersCatalog = baseCatalog;
  }
  return cachedBannersCatalog;
}

/**
 * Envío silencioso en segundo plano de resúmenes anónimos pre-agregados (opt-in explícito).
 */
async function maybeSubmitAnonymousWishStats(uid, wishes) {
  const noteEl = document.getElementById("importStatsNote");
  if (!isWishStatsOptInEnabled()) {
    if (noteEl) noteEl.textContent = "";
    return;
  }
  if (window.location.protocol === "file:" || typeof WishEngine === "undefined") return;
  if (typeof WishEngine.buildAnonymousBannerSummaries !== "function" || typeof WishEngine.computeContributorHash !== "function") return;

  try {
    const catalog = await loadBannersCatalogCached();
    const contributorHash = await WishEngine.computeContributorHash("genshin", uid);
    const summary = WishEngine.buildAnonymousBannerSummaries(wishes, catalog, uid, "genshin");
    if (!contributorHash || !summary || summary.batches.length === 0) return;

    let totalAccepted = 0;
    let totalUnchanged = 0;

    for (let i = 0; i < summary.batches.length; i++) {
      const resp = await fetch("/api/stats/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          game_id: summary.game_id,
          server: summary.server,
          contributor_hash: contributorHash,
          banners: summary.batches[i]
        })
      });
      if (!resp.ok) {
        console.warn("Aporte anónimo omitido:", resp.status);
        return;
      }
      const data = await resp.json();
      if (data && data.ok) {
        totalAccepted += Number(data.accepted || 0);
        totalUnchanged += Number(data.unchanged || 0);
      }
    }

    if (noteEl) {
      if (totalAccepted > 0) {
        noteEl.textContent = `Aporte anónimo enviado: ${totalAccepted} banner(s) actualizado(s).`;
      } else if (totalUnchanged > 0) {
        noteEl.textContent = "Aporte anónimo ya estaba al día.";
      }
    }
  } catch (err) {
    console.warn("No se pudo enviar el resumen anónimo opt-in:", err);
  }
}

/**
 * Descarga en vivo e importador del historial de deseos desde el enlace oficial de HoYoverse
 */
async function handleWishUrlImport(inputId = "wishUrlInput", submitBtnId = "btnParseWishUrl") {
  const inputEl = document.getElementById(inputId) || document.getElementById("wishUrlInput");
  const submitBtn = document.getElementById(submitBtnId);
  const rawInput = inputEl ? inputEl.value.trim() : "";
  const msgEl = document.getElementById("importStatusMsg");
  const progressWrapper = document.getElementById("importProgressWrapper");
  const progressFill = document.getElementById("importProgressFill");
  const progressText = document.getElementById("importProgressText");

  if (!rawInput) {
    if (inputEl) {
      inputEl.setAttribute("aria-invalid", "true");
      inputEl.focus();
    }
    if (msgEl) {
      msgEl.style.color = "#f87171";
      msgEl.innerHTML = '<img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> Pega primero el resultado de PowerShell o tu enlace con <code>authkey=</code> (o pulsa "Pegar").';
    }
    return;
  }

  if (inputEl) inputEl.removeAttribute("aria-invalid");
  if (submitBtn) submitBtn.disabled = true;

  // CASO 1: Es un JSON directo copiado por el script de PowerShell o un backup UIGF
  const isJson = rawInput.startsWith("{") || rawInput.startsWith("[") || rawInput.includes('"uigf_version"') || rawInput.includes('"list"') || rawInput.includes('"gacha_type"');

  try {
    if (isJson) {
      if (progressWrapper) progressWrapper.style.display = "block";
      if (progressFill) progressFill.style.width = "40%";
      if (progressText) progressText.textContent = "Procesando tiradas de Genshin Impact...";

      if (typeof WishEngine === "undefined") {
        throw new Error("El motor WishEngine no está disponible.");
      }

      const importedWishes = WishEngine.importFromUniversalJSON(rawInput);
      if (!importedWishes || importedWishes.length === 0) {
        throw new Error("No se encontraron tiradas válidas en los datos pegados.");
      }

      const rawPasteUid = importedWishes[0].uid;
      const activeUid = (rawPasteUid && rawPasteUid !== "Spirifly_User") ? String(rawPasteUid) : (state.activeWishUid || "default");
      const existingForUid = (activeUid && activeUid !== "default") ? ((await WishEngine.loadWishesFromStorage(activeUid)) || []) : [];
      state.activeWishUid = activeUid;
      WishEngine.setActiveAccountUid(activeUid);
      if (typeof AccountManager !== "undefined" && activeUid !== "default") {
        AccountManager.setAccountUid(AccountManager.getActiveAccountId(), activeUid);
      }
      WishEngine.saveProfile({
        uid: activeUid,
        name: "UID: " + activeUid,
        server: WishEngine.detectServerFromUid(activeUid),
        createdAt: new Date().toISOString()
      });

      const isOnlySeed = existingForUid.length > 0 && existingForUid.every((w) => w.id && w.id.startsWith("seed_"));
      const mergeResult = isOnlySeed
        ? { mergedWishes: importedWishes, addedCount: importedWishes.length, duplicatesCount: 0, totalCount: importedWishes.length }
        : WishEngine.mergeWishesDetailed(existingForUid, importedWishes);

      state.rawWishes = mergeResult.mergedWishes;
      syncActiveAccountServerFromUid(activeUid);
      await WishEngine.saveWishesToStorage(activeUid, state.rawWishes);

      if (progressFill) progressFill.style.width = "100%";
      if (progressText) {
        progressText.textContent = mergeResult.addedCount > 0
          ? `¡Completado! +${mergeResult.addedCount.toLocaleString()} tiradas nuevas agregadas`
          : `¡Historial al día! Sin tiradas nuevas que duplicar`;
      }

      if (msgEl) {
        msgEl.style.color = "#4ade80";
        if (mergeResult.addedCount > 0) {
          msgEl.innerHTML = `<img src="assets/ui/check.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> ¡<strong>${mergeResult.addedCount.toLocaleString()}</strong> tiradas nuevas agregadas al historial!<br><span style="font-size:0.8rem;color:#cbd5e1;">• ${mergeResult.duplicatesCount.toLocaleString()} tiradas ya existían previamente y se mantuvieron sin duplicar.<br>• Total en tu cuenta: <strong>${mergeResult.totalCount.toLocaleString()} tiradas</strong> (UID ${escapeHtml(activeUid)}).<br>• ¿Listo para presumir tu suerte? Pulsa <strong>Compartir estadísticas</strong> arriba.</span>`;
        } else {
          msgEl.innerHTML = `<img src="assets/ui/check.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> Tu historial ya estaba al día con HoYoverse.<br><span style="font-size:0.8rem;color:#cbd5e1;">Se verificaron <strong>${importedWishes.length.toLocaleString()}</strong> tiradas y no hubo registros nuevos.<br>• Historial total conservado: <strong>${mergeResult.totalCount.toLocaleString()} tiradas</strong> (UID ${escapeHtml(activeUid)}).</span>`;
        }
      }

      setTimeout(() => { if (progressWrapper) progressWrapper.style.display = "none"; }, 1500);

      triggerDriveSyncStamp();
      renderWishesDashboard();
      if (typeof renderProfileManager === "function") renderProfileManager();
      maybeSubmitAnonymousWishStats(activeUid, state.rawWishes);
      return;
    }

    // CASO 2: Es una URL de autenticación de HoYoverse
    if (!rawInput.includes("authkey=")) {
      if (inputEl) {
        inputEl.setAttribute("aria-invalid", "true");
        inputEl.focus();
      }
      if (msgEl) {
        msgEl.style.color = "#f87171";
        msgEl.innerHTML = '<img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> El texto pegado no es un JSON ni un enlace válido con <code>authkey=</code>. Revisa los pasos arriba.';
      }
      return;
    }

    if (progressWrapper) progressWrapper.style.display = "block";
    if (progressFill) progressFill.style.width = "5%";
    if (progressText) progressText.textContent = "Iniciando conexión con HoYoverse...";

    if (msgEl) {
      msgEl.style.color = "#60a5fa";
      msgEl.innerHTML = '<img src="assets/ui/clock.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> Conectando con los servidores oficiales de HoYoverse...';
    }

    let parsedUrl;
    try {
      parsedUrl = new URL(rawInput);
    } catch (e) {
      throw new Error("El enlace pegado no tiene un formato de URL válido.");
    }

    const isCn = rawInput.includes("game_biz=hk4e_cn") || rawInput.includes("mihoyo.com");
    const apiHost = isCn ? "public-operation-hk4e.mihoyo.com" : "public-operation-hk4e-sg.hoyoverse.com";
    const baseApi = `https://${apiHost}/gacha_info/api/getGachaLog`;

    const banners = [
      { key: "301", name: "Personaje Promocional" },
      { key: "302", name: "Gachapón de Armas" },
      { key: "200", name: "Gachapón Permanente" },
      { key: "500", name: "Búsqueda de las Crónicas" }
    ];

    let downloadedWishes = [];
    let detectedUid = null;

    const host = window.location.hostname.toLowerCase();
    const isSameProxyOrigin =
      host === "spirifly.app" ||
      host === "www.spirifly.app" ||
      host === "spirifly.pages.dev" ||
      host.endsWith(".spirifly.pages.dev") ||
      host === "localhost" ||
      host === "127.0.0.1";
    const proxyEndpoint = isSameProxyOrigin
      ? "/api/corsproxy"
      : "https://spirifly.app/api/corsproxy";

    for (let b = 0; b < banners.length; b++) {
      const banner = banners[b];
      let page = 1;
      let lastEndId = "0";
      let countThisBanner = 0;

      while (true) {
        const percent = Math.min(95, Math.round(((b + (page > 1 ? 0.7 : 0.2)) / banners.length) * 100));
        if (progressFill) progressFill.style.width = `${percent}%`;
        if (progressText) {
          progressText.textContent = `Descargando ${banner.name}: pág. ${page} (${countThisBanner} tiradas encontradas)...`;
        }

        const params = new URLSearchParams(parsedUrl.search);
        params.set("gacha_type", banner.key);
        params.set("size", "20");
        params.set("page", String(page));
        params.set("end_id", lastEndId);
        params.set("lang", "es-es");

        const targetUrl = `${baseApi}?${params.toString()}`;

        let res;
        try {
          res = await fetch(proxyEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: targetUrl }) });
        } catch (proxyErr) {
          res = await fetch(targetUrl);
        }

        if (!res.ok) {
          throw new Error(`Error HTTP ${res.status} al conectar con HoYoverse.`);
        }

        const data = await res.json();
        if (data.retcode !== 0) {
          if (data.retcode === -100) {
            throw new Error("El enlace de autorización (authkey) es inválido o está incompleto. Cópialo completo desde https:// hasta el final.");
          }
          if (data.retcode === -101) {
            throw new Error("Tu enlace de autorización expiró (>24 h). Abre Genshin Impact → Deseos (F3) → Historial y genera uno nuevo.");
          }
          if (data.retcode === -110) {
            throw new Error("HoYoverse limitó temporalmente las consultas. Espera 20–30 segundos y vuelve a intentarlo.");
          }
          console.warn(`[HoYoverse API] Aviso en banner ${banner.key}:`, data.message);
          break;
        }

        const list = (data.data && data.data.list) ? data.data.list : [];
        if (list.length === 0) {
          break;
        }

        for (let i = 0; i < list.length; i++) {
          const item = list[i];
          downloadedWishes.push(item);
          countThisBanner++;
          if (!detectedUid && item.uid) detectedUid = item.uid;
        }

        lastEndId = list[list.length - 1].id;
        page++;

        await new Promise((r) => setTimeout(r, 220));
      }
    }

    if (downloadedWishes.length === 0) {
      throw new Error("No se encontraron tiradas en los últimos 6 meses en tu historial.");
    }

    const activeUid = detectedUid || state.activeWishUid || "default";
    const existingForUid = (typeof WishEngine !== "undefined" && activeUid && activeUid !== "default")
      ? ((await WishEngine.loadWishesFromStorage(activeUid)) || [])
      : [];
    state.activeWishUid = activeUid;
    if (typeof AccountManager !== "undefined" && activeUid !== "default") {
      AccountManager.setAccountUid(AccountManager.getActiveAccountId(), activeUid);
    }
    syncActiveAccountServerFromUid(activeUid);
    if (typeof WishEngine !== "undefined") {
      WishEngine.setActiveAccountUid(activeUid);
      WishEngine.saveProfile({
        uid: activeUid,
        name: "UID: " + activeUid,
        server: WishEngine.detectServerFromUid(activeUid),
        createdAt: new Date().toISOString()
      });
    }

    const normalizedWishes = downloadedWishes.map((w) => ({
      uid: String(w.uid || activeUid),
      gacha_type: String(w.gacha_type),
      item_id: String(w.item_id || ""),
      count: String(w.count || "1"),
      time: String(w.time || ""),
      name: String(w.name || "").trim(),
      lang: String(w.lang || "es-es"),
      item_type: String(w.item_type || ""),
      rank_type: String(w.rank_type || "3"),
      id: String(w.id || "")
    }));

    const isOnlySeed = existingForUid.length > 0 && existingForUid.every((w) => w.id && w.id.startsWith("seed_"));
    const mergeResult = isOnlySeed
      ? { mergedWishes: normalizedWishes, addedCount: normalizedWishes.length, duplicatesCount: 0, totalCount: normalizedWishes.length }
      : WishEngine.mergeWishesDetailed(existingForUid, normalizedWishes);

    state.rawWishes = mergeResult.mergedWishes;
    await WishEngine.saveWishesToStorage(activeUid, state.rawWishes);

    if (progressFill) progressFill.style.width = "100%";
    if (progressText) {
      progressText.textContent = mergeResult.addedCount > 0
        ? `¡Completado! +${mergeResult.addedCount.toLocaleString()} tiradas nuevas agregadas`
        : `¡Historial verificado! Sin tiradas nuevas`;
    }

    if (msgEl) {
      msgEl.style.color = "#4ade80";
      if (mergeResult.addedCount > 0) {
        msgEl.innerHTML = `<img src="assets/ui/check.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> ¡<strong>${mergeResult.addedCount.toLocaleString()}</strong> tiradas nuevas agregadas al historial!<br><span style="font-size:0.8rem;color:#cbd5e1;">• ${mergeResult.duplicatesCount.toLocaleString()} tiradas ya existían previamente y se mantuvieron sin duplicar.<br>• Total en tu cuenta: <strong>${mergeResult.totalCount.toLocaleString()} tiradas</strong> (UID ${escapeHtml(activeUid)}).<br>• ¿Listo para presumir tu suerte? Pulsa <strong>Compartir estadísticas</strong> arriba.</span>`;
      } else {
        msgEl.innerHTML = `<img src="assets/ui/check.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> Tu historial ya estaba al día con HoYoverse.<br><span style="font-size:0.8rem;color:#cbd5e1;">Se verificaron <strong>${downloadedWishes.length.toLocaleString()}</strong> tiradas y no hubo registros nuevos que duplicar.<br>• Historial total conservado: <strong>${mergeResult.totalCount.toLocaleString()} tiradas</strong> (UID ${escapeHtml(activeUid)}).</span>`;
      }
    }

    setTimeout(() => { if (progressWrapper) progressWrapper.style.display = "none"; }, 1500);

    triggerDriveSyncStamp();
    renderWishesDashboard();
    if (typeof renderProfileManager === "function") renderProfileManager();
    maybeSubmitAnonymousWishStats(activeUid, state.rawWishes);
  } catch (err) {
    console.error("Error en handleWishUrlImport:", err);
    if (progressWrapper) progressWrapper.style.display = "none";
    if (msgEl) {
      msgEl.style.color = "#f87171";
      const isFetchFail = err.message && err.message.toLowerCase().includes("failed to fetch");
      if (isFetchFail || window.location.protocol === "file:") {
        msgEl.innerHTML = `
          <div style="background:rgba(59, 130, 246, 0.12); border:1px solid rgba(59, 130, 246, 0.4); border-radius:8px; padding:0.85rem; margin-top:0.6rem; text-align:left;">
            <strong style="color:#93c5fd;font-size:0.9rem;display:flex;align-items:center;gap:0.4rem;">
              <img src="assets/ui/sparkle.svg" style="width:14px;height:14px;" alt="" /> ¡Descarga directa disponible con PowerShell!
            </strong>
            <p style="font-size:0.82rem;color:#cbd5e1;line-height:1.45;margin:0.35rem 0 0.5rem 0;">
              Por políticas de seguridad del navegador (CORS), las páginas web no pueden consultar directamente la API de HoYoverse.<br><br>
              <strong>Solución recomendada (1 clic):</strong> En PC ejecuta el comando de PowerShell del <strong>Paso 1</strong>, vuelve aquí y pulsa <strong>Pegar</strong> → <strong>Importar Deseos</strong>.
            </p>
          </div>
        `;
      } else {
        msgEl.textContent = "Error al importar tiradas: " + err.message;
      }
    }
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

/**
 * Borrado completo del historial de deseos de la cuenta activa
 */
async function handleClearWishes() {
  const activeUid = state.activeWishUid || (typeof WishEngine !== "undefined" ? WishEngine.getActiveAccountUid() : "default");
  const ok = await spDialogConfirm(
    `¿Deseas borrar todo el historial de deseos guardado para el UID ${activeUid}? Esta acción limpia tu historial local y, si tienes una cuenta vinculada, el borrado también se sincroniza con Google Drive.`,
    "Borrar historial de deseos",
    "Borrar historial",
    "Cancelar"
  );
  if (!ok) return;

  if (typeof WishEngine !== "undefined") {
    await WishEngine.clearWishesForTesting(activeUid);
  } else {
    localStorage.removeItem("teyvat_wishes_" + activeUid);
    localStorage.setItem("teyvat_wishes_cleared_" + activeUid, "true");
  }

  state.rawWishes = [];
  triggerDriveSyncStamp();
  cachedFullWishResults = null;
  state.wishTablePage = 1;

  await renderWishesDashboard();
  if (typeof renderProfileManager === "function") renderProfileManager();

  const msgEl = document.getElementById("importStatusMsg");
  if (msgEl) {
    msgEl.style.color = "#fbbf24";
    msgEl.innerHTML = `<img src="assets/ui/trash.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> Historial de deseos del UID ${escapeHtml(activeUid)} borrado correctamente.`;
  }

  const urlInput = document.getElementById("wishUrlInput");
  if (urlInput) urlInput.value = "";
}

/**
 * Procesamiento unificado de archivos (.xlsx, .xls, .json, .uigf, .csv)
 */
function handleFileUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  processWishFile(file);
}

function processWishFile(file) {
  const msgEl = document.getElementById("importStatusMsg");
  const progressWrapper = document.getElementById("importProgressWrapper");
  const progressFill = document.getElementById("importProgressFill");
  const progressText = document.getElementById("importProgressText");
  const fileInput = document.getElementById("jsonFileInput");
  const fileName = (file.name || "").toLowerCase();
  const isExcel = fileName.endsWith(".xlsx") || fileName.endsWith(".xls");
  const isCsv = fileName.endsWith(".csv");

  const setProgress = (pct, label) => {
    if (progressWrapper) progressWrapper.style.display = "block";
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressText && label) progressText.textContent = label;
  };
  const hideProgressAndResetInput = () => {
    if (progressWrapper) progressWrapper.style.display = "none";
    if (progressFill) progressFill.style.width = "0%";
    if (fileInput) fileInput.value = "";
  };

  setProgress(20, `Leyendo ${file.name || "archivo"}...`);
  if (msgEl) msgEl.textContent = "";

  const reader = new FileReader();

  reader.onerror = () => {
    if (msgEl) {
      msgEl.style.color = "#f87171";
      msgEl.textContent = "Error al leer el archivo seleccionado.";
    }
    hideProgressAndResetInput();
  };

  reader.onload = async (ev) => {
    try {
      setProgress(55, "Analizando tiradas del archivo...");
      if (typeof WishEngine === "undefined") {
        throw new Error("El motor de deseos (WishEngine) no está disponible.");
      }

      let importedWishes = [];
      if (isExcel) {
        if (typeof window !== "undefined" && !window.XLSX && typeof require === "undefined") {
          setProgress(40, "Cargando lector de Excel (.xlsx)...");
          await loadScriptOnce("xlsx.full.min.js");
        }
        importedWishes = WishEngine.importFromPaimonMoeXLSX(ev.target.result);
      } else if (isCsv) {
        importedWishes = WishEngine.importFromPaimonMoeCSV(ev.target.result);
      } else {
        // Formato JSON / UIGF
        importedWishes = WishEngine.importFromUniversalJSON(ev.target.result);
      }

      if (!importedWishes || importedWishes.length === 0) {
        throw new Error("No se encontraron tiradas válidas en el archivo seleccionado.");
      }

      setProgress(85, "Guardando y evitando duplicados...");
      let rawFileUid = importedWishes[0].uid;
      let fileUid = (rawFileUid && rawFileUid !== "Spirifly_User") ? String(rawFileUid) : (state.activeWishUid || "default");
      const existingForUid = (fileUid && fileUid !== "default") ? ((await WishEngine.loadWishesFromStorage(fileUid)) || []) : [];
      state.activeWishUid = fileUid;
      WishEngine.setActiveAccountUid(fileUid);
      if (typeof AccountManager !== "undefined" && fileUid !== "default") {
        AccountManager.setAccountUid(AccountManager.getActiveAccountId(), fileUid);
      }

      const isOnlySeed = existingForUid.length > 0 && existingForUid.every((w) => w.id && w.id.startsWith("seed_"));
      const mergeResult = isOnlySeed
        ? { mergedWishes: importedWishes, addedCount: importedWishes.length, duplicatesCount: 0, totalCount: importedWishes.length }
        : WishEngine.mergeWishesDetailed(existingForUid, importedWishes);

      state.rawWishes = mergeResult.mergedWishes;
      syncActiveAccountServerFromUid(fileUid);
      await WishEngine.saveWishesToStorage(fileUid, state.rawWishes);

      setProgress(100, "Importación completada.");
      if (msgEl) {
        msgEl.style.color = "#4ade80";
        if (mergeResult.addedCount > 0) {
          msgEl.innerHTML = `<img src="assets/ui/check.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> ¡<strong>${mergeResult.addedCount.toLocaleString()}</strong> tiradas nuevas importadas!<br><span style="font-size:0.8rem;color:#cbd5e1;">• ${mergeResult.duplicatesCount.toLocaleString()} tiradas ya existían y se mantuvieron sin duplicar.<br>• Total en tu cuenta: <strong>${mergeResult.totalCount.toLocaleString()} tiradas</strong>.<br>• Pulsa <strong>Compartir estadísticas</strong> para generar tu tarjeta PNG.</span>`;
        } else {
          msgEl.innerHTML = `<img src="assets/ui/check.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> Todas las tiradas del archivo (<strong>${importedWishes.length.toLocaleString()}</strong>) ya existían en tu historial.<br><span style="font-size:0.8rem;color:#cbd5e1;">No se generaron duplicados. Total conservado: <strong>${mergeResult.totalCount.toLocaleString()} tiradas</strong>.</span>`;
        }
      }

      triggerDriveSyncStamp();
      renderWishesDashboard();
      maybeSubmitAnonymousWishStats(fileUid, state.rawWishes);
    } catch (err) {
      console.error("Error al procesar archivo de deseos:", err);
      if (msgEl) {
        msgEl.style.color = "#f87171";
        msgEl.textContent = "Error al procesar archivo: " + err.message;
      }
    } finally {
      hideProgressAndResetInput();
    }
  };

  if (isExcel) {
    reader.readAsArrayBuffer(file);
  } else {
    reader.readAsText(file);
  }
}

/**
 * Procesa el texto / CSV pegado directamente en el cuadro de texto
 */
async function handlePasteCsvImport() {
  const area = document.getElementById("csvPasteInput");
  const msgEl = document.getElementById("importStatusMsg");
  const text = (area ? area.value : "").trim();

  if (!text) {
    if (msgEl) {
      msgEl.style.color = "#f87171";
      msgEl.innerHTML = '<img src="assets/ui/sparkle.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> Por favor pega el texto o CSV de tu historial en el cuadro de texto.';
    }
    return;
  }

  try {
    if (typeof WishEngine === "undefined") {
      throw new Error("El motor WishEngine no está cargado.");
    }

    const importedWishes = WishEngine.importFromPaimonMoeCSV(text);
    if (!importedWishes || importedWishes.length === 0) {
      throw new Error("No se detectaron columnas de deseos válidas (se requiere encabezado Type,Name,Time...).");
    }

    let rawCsvUid = importedWishes[0].uid;
    let fileUid = (rawCsvUid && rawCsvUid !== "Spirifly_User") ? String(rawCsvUid) : (state.activeWishUid || "default");
    const existingForUid = (fileUid && fileUid !== "default") ? ((await WishEngine.loadWishesFromStorage(fileUid)) || []) : [];
    state.activeWishUid = fileUid;
    WishEngine.setActiveAccountUid(fileUid);
    if (typeof AccountManager !== "undefined" && fileUid !== "default") {
      AccountManager.setAccountUid(AccountManager.getActiveAccountId(), fileUid);
    }

    const isOnlySeed = existingForUid.length > 0 && existingForUid.every((w) => w.id && w.id.startsWith("seed_"));
    const mergeResult = isOnlySeed
      ? { mergedWishes: importedWishes, addedCount: importedWishes.length, duplicatesCount: 0, totalCount: importedWishes.length }
      : WishEngine.mergeWishesDetailed(existingForUid, importedWishes);

    state.rawWishes = mergeResult.mergedWishes;
    syncActiveAccountServerFromUid(fileUid);
    await WishEngine.saveWishesToStorage(fileUid, state.rawWishes);

    if (msgEl) {
      msgEl.style.color = "#4ade80";
      if (mergeResult.addedCount > 0) {
        msgEl.innerHTML = `<img src="assets/ui/check.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> ¡<strong>${mergeResult.addedCount.toLocaleString()}</strong> tiradas nuevas integradas desde texto pegado!<br><span style="font-size:0.8rem;color:#cbd5e1;">• ${mergeResult.duplicatesCount.toLocaleString()} tiradas ya existían previamente y se mantuvieron sin duplicar.<br>• Total en tu cuenta: <strong>${mergeResult.totalCount.toLocaleString()} tiradas</strong>.</span>`;
      } else {
        msgEl.innerHTML = `<img src="assets/ui/check.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> Todas las tiradas pegadas (<strong>${importedWishes.length.toLocaleString()}</strong>) ya existían en tu historial.<br><span style="font-size:0.8rem;color:#cbd5e1;">No se duplicó ninguna tirada. Total conservado: <strong>${mergeResult.totalCount.toLocaleString()} tiradas</strong>.</span>`;
      }
    }

    if (area) area.value = "";
    triggerDriveSyncStamp();
    renderWishesDashboard();
    maybeSubmitAnonymousWishStats(fileUid, state.rawWishes);
  } catch (err) {
    console.error("Error al procesar texto CSV:", err);
    if (msgEl) {
      msgEl.style.color = "#f87171";
      msgEl.textContent = "Error al procesar texto copiado: " + err.message;
    }
  }
}

/**
 * Exportador oficial a estándar UIGF v4.0
 */
function handleExportUIGF() {
  if (typeof WishEngine === "undefined") return;

  const uigfData = WishEngine.exportToUIGF(state.rawWishes, state.activeWishUid, state.lang === "en" ? "en-us" : "es-es");
  const blob = new Blob([JSON.stringify(uigfData, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const timestamp = new Date().toISOString().substring(0, 10).replace(/-/g, "");
  a.href = url;
  a.download = `UIGF_Genshin_Wishes_${state.activeWishUid}_${timestamp}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function syncManualFormFields() {
  const rarityEl = document.getElementById("manualRarity");
  const bannerEl = document.getElementById("manualBanner");
  const typeEl = document.getElementById("manualItemType");
  const nameEl = document.getElementById("manualCharName");
  const pityGroup = document.getElementById("manualPityGroup");
  const pityEl = document.getElementById("manualCharPity");
  const condGroup = document.getElementById("manualCondGroup");
  const qtyGroup = document.getElementById("manualQtyGroup");

  const rarity = rarityEl ? rarityEl.value : "5";
  const banner = bannerEl ? bannerEl.value : "character";
  const is5 = rarity === "5";
  const is3 = rarity === "3";

  if (pityGroup) pityGroup.style.display = is5 ? "" : "none";
  if (condGroup) condGroup.style.display = (is5 && banner !== "standard") ? "" : "none";
  if (qtyGroup) qtyGroup.style.display = is5 ? "none" : "";

  if (pityEl) {
    pityEl.max = banner === "weapon" ? "80" : "90";
  }
  if (typeEl) {
    typeEl.value = (is3 || banner === "weapon") ? "Arma" : "Personaje";
  }
  if (nameEl) {
    if (rarity === "5") nameEl.placeholder = "Ej: Anastasya / Furina / Silverdawn";
    else if (rarity === "4") nameEl.placeholder = "Ej: Bennett / Layla / Espada de Favonius";
    else nameEl.placeholder = "Opcional (ej: Garrote del Debate)";
  }
}

/**
 * Registro Manual de deseos (5★, 4★ y 3★). Nunca se envía al aporte anónimo D1.
 */
async function handleAddManual5Star() {
  const bannerKey = document.getElementById("manualBanner").value;
  const rarityEl = document.getElementById("manualRarity");
  const typeEl = document.getElementById("manualItemType");
  const qtyEl = document.getElementById("manualQty");
  const nameEl = document.getElementById("manualCharName");
  const pityEl = document.getElementById("manualCharPity");
  const condEl = document.getElementById("manualWon5050");
  const msgEl = document.getElementById("importStatusMsg");

  const rarity = rarityEl ? rarityEl.value : "5";
  let name = nameEl ? nameEl.value.trim() : "";
  const itemType = typeEl ? typeEl.value : (rarity === "3" || bannerKey === "weapon" ? "Arma" : "Personaje");

  if (!name && rarity !== "3") {
    if (msgEl) {
      msgEl.style.color = "#f87171";
      msgEl.textContent = `Ingresa el nombre del deseo ${rarity}★ antes de añadirlo.`;
    }
    if (nameEl) nameEl.focus();
    return;
  }
  if (!name && rarity === "3") {
    name = "Deseo 3★";
  }

  const gachaTypeMap = { character: "301", weapon: "302", standard: "200", chronicled: "500" };
  const gachaType = gachaTypeMap[bannerKey] || "301";
  const activeUid = state.activeWishUid || "default";
  const activeServerKey = resolveActiveServerKey();
  const baseMs = Date.now();
  const formatWishTime = (ms) => {
    if (typeof WishEngine !== "undefined" && typeof WishEngine.formatServerTimestamp === "function") {
      return WishEngine.formatServerTimestamp(ms, activeServerKey);
    }
    return new Date(ms).toISOString().replace("T", " ").substring(0, 19);
  };
  const newWishes = [];

  if (rarity === "5") {
    const hardPity = bannerKey === "weapon" ? 80 : 90;
    const rawTarget = pityEl ? pityEl.value.trim() : "";
    let currentBannerPity = 0;
    if (typeof WishEngine !== "undefined" && Array.isArray(state.rawWishes)) {
      const full = WishEngine.processFullHistory(state.rawWishes);
      if (full[bannerKey] && full[bannerKey].stats) {
        currentBannerPity = Number(full[bannerKey].stats.currentPity5 || 0);
      }
    }

    let fillersNeeded = 0;
    if (rawTarget !== "") {
      const targetPity = Math.max(1, Math.min(hardPity, parseInt(rawTarget, 10) || 1));
      if (targetPity > currentBannerPity + 1) {
        fillersNeeded = targetPity - 1 - currentBannerPity;
      }
    }

    for (let i = 0; i < fillersNeeded; i++) {
      newWishes.push({
        id: `manual_${baseMs}_f${i}`,
        uid: activeUid,
        gacha_type: gachaType,
        item_id: "",
        count: "1",
        time: formatWishTime(baseMs + i * 1000),
        name: "Deseo 3★ (manual)",
        lang: "es-es",
        item_type: "Arma",
        rank_type: "3"
      });
    }

    const condition = condEl ? condEl.value : "won";
    const isPromoBanner = bannerKey !== "standard";
    const isRadiance = isPromoBanner && condition === "radiance";
    const isGuar = isPromoBanner && condition === "guaranteed";
    const resolvedType = (typeof WishEngine !== "undefined" && WishEngine.STANDARD_5STAR_WEAPONS.has(name)) ? "Arma" : itemType;

    newWishes.push({
      id: `manual_${baseMs}_5s`,
      uid: activeUid,
      gacha_type: gachaType,
      item_id: "",
      count: "1",
      time: formatWishTime(baseMs + fillersNeeded * 1000),
      name: name,
      lang: "es-es",
      item_type: resolvedType,
      rank_type: "5",
      manualCondition: condition,
      isCapturingRadiance: isRadiance,
      isGuaranteed: isGuar
    });
  } else {
    const qty = Math.max(1, Math.min(90, parseInt((qtyEl && qtyEl.value) || "1", 10) || 1));
    for (let i = 0; i < qty; i++) {
      newWishes.push({
        id: `manual_${baseMs}_${rarity}s_${i}`,
        uid: activeUid,
        gacha_type: gachaType,
        item_id: "",
        count: "1",
        time: formatWishTime(baseMs + i * 1000),
        name: name,
        lang: "es-es",
        item_type: itemType,
        rank_type: rarity
      });
    }
  }

  if (typeof WishEngine !== "undefined") {
    state.rawWishes = WishEngine.mergeWishes(state.rawWishes, newWishes);
    await WishEngine.saveWishesToStorage(activeUid, state.rawWishes);
  }

  if (nameEl) nameEl.value = "";
  if (qtyEl) qtyEl.value = "1";
  if (pityEl) pityEl.value = "";

  if (msgEl) {
    msgEl.style.color = "#4ade80";
    if (rarity === "5") {
      const fillers = newWishes.length - 1;
      msgEl.textContent = fillers > 0
        ? `¡5★ "${name}" añadido al historial (+${fillers} tiradas 3★ previas para alcanzar el pity indicado)!`
        : `¡5★ "${name}" añadido al historial sobre tu pity actual!`;
    } else {
      msgEl.textContent = `¡${newWishes.length} tirada(s) ${rarity}★ ("${name}") añadida(s) al historial!`;
    }
  }

  triggerDriveSyncStamp();
  renderWishesDashboard();
}

/* =====================================================================
   PLANIFICADOR DE FARMEO & GASTO DE RESINA (RÉPLICA EXACTA DE SEELIE.ME)
   ===================================================================== */
let farmingEventsInitialized = false;

function initFarmingEventsOnce() {
  if (farmingEventsInitialized) return;
  farmingEventsInitialized = true;

  if (state.currentResin === undefined) {
    const rData = loadActiveAccountResin();
    const savedResin = rData.val;
    const savedTime = rData.updated;
    if (savedTime > 0 && savedResin < 200) {
      const elapsedMs = Math.max(0, Date.now() - savedTime);
      const generated = Math.floor(elapsedMs / (8 * 60 * 1000));
      if (generated > 0) {
        state.currentResin = Math.min(200, savedResin + generated);
        // Derive regeneration without changing the persisted timer origin.
      } else {
        state.currentResin = savedResin;
      }
    } else {
      state.currentResin = savedResin;

    }
  }
  if (state.farmingCostTab === undefined) {
    state.farmingCostTab = "all";
  }
  if (state.farmingCharFilter === undefined) {
    state.farmingCharFilter = "all";
  }
  if (state.farmingCollapsible === undefined) {
    state.farmingCollapsible = { none: true, resin20: true, resin40: true, resin60: true };
  }

  // 1. Botones de Ajuste Rápido de Resina: [-60] [-40] [-30] [-20] [-1] [+1] [+10] [+60]
  document.querySelectorAll(".seelie-btn-resin-adjust").forEach((btn) => {
    btn.addEventListener("click", () => {
      const delta = parseInt(btn.dataset.resinDelta, 10) || 0;
      state.currentResin = Math.max(0, Math.min(200, (state.currentResin ?? 200) + delta));
      saveActiveAccountResin(state.currentResin, Date.now());
      triggerDriveSyncStamp();
      updateResinWidgetUI();
    });
  });

  // 2. Botón de Resina Concentrada
  const btnCond = document.getElementById("btnSeelieCondensedResin");
  if (btnCond) {
    btnCond.addEventListener("click", async () => {
      const cur = state.currentResin ?? 200;
      if (cur >= 60) {
        state.currentResin = Math.max(0, cur - 60);
        saveActiveAccountResin(state.currentResin, Date.now());
        triggerDriveSyncStamp();
        updateResinWidgetUI();
      } else {
        const add60 = await spDialogConfirm(
          `Tienes ${cur} de Resina (se requieren 60 para concentrar).\n\n¿Deseas consumir 1 Resina Frágil para restaurar +60?`,
          "Resina insuficiente",
          "Usar +60 Resina",
          "Cancelar"
        );
        if (add60) {
          state.currentResin = Math.min(200, cur + 60);
          saveActiveAccountResin(state.currentResin, Date.now());
          triggerDriveSyncStamp();
          updateResinWidgetUI();
        }
      }
    });
  }

  // 3. Botón de Configuración de Resina
  const btnSettings = document.getElementById("btnSeelieResinSettings");
  if (btnSettings) {
    btnSettings.addEventListener("click", async () => {
      const input = await spDialogPrompt(
        "Ingresa tu cantidad actual de Resina Original (0 a 200):",
        String(state.currentResin ?? 200),
        { title: "Configurar Resina Original", inputMode: "numeric", placeholder: "0 - 200" }
      );
      if (input !== null) {
        const val = parseInt(input.trim(), 10);
        if (!isNaN(val)) {
          state.currentResin = Math.max(0, Math.min(200, val));
          saveActiveAccountResin(state.currentResin, Date.now());
          triggerDriveSyncStamp();
          updateResinWidgetUI();
        }
      }
    });
  }

  // 4. Barra de Pestañas de Coste Seelie.me
  const costTabs = document.getElementById("seelieCostTabs");
  if (costTabs) {
    costTabs.querySelectorAll(".seelie-cost-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.farmingCostTab = btn.dataset.seelieTab || "all";
        costTabs.querySelectorAll(".seelie-cost-tab").forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle("active", isAct);
          b.setAttribute("aria-selected", isAct ? "true" : "false");
        });
        applyFarmingTabVisibility();
      });
    });
  }

  // 5. Filtros de coste en la vista Schedule (Calendario)
  const resinFilters = document.getElementById("resinCostFilterButtons");
  if (resinFilters) {
    resinFilters.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.farmingResinFilter = btn.dataset.resinFilter || "all";
        resinFilters.querySelectorAll(".chip-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderFarmingWeeklyDomains();
      });
    });
  }

  // 6. Barra de Selección de Días de Farmeo (Lunes a Domingo / Hoy / Todos)
  const dayPills = document.getElementById("seelieDayPills");
  if (dayPills) {
    dayPills.querySelectorAll(".seelie-day-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.farmingDayFilter = btn.dataset.dayFilter || "today";
        dayPills.querySelectorAll(".seelie-day-pill").forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle("active", isAct);
          b.setAttribute("aria-pressed", isAct ? "true" : "false");
        });
        renderFarming();
      });
    });
  }

  // 7. Tarjeta PNG compartible del Plan de Farmeo
  const farmShareCardBtn = document.getElementById("btnFarmingShareCard");
  if (farmShareCardBtn) {
    farmShareCardBtn.addEventListener("click", () => {
      if (typeof SpiriflyShareCards === "undefined" || typeof FarmingEngine === "undefined") return;
      const selectedChar = state.farmingCharFilter || "all";
      const farmingData = FarmingEngine.getSeelieFarmingData(selectedChar);
      const activePill = document.querySelector("#seelieDayPills .seelie-day-pill.active");
      const dayLabel = activePill ? activePill.textContent.replace(/\s+/g, " ").trim() : "";
      const origin = (window.location && window.location.origin) ? window.location.origin : "https://spirifly.app";
      const shareUrl = selectedChar !== "all"
        ? `${origin}/?plan=${encodeURIComponent(selectedChar)}#planner`
        : `${origin}/#farming`;
      SpiriflyShareCards.openFarmingCard(
        farmingData,
        {
          currentResin: state.currentResin !== undefined ? state.currentResin : 200,
          selectedChar,
          dayLabel,
          shareUrl
        },
        state.lang
      );
    });
  }
}

function updateResinWidgetUI() {
  const elVal = document.getElementById("seelieCurResinVal");
  const elStatus = document.getElementById("seelieResinStatusText");
  const curKpi = document.getElementById("seelieCurResinKpi");
  const condKpi = document.getElementById("seelieCurCondKpi");

  // Si hay resina menor a 200 y tiempo guardado, computar avance en tiempo real
  const rData = loadActiveAccountResin();
  const savedTime = rData.updated;
  let cur = rData.val;
  let remainingMsToNext = 8 * 60 * 1000;

  if (savedTime > 0 && cur < 200) {
    const elapsedMs = Math.max(0, Date.now() - savedTime);
    const generated = Math.floor(elapsedMs / (8 * 60 * 1000));
    const remainderMs = elapsedMs % (8 * 60 * 1000);
    remainingMsToNext = (8 * 60 * 1000) - remainderMs;

    if (generated > 0) {
      cur = Math.min(200, cur + generated);
      state.currentResin = cur;
      // Keep the persisted origin unchanged until the user edits resin.
    }
  }

  const t = (typeof I18N !== "undefined" && (I18N[state.lang] || I18N.es)) || {};
  const tf = t.farming || {};

  if (elVal) elVal.textContent = cur;
  if (curKpi) curKpi.textContent = cur;
  if (condKpi) condKpi.textContent = Math.min(5, Math.floor(cur / 60));

  const elProgressBar = document.getElementById("seelieResinProgressBar");
  if (elProgressBar) {
    const pct = Math.max(0, Math.min(100, (cur / 200) * 100));
    elProgressBar.style.width = `${pct}%`;
    if (cur >= 200) {
      elProgressBar.style.background = "linear-gradient(90deg, #3b82f6, #fbbf24 75%, #ef4444 100%)";
    } else {
      elProgressBar.style.background = "linear-gradient(90deg, #3b82f6, #60a5fa 60%, #fbbf24 100%)";
    }
  }

  if (elStatus) {
    if (cur >= 200) {
      elStatus.innerHTML = `<span>${escapeHtml(tf.maxResinReached || "Límite máx. de Resina original alcanzado")}</span>`;
      elStatus.style.color = "#94a3b8";
    } else {
      const deficit = 200 - cur;
      // El primer punto recupera en remainingMsToNext, los (deficit - 1) restantes en 8 minutos cada uno
      const totalRemainingMs = remainingMsToNext + ((deficit - 1) * 8 * 60 * 1000);
      const totalMinutes = Math.ceil(totalRemainingMs / 60000);
      const hours = Math.floor(totalMinutes / 60);
      const mins = totalMinutes % 60;
      const targetTime = new Date(Date.now() + totalRemainingMs);
      const timeStr = targetTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      elStatus.innerHTML = `${escapeHtml(tf.recoversIn || "Completamente recuperada en")} <strong style="color:#60a5fa;margin:0 3px;">${hours}h ${mins}m</strong> (${timeStr})`;
      elStatus.style.color = "#cbd5e1";
    }
  }
}

function renderFarming() {
  initFarmingEventsOnce();
  updateResinWidgetUI();

  if (typeof FarmingEngine === "undefined") {
    console.warn("[Farming] FarmingEngine no está cargado.");
    return;
  }

  const t = (typeof I18N !== "undefined" && (I18N[state.lang] || I18N.es)) || {};
  const tf = t.farming || {};

  // 1. Detectar día actual de la semana
  const dayNames = Array.isArray(tf.days) && tf.days.length === 7
    ? tf.days
    : ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const currentDayIdx = getActiveServerDay();
  const currentDayName = dayNames[currentDayIdx];

  const elTodayName = document.getElementById("seelieTodayName");
  const elBtnTodayLabel = document.getElementById("btnTodayLabel");
  if (elTodayName) elTodayName.textContent = currentDayName;
  if (elBtnTodayLabel) elBtnTodayLabel.textContent = currentDayName;

  state.farmingDayFilter = state.farmingDayFilter || "today";

  // Determinar el día objetivo de filtrado
  let activeFilterDay = null;
  if (state.farmingDayFilter === "today") {
    activeFilterDay = currentDayIdx;
  } else if (state.farmingDayFilter === "all") {
    activeFilterDay = null; // Ver todos los días
  } else {
    activeFilterDay = parseInt(state.farmingDayFilter, 10);
  }

  // Refrescar selector de días activo
  const dayPills = document.getElementById("seelieDayPills");
  if (dayPills) {
    dayPills.querySelectorAll(".seelie-day-pill").forEach((btn) => {
      const isAct = btn.dataset.dayFilter === state.farmingDayFilter;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-pressed", isAct ? "true" : "false");
    });
  }

  const data = FarmingEngine.getSeelieFarmingData(state.farmingCharFilter || "all");

  // 2. Actualizar panel KPI de Resina Original y Concentrada
  const tp = t.planner || {};
  const resinWord = { es: "Resina", en: "Resin", pt: "Resina", ja: "樹脂", ko: "레진" }[state.lang] || "Resina";
  const totalResinWord = { es: "Resina Total", en: "Total Resin", pt: "Resina Total", ja: "合計樹脂", ko: "총 레진" }[state.lang] || "Resina Total";
  const craftCondWord = {
    es: "Concentradas fabricables",
    en: "Craftable Condensed",
    pt: " Condensadas fabricáveis",
    ja: "濃縮樹脂作成可能",
    ko: "농축 레진 합성 가능"
  }[state.lang] || "Concentradas fabricables";
  const condWord = tp.condensedWord || "Concentradas";

  const pillCurResin = document.querySelector("#seelieResinCalcBox .kpi-resin");
  if (pillCurResin) {
    const curVal = state.currentResin !== undefined ? state.currentResin : 200;
    pillCurResin.innerHTML = `<img src="assets/ui/resin.png" class="kpi-icon" alt="Resina" /> <strong id="seelieCurResinKpi">${curVal}</strong> ${escapeHtml(resinWord)}`;
  }
  const pillCurCond = document.querySelector("#seelieResinCalcBox .kpi-cond");
  if (pillCurCond) {
    const curVal = state.currentResin !== undefined ? state.currentResin : 200;
    pillCurCond.innerHTML = `<img src="assets/ui/condensed_resin.png" class="kpi-icon" alt="Concentrada" /> <strong id="seelieCurCondKpi">${Math.min(5, Math.floor(curVal / 60))}</strong> ${escapeHtml(craftCondWord)}`;
  }
  const pillPlanResin = document.querySelector("#seelieResinCalcBox .kpi-resin-plan");
  if (pillPlanResin) {
    pillPlanResin.innerHTML = `<img src="assets/ui/resin.png" class="kpi-icon" alt="Resina Requerida" /> <strong id="seeliePlanResinKpi">${data.totals.totalResin.toLocaleString()}</strong> ${escapeHtml(totalResinWord)}`;
  }
  const pillPlanCond = document.querySelector("#seelieResinCalcBox .kpi-cond-plan");
  if (pillPlanCond) {
    pillPlanCond.innerHTML = `<img src="assets/ui/condensed_resin.png" class="kpi-icon" alt="Concentrada Requerida" /> <strong id="seeliePlanCondKpi">${data.totals.condResin.toLocaleString()}</strong> ${escapeHtml(condWord)}`;
  }
  const elPlanDaysKpi = document.getElementById("seeliePlanDaysKpi");
  if (elPlanDaysKpi) elPlanDaysKpi.textContent = `${data.totals.days} ${tf.daysWord || "días"}`;

  // 3. Fila horizontal de avatares de personajes/armas activos
  renderFarmingCharAvatarBar(data.activeCharList);

  // 4. Renderizar las secciones colapsables Seelie (Ninguno, 20, 40, 60) con filtrado de día
  renderSeelieFarmingSections(data.sections, activeFilterDay, currentDayIdx);

  // 5. Renderizar vista de Calendario
  renderFarmingWeeklyTabs();
  renderFarmingWeeklyDomains();

  // 6. Aplicar visibilidad de la pestaña activa (Toda, 0, 20, 40, 60, schedule)
  applyFarmingTabVisibility();
}

function renderFarmingCharAvatarBar(activeCharList) {
  const pauseLabels = {
    es: ["Clic derecho para pausar el farmeo", "Pausado: clic derecho para reactivar"],
    en: ["Right-click to pause farming", "Paused: right-click to resume"],
    pt: ["Clique direito para pausar o farm", "Pausado: clique direito para reativar"],
    ja: ["右クリックで周回を一時停止", "一時停止中: 右クリックで再開"],
    ko: ["우클릭으로 파밍 일시 중지", "일시 중지됨: 우클릭으로 재개"]
  };
  const pauseHint = pauseLabels[state.lang] || pauseLabels.es;
  const container = document.getElementById("seelieCharAvatarBar");
  if (!container) return;

  const t = (typeof I18N !== "undefined" && (I18N[state.lang] || I18N.es)) || {};
  const tf = t.farming || {};
  const currentFilter = state.farmingCharFilter || "all";
  const isAll = (currentFilter === "all");
  const hasPlans = Array.isArray(activeCharList) && activeCharList.length > 0;

  let html = hasPlans ? `
    <button type="button" class="seelie-avatar-all-chip ${isAll ? "active" : ""}" id="btnFarmingCharAll" title="Ver farmeo de todos los personajes y armas">
      <img src="assets/ui/sparkle.svg" style="width:15px;height:15px;display:block;margin:0 auto 2px auto;" alt="Todos" />
      <span style="font-size:0.75rem;letter-spacing:0;line-height:1;">${escapeHtml(tf.allBtn || "TODOS")}</span>
    </button>
  ` : "";

  (activeCharList || []).forEach((ch) => {
    const isSelected = (currentFilter === ch.key);
    const fallback = ch.isWeapon ? "assets/weapon_types/sword.png" : "assets/elements/pyro.png";
    html += `
      <div class="seelie-avatar-chip ${isSelected ? "active" : ""} ${ch.active === false ? "farming-paused" : ""}" data-avatar-key="${escapeHtml(ch.key)}" title="${escapeHtml(ch.name)} · ${escapeHtml(pauseHint[ch.active === false ? 1 : 0])}">
        <img src="${ch.icon || fallback}" alt="${escapeHtml(ch.name)}" loading="lazy" decoding="async" onerror="this.src='${fallback}'" />
      </div>
    `;
  });

  container.innerHTML = html;

  const btnAll = document.getElementById("btnFarmingCharAll");
  if (btnAll) {
    btnAll.addEventListener("click", () => {
      state.farmingCharFilter = "all";
      renderFarming();
    });
  }

  container.querySelectorAll("[data-avatar-key]").forEach((chip) => {
    chip.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      const key = chip.dataset.avatarKey;
      const plans = (state.activePlans || []).filter((p) => (p.key || p.name) === key);
      const active = !plans.some((p) => p.active !== false);
      plans.forEach((p) => { p.active = active; });
      if (!active && state.farmingCharFilter === key) state.farmingCharFilter = "all";
      savePlansToStorage();
    });
    chip.addEventListener("click", () => {
      const k = chip.dataset.avatarKey;
      state.farmingCharFilter = (state.farmingCharFilter === k) ? "all" : k;
      renderFarming();
    });
  });
}

const QUICK_INV_I18N = {
  es: {
    hintBar: "Consejo: haz clic en cualquier icono de material o en la Mora para actualizar tu inventario al instante sin salir de Farmeo.",
    emptyNoPlanTitle: "Todavía no tienes personajes ni armas en tu plan",
    emptyNoPlanDesc: "Agrega al menos un personaje o arma en tu planificador para ver aquí exactamente qué dominios, jefes y materiales te faltan farmear hoy.",
    emptyAddChar: "+ Elegir mi primer personaje",
    emptyViewSchedule: "Ver Calendario de Dominios",
    modalTitle: "Actualizar Inventario",
    modalSubtitleFallback: "Edita tu cantidad actual; Farmeo se recalcula al instante",
    btnOpenFull: "Abrir en Inventario",
    btnDone: "Listo",
    ownedLbl: "Tienes",
    reqLbl: "Meta",
    missLbl: "Faltan",
    okBadge: "✓ Meta cubierta",
    craftOkBadge: (n) => `✓ Cubierto con síntesis (+${n})`,
    withSynthProj: (total, req, add) => (req > 0 ? `Si sintetizas: ${total} / ${req} (+${add})` : `Si sintetizas: ${total} (+${add})`),
    craftOkSurplus: (total, req, add, over) => (over > 0 ? `✓ Si sintetizas: ${total} / ${req} (+${add} · sobran +${over})` : `✓ Si sintetizas: ${total} / ${req} (+${add})`),
    surplusToNext: (n) => `Sobrante → +${n} al superior`,
    expSummaryTitle: "Equivalencia total de EXP (4 Rojos = 1 Morado · 20 Verdes = 1 Morado)",
    oreSummaryTitle: "Equivalencia total de EXP de Arma (5 Finos = 1 Místico · 25 Normales = 1 Místico)",
    expTotalEquiv: (total, req) => (req > 0 ? `Total equivalente: ${total} / ${req}` : `Total equivalente: ${total}`),
    expCoveredBadge: (over) => (over > 0 ? `✓ Meta de EXP cubierta (sobran +${over})` : "✓ Meta de EXP cubierta"),
    expMissBadge: (n) => `Faltan: ${n}`,
    expRowEquivTop: (total, req, add) => (req > 0 ? `Con menores: ${total} / ${req} (+${add} equiv.)` : `Con menores: ${total} (+${add} equiv.)`),
    expRowAsTop: (n) => `= ${n} morados equiv.`,
    expRowAsMid: (n) => `= ${n} rojos equiv.`,
    oreRowAsTop: (n) => `= ${n} místicos equiv.`,
    oreRowAsMid: (n) => `= ${n} finos equiv.`,
    equivUnitNote: (n) => ` (+${n} equiv.)`,
    synthBtn: (n) => `Sintetizar +${n} (3:1)`,
    tapToEdit: "Clic para editar inventario"
  },
  en: {
    hintBar: "Tip: click any material icon or Mora counter to update your inventory right away without leaving Farming.",
    emptyNoPlanTitle: "You have no characters or weapons in your plan yet",
    emptyNoPlanDesc: "Add at least one character or weapon to see exactly which domains, bosses and materials you need to farm today.",
    emptyAddChar: "+ Choose my first character",
    emptyViewSchedule: "View Domain Schedule",
    modalTitle: "Update Inventory",
    modalSubtitleFallback: "Edit what you own; Farming recalculates immediately",
    btnOpenFull: "Open in Inventory",
    btnDone: "Done",
    ownedLbl: "Owned",
    reqLbl: "Goal",
    missLbl: "Missing",
    okBadge: "✓ Goal met",
    craftOkBadge: (n) => `✓ Covered via crafting (+${n})`,
    withSynthProj: (total, req, add) => (req > 0 ? `If crafted: ${total} / ${req} (+${add})` : `If crafted: ${total} (+${add})`),
    craftOkSurplus: (total, req, add, over) => (over > 0 ? `✓ If crafted: ${total} / ${req} (+${add} · +${over} extra)` : `✓ If crafted: ${total} / ${req} (+${add})`),
    surplusToNext: (n) => `Surplus → +${n} to next tier`,
    expSummaryTitle: "Combined EXP Equivalent (4 Blue = 1 Purple · 20 Green = 1 Purple)",
    oreSummaryTitle: "Combined Weapon EXP (5 Fine = 1 Mystic · 25 Normal = 1 Mystic)",
    expTotalEquiv: (total, req) => (req > 0 ? `Equivalent total: ${total} / ${req}` : `Equivalent total: ${total}`),
    expCoveredBadge: (over) => (over > 0 ? `✓ EXP goal met (+${over} extra)` : "✓ EXP goal met"),
    expMissBadge: (n) => `Missing: ${n}`,
    expRowEquivTop: (total, req, add) => (req > 0 ? `With lower tiers: ${total} / ${req} (+${add} equiv.)` : `With lower tiers: ${total} (+${add} equiv.)`),
    expRowAsTop: (n) => `= ${n} purple equiv.`,
    expRowAsMid: (n) => `= ${n} blue equiv.`,
    oreRowAsTop: (n) => `= ${n} mystic equiv.`,
    oreRowAsMid: (n) => `= ${n} fine equiv.`,
    equivUnitNote: (n) => ` (+${n} equiv.)`,
    synthBtn: (n) => `Craft +${n} (3:1)`,
    tapToEdit: "Click to edit inventory"
  },
  pt: {
    hintBar: "Dica: clique em qualquer ícone de material ou na Mora para atualizar seu inventário na hora sem sair do Farm.",
    emptyNoPlanTitle: "Você ainda não tem personagens ou armas no seu plano",
    emptyNoPlanDesc: "Adicione pelo menos um personagem ou arma para ver exatamente quais domínios, chefes e materiais faltam farmar hoje.",
    emptyAddChar: "+ Escolher meu primeiro personagem",
    emptyViewSchedule: "Ver Calendário de Domínios",
    modalTitle: "Atualizar Inventário",
    modalSubtitleFallback: "Edite a quantidade atual; o Farm recalcula na hora",
    btnOpenFull: "Abrir no Inventário",
    btnDone: "Pronto",
    ownedLbl: "Você tem",
    reqLbl: "Meta",
    missLbl: "Faltam",
    okBadge: "✓ Meta concluída",
    craftOkBadge: (n) => `✓ Coberto com síntese (+${n})`,
    withSynthProj: (total, req, add) => (req > 0 ? `Se sintetizar: ${total} / ${req} (+${add})` : `Se sintetizar: ${total} (+${add})`),
    craftOkSurplus: (total, req, add, over) => (over > 0 ? `✓ Se sintetizar: ${total} / ${req} (+${add} · sobram +${over})` : `✓ Se sintetizar: ${total} / ${req} (+${add})`),
    surplusToNext: (n) => `Sobra → +${n} ao superior`,
    expSummaryTitle: "Equivalência total de EXP (4 Azuis = 1 Roxo · 20 Verdes = 1 Roxo)",
    oreSummaryTitle: "Equivalência de EXP de Arma (5 Finos = 1 Místico · 25 Normais = 1 Místico)",
    expTotalEquiv: (total, req) => (req > 0 ? `Total equivalente: ${total} / ${req}` : `Total equivalente: ${total}`),
    expCoveredBadge: (over) => (over > 0 ? `✓ Meta de EXP coberta (+${over} extra)` : "✓ Meta de EXP coberta"),
    expMissBadge: (n) => `Faltam: ${n}`,
    expRowEquivTop: (total, req, add) => (req > 0 ? `Com menores: ${total} / ${req} (+${add} equiv.)` : `Com menores: ${total} (+${add} equiv.)`),
    expRowAsTop: (n) => `= ${n} roxos equiv.`,
    expRowAsMid: (n) => `= ${n} azuis equiv.`,
    oreRowAsTop: (n) => `= ${n} místicos equiv.`,
    oreRowAsMid: (n) => `= ${n} finos equiv.`,
    equivUnitNote: (n) => ` (+${n} equiv.)`,
    synthBtn: (n) => `Sintetizar +${n} (3:1)`,
    tapToEdit: "Clique para editar inventário"
  },
  ja: {
    hintBar: "ヒント：素材アイコンやモラをクリックすると、周回画面のまま所持数を即座に更新できます。",
    emptyNoPlanTitle: "育成計画にキャラや武器がまだ登録されていません",
    emptyNoPlanDesc: "キャラや武器を1つ以上追加すると、今日周回すべき秘境やボス、不足素材がここに表示されます。",
    emptyAddChar: "+ 最初のキャラを選ぶ",
    emptyViewSchedule: "週間スケジュールを見る",
    modalTitle: "所持素材を更新",
    modalSubtitleFallback: "所持数を編集すると周回予定が即座に再計算されます",
    btnOpenFull: "所持素材タブで開く",
    btnDone: "完了",
    ownedLbl: "所持",
    reqLbl: "必要",
    missLbl: "不足",
    okBadge: "✓ 目標達成",
    craftOkBadge: (n) => `✓ 合成で達成 (+${n})`,
    withSynthProj: (total, req, add) => (req > 0 ? `合成後: ${total} / ${req} (+${add})` : `合成後: ${total} (+${add})`),
    craftOkSurplus: (total, req, add, over) => (over > 0 ? `✓ 合成後: ${total} / ${req} (+${add} · 余剰 +${over})` : `✓ 合成後: ${total} / ${req} (+${add})`),
    surplusToNext: (n) => `余剰 → 上位 +${n}`,
    expSummaryTitle: "経験値本の合計換算 (青4 = 紫1 · 緑20 = 紫1)",
    oreSummaryTitle: "武器鉱石の合計換算 (良5 = 仕上げ用1 · 鍛造25 = 仕上げ用1)",
    expTotalEquiv: (total, req) => (req > 0 ? `合計換算: ${total} / ${req}` : `合計換算: ${total}`),
    expCoveredBadge: (over) => (over > 0 ? `✓ EXP達成 (余剰 +${over})` : "✓ EXP達成"),
    expMissBadge: (n) => `不足: ${n}`,
    expRowEquivTop: (total, req, add) => (req > 0 ? `下位含む: ${total} / ${req} (+${add}換算)` : `下位含む: ${total} (+${add}換算)`),
    expRowAsTop: (n) => `= 紫 ${n} 相当`,
    expRowAsMid: (n) => `= 青 ${n} 相当`,
    oreRowAsTop: (n) => `= 仕上げ用 ${n} 相当`,
    oreRowAsMid: (n) => `= 良鉱 ${n} 相当`,
    equivUnitNote: (n) => ` (+${n}換算)`,
    synthBtn: (n) => `合成 +${n} (3:1)`,
    tapToEdit: "クリックして所持数を編集"
  },
  ko: {
    hintBar: "팁: 재료 아이콘이나 모라를 클릭하면 파밍 탭에서 나가지 않고도 보유 수량을 바로 수정할 수 있습니다.",
    emptyNoPlanTitle: "아직 계획에 등록된 캐릭터나 무기가 없습니다",
    emptyNoPlanDesc: "캐릭터나 무기를 하나 이상 추가하면 오늘 돌 비경과 부족한 재료를 바로 확인할 수 있습니다.",
    emptyAddChar: "+ 첫 캐릭터 선택하기",
    emptyViewSchedule: "요일별 비경 일정 보기",
    modalTitle: "보유 재료 수정",
    modalSubtitleFallback: "수량을 수정하면 파밍 계산이 즉시 반영됩니다",
    btnOpenFull: "보유 재료에서 열기",
    btnDone: "완료",
    ownedLbl: "보유",
    reqLbl: "목표",
    missLbl: "부족",
    okBadge: "✓ 목표 달성",
    craftOkBadge: (n) => `✓ 합성으로 충족 (+${n})`,
    withSynthProj: (total, req, add) => (req > 0 ? `합성 시: ${total} / ${req} (+${add})` : `합성 시: ${total} (+${add})`),
    craftOkSurplus: (total, req, add, over) => (over > 0 ? `✓ 합성 시: ${total} / ${req} (+${add} · 여유 +${over})` : `✓ 합성 시: ${total} / ${req} (+${add})`),
    surplusToNext: (n) => `여분 → 상위 +${n}`,
    expSummaryTitle: "경험치 책 환산 합계 (파랑 4 = 보라 1 · 초록 20 = 보라 1)",
    oreSummaryTitle: "무기 광물 환산 합계 (정제 5 = 마법 1 · 일반 25 = 마법 1)",
    expTotalEquiv: (total, req) => (req > 0 ? `환산 합계: ${total} / ${req}` : `환산 합계: ${total}`),
    expCoveredBadge: (over) => (over > 0 ? `✓ EXP 목표 달성 (+${over} 여유)` : "✓ EXP 목표 달성"),
    expMissBadge: (n) => `부족: ${n}`,
    expRowEquivTop: (total, req, add) => (req > 0 ? `하위 포함: ${total} / ${req} (+${add} 환산)` : `하위 포함: ${total} (+${add} 환산)`),
    expRowAsTop: (n) => `= 보라 ${n}개 환산`,
    expRowAsMid: (n) => `= 파랑 ${n}개 환산`,
    oreRowAsTop: (n) => `= 마법광 ${n}개 환산`,
    oreRowAsMid: (n) => `= 정제광 ${n}개 환산`,
    equivUnitNote: (n) => ` (+${n} 환산)`,
    synthBtn: (n) => `합성 +${n} (3:1)`,
    tapToEdit: "클릭하여 보유 수량 수정"
  }
};

const QUICK_INV_SPECIAL_META = {
  "202": { id: "202", name: "Mora", rarity: 3, cat: "all", family: null, tier: 1, icon: "assets/ui/mora.png" },
  "113021": { id: "113021", name: "Solvente de sueños", rarity: 4, cat: "all", family: null, tier: 1, icon: "https://gi.yatta.moe/assets/UI/UI_ItemIcon_113021.png" },
  "104001": { id: "104001", name: "Consejo Errante", rarity: 2, cat: "all", family: "exp_books", nonCraftable: true, tier: 1, icon: "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104001.png" },
  "104002": { id: "104002", name: "EXP Aventurero", rarity: 3, cat: "all", family: "exp_books", nonCraftable: true, tier: 2, icon: "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104002.png" },
  "104003": { id: "104003", name: "Ingenio del Héroe", rarity: 4, cat: "all", family: "exp_books", nonCraftable: true, tier: 3, icon: "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104003.png" },
  "104011": { id: "104011", name: "Mineral Normal", rarity: 1, cat: "all", family: "weapon_ores", nonCraftable: true, tier: 1, icon: "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104011.png" },
  "104012": { id: "104012", name: "Mineral Fino", rarity: 2, cat: "all", family: "weapon_ores", nonCraftable: true, tier: 2, icon: "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104012.png" },
  "104013": { id: "104013", name: "Mineral Místico", rarity: 3, cat: "all", family: "weapon_ores", nonCraftable: true, tier: 3, icon: "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104013.png" }
};

let activeQuickInvState = { matId: null, sourceTitle: "" };

function getQuickInvFallbackMeta(matId) {
  const idStr = String(matId || "");
  if (QUICK_INV_SPECIAL_META[idStr]) {
    const special = { ...QUICK_INV_SPECIAL_META[idStr] };
    if (typeof REAL_MASTER_MATERIALS !== "undefined" && REAL_MASTER_MATERIALS[idStr]) {
      special.name = REAL_MASTER_MATERIALS[idStr].name || special.name;
      if (idStr !== "202" && REAL_MASTER_MATERIALS[idStr].icon) {
        special.icon = REAL_MASTER_MATERIALS[idStr].icon;
      }
    }
    return special;
  }
  if (typeof REAL_MASTER_MATERIALS !== "undefined" && REAL_MASTER_MATERIALS[idStr]) {
    const m = REAL_MASTER_MATERIALS[idStr];
    return { id: idStr, name: m.name || idStr, rarity: m.rank || 1, cat: "all", family: null, tier: 1, icon: m.icon || "" };
  }
  return { id: idStr, name: idStr, rarity: 1, cat: "all", family: null, tier: 1, icon: "" };
}

function getQuickInvFamilyItems(matId) {
  const idStr = String(matId || "");
  if (!idStr) return [];

  if (["104001", "104002", "104003"].includes(idStr)) {
    return ["104003", "104002", "104001"].map(getQuickInvFallbackMeta);
  }
  if (["104011", "104012", "104013"].includes(idStr)) {
    return ["104013", "104012", "104011"].map(getQuickInvFallbackMeta);
  }

  const found = REAL_INVENTORY_ITEMS.find((it) => String(it.id) === idStr);
  if (found) {
    if (found.family) {
      return REAL_INVENTORY_ITEMS
        .filter((it) => it.family === found.family)
        .sort((a, b) => (b.tier || 0) - (a.tier || 0));
    }
    return [found];
  }
  return [getQuickInvFallbackMeta(idStr)];
}

function setFarmingMaterialOwned(matId, nextQty) {
  const idStr = String(matId || "");
  if (!idStr) return 0;
  const normalized = Math.max(0, Math.floor(Number(nextQty) || 0));
  state.realOwned[idStr] = normalized;
  saveRealOwned();
  if (typeof renderFarming === "function" && document.getElementById("seelieFarmingSectionsContainer")) {
    renderFarming();
  }
  if (typeof renderCharacterWeaponPlanner === "function" && document.getElementById("plannerCardsGrid")) {
    renderCharacterWeaponPlanner();
  }
  if (state.activeTab === "inventory" && typeof renderVisualInventory === "function") {
    renderVisualInventory();
  }
  refreshFarmingQuickInvIfOpen();
  return normalized;
}

function renderFarmingQuickInvModal() {
  const modal = document.getElementById("modalFarmingQuickInv");
  const body = document.getElementById("fqInvBody");
  if (!modal || !body || !activeQuickInvState.matId) return;

  const qi = QUICK_INV_I18N[state.lang] || QUICK_INV_I18N.es;
  const titleEl = document.getElementById("fqInvTitle");
  const subEl = document.getElementById("fqInvSubtitle");
  const openFullBtn = document.getElementById("btnFqInvOpenFull");
  const doneBtn = document.getElementById("btnFqInvDone");

  if (titleEl) titleEl.textContent = qi.modalTitle;
  if (subEl) subEl.textContent = activeQuickInvState.sourceTitle || qi.modalSubtitleFallback;
  if (openFullBtn) openFullBtn.textContent = qi.btnOpenFull;
  if (doneBtn) doneBtn.textContent = qi.btnDone;

  const items = getQuickInvFamilyItems(activeQuickInvState.matId);
  const reqMap = getRequiredMaterialsMap();
  const activeIdStr = String(activeQuickInvState.matId);
  const isExpPool = ["104001", "104002", "104003"].includes(activeIdStr);
  const isOrePool = ["104011", "104012", "104013"].includes(activeIdStr);
  const poolKey = isExpPool ? "exp_books" : (isOrePool ? "weapon_ores" : null);
  const expPool = (poolKey && typeof computeExpPoolSummary === "function")
    ? computeExpPoolSummary(poolKey, reqMap, state.realOwned)
    : null;
  const maxTier = items.reduce((mx, it) => Math.max(mx, it.tier || 0), 1);

  let expSummaryHtml = "";
  if (expPool) {
    const isCovered = expPool.totalReqExp > 0 && expPool.missingExp <= 0;
    const sumTitle = isExpPool ? qi.expSummaryTitle : qi.oreSummaryTitle;
    const equivLine = qi.expTotalEquiv(
      expPool.totalTopEquiv.toLocaleString("es-CL"),
      expPool.reqTopEquiv > 0 ? expPool.reqTopEquiv.toLocaleString("es-CL") : 0
    );
    let poolBadge = "";
    if (expPool.totalReqExp > 0) {
      poolBadge = isCovered
        ? `<span class="fqinv-badge-ok">${escapeHtml(qi.expCoveredBadge(expPool.surplusTopEquiv.toLocaleString("es-CL")))}</span>`
        : `<span class="fqinv-badge-miss">${escapeHtml(qi.expMissBadge(expPool.missingTopEquiv.toLocaleString("es-CL")))}</span>`;
    }
    const expDetailText = expPool.totalReqExp > 0
      ? `${expPool.totalOwnExp.toLocaleString("es-CL")} / ${expPool.totalReqExp.toLocaleString("es-CL")} EXP`
      : `${expPool.totalOwnExp.toLocaleString("es-CL")} EXP`;
    expSummaryHtml = `
      <div class="fqinv-exp-summary ${isCovered ? "is-covered" : ""}">
        <div class="fqinv-exp-title">${escapeHtml(sumTitle)}</div>
        <div class="fqinv-exp-main">
          <strong>${escapeHtml(equivLine)}</strong>
          ${poolBadge}
        </div>
        <div class="fqinv-exp-sub">${escapeHtml(expDetailText)}</div>
      </div>
    `;
  }

  const rowsHtml = items.map((item) => {
    const idStr = String(item.id);
    const owned = getRealOwned(item.id);
    const required = (reqMap && reqMap[item.id]) || 0;
    const isSelected = idStr === activeIdStr;
    const isMora = idStr === "202";
    const isExpOrOre = ["104001", "104002", "104003", "104011", "104012", "104013"].includes(idStr);

    let safeCraftable = 0;
    let isComplete = false;
    let statusHtml = "";

    if (expPool) {
      const equivAdd = expPool.craftable[idStr] || 0;
      const effOwned = expPool.effectiveOwned[idStr] !== undefined ? expPool.effectiveOwned[idStr] : owned;
      const def = expPool.deficits[idStr] !== undefined ? expPool.deficits[idStr] : Math.max(0, required - owned);
      isComplete = expPool.totalReqExp > 0 && expPool.missingExp <= 0;

      if (idStr === expPool.topId) {
        if (required > 0 && owned >= required) {
          statusHtml = `<span class="fqinv-badge-ok">${escapeHtml(qi.okBadge)}</span>`;
        } else if (equivAdd > 0) {
          const text = qi.expRowEquivTop(effOwned.toLocaleString("es-CL"), required > 0 ? required.toLocaleString("es-CL") : 0, equivAdd.toLocaleString("es-CL"));
          if (required > 0 && def <= 0) {
            statusHtml = `<span class="fqinv-badge-ok">✓ ${escapeHtml(text)}</span>`;
          } else {
            statusHtml = `<span class="fqinv-badge-synth">${escapeHtml(text)}</span>`;
            if (def > 0) statusHtml += `<span class="fqinv-badge-miss">${escapeHtml(qi.missLbl)}: ${def.toLocaleString("es-CL")}</span>`;
          }
        } else if (required > 0 && def > 0) {
          statusHtml = `<span class="fqinv-badge-miss">${escapeHtml(qi.missLbl)}: ${def.toLocaleString("es-CL")}</span>`;
        }
      } else if (idStr === expPool.midId) {
        if (owned > 0 && expPool.midDirectAsTop > 0) {
          const asTopTxt = isExpPool
            ? qi.expRowAsTop(expPool.midDirectAsTop.toLocaleString("es-CL"))
            : qi.oreRowAsTop(expPool.midDirectAsTop.toLocaleString("es-CL"));
          statusHtml += `<span class="fqinv-badge-equiv">${escapeHtml(asTopTxt)}</span>`;
        }
        if (required > 0 && def <= 0) {
          statusHtml += `<span class="fqinv-badge-ok">${escapeHtml(qi.okBadge)}</span>`;
        } else if (required > 0 && def > 0) {
          statusHtml += `<span class="fqinv-badge-miss">${escapeHtml(qi.missLbl)}: ${def.toLocaleString("es-CL")}</span>`;
        }
      } else if (idStr === expPool.lowId) {
        if (owned > 0 && expPool.lowDirectAsTop > 0) {
          const asTopTxt = isExpPool
            ? qi.expRowAsTop(expPool.lowDirectAsTop.toLocaleString("es-CL"))
            : qi.oreRowAsTop(expPool.lowDirectAsTop.toLocaleString("es-CL"));
          statusHtml += `<span class="fqinv-badge-equiv">${escapeHtml(asTopTxt)}</span>`;
        } else if (owned > 0 && expPool.lowDirectAsMid > 0) {
          const asMidTxt = isExpPool
            ? qi.expRowAsMid(expPool.lowDirectAsMid.toLocaleString("es-CL"))
            : qi.oreRowAsMid(expPool.lowDirectAsMid.toLocaleString("es-CL"));
          statusHtml += `<span class="fqinv-badge-equiv">${escapeHtml(asMidTxt)}</span>`;
        }
        if (required > 0 && def <= 0) {
          statusHtml += `<span class="fqinv-badge-ok">${escapeHtml(qi.okBadge)}</span>`;
        } else if (required > 0 && def > 0) {
          statusHtml += `<span class="fqinv-badge-miss">${escapeHtml(qi.missLbl)}: ${def.toLocaleString("es-CL")}</span>`;
        }
      }
    } else {
      safeCraftable = getSafeCraftableCount(item, reqMap);
      const effectiveTotal = owned + safeCraftable;
      const effectiveMissing = Math.max(0, required - effectiveTotal);
      const surplusAfterReq = Math.max(0, effectiveTotal - required);
      const givesUp = (item.tier < maxTier) ? Math.floor(surplusAfterReq / 3) : 0;
      isComplete = required > 0 && effectiveMissing <= 0;

      if (required > 0) {
        if (owned >= required) {
          statusHtml = `<span class="fqinv-badge-ok">${escapeHtml(qi.okBadge)}</span>`;
          if (safeCraftable > 0) {
            statusHtml += `<span class="fqinv-badge-synth">${escapeHtml(qi.withSynthProj(effectiveTotal.toLocaleString("es-CL"), 0, safeCraftable.toLocaleString("es-CL")))}</span>`;
          }
        } else if (safeCraftable > 0 && effectiveMissing <= 0) {
          const over = Math.max(0, effectiveTotal - required);
          statusHtml = `<span class="fqinv-badge-ok">${escapeHtml(qi.craftOkSurplus(effectiveTotal.toLocaleString("es-CL"), required.toLocaleString("es-CL"), safeCraftable.toLocaleString("es-CL"), over.toLocaleString("es-CL")))}</span>`;
        } else if (safeCraftable > 0) {
          statusHtml = `<span class="fqinv-badge-synth">${escapeHtml(qi.withSynthProj(effectiveTotal.toLocaleString("es-CL"), required.toLocaleString("es-CL"), safeCraftable.toLocaleString("es-CL")))}</span>`;
          statusHtml += `<span class="fqinv-badge-miss">${escapeHtml(qi.missLbl)}: ${effectiveMissing.toLocaleString("es-CL")}</span>`;
        } else {
          statusHtml = `<span class="fqinv-badge-miss">${escapeHtml(qi.missLbl)}: ${effectiveMissing.toLocaleString("es-CL")}</span>`;
        }
      } else if (safeCraftable > 0) {
        statusHtml = `<span class="fqinv-badge-synth">${escapeHtml(qi.withSynthProj(effectiveTotal.toLocaleString("es-CL"), 0, safeCraftable.toLocaleString("es-CL")))}</span>`;
      }

      if (givesUp > 0) {
        statusHtml += `<span class="fqinv-badge-equiv">${escapeHtml(qi.surplusToNext(givesUp.toLocaleString("es-CL")))}</span>`;
      }
    }

    const deltas = isMora
      ? [
          { d: -10000, lbl: "-10k", plus: false },
          { d: 10000, lbl: "+10k", plus: true },
          { d: 60000, lbl: "+60k", plus: true },
          { d: 120000, lbl: "+120k", plus: true }
        ]
      : (isExpOrOre
        ? [
            { d: -1, lbl: "-1", plus: false },
            { d: 1, lbl: "+1", plus: true },
            { d: 5, lbl: "+5", plus: true },
            { d: 10, lbl: "+10", plus: true },
            { d: 20, lbl: "+20", plus: true }
          ]
        : [
            { d: -1, lbl: "-1", plus: false },
            { d: 1, lbl: "+1", plus: true },
            { d: 5, lbl: "+5", plus: true },
            { d: 10, lbl: "+10", plus: true }
          ]);

    const minusBtns = deltas.filter((x) => !x.plus).map((x) =>
      `<button type="button" class="fqinv-step-btn" data-fq-step="${x.d}" data-fq-id="${escapeHtml(item.id)}">${x.lbl}</button>`
    ).join("");
    const plusBtns = deltas.filter((x) => x.plus).map((x) =>
      `<button type="button" class="fqinv-step-btn plus" data-fq-step="${x.d}" data-fq-id="${escapeHtml(item.id)}">${x.lbl}</button>`
    ).join("");
    const synthHtml = (!expPool && safeCraftable > 0)
      ? `<button type="button" class="fqinv-synth-btn" data-fq-synth="${escapeHtml(item.id)}"><img src="assets/ui/sparkle.svg" style="width:12px;height:12px;" alt="" /> ${escapeHtml(qi.synthBtn(safeCraftable))}</button>`
      : "";

    const rarClass = `rar-${Math.max(1, Math.min(5, item.rarity || 1))}`;
    return `
      <div class="fqinv-row ${isSelected ? "is-selected" : ""} ${isComplete ? "is-complete" : ""}">
        <div class="fqinv-row-top">
          <div class="fqinv-icon-box ${rarClass}">
            <img src="${escapeHtml(item.icon || "assets/ui/mora.png")}" alt="${escapeHtml(item.name)}" onerror="this.src='assets/ui/mora.png'" />
          </div>
          <div class="fqinv-info">
            <div class="fqinv-name">${escapeHtml(item.name)}</div>
            <div class="fqinv-meta">
              <span>${escapeHtml(qi.ownedLbl)}: <strong>${owned.toLocaleString("es-CL")}</strong></span>
              ${required > 0 ? `<span>${escapeHtml(qi.reqLbl)}: <strong>${required.toLocaleString("es-CL")}</strong></span>` : ""}
              ${statusHtml}
            </div>
          </div>
        </div>
        <div class="fqinv-controls">
          ${minusBtns}
          <input type="number" min="0" class="fqinv-input" data-fq-input="${escapeHtml(item.id)}" value="${owned}" aria-label="${escapeHtml(item.name)}" />
          ${plusBtns}
          ${synthHtml}
        </div>
      </div>
    `;
  }).join("");

  body.innerHTML = expSummaryHtml + rowsHtml;

  body.querySelectorAll("[data-fq-step]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = btn.dataset.fqId;
      const baseStep = parseInt(btn.dataset.fqStep, 10) || 0;
      const mult = (e.shiftKey && Math.abs(baseStep) === 1) ? 10 : 1;
      setFarmingMaterialOwned(id, getRealOwned(id) + (baseStep * mult));
    });
  });

  body.querySelectorAll("[data-fq-input]").forEach((inp) => {
    const commit = () => {
      const id = inp.dataset.fqInput;
      const val = Math.max(0, parseInt(inp.value || "0", 10) || 0);
      if (val !== getRealOwned(id)) {
        setFarmingMaterialOwned(id, val);
      }
    };
    inp.addEventListener("change", commit);
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        commit();
      }
    });
  });

  body.querySelectorAll("[data-fq-synth]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      synthesizeSingleItem(btn.dataset.fqSynth, e.shiftKey);
    });
  });
}

function refreshFarmingQuickInvIfOpen() {
  const modal = document.getElementById("modalFarmingQuickInv");
  if (modal && modal.classList.contains("open") && activeQuickInvState.matId) {
    renderFarmingQuickInvModal();
  }
}

function closeFarmingQuickInvModal() {
  const modal = document.getElementById("modalFarmingQuickInv");
  if (modal) modal.classList.remove("open");
  activeQuickInvState.matId = null;
}

function initFarmingQuickInvModalOnce() {
  const modal = document.getElementById("modalFarmingQuickInv");
  if (!modal || modal.dataset.bound === "1") return;
  modal.dataset.bound = "1";

  const closeBtn = document.getElementById("btnCloseFqInv");
  const doneBtn = document.getElementById("btnFqInvDone");
  const openFullBtn = document.getElementById("btnFqInvOpenFull");

  if (closeBtn) closeBtn.addEventListener("click", closeFarmingQuickInvModal);
  if (doneBtn) doneBtn.addEventListener("click", closeFarmingQuickInvModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeFarmingQuickInvModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeFarmingQuickInvModal();
    }
  });
  if (openFullBtn) {
    openFullBtn.addEventListener("click", () => {
      const targetId = activeQuickInvState.matId;
      const item = REAL_INVENTORY_ITEMS.find((x) => String(x.id) === String(targetId));
      closeFarmingQuickInvModal();
      if (item && item.cat) state.invCategory = item.cat;
      const invTab = document.querySelector('[data-tab="inventory"]');
      if (invTab) invTab.click();
    });
  }
}

function openFarmingQuickInvModal(matId, sourceTitle = "") {
  initFarmingQuickInvModalOnce();
  const modal = document.getElementById("modalFarmingQuickInv");
  if (!modal) return;
  activeQuickInvState = { matId: String(matId), sourceTitle: sourceTitle || "" };
  renderFarmingQuickInvModal();
  modal.classList.add("open");
}

if (typeof window !== "undefined") {
  window.SpiriflyQuickInv = {
    getQuickInvFamilyItems,
    setFarmingMaterialOwned,
    openFarmingQuickInvModal
  };
}

function renderSeelieFarmingSections(sections, activeFilterDay, currentDayIdx) {
  const container = document.getElementById("seelieFarmingSectionsContainer");
  if (!container) return;

  if (typeof currentDayIdx === "undefined") {
    currentDayIdx = getActiveServerDay();
  }

  const qi = QUICK_INV_I18N[state.lang] || QUICK_INV_I18N.es;
  const hasAnyPlan = Array.isArray(state.activePlans) && state.activePlans.length > 0;
  const totalAllCards = Array.isArray(sections)
    ? sections.reduce((sum, s) => sum + ((s.cards && s.cards.length) || 0), 0)
    : 0;

  if (!hasAnyPlan) {
    container.innerHTML = `
      <div class="seelie-farming-empty-box">
        <img src="assets/ui/resin.png" style="width:48px;height:48px;display:block;margin:0 auto 0.6rem auto;" alt="Farmeo" />
        <h3 style="color:#ffffff;margin:0.4rem 0 0.35rem 0;">${escapeHtml(qi.emptyNoPlanTitle)}</h3>
        <p style="color:var(--text-muted);font-size:0.88rem;max-width:540px;margin:0 auto;">${escapeHtml(qi.emptyNoPlanDesc)}</p>
        <div class="seelie-farming-empty-actions">
          <button type="button" class="seelie-btn-add" id="btnFarmEmptyAddChar">${escapeHtml(qi.emptyAddChar)}</button>
          <button type="button" class="action-btn secondary" id="btnFarmEmptySchedule">${escapeHtml(qi.emptyViewSchedule)}</button>
        </div>
      </div>
    `;
    const btnAdd = container.querySelector("#btnFarmEmptyAddChar");
    if (btnAdd) {
      btnAdd.addEventListener("click", () => {
        const plannerBtn = document.querySelector('[data-tab="planner"]');
        if (plannerBtn) plannerBtn.click();
        if (typeof openRosterModal === "function") openRosterModal();
      });
    }
    const btnSched = container.querySelector("#btnFarmEmptySchedule");
    if (btnSched) {
      btnSched.addEventListener("click", () => {
        const schedTab = document.querySelector('#seelieCostTabs [data-seelie-tab="schedule"]');
        if (schedTab) schedTab.click();
      });
    }
    return;
  }

  if (!sections || sections.length === 0 || totalAllCards === 0) {
    container.innerHTML = `
      <div class="seelie-farming-empty-box">
        <img src="assets/ui/icon_primogem.png" style="width:48px;height:48px;display:block;margin:0 auto 0.5rem auto;" alt="Completado" />
        <h3 style="color:var(--gold-bright);margin:0.5rem 0 0.3rem 0;">¡Inventario al 100% para tus metas activas!</h3>
        <p style="color:var(--text-muted);font-size:0.88rem;margin:0;">
          Ya cubriste todos los materiales de los personajes y armas seleccionados. Puedes agregar nuevas metas en <strong>Personajes y Armas</strong>.
        </p>
      </div>
    `;
    return;
  }

  let html = `
    <div class="seelie-farming-hint-bar">
      <img src="assets/ui/sparkle.svg" class="seelie-inline-icon" alt="" />
      <span>${escapeHtml(qi.hintBar)}</span>
    </div>
  `;
  let totalVisibleCards = 0;

  sections.forEach((sec) => {
    // Filtrar tarjetas según el día seleccionado
    const visibleCards = sec.cards.filter((card) => {
      if (activeFilterDay !== null) {
        // Si la tarjeta rota por días específicos (talentos y armas)
        if (card.scheduleDays && card.scheduleDays.length < 7) {
          return card.scheduleDays.includes(activeFilterDay);
        }
      }
      // Líneas ley, jefes, semanales y materiales de mundo están disponibles siempre
      return true;
    });

    if (visibleCards.length === 0) return;
    totalVisibleCards += visibleCards.length;

    const isOpen = (state.farmingCollapsible && state.farmingCollapsible[sec.id] !== false);
    const arrowClass = isOpen ? "" : "closed";
    const contentDisplay = isOpen ? "grid" : "none";

    // Icono oficial de Resina para la cabecera
    const t = (typeof I18N !== "undefined" && (I18N[state.lang] || I18N.es)) || {};
    const tf = t.farming || {};
    const resinIcon = sec.resinCost > 0
      ? `<img src="assets/ui/resin.png" class="seelie-sec-resin-icon" alt="Resina" />`
      : `<img src="assets/ui/resin.png" class="seelie-sec-resin-icon zero" alt="Sin Resina" />`;
    const resinWordMap = { es: "Resina", en: "Resin", pt: "Resina", ja: "樹脂", ko: "레진" };
    const noResinMap = {
      es: "Ninguno (Sin Resina)",
      en: "None (0 Resin)",
      pt: "Nenhum (Sem Resina)",
      ja: "なし (樹脂不要)",
      ko: "없음 (레진 불필요)"
    };
    const rWord = resinWordMap[state.lang] || "Resina";
    const labelText = sec.costLabel === "Ninguno" ? (noResinMap[state.lang] || "Ninguno (Sin Resina)") : `${sec.costLabel} ${rWord}`;

    html += `
      <div class="seelie-section-wrapper" data-section-id="${sec.id}">
        <!-- Barra de Cabecera Colapsable con Icono Oficial -->
        <div class="seelie-collapsible-bar" data-toggle-sec="${sec.id}">
          <div class="seelie-collapsible-title">
            <span class="seelie-collapsible-arrow ${arrowClass}">▼</span>
            <span>${resinIcon} ${escapeHtml(labelText)}</span>
          </div>
          <span class="seelie-collapsible-count">${visibleCards.length}</span>
        </div>

        <!-- Rejilla de Tarjetas Seelie -->
        <div class="seelie-cards-grid" id="gridSec_${sec.id}" style="display:${contentDisplay};">
          ${visibleCards.map((c) => renderSeelieSourceCard(c, currentDayIdx, activeFilterDay)).join("")}
        </div>
      </div>
    `;
  });

  if (totalVisibleCards === 0) {
    const t = (typeof I18N !== "undefined" && (I18N[state.lang] || I18N.es)) || {};
    const tf = t.farming || {};
    const dayNames = Array.isArray(tf.days) ? tf.days : ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    const dName = activeFilterDay !== null ? dayNames[activeFilterDay] : "hoy";
    container.innerHTML = `
      <div style="text-align:center;padding:3rem 1.5rem;background:#141a29;border-radius:12px;border:1px dashed rgba(255,255,255,0.15);margin-top:1rem;">
        <img src="assets/ui/clock.svg" style="width:48px;height:48px;display:block;margin:0 auto 0.5rem auto;" alt="Día Libre" />
        <h3 style="color:#38bdf8;margin:0.5rem 0 0.3rem 0;">¡Día Libre de Dominios para tu Plan!</h3>
        <p style="color:var(--text-muted);font-size:0.88rem;margin:0;">
          Ninguno de los dominios de talentos o armas de tus personajes activos rota el <strong>${escapeHtml(dName)}</strong>.<br />
          Puedes seleccionar otro día en la barra superior o hacer clic en <strong>${escapeHtml(tf.viewAllDaysBtn || "Ver Todos los Días")}</strong>.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = html;

  // Eventos de toggle colapsable
  container.querySelectorAll("[data-toggle-sec]").forEach((bar) => {
    bar.addEventListener("click", () => {
      const secId = bar.dataset.toggleSec;
      if (!state.farmingCollapsible) state.farmingCollapsible = {};
      state.farmingCollapsible[secId] = !(state.farmingCollapsible[secId] !== false);

      const grid = document.getElementById(`gridSec_${secId}`);
      const arrow = bar.querySelector(".seelie-collapsible-arrow");
      const open = state.farmingCollapsible[secId];

      if (grid) grid.style.display = open ? "grid" : "none";
      if (arrow) arrow.classList.toggle("closed", !open);
    });
  });

  // Eventos para filtrar al hacer clic en los avatares al pie de las tarjetas
  container.querySelectorAll(".seelie-card-avatar").forEach((av) => {
    av.addEventListener("click", (e) => {
      e.stopPropagation();
      const charKey = av.dataset.charKey;
      if (charKey) {
        state.farmingCharFilter = (state.farmingCharFilter === charKey) ? "all" : charKey;
        renderFarming();
      }
    });
  });

  // Edición rápida de inventario al hacer clic en cualquier material o contador de Mora
  container.querySelectorAll("[data-farm-mat-id]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const matId = el.dataset.farmMatId;
      const cardTitle = el.dataset.farmCardTitle || "";
      if (matId) openFarmingQuickInvModal(matId, cardTitle);
    });
  });
}

function formatFarmingBadgeCount(num, isMora) {
  const n = Math.max(0, Number(num) || 0);
  if (n >= 1000000) {
    const decimals = n >= 10000000 ? 1 : 2;
    return `${(n / 1000000).toFixed(decimals).replace(/\.?0+$/, "")}M`;
  }
  if (n >= 10000) {
    const decimals = n >= 100000 ? 0 : 1;
    return `${(n / 1000).toFixed(decimals).replace(/\.0$/, "")}k`;
  }
  return isMora ? n.toLocaleString("es-CL") : `x${n}`;
}

function renderSeelieSourceCard(card, currentDayIdx, activeFilterDay) {
  if (typeof currentDayIdx === "undefined") {
    currentDayIdx = getActiveServerDay();
  }

  const t = (typeof I18N !== "undefined" && (I18N[state.lang] || I18N.es)) || {};
  const tf = t.farming || {};
  const tp = t.planner || {};
  const dayNames = Array.isArray(tf.days) ? tf.days : ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

  const isResin = card.cost > 0;
  const tagClass = `tag-${card.tagType || "elite"}`;

  // Horario y disponibilidad del dominio
  const isAllDays = (!card.scheduleDays || card.scheduleDays.length >= 7);
  const isOpenToday = isAllDays || card.scheduleDays.includes(currentDayIdx);
  const isOpenOnFilterDay = (activeFilterDay !== null && card.scheduleDays && card.scheduleDays.includes(activeFilterDay));

  let nextDayName = "";
  if (!isOpenToday && card.scheduleDays) {
    for (let offset = 1; offset <= 7; offset++) {
      const d = (currentDayIdx + offset) % 7;
      if (card.scheduleDays.includes(d)) {
        nextDayName = dayNames[d];
        break;
      }
    }
  }

  const dailyWord = { es: "Diario", en: "Daily", pt: "Diário", ja: "毎日", ko: "매일" }[state.lang] || "Diario";
  const openTodayWord = { es: "¡Disponible Hoy!", en: "Open Today!", pt: "Disponível Hoje!", ja: "本日開放中！", ko: "오늘 개방!" }[state.lang] || "¡Disponible Hoy!";
  const closedTodayWord = { es: "Cerrado hoy", en: "Closed today", pt: "Fechado hoje", ja: "本日閉鎖", ko: "오늘 닫힘" }[state.lang] || "Cerrado hoy";
  const runsWord = { es: "tiradas", en: "runs", pt: "tentativas", ja: "周回", ko: "회" }[state.lang] || "tiradas";
  const resinWord = { es: "Resina", en: "Resin", pt: "Resina", ja: "樹脂", ko: "레진" }[state.lang] || "Resina";

  let scheduleBadge = "";
  if (isAllDays) {
    scheduleBadge = `<span class="badge-avail-always"><img src="assets/ui/calendar.svg" class="seelie-inline-icon" alt="Diario" /> ${escapeHtml(dailyWord)}</span>`;
  } else if (isOpenToday) {
    scheduleBadge = `<span class="badge-avail-open"><img src="assets/ui/bolt.svg" class="seelie-inline-icon" alt="Hoy" /> ${escapeHtml(openTodayWord)}</span>`;
  } else if (activeFilterDay !== null && isOpenOnFilterDay) {
    scheduleBadge = `<span class="badge-avail-open" style="background:rgba(56,189,248,0.22);border-color:#38bdf8;color:#7dd3fc;box-shadow:0 0 8px rgba(56,189,248,0.35);"><img src="assets/ui/sparkle.svg" class="seelie-inline-icon" alt="Abierto" /> ${escapeHtml(dayNames[activeFilterDay])}</span>`;
  } else {
    scheduleBadge = `<span class="badge-avail-closed"><img src="assets/ui/lock.svg" class="seelie-inline-icon" alt="Cerrado" /> ${escapeHtml(closedTodayWord)} (${escapeHtml(nextDayName)})</span>`;
  }

  const scheduleRowHtml = `
    <div class="seelie-card-schedule-row">
      <span class="seelie-card-schedule-days">
        <img src="assets/ui/calendar.svg" class="seelie-inline-icon" alt="Calendario" />
        <strong>${escapeHtml(card.scheduleText || dailyWord)}</strong>
      </span>
      ${scheduleBadge}
    </div>
  `;

  // Subheader de Resina Original & Resina Concentrada
  const daysNum = card.daysNeeded !== undefined ? card.daysNeeded : (card.days || 0);
  const subheaderHtml = isResin
    ? `
      <div class="seelie-card-subheader">
        <div class="seelie-sub-group">
          <span class="sub-item sub-runs" title="Tiradas necesarias estimadas">x${card.runs} ${escapeHtml(runsWord)}</span>
          <span class="sub-item sub-resin" title="Gasto total en Resina Original">
            <img src="assets/ui/resin.png" class="seelie-stat-icon" alt="Resina Original" />
            ${card.resin.toLocaleString()} ${escapeHtml(resinWord)}
          </span>
          ${card.cost === 20 ? `<span class="sub-item sub-cond" title="Equivalencia en Resinas Concentradas (60 ✦ c/u)">
            <img src="assets/ui/condensed_resin.png" class="seelie-stat-icon" alt="Resina Concentrada" />
            ${card.condResin} ${escapeHtml(tp.condensedWord || "Concentradas")}
          </span>` : ""}
        </div>
        <div class="sub-days" title="Tiempo de recarga natural estimado a 180 resina al día">
          <img src="assets/ui/clock.svg" class="seelie-inline-icon" alt="Tiempo" /> ~${daysNum} ${escapeHtml(tf.daysWord || "días")}
        </div>
      </div>
    `
    : "";

  // Grid de materiales (cada icono abre el editor rápido de inventario)
  const qi = QUICK_INV_I18N[state.lang] || QUICK_INV_I18N.es;
  const matsHtml = card.items.map((it) => {
    const isCompleted = it.deficit <= 0;
    const isMora = it.id === "202";
    const rarClass = `rar-${Math.max(1, Math.min(5, it.rank || 1))}`;
    const rawQty = isCompleted ? it.required : it.deficit;
    const badgeText = formatFarmingBadgeCount(rawQty, isMora);
    const checkBadge = isCompleted ? `<span class="seelie-mat-check-badge" title="Completado"><img src="assets/ui/check.svg" style="width:11px;height:11px;vertical-align:top;" alt="✓" /></span>` : "";
    const isExpOrOre = ["104001", "104002", "104003", "104011", "104012", "104013"].includes(String(it.id));
    const craftNote = it.craftable > 0
      ? ` (+${it.craftable.toLocaleString("es-CL")} ${isExpOrOre ? "equiv." : "sintetizables"})`
      : "";
    const statusNote = it.deficit > 0
      ? ` (Faltan ${it.deficit.toLocaleString("es-CL")})`
      : (it.craftable > 0 ? (isExpOrOre ? " (Completo con equivalencia)" : " (Completo con síntesis)") : " (Completo)");
    const tooltip = `${it.name}\nTienes: ${it.owned.toLocaleString("es-CL")}${craftNote} / Requeridos: ${it.required.toLocaleString("es-CL")}${statusNote}\n${qi.tapToEdit}`;
    const moraSummaryHtml = (isMora && it.deficit > 0)
      ? `<button type="button" class="seelie-mora-summary seelie-mora-editable" data-farm-mat-id="202" data-farm-card-title="${escapeHtml(card.title || "")}" title="${escapeHtml(tooltip)}">
           <span class="seelie-mora-deficit">${escapeHtml(it.deficit.toLocaleString("es-CL"))} Mora</span>
           <span class="seelie-mora-detail">${escapeHtml(it.owned.toLocaleString("es-CL"))} / ${escapeHtml(it.required.toLocaleString("es-CL"))}</span>
         </button>`
      : "";

    return `
      <button type="button" class="seelie-mat-box ${rarClass} seelie-mat-editable" data-farm-mat-id="${escapeHtml(it.id)}" data-farm-card-title="${escapeHtml(card.title || "")}" aria-label="${escapeHtml(it.name)}" title="${escapeHtml(tooltip)}">
        <img src="${it.icon}" alt="${escapeHtml(it.name)}" loading="lazy" decoding="async" onerror="this.src='https://gi.yatta.moe/assets/UI/UI_ItemIcon_202.png'" />
        ${checkBadge}
        <span class="seelie-mat-deficit-badge">${escapeHtml(badgeText)}</span>
      </button>
      ${moraSummaryHtml}
    `;
  }).join("");

  // Avatares al pie
  const avatarsHtml = (card.characters && card.characters.length > 0)
    ? `
      <div class="seelie-card-footer-avatars">
        ${card.characters.map((ch) => {
          const fallback = ch.isWeapon ? "assets/weapon_types/sword.png" : "assets/elements/pyro.png";
          return `
            <img src="${ch.icon || fallback}" alt="${escapeHtml(ch.name)}" class="seelie-card-avatar" data-char-key="${escapeHtml(ch.key)}" loading="lazy" decoding="async" title="Lo necesita: ${escapeHtml(ch.name)} (Haz clic para filtrar)" onerror="this.src='${fallback}'" />
          `;
        }).join("")}
      </div>
    `
    : "";

  const regionBadge = card.region ? `<span class="seelie-card-region">${escapeHtml(card.region)}</span>` : "";

  let expPoolHtml = "";
  if (card.expPoolSummary && card.expPoolSummary.totalReqExp > 0) {
    const ep = card.expPoolSummary;
    const epLbl = getExpPoolSummaryLabels(ep.poolKey);
    const totalFmt = formatNumberDots(ep.totalTopEquiv);
    const reqFmt = formatNumberDots(ep.reqTopEquiv);
    const missFmt = formatNumberDots(ep.missingTopEquiv);
    const overFmt = formatNumberDots(ep.surplusTopEquiv);
    const stateText = ep.missingExp > 0
      ? `${epLbl.missingPrefix} ${missFmt}`
      : epLbl.covered(overFmt);
    expPoolHtml = `
      <div class="seelie-card-exp-pool ${ep.missingExp <= 0 ? "is-complete" : ""}">
        <span>${escapeHtml(totalFmt)} / ${escapeHtml(reqFmt)} ${escapeHtml(epLbl.unit)}</span>
        <strong>${escapeHtml(stateText)}</strong>
      </div>
    `;
  }

  return `
    <div class="seelie-source-card">
      <div class="seelie-card-top">
        <div class="seelie-card-top-meta">
          <span class="seelie-tag-pill ${tagClass}">${escapeHtml(card.tag)}</span>
          ${regionBadge}
        </div>
        <div class="seelie-card-title" title="${escapeHtml(card.title)}">${escapeHtml(card.title)}</div>
        ${card.subTitle ? `<div class="seelie-card-subtitle">${escapeHtml(card.subTitle)}</div>` : ""}
      </div>

      ${scheduleRowHtml}

      ${subheaderHtml}

      <div class="seelie-mat-grid">
        ${matsHtml}
      </div>

      ${expPoolHtml}

      ${avatarsHtml}
    </div>
  `;
}

function applyFarmingTabVisibility() {
  const tab = state.farmingCostTab || "all";
  const secContainer = document.getElementById("seelieFarmingSectionsContainer");
  const scheduleView = document.getElementById("seelieScheduleView");
  const artifactsView = document.getElementById("seelieArtifactsView");

  if (tab === "schedule") {
    if (secContainer) secContainer.style.display = "none";
    if (artifactsView) artifactsView.style.display = "none";
    if (scheduleView) scheduleView.style.display = "block";
    renderFarmingWeeklyDomains();
  } else if (tab === "artifacts") {
    if (secContainer) secContainer.style.display = "none";
    if (scheduleView) scheduleView.style.display = "none";
    if (artifactsView) artifactsView.style.display = "block";
  } else {
    if (scheduleView) scheduleView.style.display = "none";
    if (artifactsView) artifactsView.style.display = "none";
    if (secContainer) secContainer.style.display = "block";

    if (secContainer) {
      secContainer.querySelectorAll(".seelie-section-wrapper").forEach((wrap) => {
        const secId = wrap.dataset.sectionId;
        if (tab === "all") {
          wrap.style.display = "block";
        } else if (tab === "0" && secId === "none") {
          wrap.style.display = "block";
        } else if (tab === "20" && secId === "resin20") {
          wrap.style.display = "block";
        } else if (tab === "40" && secId === "resin40") {
          wrap.style.display = "block";
        } else if (tab === "60" && secId === "resin60") {
          wrap.style.display = "block";
        } else {
          wrap.style.display = "none";
        }
      });
    }
  }
}

function renderSeelieArtifacts() {
  const grid = document.getElementById("seelieArtifactsGrid");
  if (!grid) return;

  const plans = (state.activePlans || []).filter((p) => p.active !== false);
  const activeCharKeys = plans.map((p) => p.key || p.name);

  const ARTIFACT_DOMAINS = [
    {
      name: "Fin del Pecado (Fontaine)",
      resinCost: 20,
      sets: "Cazador Fantasmal / Compañía Dorada",
      icon: null,
      suitedChars: ["Furina", "Neuvillette", "Wriothesley", "Lyney", "Fischl", "Navia"]
    },
    {
      name: "Arboleda de la Reconciliación (Natlan)",
      resinCost: 20,
      sets: "Códice de Obsidiana / Pergamino del Héroe de la Ciudad Cenicienta",
      icon: null,
      suitedChars: ["Mavuika", "Mualani", "Kinich", "Xilonen", "Citlali", "Chasca"]
    },
    {
      name: "Jardín de Otoño (Inazuma)",
      resinCost: 20,
      sets: "Emblema del Destino / Reminiscencia de la Purificación",
      icon: null,
      suitedChars: ["Shogun Raiden", "Xiangling", "Xingchiu", "Yelan", "Beidou"]
    },
    {
      name: "Púspata de la Iluminación (Sumeru)",
      resinCost: 20,
      sets: "Recuerdos del Bosque / Sueños Áureos",
      icon: null,
      suitedChars: ["Nahida", "Alhacén", "Tignari", "Nilou", "Kuki Shinobu"]
    },
    {
      name: "Palacio de Guyun (Liyue)",
      resinCost: 20,
      sets: "Petra Arcaica / Retroceso del Meteorito",
      icon: null,
      suitedChars: ["Zhongli", "Albedo", "Ninguang", "Navia"]
    },
    {
      name: "Valle de los Recuerdos (Mondstadt)",
      resinCost: 20,
      sets: "Sombra Verde Esmeralda / Doncella Amada",
      icon: null,
      suitedChars: ["Kaedehara Kazuha", "Sacarosa", "Venti", "Jean", "Sayu"]
    }
  ];

  grid.innerHTML = ARTIFACT_DOMAINS.map((dom) => {
    const matches = dom.suitedChars.filter((c) => activeCharKeys.includes(c));
    const isPriority = matches.length > 0;
    const cardClass = isPriority ? "farm-domain-card priority" : "farm-domain-card";
    const banner = isPriority
      ? `<div class="farm-priority-banner"><img src="assets/ui/sparkle.svg" class="seelie-inline-icon" alt="" /> ¡Recomendado para tu Plan! (${escapeHtml(matches.join(", "))})</div>`
      : "";

    return `
      <div class="${cardClass}">
        ${banner}
        <div class="card-top">
          <div style="font-weight:800;font-size:1.02rem;color:var(--gold-bright);">${escapeHtml(dom.name)}</div>
          <span class="farm-resin-cost-badge">${dom.resinCost} ✦</span>
        </div>
        <div style="display:flex;align-items:center;gap:0.6rem;margin:0.4rem 0;">
          <img src="${getArtifactSetIcon(dom.sets)}" alt="${escapeHtml(dom.sets)}" loading="lazy" decoding="async" style="width:38px;height:38px;object-fit:contain;border-radius:6px;background:rgba(0,0,0,0.3);border:1px solid rgba(255,255,255,0.1);" onerror="this.onerror=null;this.style.display='none'" />
          <div>
            <div style="font-weight:700;font-size:0.86rem;color:var(--text-main);">${escapeHtml(dom.sets)}</div>
            <div style="font-size:0.75rem;color:var(--gold-primary);">Abierto los 7 días (24/7)</div>
          </div>
        </div>
        <div class="char-pills">
          ${dom.suitedChars.map((ch) => {
            const isPlanned = activeCharKeys.includes(ch);
            const style = isPlanned ? "background:rgba(234,179,8,0.25);border-color:var(--gold-primary);color:var(--gold-bright);font-weight:800;" : "";
            const starIcon = isPlanned ? '<img src="assets/ui/sparkle.svg" style="width:11px;height:11px;display:inline-block;vertical-align:-1px;margin-right:2px;" alt="" />' : '☆';
            return `<span class="char-pill" style="${style}">${starIcon} ${escapeHtml(ch)}</span>`;
          }).join("")}
        </div>
      </div>
    `;
  }).join("");
}

const FARM_DOMAIN_UI_I18N = {
  es: {
    daysFull: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
    daysShort: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
    today: "(Hoy)",
    noDomains: "No hay dominios que coincidan con los filtros seleccionados.",
    gResin20: "Dominios de Talentos & Armas (20 ✦ de Resina por tirada)",
    gResin40: "Jefes de Mundo (40 ✦ de Resina por combate)",
    gResin30: "Jefes Semanales (30 ✦ los primeros 3 / 60 ✦ habitual)",
    gLeylines: "Líneas Ley de Teyvat (20 ✦ de Resina por brote)",
    sundayTitle: "¡DOMINGO DE TEYVAT: TODOS LOS DOMINIOS ABIERTOS!",
    sundayDesc: "Hoy puedes farmear cualquier libro de talento o material de arma a libre elección.",
    available: "disponibles",
    reqPlan: "¡Requerido para tu Plan!",
    neededBy: "Lo necesita:",
    missing: "Faltan",
    everyDay247: "Todos los días (24/7)",
    compatWeapons: "Armas compatibles:"
  },
  en: {
    daysFull: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    today: "(Today)",
    noDomains: "No domains match the selected filters.",
    gResin20: "Talent & Weapon Domains (20 ✦ Resin per run)",
    gResin40: "World Bosses (40 ✦ Resin per battle)",
    gResin30: "Weekly Bosses (30 ✦ first 3 / 60 ✦ regular)",
    gLeylines: "Teyvat Ley Lines (20 ✦ Resin per blossom)",
    sundayTitle: "TEYVAT SUNDAY: ALL DOMAINS OPEN!",
    sundayDesc: "Today you can farm any talent book or weapon material of your choice.",
    available: "available",
    reqPlan: "Required for your Plan!",
    neededBy: "Needed by:",
    missing: "Missing",
    everyDay247: "Every day (24/7)",
    compatWeapons: "Compatible weapons:"
  },
  pt: {
    daysFull: ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"],
    daysShort: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
    today: "(Hoje)",
    noDomains: "Nenhum domínio corresponde aos filtros selecionados.",
    gResin20: "Domínios de Talentos & Armas (20 ✦ de Resina por tentativa)",
    gResin40: "Chefes de Mundo (40 ✦ de Resina por combate)",
    gResin30: "Chefes Semanais (30 ✦ nos primeiros 3 / 60 ✦ normal)",
    gLeylines: "Linhas Ley de Teyvat (20 ✦ de Resina por flor)",
    sundayTitle: "DOMINGO DE TEYVAT: TODOS OS DOMÍNIOS ABERTOS!",
    sundayDesc: "Hoje você pode farmar qualquer livro de talento ou material de arma de sua escolha.",
    available: "disponíveis",
    reqPlan: "Necessário para seu Plano!",
    neededBy: "Necessário para:",
    missing: "Faltam",
    everyDay247: "Todos os dias (24/7)",
    compatWeapons: "Armas compatíveis:"
  },
  ja: {
    daysFull: ["日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日"],
    daysShort: ["日", "月", "火", "水", "木", "金", "土"],
    today: "(今日)",
    noDomains: "選択したフィルターに一致する秘境がありません。",
    gResin20: "天賦＆武器秘境 (1回 樹脂 20 ✦)",
    gResin40: "フィールドボス (1回 樹脂 40 ✦)",
    gResin30: "週ボス (最初の3回 30 ✦ / 通常 60 ✦)",
    gLeylines: "地脈の花 (1回 樹脂 20 ✦)",
    sundayTitle: "テイワットの日曜日：全秘境開放！",
    sundayDesc: "今日はすべての天賦本や武器突破素材を自由に周回できます。",
    available: "件利用可能",
    reqPlan: "育成計画に必要！",
    neededBy: "対象:",
    missing: "不足",
    everyDay247: "毎日 (24/7)",
    compatWeapons: "対応武器:"
  },
  ko: {
    daysFull: ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"],
    daysShort: ["일", "월", "화", "수", "목", "금", "토"],
    today: "(오늘)",
    noDomains: "선택한 필터와 일치하는 비경이 없습니다.",
    gResin20: "특성 & 무기 비경 (1회 레진 20 ✦)",
    gResin40: "필드 보스 (1회 레진 40 ✦)",
    gResin30: "주간 보스 (최초 3회 30 ✦ / 일반 60 ✦)",
    gLeylines: "티바트 지맥의 꽃 (1회 레진 20 ✦)",
    sundayTitle: "티바트 일요일: 모든 비경 개방!",
    sundayDesc: "오늘은 원하는 모든 특성 책과 무기 돌파 소재를 자유롭게 파밍할 수 있습니다.",
    available: "개 이용 가능",
    reqPlan: "육성 계획에 필요!",
    neededBy: "필요 캐릭터:",
    missing: "부족",
    everyDay247: "매일 (24/7)",
    compatWeapons: "호환 무기:"
  }
};

function renderFarmingWeeklyTabs() {
  const container = document.getElementById("dayButtons");
  if (!container) return;

  const lang = state.lang || "es";
  const fd = FARM_DOMAIN_UI_I18N[lang] || FARM_DOMAIN_UI_I18N.es;
  const todayIdx = new Date().getDay();
  container.innerHTML = "";

  FARMING_DAYS_META.forEach((day) => {
    const btn = document.createElement("button");
    const isToday = day.idx === todayIdx;
    const isSelected = state.farmingDay === day.idx;
    const dayName = fd.daysFull[day.idx] || day.name;

    btn.className = `chip-btn ${isSelected ? "active" : ""}`;
    btn.innerHTML = `${dayName} ${isToday ? `<strong style="color:var(--gold-bright);">${fd.today}</strong>` : ''}`;

    btn.addEventListener("click", () => {
      state.farmingDay = day.idx;
      container.querySelectorAll(".chip-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderFarmingWeeklyDomains();
    });

    container.appendChild(btn);
  });
}

function renderFarmingWeeklyDomains() {
  const container = document.getElementById("farmingDomainsByResinContainer");
  if (!container || typeof FarmingEngine === "undefined") return;

  const lang = state.lang || "es";
  const fd = FARM_DOMAIN_UI_I18N[lang] || FARM_DOMAIN_UI_I18N.es;
  const dayIdx = state.farmingDay !== undefined ? state.farmingDay : new Date().getDay();
  const costFilter = state.farmingResinFilter || "all";
  const domains = FarmingEngine.getDomainsForDay(dayIdx, costFilter);

  if (domains.length === 0) {
    container.innerHTML = `<div style="padding:2rem;text-align:center;color:var(--text-muted);">${fd.noDomains}</div>`;
    return;
  }

  // Agrupar por coste de resina
  const groups = {
    resin20: { title: fd.gResin20, icon: "assets/ui/tab_domain.png", items: [] },
    resin40: { title: fd.gResin40, icon: "assets/ui/tab_boss.png", items: [] },
    resin30: { title: fd.gResin30, icon: "assets/ui/tab_weekly.png", items: [] },
    leylines: { title: fd.gLeylines, icon: "assets/ui/tab_common.png", items: [] }
  };

  domains.forEach((d) => {
    if (d.type === "leylines") groups.leylines.items.push(d);
    else if (d.resinCost === 20) groups.resin20.items.push(d);
    else if (d.resinCost === 40) groups.resin40.items.push(d);
    else if (d.type === "weekly") groups.resin30.items.push(d);
  });

  const isSunday = dayIdx === 0;
  let html = "";

  if (isSunday) {
    html += `
      <div class="status-banner ready" style="margin-bottom:0.8rem;border-left:4px solid var(--gold-bright);display:flex;align-items:center;gap:0.5rem;">
        <img src="assets/ui/sparkle.svg" class="seelie-inline-icon" alt="Abierto" /> <strong>${fd.sundayTitle}</strong> ${fd.sundayDesc}
      </div>
    `;
  }

  Object.values(groups).forEach((g) => {
    if (g.items.length === 0) return;

    html += `
      <div>
        <div class="farm-section-header-resin">
          <h4 style="margin:0;font-size:1.02rem;color:var(--gold-bright);display:flex;align-items:center;gap:0.45rem;">
            <img src="${g.icon}" style="width:20px;height:20px;object-fit:contain;" alt="" />
            ${escapeHtml(g.title)}
          </h4>
          <span style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">${g.items.length} ${fd.available}</span>
        </div>
        <div class="cards-grid">
          ${g.items.map((dom) => renderSingleDomainCard(dom)).join("")}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function renderSingleDomainCard(dom) {
  const lang = state.lang || "es";
  const fd = FARM_DOMAIN_UI_I18N[lang] || FARM_DOMAIN_UI_I18N.es;
  const isPriority = dom.isPriority;
  const cardClass = isPriority ? "farm-domain-card priority" : "farm-domain-card";

  const priorityBanner = isPriority
    ? `
      <div class="farm-priority-banner">
        <span style="display:inline-flex;align-items:center;gap:4px;"><img src="assets/ui/sparkle.svg" class="seelie-inline-icon" alt="" /> ${fd.reqPlan}</span>
        <span style="font-size:0.75rem;font-weight:700;">${fd.neededBy} ${escapeHtml(dom.priorityMatches.map(m => m.charName).join(", "))} (${fd.missing} ${dom.totalDeficit.toLocaleString()})</span>
      </div>
    `
    : "";

  const resinBadgeClass = dom.resinCost === 40 ? "purple" : dom.type === "weekly" ? "orange" : "";
  const daysText = dom.days && dom.days.length === 7 ? fd.everyDay247 : (dom.days ? dom.days.map(d => fd.daysShort[d]).join(" / ") : "");

  let contentHtml = "";
  if (dom.characters && dom.characters.length > 0) {
    contentHtml = `
      <div class="char-pills">
        ${dom.characters.map((ch) => {
          const isStarred = (state.starredChars || []).includes(ch);
          const isPlanned = (state.activePlans || []).some(p => p.active !== false && (p.key === ch || p.name === ch));
          const starIcon = isPlanned ? '<img src="assets/ui/sparkle.svg" style="width:12px;height:12px;display:inline-block;vertical-align:-1px;margin-right:2px;" alt="" />' : isStarred ? '★' : '☆';
          const style = isPlanned ? "background:rgba(234,179,8,0.25);border-color:var(--gold-primary);color:var(--gold-bright);font-weight:800;" : "";
          return `<span class="char-pill ${isStarred ? 'starred' : ''}" style="${style}">${starIcon} ${escapeHtml(ch)}</span>`;
        }).join("")}
      </div>
    `;
  } else if (dom.weaponsDesc) {
    contentHtml = `
      <div style="font-size:0.8rem;color:var(--text-muted);line-height:1.4;">
        <strong style="color:var(--text-main);">${fd.compatWeapons}</strong> ${escapeHtml(dom.weaponsDesc)}
      </div>
    `;
  } else if (dom.note) {
    contentHtml = `
      <div style="font-size:0.8rem;color:var(--text-muted);line-height:1.4;">
        ${escapeHtml(dom.note)}
      </div>
    `;
  }

  return `
    <div class="${cardClass}">
      ${priorityBanner}
      <div class="card-top" style="margin-bottom:0.4rem;">
        <div>
          <span class="region-tag">${escapeHtml(dom.region)}</span>
          <div style="font-size:1.02rem;font-weight:800;color:var(--gold-bright);margin-top:0.15rem;">
            ${escapeHtml(dom.name)}
          </div>
        </div>
        <span class="farm-resin-cost-badge ${resinBadgeClass}">
          <img src="assets/ui/resin.png" style="width:14px;height:14px;object-fit:contain;vertical-align:middle;margin-right:2px;" alt="" /> ${dom.resinCost}
        </span>
      </div>

      <div style="display:flex;align-items:center;gap:0.6rem;padding:0.45rem 0;border-bottom:1px solid rgba(255,255,255,0.06);margin-bottom:0.4rem;">
        <img src="${dom.icon}" alt="${escapeHtml(dom.matName)}" loading="lazy" decoding="async" style="width:36px;height:36px;object-fit:contain;border-radius:6px;background:rgba(0,0,0,0.3);border:1px solid rgba(255,255,255,0.1);" onerror="this.style.display='none'" />
        <div>
          <div style="font-weight:700;font-size:0.88rem;color:var(--text-main);">${escapeHtml(dom.matName)}</div>
          <div style="font-size:0.75rem;color:var(--gold-primary);">${escapeHtml(daysText)}</div>
        </div>
      </div>

      ${contentHtml}
    </div>
  `;
}

/* =====================================================================
   GESTOR DE PERFILES Y CUENTAS (MULTI-UID) - INTEGRADO EN PANEL DRIVE
   ===================================================================== */
const PROFILE_MGR_I18N = {
  es: {
    srvAuto: "Servidor: Auto-detectado por 1er dígito",
    srvLbl: "Servidor",
    accCount: (n) => `${n} Cuenta${n === 1 ? '' : 's'} (UID) Registrada${n === 1 ? '' : 's'}`,
    activeAcc: "Cuenta Activa:",
    savedWishes: "Deseos Guardados:",
    statusLbl: "Estado:",
    statusIsolated: "Datos 100% Aislados sin Mezclar"
  },
  en: {
    srvAuto: "Server: Auto-detected by 1st digit",
    srvLbl: "Server",
    accCount: (n) => `${n} Registered Account${n === 1 ? '' : 's'} (UID)`,
    activeAcc: "Active Account:",
    savedWishes: "Saved Wishes:",
    statusLbl: "Status:",
    statusIsolated: "100% Isolated Data without Mixing"
  },
  pt: {
    srvAuto: "Servidor: Auto-detectado pelo 1º dígito",
    srvLbl: "Servidor",
    accCount: (n) => `${n} Conta${n === 1 ? '' : 's'} (UID) Registrada${n === 1 ? '' : 's'}`,
    activeAcc: "Conta Ativa:",
    savedWishes: "Desejos Salvos:",
    statusLbl: "Status:",
    statusIsolated: "Dados 100% Isolados sem Misturar"
  },
  ja: {
    srvAuto: "サーバー: 最初の数字から自動検出",
    srvLbl: "サーバー",
    accCount: (n) => `${n} 件の登録アカウント (UID)`,
    activeAcc: "アクティブアカウント:",
    savedWishes: "保存された祈願:",
    statusLbl: "状態:",
    statusIsolated: "100% 独立して分離されたデータ"
  },
  ko: {
    srvAuto: "서버: 첫 번째 숫자로 자동 감지",
    srvLbl: "서버",
    accCount: (n) => `${n}개 등록된 계정 (UID)`,
    activeAcc: "활성 계정:",
    savedWishes: "저장된 기원:",
    statusLbl: "상태:",
    statusIsolated: "100% 독립 분리된 데이터"
  }
};

function initProfileManagerEvents() {
  const select = document.getElementById("profileSelectDropdown");
  const btnSwitch = document.getElementById("btnSwitchProfile");
  const btnRename = document.getElementById("btnRenameProfile");
  const btnDelete = document.getElementById("btnDeleteActiveProfile");
  const btnCreate = document.getElementById("btnCreateNewProfile");
  const newUidInput = document.getElementById("newProfileUid");
  const serverBadge = document.getElementById("newProfileServerBadge");

  // Auto-detección en vivo de servidor según el primer dígito del UID
  if (newUidInput && serverBadge) {
    newUidInput.addEventListener("input", (e) => {
      const pm = PROFILE_MGR_I18N[state.lang || "es"] || PROFILE_MGR_I18N.es;
      const val = e.target.value.trim();
      if (!val) {
        serverBadge.textContent = pm.srvAuto;
      } else if (typeof WishEngine !== "undefined") {
        const srv = WishEngine.detectServerFromUid(val);
        serverBadge.textContent = `${pm.srvLbl}: ${srv}`;
      }
    });
  }

  if (select) {
    select.addEventListener("change", (e) => {
      handleSwitchProfile(e.target.value);
    });
  }
  if (btnSwitch) {
    btnSwitch.addEventListener("click", () => {
      if (select) handleSwitchProfile(select.value);
    });
  }
  if (btnRename) {
    btnRename.addEventListener("click", handleRenameActiveProfileUid);
  }
  if (btnDelete) {
    btnDelete.addEventListener("click", handleDeleteActiveProfile);
  }
  if (btnCreate) {
    btnCreate.addEventListener("click", handleCreateNewProfile);
  }
}

async function renderProfileManager() {
  if (typeof WishEngine !== "undefined") {
    const pm = PROFILE_MGR_I18N[state.lang || "es"] || PROFILE_MGR_I18N.es;
    const profiles = WishEngine.getStoredProfiles();
    const activeUid = state.activeWishUid || WishEngine.getActiveAccountUid() || "default";
    const activeProfile = profiles.find((p) => p.uid === activeUid) || profiles[0] || { uid: activeUid, name: `UID: ${activeUid}`, server: "América" };

    // Obtener nombre y UID de la cuenta activa
    let customAccountName = "";
    let assignedAccountUid = "";
    if (typeof AccountManager !== "undefined") {
      const activeAccId = AccountManager.getActiveAccountId();
      const names = AccountManager.getAccountNamesMap();
      if (names && names[activeAccId]) {
        customAccountName = String(names[activeAccId]).trim();
      }
      assignedAccountUid = AccountManager.getAccountUid(activeAccId);
    }
    if (!customAccountName) {
      try {
        const storedNames = JSON.parse(localStorage.getItem("accountNames") || "{}");
        const activeAccId = localStorage.getItem("account") || "main";
        if (storedNames && storedNames[activeAccId]) {
          customAccountName = String(storedNames[activeAccId]).trim();
        }
        const storedUids = JSON.parse(localStorage.getItem("accountUids") || "{}");
        if (storedUids && storedUids[activeAccId]) {
          assignedAccountUid = String(storedUids[activeAccId]).trim();
        }
      } catch (e) {}
    }

    const effectiveUid = assignedAccountUid || (activeProfile.uid !== "default" ? activeProfile.uid : "") || "";
    const hasValidUid = !!effectiveUid;
    const serverName = hasValidUid ? WishEngine.detectServerFromUid(effectiveUid) : (activeProfile.server || "América");

    // 1. Actualizar el indicador del perfil activo en el header del contador de deseos
    const lblName = document.getElementById("lblActiveProfileName");
    if (lblName) {
      if (customAccountName) {
        if (hasValidUid) {
          lblName.innerHTML = `<span style="color:#ffffff;font-weight:700;">${escapeHtml(customAccountName)}</span> <span style="opacity:0.85;font-size:0.8rem;font-weight:500;">(UID: ${escapeHtml(effectiveUid)} &bull; ${escapeHtml(serverName)})</span>`;
        } else {
          lblName.innerHTML = `<span style="color:#ffffff;font-weight:700;">${escapeHtml(customAccountName)}</span> <span style="opacity:0.65;font-size:0.8rem;font-weight:500;">(Sin UID)</span>`;
        }
      } else {
        if (hasValidUid) {
          lblName.textContent = `UID: ${effectiveUid} (${serverName})`;
        } else {
          lblName.textContent = "Cuenta Principal (Sin UID)";
        }
      }
    }

    const btnGoProfiles = document.getElementById("btnGoToProfiles");
    if (btnGoProfiles) {
      const tooltipName = customAccountName || `UID ${activeProfile.uid}`;
      btnGoProfiles.title = `${pm.activeAcc}: ${tooltipName} — Clic para ver y cambiar cuentas`;
    }

    // 2. Poblar el dropdown de perfiles en el panel de Drive (estrictamente por UID)
    const select = document.getElementById("profileSelectDropdown");
    if (select) {
      select.innerHTML = profiles.map((p) => {
        const isSel = p.uid === activeProfile.uid ? "selected" : "";
        const safeUid = escapeHtml(p.uid);
        const safeServer = escapeHtml(p.server);
        const prefix = customAccountName ? `${escapeHtml(customAccountName)} — ` : "";
        return `<option value="${safeUid}" ${isSel}>${prefix}UID: ${safeUid} — ${pm.srvLbl} ${safeServer}</option>`;
      }).join("");
    }

    // 3. Actualizar badge de cantidad de perfiles
    const countBadge = document.getElementById("profileCountBadge");
    if (countBadge) {
      countBadge.textContent = pm.accCount(profiles.length);
    }

    // 4. Resumen del perfil activo
    const summaryBox = document.getElementById("activeProfileSummary");
    if (summaryBox) {
      const totalWishes = (state.rawWishes || []).length;
      const safeActiveUid = escapeHtml(activeProfile.uid);
      const safeActiveServer = escapeHtml(activeProfile.server);
      const accBadge = customAccountName ? `<strong style="color:#ffffff;margin-right:6px;">${escapeHtml(customAccountName)}</strong> &bull; ` : "";
      summaryBox.innerHTML = `
        <div class="chart-stat-pill" style="padding:0.4rem 0.8rem;background:rgba(59,130,246,0.12);border-color:rgba(59,130,246,0.3);color:#93c5fd;display:inline-flex;align-items:center;gap:4px;">
          <img src="assets/ui/user.svg" class="seelie-inline-icon" alt="" /> ${accBadge}${pm.activeAcc} <strong style="color:#ffffff;font-family:Consolas,monospace;">UID ${safeActiveUid}</strong>
        </div>
        <div class="chart-stat-pill" style="padding:0.4rem 0.8rem;display:inline-flex;align-items:center;gap:4px;">
          <img src="assets/ui/globe.svg" class="seelie-inline-icon" alt="" /> ${pm.srvLbl}: <strong style="color:#ffffff;">${safeActiveServer}</strong>
        </div>
        <div class="chart-stat-pill" style="padding:0.4rem 0.8rem;display:inline-flex;align-items:center;gap:4px;">
          <img src="assets/ui/clipboard.svg" class="seelie-inline-icon" alt="" /> ${pm.savedWishes} <strong style="color:#fbbf24;">${totalWishes.toLocaleString()}</strong>
        </div>
        <div class="chart-stat-pill" style="padding:0.4rem 0.8rem;border-color:rgba(34,197,94,0.3);color:#86efac;display:inline-flex;align-items:center;gap:4px;">
          <img src="assets/ui/lock.svg" class="seelie-inline-icon" alt="" /> ${pm.statusLbl} <strong>${pm.statusIsolated}</strong>
        </div>
      `;
    }
  }
}

async function handleSwitchProfile(newUid) {
  if (!newUid || typeof WishEngine === "undefined") return;
  if (newUid === state.activeWishUid && state.rawWishes && state.rawWishes.length > 0) return;

  state.activeWishUid = newUid;
  WishEngine.setActiveAccountUid(newUid);

  // Cargar los deseos aislados correspondientes a este UID
  const loaded = await WishEngine.loadWishesFromStorage(newUid);
  state.rawWishes = loaded || [];
  state.wishTablePage = 1;

  renderWishesDashboard();
  renderProfileManager();
  triggerDriveSyncStamp();

  console.log(`[ProfileManager] Cuenta activa cambiada a UID: ${newUid}`);
}

async function handleRenameActiveProfileUid() {
  if (typeof WishEngine === "undefined") return;
  const currentUid = state.activeWishUid;
  const initialVal = (currentUid === "PaimonMoe_User" || currentUid === "Spirifly_User" || currentUid === "default") ? "" : currentUid;

  const inputUid = await spDialogPrompt(
    "Ingresa tu UID oficial de Genshin Impact (9 dígitos):",
    initialVal,
    { title: "Asignar UID", inputMode: "numeric", placeholder: "Ej: 600000000" }
  );
  if (!inputUid) return;

  const cleanUid = inputUid.trim();
  if (!/^\d{9,10}$/.test(cleanUid)) {
    const ok = await spDialogConfirm(
      `El UID ingresado "${cleanUid}" no tiene el formato usual de 9 dígitos de Genshin Impact.\n\n¿Deseas guardarlo de todos modos?`,
      "Formato de UID inusual",
      "Guardar igual",
      "Cancelar"
    );
    if (!ok) return;
  }

  const newUid = await WishEngine.renameProfileUid(currentUid, cleanUid);
  await handleSwitchProfile(newUid);
  await spDialogAlert(`Tu historial de deseos quedó asignado oficialmente a tu UID: ${newUid}`, "UID actualizado");
}

async function handleCreateNewProfile() {
  const uidInput = document.getElementById("newProfileUid");
  const uid = (uidInput ? uidInput.value : "").trim();

  if (!uid) {
    await spDialogAlert("Por favor ingresa el UID numérico de la cuenta.", "UID requerido");
    return;
  }

  if (typeof WishEngine !== "undefined") {
    const server = WishEngine.detectServerFromUid(uid);
    WishEngine.saveProfile({
      uid: uid,
      name: `UID: ${uid}`,
      server: server,
      createdAt: new Date().toISOString()
    });

    if (uidInput) uidInput.value = "";
    await handleSwitchProfile(uid);
  }
}

async function handleDeleteActiveProfile() {
  if (typeof WishEngine === "undefined") return;

  const profiles = WishEngine.getStoredProfiles();
  if (profiles.length <= 1) {
    await spDialogAlert("No puedes eliminar la única cuenta existente.", "Acción no permitida");
    return;
  }

  const activeUid = state.activeWishUid;
  const ok = await spDialogConfirm(
    `¿Estás seguro de que deseas eliminar la cuenta con UID "${activeUid}" y todos sus deseos guardados?\n\nEsta acción no se puede deshacer.`,
    "Eliminar cuenta",
    "Eliminar",
    "Cancelar"
  );
  if (!ok) return;

  const remaining = await WishEngine.deleteProfile(activeUid);
  const nextUid = remaining.length > 0 ? remaining[0].uid : "default";

  await handleSwitchProfile(nextUid);
}

document.addEventListener("DOMContentLoaded", initApp);

// =====================================================================
// SINCRONIZACIÓN DE BANNERS (SENDA DIVINA) Y ROTACIONES (3.3)
// =====================================================================
let wishBannerSyncInitialized = false;
let theoryRotationsInitialized = false;
let bannersCatalogFetchStarted = false;
let wishBannerSyncTimerId = null;
let lastKnownWeaponBannerId = "__init__";
let lastSyncedAccountSignature = "";
let rotActionsState = [];

function resolveActiveServerKey() {
  if (typeof WishEngine !== "undefined") {
    const candidateUids = [];
    if (typeof AccountManager !== "undefined") {
      candidateUids.push(AccountManager.getAccountUid(AccountManager.getActiveAccountId()));
    }
    candidateUids.push(state.activeWishUid);
    if (typeof WishEngine.getActiveAccountUid === "function") {
      candidateUids.push(WishEngine.getActiveAccountUid());
    }
    for (let i = 0; i < candidateUids.length; i++) {
      const k = typeof WishEngine.normalizeServerKey === "function"
        ? WishEngine.normalizeServerKey(candidateUids[i])
        : null;
      if (k) return k;
    }

    const activeAccId = (typeof AccountManager !== "undefined")
      ? AccountManager.getActiveAccountId()
      : (localStorage.getItem("account") || "main");
    try {
      const rawSettings = localStorage.getItem(`${activeAccId}-settings`);
      if (rawSettings) {
        const parsed = JSON.parse(rawSettings);
        const srv = typeof WishEngine.normalizeServerChoice === "function"
          ? WishEngine.normalizeServerChoice(parsed && parsed.server)
          : null;
        if (srv) return srv;
      }
    } catch (e) {}

    const selEl = document.getElementById("selAccountServer");
    if (selEl && typeof WishEngine.normalizeServerChoice === "function") {
      const srv = WishEngine.normalizeServerChoice(selEl.value);
      if (srv) return srv;
    }
  }
  return "america";
}

function syncActiveAccountServerFromUid(uid) {
  if (typeof WishEngine === "undefined" || typeof WishEngine.normalizeServerKey !== "function") return;
  const serverKey = WishEngine.normalizeServerKey(uid);
  if (!serverKey) return;
  const accId = (typeof AccountManager !== "undefined")
    ? AccountManager.getActiveAccountId()
    : (localStorage.getItem("account") || "main");
  try {
    const raw = localStorage.getItem(`${accId}-settings`);
    const current = raw ? JSON.parse(raw) : { ar: 60, wl: 9, server: "america" };
    const currentNormalized = typeof WishEngine.normalizeServerChoice === "function"
      ? WishEngine.normalizeServerChoice(current.server)
      : current.server;
    if (currentNormalized !== serverKey) {
      current.server = serverKey;
      localStorage.setItem(`${accId}-settings`, JSON.stringify(current));
      if (state && typeof state === "object") state.accountSettings = current;
      const selEl = document.getElementById("selAccountServer");
      if (selEl) selEl.value = serverKey;
    }
  } catch (e) {}
}

function getServerDisplayLabel(serverKey) {
  if (serverKey === "europe") return "Europa (UTC+1)";
  if (serverKey === "asia") return "Asia / TW-HK-MO (UTC+8)";
  return "América (UTC-5)";
}

function formatBannerRemaining(parts) {
  if (!parts) return "";
  if (parts.days > 0) return `${parts.days}d ${parts.hours}h ${parts.minutes}m`;
  if (parts.hours > 0) return `${parts.hours}h ${parts.minutes}m`;
  if (parts.minutes > 0) return `${parts.minutes}m`;
  return "< 1m";
}

function formatBannerEndShort(serverTs) {
  const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})/.exec(String(serverTs || ""));
  if (!m) return String(serverTs || "");
  return `${m[3]}/${m[2]} ${m[4]}:${m[5]}`;
}

function getWeaponFateStorageKey(uid) {
  const clean = String(uid || "default").trim() || "default";
  return `spirifly_weapon_fate_${clean}`;
}

function loadSavedWeaponFate(uid) {
  try {
    const raw = localStorage.getItem(getWeaponFateStorageKey(uid));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.bannerId !== "string") return null;
    return {
      bannerId: parsed.bannerId,
      fatePoints: Number(parsed.fatePoints) === 1 ? 1 : 0,
      savedAtMs: Number(parsed.savedAtMs) || 0
    };
  } catch (e) {
    return null;
  }
}

function clearSavedWeaponFate(uid) {
  try {
    localStorage.removeItem(getWeaponFateStorageKey(uid));
  } catch (e) {}
}

function ensureBannersCatalogLoaded() {
  if (cachedBannersCatalog || bannersCatalogFetchStarted) return;
  if (typeof loadBannersCatalogCached !== "function" || window.location.protocol === "file:") return;
  bannersCatalogFetchStarted = true;
  loadBannersCatalogCached().then(() => {
    renderWishesDashboard();
    if (typeof window.refreshWishBannerSync === "function") {
      window.refreshWishBannerSync(true);
    }
  }).catch(() => {
    bannersCatalogFetchStarted = false;
  });
}

function renderActiveBannersShowcase() {
  const wrapper = document.getElementById("wishActiveBannersShowcase");
  const grid = document.getElementById("wishActiveBannersGrid");
  const footer = document.getElementById("wishActiveBannersFooter");
  if (!wrapper || !grid || !footer) return;
  if (typeof WishEngine === "undefined" || typeof WishEngine.getActiveDisplayBannersForServer !== "function") {
    wrapper.style.display = "none";
    return;
  }

  const serverKey = resolveActiveServerKey();
  const data = WishEngine.getActiveDisplayBannersForServer(cachedBannersCatalog, serverKey, Date.now(), "genshin");
  const list = data && Array.isArray(data.banners) ? data.banners : [];
  if (list.length === 0) {
    wrapper.style.display = "none";
    return;
  }

  const isEn = state.lang === "en";
  const catLabels = {
    character: isEn ? "Character" : "Personaje",
    weapon: isEn ? "Weapon" : "Armas",
    chronicled: isEn ? "Chronicled" : "Recopilatorio"
  };

  const uniqueEnds = new Set(list.map((b) => b.endServerTime));
  const sameEndForAll = uniqueEnds.size === 1;

  wrapper.style.display = "block";
  grid.classList.toggle("has-4", list.length >= 4);
  grid.innerHTML = list.map((b) => {
    const imgUrl = (isEn ? b.image_en : b.image_es) || b.image_es || b.image_en || "";
    const title = (isEn ? b.title_en : b.title_es) || b.title_es || b.title_en || "";
    const catLbl = catLabels[b.category] || catLabels.character;
    const subTime = sameEndForAll
      ? ""
      : `<span class="wish-banner-art-sub">${isEn ? "Ends in" : "Quedan"} ${escapeHtml(formatBannerRemaining(b.remainingParts))}</span>`;
    return `
      <button type="button" class="wish-banner-art-card" data-banner-jump="${escapeHtml(b.category)}" title="${escapeHtml(title)}">
        <div class="wish-banner-art-media">
          ${imgUrl ? `<img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(title)}" loading="lazy" referrerpolicy="no-referrer" />` : ""}
          <span class="wish-banner-art-tag cat-${escapeHtml(b.category)}">${escapeHtml(catLbl)}</span>
        </div>
        <div class="wish-banner-art-caption">
          <span class="wish-banner-art-title">${escapeHtml(title)}</span>
          ${subTime}
        </div>
      </button>
    `;
  }).join("");

  grid.querySelectorAll("[data-banner-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-banner-jump");
      if (!target) return;
      state.activeWishBanner = target;
      document.querySelectorAll("#wishBannerNav .wish-banner-tab").forEach((t) => {
        t.classList.toggle("active", t.getAttribute("data-banner") === target);
      });
      renderWishesDashboard();
    });
  });

  const srvLabel = getServerDisplayLabel(serverKey);
  if (sameEndForAll) {
    const first = list[0];
    const verTxt = first.version ? `v${first.version} ${isEn ? "Phase" : "Fase"} ${first.phase}` : "";
    const remTxt = formatBannerRemaining(first.remainingParts);
    const endTxt = formatBannerEndShort(first.endServerTime);
    footer.innerHTML = isEn
      ? `<span>${escapeHtml(verTxt)}</span> · <span>Time left: <strong>${escapeHtml(remTxt)}</strong></span> · <span>Ends ${escapeHtml(endTxt)} (${escapeHtml(srvLabel)})</span>`
      : `<span>${escapeHtml(verTxt)}</span> · <span>Tiempo restante: <strong>${escapeHtml(remTxt)}</strong></span> · <span>Terminan ${escapeHtml(endTxt)} (${escapeHtml(srvLabel)})</span>`;
  } else {
    footer.innerHTML = isEn
      ? `<span>Showing ${list.length} active banners · Server: <strong>${escapeHtml(srvLabel)}</strong></span>`
      : `<span>Mostrando ${list.length} banners activos · Servidor: <strong>${escapeHtml(srvLabel)}</strong></span>`;
  }
}

function initWishBannerSync() {
  if (wishBannerSyncInitialized || typeof WishEngine === "undefined") return;
  wishBannerSyncInitialized = true;

  const refreshWishBannerSync = (skipDashboard = false) => {
    const serverKey = resolveActiveServerKey();
    const weapWishes = (typeof WishEngine.categorizeWishes === "function" && Array.isArray(state.rawWishes))
      ? WishEngine.categorizeWishes(state.rawWishes).weapon
      : [];
    const ws = (typeof WishEngine.evaluateWeaponBannerState === "function")
      ? WishEngine.evaluateWeaponBannerState(weapWishes, cachedBannersCatalog, {
          serverKey: serverKey,
          nowMs: Date.now(),
          manualFateState: loadSavedWeaponFate(state.activeWishUid)
        })
      : { server: serverKey, activeBannerInfo: { status: "unavailable" }, hasActiveBanner: false };

    const currentBannerId = ws.hasActiveBanner ? ws.activeBannerInfo.bannerId : null;
    const accountSig = `${state.activeWishUid || "default"}|${ws.server}|${currentBannerId || "none"}`;
    const bannerChanged = lastKnownWeaponBannerId !== "__init__" && lastKnownWeaponBannerId !== currentBannerId;
    const serverChanged = lastSyncedAccountSignature !== "" && lastSyncedAccountSignature !== accountSig;

    if (!ws.hasActiveBanner) {
      clearSavedWeaponFate(state.activeWishUid);
    }

    lastKnownWeaponBannerId = currentBannerId;
    lastSyncedAccountSignature = accountSig;

    renderActiveBannersShowcase();
    if ((bannerChanged || serverChanged) && !skipDashboard && typeof renderWishesDashboard === "function") {
      renderWishesDashboard();
    }
  };

  window.refreshWishBannerSync = refreshWishBannerSync;
  ensureBannersCatalogLoaded();
  refreshWishBannerSync(true);

  if (wishBannerSyncTimerId) clearInterval(wishBannerSyncTimerId);
  wishBannerSyncTimerId = setInterval(() => {
    if (document.visibilityState !== "hidden") {
      refreshWishBannerSync(false);
    }
  }, 60000);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      refreshWishBannerSync(false);
    }
  });
}

function initTheoryRotations() {
  if (theoryRotationsInitialized) return;
  const rotPanel = document.getElementById("theoryRotationsPanel");
  const buildsPanel = document.getElementById("theoryBuildsPanel");
  const btnBuilds = document.getElementById("btnTheorySubBuilds");
  const btnRot = document.getElementById("btnTheorySubRotations");
  if (
    !rotPanel ||
    !buildsPanel ||
    !btnBuilds ||
    !btnRot ||
    typeof CHARACTER_BUILDS_DB === "undefined" ||
    !Array.isArray(CHARACTER_BUILDS_DB) ||
    CHARACTER_BUILDS_DB.length === 0 ||
    typeof RotationEngine === "undefined" ||
    typeof RotationEngine.simulateTeamRotation !== "function" ||
    !RotationEngine.TEAM_PRESETS
  ) return;
  theoryRotationsInitialized = true;

  const ROLE_LABELS = {
    main_dps: "Main DPS",
    sub_dps: "Sub-DPS",
    support: "Soporte",
    buffer: "Buffer",
    healer_shield: "Sustain",
    healer_shielder: "Sustain"
  };

  const WEAPON_TYPE_ES = {
    Sword: "Espada",
    Claymore: "Mandoble",
    Polearm: "Lanza",
    Bow: "Arco",
    Catalyst: "Catalizador"
  };

  const REACTION_LABELS = {
    none: "Directo",
    vape_rev: "Vaporizado 1.5x",
    vape_fwd: "Vaporizado 2.0x",
    melt_rev: "Derretido 1.5x",
    melt_fwd: "Derretido 2.0x",
    aggravate: "Intensificación",
    spread: "Propagación",
    overloaded: "Sobrecarga",
    electro_charged: "Electrocargado",
    superconduct: "Superconductor",
    shattered: "Rompehielo",
    swirl: "Torbellino",
    bloom: "Florecimiento",
    hyperbloom: "Sobreflorecimiento",
    burgeon: "Crepitar",
    lunar_charged: "Cargado Lunar",
    lunar_bloom: "Florecimiento Lunar",
    lunar_crystallize: "Cristalización Lunar",
    stellar_conduct: "Conducto Estelar",
    stellar_swirl: "Torbellino Estelar"
  };

  const normalizeLookup = (txt) => String(txt || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  const buildsDb = (typeof CHARACTER_BUILDS_DB !== "undefined" && Array.isArray(CHARACTER_BUILDS_DB))
    ? CHARACTER_BUILDS_DB
    : [];
  const buildsById = {};
  buildsDb.forEach((b) => {
    if (b && b.id) buildsById[String(b.id).toLowerCase()] = b;
  });
  const sortedBuilds = [...buildsDb].sort((a, b) => {
    const na = ((a.name && a.name.es) || a.id || "").toLowerCase();
    const nb = ((b.name && b.name.es) || b.id || "").toLowerCase();
    return na.localeCompare(nb, "es");
  });

  // Catálogo real de armas con dibujos oficiales
  const weaponsDb = (typeof REAL_WEAPONS_DB !== "undefined" && Array.isArray(REAL_WEAPONS_DB))
    ? REAL_WEAPONS_DB
    : [];
  const weaponsByNameKey = {};
  weaponsDb.forEach((w) => {
    if (w && w.name) weaponsByNameKey[normalizeLookup(w.name)] = w;
  });

  const resolveWeaponVisual = (weaponName, weaponType, fallbackRarity) => {
    const wType = String(weaponType || "Sword");
    const fallbackIcon = `assets/weapon_types/${wType.toLowerCase()}.png`;
    const key = normalizeLookup(weaponName);
    let found = weaponsByNameKey[key];
    if (!found && key) {
      found = weaponsDb.find((w) => w.type === wType && (normalizeLookup(w.name).includes(key) || key.includes(normalizeLookup(w.name))));
    }
    if (!found && typeof EXTRA_WEAPONS_DIRECT !== "undefined") {
      for (const [k, v] of Object.entries(EXTRA_WEAPONS_DIRECT)) {
        const nk = normalizeLookup(k);
        if (nk === key || nk.includes(key) || key.includes(nk)) {
          return { name: weaponName, icon: v.icon || fallbackIcon, rarity: Number(v.rarity) || 4, type: wType };
        }
      }
    }
    return {
      name: weaponName || (found && found.name) || "Arma",
      icon: (found && found.icon) || fallbackIcon,
      rarity: Number(found && found.rarity) || Number(fallbackRarity) || 4,
      type: wType
    };
  };

  // Catálogo deduplicado de sets de artefactos con dibujos locales
  const artifactCatalog = [];
  const seenArtIcons = new Set();
  const artifactIconMap = (typeof ARTIFACT_SETS_ICONS !== "undefined") ? ARTIFACT_SETS_ICONS : {};
  const prettySetName = (raw) => raw.split(/\s+/).map((w, idx) => {
    if (idx > 0 && ["de", "del", "la", "las", "los", "en", "y", "el", "un", "una"].includes(w.toLowerCase())) return w.toLowerCase();
    return w.charAt(0).toUpperCase() + w.slice(1);
  }).join(" ");
  Object.entries(artifactIconMap).forEach(([nameKey, iconPath]) => {
    if (!iconPath || seenArtIcons.has(iconPath)) return;
    seenArtIcons.add(iconPath);
    artifactCatalog.push({
      id: normalizeLookup(nameKey),
      name: prettySetName(nameKey),
      icon: iconPath,
      rarity: /instructor|exiliado|berserker/i.test(nameKey) ? 4 : 5
    });
  });

  const resolveArtifactVisual = (setName) => {
    const clean = normalizeLookup(String(setName || "").replace(/\([^)]*\)/g, ""));
    let bestIcon = "assets/artifacts/UI_RelicIcon_15001_4.png";
    let bestLen = 0;
    for (const [k, icon] of Object.entries(artifactIconMap)) {
      const nk = normalizeLookup(k);
      if (nk && clean.includes(nk) && nk.length > bestLen) {
        bestIcon = icon;
        bestLen = nk.length;
      }
    }
    const rarity = /instructor|exiliado|berserker|exile/i.test(clean) ? 4 : 5;
    return { name: String(setName || "Set de artefactos").replace(/\s*\(4 piezas\)\s*/i, "").trim(), icon: bestIcon, rarity: rarity };
  };

  // Cargar mapa completo de C3/C5 (+3 niveles talento) sin bloquear UI
  let externalTalentBoosts = null;
  fetch("char_talent_boosts.json")
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data) return;
      externalTalentBoosts = {};
      Object.entries(data).forEach(([name, boost]) => {
        externalTalentBoosts[name] = boost;
        externalTalentBoosts[normalizeLookup(name)] = boost;
      });
      if (rotTeamState.members.length === 4) renderAll(false);
    })
    .catch(() => {});

  const makeFallbackBuild = (id) => ({
    id: id,
    name: { es: id.charAt(0).toUpperCase() + id.slice(1).replace(/_/g, " ") },
    element: "Pyro",
    weaponType: "Sword",
    icon: "assets/ui/logo_spirifly.jpg",
    roleCategory: "support",
    scalingType: "ATK",
    scalingLabel: "ATQ%",
    bestWeapons: [{ name: "Arma estándar", rarity: 4 }],
    bestArtifacts: [{ set: "Combinación 2p + 2p" }]
  });

  const getBuild = (id) => buildsById[String(id || "").toLowerCase()] || makeFallbackBuild(String(id || "custom"));

  const rotTeamState = {
    presetKey: "mavuika_melt_kazuha",
    investmentTier: "kqm",
    pingMs: 80,
    advancedMode: false,
    enemyLevel: 100,
    baseResPct: 10,
    extraResShredPct: 0,
    defShredPct: 0,
    defIgnorePct: 0,
    members: [],
    actions: [],
    baselineA: null,
    openDetails: {}
  };

  const formatNum = (val) => Math.round(Number(val) || 0).toLocaleString("es-CL");
  const safeIcon = (src) => {
    if (src && typeof src === "string" && src.trim()) return escapeHtml(src.trim());
    return "assets/ui/logo_spirifly.jpg";
  };

  const setTheorySubtab = (tab) => {
    const isRot = tab === "rotations";
    btnBuilds.classList.toggle("active", !isRot);
    btnRot.classList.toggle("active", isRot);
    btnBuilds.setAttribute("aria-selected", !isRot ? "true" : "false");
    btnRot.setAttribute("aria-selected", isRot ? "true" : "false");
    buildsPanel.style.display = isRot ? "none" : "block";
    rotPanel.style.display = isRot ? "block" : "none";
  };
  btnBuilds.addEventListener("click", () => setTheorySubtab("builds"));
  btnRot.addEventListener("click", () => {
    setTheorySubtab("rotations");
    renderAll(true);
  });

  // === Modal Selector Visual (Personajes / Armas / Artefactos) ===
  const pickerModal = document.getElementById("rotVisualPickerModal");
  const pickerTitle = document.getElementById("rotPickerTitle");
  const pickerSearch = document.getElementById("rotPickerSearch");
  const pickerFilters = document.getElementById("rotPickerFilters");
  const pickerGrid = document.getElementById("rotPickerGrid");
  const pickerClose = document.getElementById("btnRotPickerClose");
  let pickerCtx = null;

  const closeVisualPicker = () => {
    if (pickerModal) pickerModal.style.display = "none";
    pickerCtx = null;
  };

  if (pickerClose) pickerClose.addEventListener("click", closeVisualPicker);
  if (pickerModal) {
    pickerModal.addEventListener("click", (e) => {
      if (e.target === pickerModal) closeVisualPicker();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pickerModal && pickerModal.style.display !== "none") closeVisualPicker();
  });

  const renderPickerContent = () => {
    if (!pickerCtx || !pickerGrid || !pickerFilters) return;
    const q = normalizeLookup(pickerSearch ? pickerSearch.value : "");
    const activeFilter = pickerCtx.filter || "ALL";

    if (pickerCtx.mode === "character") {
      const els = ["ALL", "Pyro", "Hydro", "Cryo", "Electro", "Dendro", "Anemo", "Geo"];
      pickerFilters.innerHTML = els.map((el) =>
        `<button type="button" class="rot-picker-filter-btn${activeFilter === el ? " active" : ""}" data-pf="${el}">${el === "ALL" ? "Todos" : el}</button>`
      ).join("");
      const curId = rotTeamState.members[pickerCtx.slotIdx]?.id;
      const items = sortedBuilds.filter((b) => {
        if (activeFilter !== "ALL" && b.element !== activeFilter) return false;
        if (!q) return true;
        const nEs = normalizeLookup((b.name && b.name.es) || b.id);
        const nEn = normalizeLookup((b.name && b.name.en) || "");
        const nId = normalizeLookup(b.id || "");
        return nEs.includes(q) || nEn.includes(q) || nId.includes(q) || normalizeLookup(b.element).includes(q)
          || ((q.includes("anastas") || q.includes("tsarits") || q.includes("zarina")) && nId === "anastasya")
          || (q.includes("danic") && nId === "danica")
          || (q.includes("valer") && nId === "valeriy");
      });
      pickerGrid.innerHTML = items.map((b) => {
        const name = (b.name && b.name.es) || b.id;
        const selected = String(b.id).toLowerCase() === String(curId).toLowerCase() ? " selected" : "";
        return `<button type="button" class="rot-picker-card${selected}" data-pick-val="${escapeHtml(b.id)}">
          <img src="${safeIcon(b.icon)}" alt="${escapeHtml(name)}" class="rot-picker-img char" loading="lazy" />
          <span class="rot-picker-card-name">${escapeHtml(name)}</span>
          <span class="rot-picker-card-meta">${escapeHtml(b.element || "")} · ${escapeHtml(WEAPON_TYPE_ES[b.weaponType] || "")}</span>
        </button>`;
      }).join("");
    } else if (pickerCtx.mode === "weapon") {
      const member = rotTeamState.members[pickerCtx.slotIdx];
      const build = getBuild(member.id);
      const recKeys = new Set((build.bestWeapons || []).map((w) => normalizeLookup(w.name)));
      const filters = [["ALL", "Todas"], ["REC", "Recomendadas"], ["5", "5★"], ["4", "4★"], ["3", "3★"]];
      pickerFilters.innerHTML = filters.map(([val, lbl]) =>
        `<button type="button" class="rot-picker-filter-btn${activeFilter === val ? " active" : ""}" data-pf="${val}">${lbl}</button>`
      ).join("");

      const allCompat = [];
      const seenW = new Set();
      (build.bestWeapons || []).forEach((w) => {
        const vis = resolveWeaponVisual(w.name, member.weaponType, w.rarity);
        const nk = normalizeLookup(vis.name);
        if (!seenW.has(nk)) {
          seenW.add(nk);
          allCompat.push({ ...vis, recommended: true });
        }
      });
      weaponsDb.filter((w) => w.type === member.weaponType).sort((a, b) => (b.rarity - a.rarity) || a.name.localeCompare(b.name, "es")).forEach((w) => {
        const nk = normalizeLookup(w.name);
        if (!seenW.has(nk)) {
          seenW.add(nk);
          allCompat.push({ name: w.name, icon: w.icon, rarity: Number(w.rarity) || 4, type: w.type, recommended: recKeys.has(nk) });
        }
      });

      const shown = allCompat.filter((w) => {
        if (activeFilter === "REC" && !w.recommended) return false;
        if (["3", "4", "5"].includes(activeFilter) && String(w.rarity) !== activeFilter) return false;
        if (!q) return true;
        return normalizeLookup(w.name).includes(q);
      });

      pickerGrid.innerHTML = shown.map((w) => {
        const sel = normalizeLookup(w.name) === normalizeLookup(member.weapon) ? " selected" : "";
        const rec = w.recommended ? " recommended" : "";
        return `<button type="button" class="rot-picker-card${rec}${sel}" data-pick-val="${escapeHtml(w.name)}">
          ${w.recommended ? '<span class="rot-picker-rec-badge">REC</span>' : ""}
          <img src="${safeIcon(w.icon)}" alt="${escapeHtml(w.name)}" class="rot-picker-img rar-${w.rarity}" loading="lazy" />
          <span class="rot-picker-card-name">${escapeHtml(w.name)}</span>
          <span class="rot-picker-card-meta">${"★".repeat(Math.max(3, Math.min(5, w.rarity)))}</span>
        </button>`;
      }).join("");
    } else if (pickerCtx.mode === "artifact") {
      const member = rotTeamState.members[pickerCtx.slotIdx];
      const build = getBuild(member.id);
      const artSlot = pickerCtx.artSlot || 1;
      const curSet = artSlot === 2 ? member.artifactSet2 : member.artifactSet;
      const filters = [["ALL", "Todos los sets"], ["REC", "Recomendados"]];
      pickerFilters.innerHTML = filters.map(([val, lbl]) =>
        `<button type="button" class="rot-picker-filter-btn${activeFilter === val ? " active" : ""}" data-pf="${val}">${lbl}</button>`
      ).join("");

      const items = [];
      const seenA = new Set();
      (build.bestArtifacts || []).forEach((a) => {
        const vis = resolveArtifactVisual(a.set);
        const nk = normalizeLookup(vis.name);
        if (!seenA.has(nk)) {
          seenA.add(nk);
          items.push({ name: vis.name, icon: vis.icon, rarity: vis.rarity, recommended: true });
        }
      });
      artifactCatalog.forEach((a) => {
        const nk = normalizeLookup(a.name);
        if (!seenA.has(nk)) {
          seenA.add(nk);
          items.push({ name: a.name, icon: a.icon, rarity: a.rarity, recommended: false });
        }
      });

      const shown = items.filter((a) => {
        if (activeFilter === "REC" && !a.recommended) return false;
        if (!q) return true;
        return normalizeLookup(a.name).includes(q);
      });

      pickerGrid.innerHTML = shown.map((a) => {
        const sel = normalizeLookup(a.name) === normalizeLookup(curSet) ? " selected" : "";
        const rec = a.recommended ? " recommended" : "";
        const twoP = RotationEngine.getArtifactBonuses("2p2p", a.name, "", member.element).summary2p.split(" + ")[0];
        return `<button type="button" class="rot-picker-card${rec}${sel}" data-pick-val="${escapeHtml(a.name)}">
          ${a.recommended ? '<span class="rot-picker-rec-badge">REC</span>' : ""}
          <img src="${safeIcon(a.icon)}" alt="${escapeHtml(a.name)}" class="rot-picker-img rar-${a.rarity}" loading="lazy" />
          <span class="rot-picker-card-name">${escapeHtml(a.name)}</span>
          <span class="rot-picker-card-meta">${escapeHtml(twoP)}</span>
        </button>`;
      }).join("");
    }

    pickerFilters.querySelectorAll("[data-pf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        pickerCtx.filter = btn.dataset.pf;
        renderPickerContent();
      });
    });
    pickerGrid.querySelectorAll("[data-pick-val]").forEach((card) => {
      card.addEventListener("click", () => {
        const val = card.dataset.pickVal;
        const idx = pickerCtx.slotIdx;
        if (pickerCtx.mode === "character") {
          const build = getBuild(val);
          rotTeamState.presetKey = "custom";
          rotTeamState.members[idx] = RotationEngine.estimateCharacterStatsFromBuild(build, rotTeamState.investmentTier);
          rotTeamState.actions = RotationEngine.buildDefaultTeamActions(rotTeamState.members);
          closeVisualPicker();
          renderPresetPills();
          renderAll(true);
        } else if (pickerCtx.mode === "weapon") {
          const m = rotTeamState.members[idx];
          if (m) {
            m.weapon = val;
          }
          closeVisualPicker();
          renderAll(true);
        } else if (pickerCtx.mode === "artifact") {
          const m = rotTeamState.members[idx];
          if (m) {
            if (pickerCtx.artSlot === 2) m.artifactSet2 = val;
            else m.artifactSet = m.artifactMode === "4p" ? `${val} (4 piezas)` : val;
          }
          closeVisualPicker();
          renderAll(true);
        }
      });
    });
  };

  if (pickerSearch) pickerSearch.addEventListener("input", renderPickerContent);

  const openVisualPicker = (mode, slotIdx, artSlot) => {
    if (!pickerModal || !pickerTitle) return;
    const member = rotTeamState.members[slotIdx];
    pickerCtx = { mode: mode, slotIdx: slotIdx, artSlot: artSlot || 1, filter: "ALL" };
    if (pickerSearch) pickerSearch.value = "";
    if (mode === "character") pickerTitle.textContent = `Elegir personaje (Slot ${slotIdx + 1})`;
    else if (mode === "weapon") pickerTitle.textContent = `Elegir arma (${WEAPON_TYPE_ES[member.weaponType] || member.weaponType}) · ${member.name}`;
    else pickerTitle.textContent = `Elegir set de artefactos (${member.artifactMode === "2p2p" ? `2p #${artSlot}` : "4 piezas"}) · ${member.name}`;
    renderPickerContent();
    pickerModal.style.display = "flex";
    if (pickerSearch) setTimeout(() => pickerSearch.focus(), 40);
  };

  const getCurrentConfig = () => {
    const preset = RotationEngine.TEAM_PRESETS[rotTeamState.presetKey];
    return {
      name: preset ? preset.name : "Equipo libre",
      enemyLevel: rotTeamState.enemyLevel,
      baseResPct: rotTeamState.baseResPct,
      pingMs: rotTeamState.pingMs,
      members: rotTeamState.members,
      actions: rotTeamState.actions,
      talentBoostMap: externalTalentBoosts,
      extraTeamBuffs: {
        resShredPct: rotTeamState.extraResShredPct,
        defShredPct: rotTeamState.defShredPct,
        defIgnorePct: rotTeamState.defIgnorePct
      }
    };
  };

  const renderPresetPills = () => {
    const container = document.getElementById("rotPresetPills");
    if (!container) return;
    const keys = Object.keys(RotationEngine.TEAM_PRESETS || {});
    container.innerHTML = keys.map((key) => {
      const p = RotationEngine.TEAM_PRESETS[key];
      const active = rotTeamState.presetKey === key ? " active" : "";
      return `<button type="button" class="rot-preset-pill${active}" data-preset-key="${escapeHtml(key)}" title="${escapeHtml(p.subtitle || "")}">
        <span>${escapeHtml(p.name)}</span>
        <span class="rot-preset-tag">${escapeHtml(p.tag || "")}</span>
      </button>`;
    }).join("");

    container.querySelectorAll(".rot-preset-pill").forEach((btn) => {
      btn.addEventListener("click", () => loadTeamPreset(btn.dataset.presetKey));
    });
  };

  const syncToggleControls = () => {
    document.querySelectorAll("#rotInvestmentGroup .rot-seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.investment === rotTeamState.investmentTier);
    });
    document.querySelectorAll("#rotPingGroup .rot-seg-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.ping) === Number(rotTeamState.pingMs));
    });
    document.querySelectorAll("#rotModeToggle .rot-seg-btn").forEach((btn) => {
      const isAdv = btn.dataset.rotMode === "advanced";
      btn.classList.toggle("active", isAdv === rotTeamState.advancedMode);
    });
    const advPanel = document.getElementById("rotAdvancedPanel");
    if (advPanel) advPanel.style.display = rotTeamState.advancedMode ? "block" : "none";
    const clearBtn = document.getElementById("btnRotClearBaseline");
    if (clearBtn) clearBtn.style.display = rotTeamState.baselineA ? "inline-flex" : "none";
    const pingInput = document.getElementById("rotPingMs");
    if (pingInput && document.activeElement !== pingInput) pingInput.value = String(rotTeamState.pingMs);
  };

  const renderVerdictAndCharts = (res) => {
    const gradeEl = document.getElementById("rotTeamGrade");
    const headlineEl = document.getElementById("rotVerdictHeadline");
    const summaryEl = document.getElementById("rotVerdictSummary");
    const chipsEl = document.getElementById("rotSynergyChips");
    const kpiEl = document.getElementById("rotKpiGrid");
    const shareBarEl = document.getElementById("rotDpsShareBar");
    const shareLegendEl = document.getElementById("rotDpsShareLegend");
    const diagEl = document.getElementById("rotDiagnosisList");
    const bannerEl = document.getElementById("rotCompareBanner");

    if (gradeEl && res.diagnosis) {
      gradeEl.textContent = res.diagnosis.grade;
      gradeEl.className = `rot-grade-badge grade-${res.diagnosis.grade.toLowerCase()}`;
    }
    if (headlineEl && res.diagnosis) headlineEl.textContent = res.diagnosis.headline;
    if (summaryEl && res.diagnosis) summaryEl.textContent = res.diagnosis.summary;

    if (chipsEl) {
      const resChips = (res.resonances || []).map((r) =>
        `<span class="rot-synergy-chip" title="${escapeHtml(r.summary)}">${escapeHtml(r.name)}</span>`
      );
      const rxChips = (res.reactions || []).slice(0, 3).map((rx) =>
        `<span class="rot-synergy-chip rx">${escapeHtml(rx.label)}</span>`
      );
      chipsEl.innerHTML = [...resChips, ...rxChips].join("");
    }

    const okErCount = res.perCharacter.filter((c) => c.erStatus === "ok").length;
    if (kpiEl) {
      kpiEl.innerHTML = `
        <div class="rot-kpi-card">
          <span class="label">DPS del equipo</span>
          <strong class="value">${formatNum(res.teamDps)}</strong>
          <span class="sub">por segundo</span>
        </div>
        <div class="rot-kpi-card">
          <span class="label">Daño por rotación</span>
          <strong class="value">${formatNum(res.teamTotalDamage)}</strong>
          <span class="sub">${res.swapsCount} cambios</span>
        </div>
        <div class="rot-kpi-card">
          <span class="label">Duración real</span>
          <strong class="value">${res.totalDurationSec.toFixed(1)} s</strong>
          <span class="sub">Ping ${res.pingMs} ms (-${res.pingPenaltyPct.toFixed(1)}%)</span>
        </div>
        <div class="rot-kpi-card">
          <span class="label">Energía del equipo</span>
          <strong class="value">${okErCount}/4 OK</strong>
          <span class="sub">Q disponible</span>
        </div>
      `;
    }

    if (shareBarEl) {
      shareBarEl.innerHTML = res.perCharacter.map((c) =>
        `<div class="rot-share-seg" style="width:${Math.max(0, c.sharePct).toFixed(2)}%;background:${c.color};" title="${escapeHtml(c.name)}: ${c.sharePct.toFixed(1)}% del daño"></div>`
      ).join("");
    }
    if (shareLegendEl) {
      shareLegendEl.innerHTML = res.perCharacter.map((c) => `
        <div class="rot-legend-item">
          <span class="rot-legend-dot" style="background:${c.color};"></span>
          <div class="rot-legend-copy">
            <span class="rot-legend-name">${escapeHtml(c.name)} (C${c.constellation})</span>
            <span class="rot-legend-meta">${c.sharePct.toFixed(1)}% daño · ${c.fieldTimePct.toFixed(0)}% campo</span>
          </div>
        </div>
      `).join("");
    }

    if (diagEl && res.diagnosis) {
      diagEl.innerHTML = res.diagnosis.checks.map((ck) => `
        <div class="rot-diag-item ${ck.level}">
          <span class="rot-diag-title">${escapeHtml(ck.title)}</span>
          <span class="rot-diag-detail">${escapeHtml(ck.detail)}</span>
        </div>
      `).join("");
    }

    if (bannerEl) {
      if (rotTeamState.baselineA) {
        const cmp = RotationEngine.compareTeamRotations(rotTeamState.baselineA, res);
        const sign = cmp.deltaDpsPct >= 0 ? "+" : "";
        const cls = cmp.winner === "tie" ? "" : (cmp.deltaDpsPct > 0 ? " up" : " down");
        bannerEl.className = `rot-compare-banner${cls}`;
        bannerEl.style.display = "flex";
        bannerEl.innerHTML = `
          <span><strong>Comparando vs Baseline A (${escapeHtml(cmp.a.name)}):</strong> ${formatNum(cmp.a.teamDps)} → <strong>${formatNum(cmp.b.teamDps)} DPS</strong></span>
          <span><strong>${sign}${cmp.deltaDpsPct.toFixed(2)}% DPS (${sign}${formatNum(cmp.deltaDpsAbs)})</strong> · Duración: ${cmp.deltaDurationSec >= 0 ? "+" : ""}${cmp.deltaDurationSec.toFixed(2)} s</span>
        `;
      } else {
        bannerEl.style.display = "none";
      }
    }
  };

  const renderPartyCards = (res, rebuildCards) => {
    const grid = document.getElementById("rotPartyGrid");
    if (!grid) return;

    if (!rebuildCards && grid.children.length === 4) {
      res.perCharacter.forEach((c, idx) => {
        const card = grid.querySelector(`.rot-member-card[data-slot="${idx}"]`);
        if (!card) return;
        const shareTxt = card.querySelector(".rot-live-share");
        if (shareTxt) shareTxt.textContent = `${c.sharePct.toFixed(1)}% · ${formatNum(c.dps)} DPS`;
        const barFill = card.querySelector(".rot-mini-bar > span");
        if (barFill) barFill.style.width = `${Math.min(100, c.sharePct).toFixed(1)}%`;
        const erPill = card.querySelector(".rot-er-pill");
        if (erPill) {
          erPill.className = `rot-er-pill ${c.erStatus}`;
          erPill.textContent = c.burstCost > 0 ? `ER ${Math.round(c.currentErPct)}% / ${c.erRequiredPct}%` : "Sin Q";
        }
        const m = rotTeamState.members[idx];
        const preview = card.querySelector(".rot-member-stats-preview");
        if (preview && m) {
          preview.innerHTML = `
            <span>${escapeHtml(m.scalingKind)}: ${formatNum(m.scalingStat)}</span>
            <span>CRIT: ${Math.round(m.critRate)}/${Math.round(m.critDmg)}</span>
            <span>EM: ${formatNum(m.em)}</span>
          `;
        }
        const noteEl = card.querySelector(".rot-const-note");
        if (noteEl) {
          if (c.constellationNotes && c.constellationNotes.length > 0) {
            noteEl.style.display = "block";
            noteEl.textContent = c.constellationNotes.join(" · ");
          } else {
            noteEl.style.display = "none";
          }
        }
        ["na", "e", "q"].forEach((slot) => {
          const lbl = card.querySelector(`[data-tal-lbl="${slot}"]`);
          if (lbl && c.talentBonuses) {
            const bVal = c.talentBonuses[slot] || 0;
            lbl.innerHTML = `${slot.toUpperCase()}${bVal > 0 ? ` <em>+${bVal}</em>` : ""}`;
          }
        });
      });
      return;
    }

    grid.innerHTML = rotTeamState.members.map((m, idx) => {
      const c = res.perCharacter[idx] || {
        sharePct: 0, dps: 0, erRequiredPct: 100, erStatus: "ok",
        currentErPct: m.currentErPct, burstCost: m.burstCost,
        talentBonuses: { na: 0, e: 0, q: 0 }, constellationNotes: []
      };
      const elColor = RotationEngine.ELEMENT_COLORS[m.element] || "#60a5fa";
      const weapVis = resolveWeaponVisual(m.weapon, m.weaponType, 4);
      const art1Vis = resolveArtifactVisual(m.artifactSet);
      const art2Vis = resolveArtifactVisual(m.artifactSet2 || m.artifactSet);
      const is2p2p = m.artifactMode === "2p2p";
      const erLabel = c.burstCost > 0 ? `ER ${Math.round(c.currentErPct)}% / ${c.erRequiredPct}%` : "Sin Q";
      const isOpen = rotTeamState.openDetails[idx] ? " open" : "";
      const talents = m.talents || { na: 9, e: 9, q: 9 };
      const bonus = c.talentBonuses || { na: 0, e: 0, q: 0 };
      const cNoteText = (c.constellationNotes || []).join(" · ");

      const artBlockHtml = is2p2p
        ? `<div class="rot-art-2p-grid">
            <button type="button" class="rot-visual-trigger" data-open-art="${idx}" data-art-slot="1" title="Elegir primer set (2 piezas)">
              <img src="${safeIcon(art1Vis.icon)}" alt="${escapeHtml(art1Vis.name)}" class="rot-visual-thumb rar-${art1Vis.rarity}" loading="lazy" />
              <div class="rot-visual-copy">
                <span class="rot-visual-title">${escapeHtml(art1Vis.name)}</span>
                <span class="rot-visual-sub">2 piezas</span>
              </div>
            </button>
            <button type="button" class="rot-visual-trigger" data-open-art="${idx}" data-art-slot="2" title="Elegir segundo set (2 piezas)">
              <img src="${safeIcon(art2Vis.icon)}" alt="${escapeHtml(art2Vis.name)}" class="rot-visual-thumb rar-${art2Vis.rarity}" loading="lazy" />
              <div class="rot-visual-copy">
                <span class="rot-visual-title">${escapeHtml(art2Vis.name)}</span>
                <span class="rot-visual-sub">2 piezas</span>
              </div>
            </button>
          </div>`
        : `<button type="button" class="rot-visual-trigger" data-open-art="${idx}" data-art-slot="1" title="Cambiar set de 4 piezas">
            <img src="${safeIcon(art1Vis.icon)}" alt="${escapeHtml(art1Vis.name)}" class="rot-visual-thumb rar-${art1Vis.rarity}" loading="lazy" />
            <div class="rot-visual-copy">
              <span class="rot-visual-title">${escapeHtml(art1Vis.name)}</span>
              <span class="rot-visual-sub">4 piezas · Clic para cambiar</span>
            </div>
          </button>`;

      return `
        <article class="rot-member-card" data-slot="${idx}" style="--el-color:${elColor};">
          <button type="button" class="rot-char-trigger" data-open-char="${idx}" title="Cambiar personaje">
            <img src="${safeIcon(m.icon)}" alt="${escapeHtml(m.name)}" class="rot-member-avatar" loading="lazy" />
            <div class="rot-member-head">
              <div class="rot-member-slot-row">
                <span class="rot-role-badge">${escapeHtml(ROLE_LABELS[m.roleCategory] || "Soporte")}</span>
                <span class="rot-el-label">${escapeHtml(m.element)}</span>
              </div>
              <span class="rot-char-name">${escapeHtml(m.name)}</span>
            </div>
            <span class="rot-change-hint">Cambiar</span>
          </button>

          <div class="rot-ct-row">
            <div class="rot-ct-field">
              <label for="rotConst_${idx}">Constel.</label>
              <select id="rotConst_${idx}" class="input-field rot-const-select" data-slot-const="${idx}">
                ${[0, 1, 2, 3, 4, 5, 6].map((cv) => `<option value="${cv}"${Number(m.constellation) === cv ? " selected" : ""}>C${cv}</option>`).join("")}
              </select>
            </div>
            <div class="rot-ct-field">
              <label>Talentos (base + C3/C5)</label>
              <div class="rot-talents-triple">
                ${["na", "e", "q"].map((sl) => `
                  <div class="rot-tal-cell">
                    <span class="rot-tal-lbl" data-tal-lbl="${sl}">${sl.toUpperCase()}${bonus[sl] > 0 ? ` <em>+${bonus[sl]}</em>` : ""}</span>
                    <input type="number" class="input-field rot-tal-input" data-slot-tal="${idx}" data-tal-key="${sl}" min="1" max="10" value="${talents[sl]}" aria-label="Talento ${sl.toUpperCase()} de ${escapeHtml(m.name)}" />
                  </div>
                `).join("")}
              </div>
            </div>
          </div>

          <div class="rot-const-note" style="display:${cNoteText ? "block" : "none"};">${escapeHtml(cNoteText)}</div>

          <div class="rot-member-field">
            <label>Arma y Refinamiento</label>
            <div class="rot-weapon-row">
              <button type="button" class="rot-visual-trigger" data-open-weap="${idx}" title="Cambiar arma">
                <img src="${safeIcon(weapVis.icon)}" alt="${escapeHtml(weapVis.name)}" class="rot-visual-thumb rar-${weapVis.rarity}" loading="lazy" />
                <div class="rot-visual-copy">
                  <span class="rot-visual-title">${escapeHtml(weapVis.name)}</span>
                  <span class="rot-visual-sub">${"★".repeat(Math.max(3, Math.min(5, weapVis.rarity)))} · ${escapeHtml(WEAPON_TYPE_ES[m.weaponType] || "")}</span>
                </div>
              </button>
              <select class="input-field rot-ref-select" data-slot-ref="${idx}" aria-label="Refinamiento de arma">
                ${[1, 2, 3, 4, 5].map((rv) => `<option value="${rv}"${Number(m.weaponRefinement) === rv ? " selected" : ""}>R${rv}</option>`).join("")}
              </select>
            </div>
          </div>

          <div class="rot-member-field">
            <div class="rot-art-header">
              <label style="margin:0;">Artefactos</label>
              <div class="rot-art-mode-toggle" role="group" aria-label="Modo de artefactos">
                <button type="button" class="rot-art-mode-btn${!is2p2p ? " active" : ""}" data-art-mode="${idx}" data-mode-val="4p">4p</button>
                <button type="button" class="rot-art-mode-btn${is2p2p ? " active" : ""}" data-art-mode="${idx}" data-mode-val="2p2p">2p+2p</button>
              </div>
            </div>
            ${artBlockHtml}
          </div>

          <div class="rot-member-metrics">
            <div class="rot-member-metric-row">
              <span class="rot-live-share">${c.sharePct.toFixed(1)}% · ${formatNum(c.dps)} DPS</span>
              <span class="rot-er-pill ${c.erStatus}">${escapeHtml(erLabel)}</span>
            </div>
            <div class="rot-mini-bar"><span style="width:${Math.min(100, c.sharePct).toFixed(1)}%;"></span></div>
          </div>

          <div class="rot-member-stats-preview">
            <span>${escapeHtml(m.scalingKind)}: ${formatNum(m.scalingStat)}</span>
            <span>CRIT: ${Math.round(m.critRate)}/${Math.round(m.critDmg)}</span>
            <span>EM: ${formatNum(m.em)}</span>
          </div>

          <details class="rot-member-advanced" data-slot-details="${idx}"${isOpen}>
            <summary>Ajustar stats (Nv. ${m.charLevel})</summary>
            <div class="rot-tal-quick-btns">
              <button type="button" class="rot-tal-quick-btn" data-quick-tal="${idx}" data-tal-val="9">Tal. 9/9/9</button>
              <button type="button" class="rot-tal-quick-btn" data-quick-tal="${idx}" data-tal-val="10">Tal. 10/10/10</button>
            </div>
            <div class="rot-member-adv-grid">
              <div class="form-group">
                <label for="rotStat_${idx}_scalingStat">${escapeHtml(m.scalingKind)} Base</label>
                <input type="number" id="rotStat_${idx}_scalingStat" class="input-field rot-stat-inp" data-slot="${idx}" data-stat="scalingStat" value="${Math.round(m.scalingStat)}" step="10" min="0" aria-label="Slot ${idx + 1} (${escapeHtml(m.name)}): ${escapeHtml(m.scalingKind)} Base" />
              </div>
              <div class="form-group">
                <label for="rotStat_${idx}_em">Maestría (EM)</label>
                <input type="number" id="rotStat_${idx}_em" class="input-field rot-stat-inp" data-slot="${idx}" data-stat="em" value="${Math.round(m.em)}" step="5" min="0" aria-label="Slot ${idx + 1} (${escapeHtml(m.name)}): Maestría (EM)" />
              </div>
              <div class="form-group">
                <label for="rotStat_${idx}_critRate">Prob. CRIT (%)</label>
                <input type="number" id="rotStat_${idx}_critRate" class="input-field rot-stat-inp" data-slot="${idx}" data-stat="critRate" value="${m.critRate}" step="1" min="0" max="100" aria-label="Slot ${idx + 1} (${escapeHtml(m.name)}): Prob. CRIT (%)" />
              </div>
              <div class="form-group">
                <label for="rotStat_${idx}_critDmg">Daño CRIT (%)</label>
                <input type="number" id="rotStat_${idx}_critDmg" class="input-field rot-stat-inp" data-slot="${idx}" data-stat="critDmg" value="${m.critDmg}" step="2" min="0" max="500" aria-label="Slot ${idx + 1} (${escapeHtml(m.name)}): Daño CRIT (%)" />
              </div>
              <div class="form-group">
                <label for="rotStat_${idx}_dmgBonusPct">Bono Daño (%)</label>
                <input type="number" id="rotStat_${idx}_dmgBonusPct" class="input-field rot-stat-inp" data-slot="${idx}" data-stat="dmgBonusPct" value="${m.dmgBonusPct}" step="2" min="0" max="400" aria-label="Slot ${idx + 1} (${escapeHtml(m.name)}): Bono Daño (%)" />
              </div>
              <div class="form-group">
                <label for="rotStat_${idx}_currentErPct">Recarga actual (%)</label>
                <input type="number" id="rotStat_${idx}_currentErPct" class="input-field rot-stat-inp" data-slot="${idx}" data-stat="currentErPct" value="${Math.round(m.currentErPct)}" step="5" min="100" max="400" aria-label="Slot ${idx + 1} (${escapeHtml(m.name)}): Recarga actual (%)" />
              </div>
              <div class="form-group">
                <label for="rotStat_${idx}_burstCost">Coste Q</label>
                <input type="number" id="rotStat_${idx}_burstCost" class="input-field rot-stat-inp" data-slot="${idx}" data-stat="burstCost" value="${Math.round(m.burstCost)}" step="10" min="0" max="100" aria-label="Slot ${idx + 1} (${escapeHtml(m.name)}): Coste Q" />
              </div>
              <div class="form-group">
                <label for="rotStat_${idx}_reactionBonusPct">Bono Reac. (%)</label>
                <input type="number" id="rotStat_${idx}_reactionBonusPct" class="input-field rot-stat-inp" data-slot="${idx}" data-stat="reactionBonusPct" value="${Math.round(m.reactionBonusPct)}" step="2" min="0" max="200" aria-label="Slot ${idx + 1} (${escapeHtml(m.name)}): Bono Reac. (%)" />
              </div>
            </div>
          </details>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-open-char]").forEach((btn) => {
      btn.addEventListener("click", () => openVisualPicker("character", Number(btn.dataset.openChar)));
    });
    grid.querySelectorAll("[data-open-weap]").forEach((btn) => {
      btn.addEventListener("click", () => openVisualPicker("weapon", Number(btn.dataset.openWeap)));
    });
    grid.querySelectorAll("[data-open-art]").forEach((btn) => {
      btn.addEventListener("click", () => openVisualPicker("artifact", Number(btn.dataset.openArt), Number(btn.dataset.artSlot)));
    });

    grid.querySelectorAll("[data-slot-const]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const idx = Number(sel.dataset.slotConst);
        if (rotTeamState.members[idx]) rotTeamState.members[idx].constellation = Number(sel.value) || 0;
        recalcOnly();
      });
    });

    grid.querySelectorAll("[data-slot-ref]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const idx = Number(sel.dataset.slotRef);
        if (rotTeamState.members[idx]) rotTeamState.members[idx].weaponRefinement = Number(sel.value) || 1;
        recalcOnly();
      });
    });

    grid.querySelectorAll("[data-slot-tal]").forEach((inp) => {
      const onTal = () => {
        const idx = Number(inp.dataset.slotTal);
        const key = inp.dataset.talKey;
        const m = rotTeamState.members[idx];
        if (!m) return;
        if (!m.talents) m.talents = { na: 9, e: 9, q: 9 };
        m.talents[key] = Math.max(1, Math.min(10, Number(inp.value) || 1));
        recalcOnly();
      };
      inp.addEventListener("input", onTal);
      inp.addEventListener("change", onTal);
    });

    grid.querySelectorAll("[data-quick-tal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.quickTal);
        const v = Number(btn.dataset.talVal) || 9;
        const m = rotTeamState.members[idx];
        if (!m) return;
        m.talents = { na: v, e: v, q: v };
        renderAll(true);
      });
    });

    grid.querySelectorAll("[data-art-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.artMode);
        const modeVal = btn.dataset.modeVal;
        const m = rotTeamState.members[idx];
        if (!m) return;
        m.artifactMode = modeVal;
        if (modeVal === "2p2p" && !m.artifactSet2) {
          const b = getBuild(m.id);
          const alt = (b.bestArtifacts && b.bestArtifacts[1] && b.bestArtifacts[1].set)
            ? resolveArtifactVisual(b.bestArtifacts[1].set).name
            : "Final del Gladiador";
          m.artifactSet2 = alt;
        }
        renderAll(true);
      });
    });

    grid.querySelectorAll("[data-slot-details]").forEach((det) => {
      det.addEventListener("toggle", () => {
        rotTeamState.openDetails[Number(det.dataset.slotDetails)] = det.open;
      });
    });

    grid.querySelectorAll(".rot-stat-inp").forEach((inp) => {
      const onChange = () => {
        const idx = Number(inp.dataset.slot);
        const stat = inp.dataset.stat;
        const m = rotTeamState.members[idx];
        if (!m) return;
        m[stat] = Number(inp.value) || 0;
        recalcOnly();
      };
      inp.addEventListener("input", onChange);
      inp.addEventListener("change", onChange);
    });
  };

  const renderTimeline = (res) => {
    const flowEl = document.getElementById("rotVisualFlow");
    const barsEl = document.getElementById("rotTimelineBars");
    if (flowEl) {
      flowEl.innerHTML = res.timelineSteps.map((step, i) => `
        <div class="rot-step-chip" style="--el-color:${step.color};">
          <div class="rot-step-top">
            <div class="rot-step-char">
              <img src="${safeIcon(step.icon)}" alt="${escapeHtml(step.memberName)}" loading="lazy" />
              <span>${escapeHtml(step.memberName)}</span>
            </div>
            <span class="rot-step-btn-tag">${escapeHtml(step.inputLabel || step.actionTag)}</span>
          </div>
          <span class="rot-step-label">${escapeHtml(step.label)}</span>
          <div class="rot-step-foot">
            <span>${step.durationSec.toFixed(1)} s</span>
            <span>${formatNum(step.avgDamage)}</span>
          </div>
        </div>
        ${i < res.timelineSteps.length - 1 ? '<span class="rot-step-arrow" aria-hidden="true">→</span>' : ""}
      `).join("");
    }

    if (barsEl) {
      const totalBase = res.baseAnimSec || 1;
      const trackSegs = res.timelineSteps.map((step) =>
        `<div class="rot-timeline-seg" style="width:${((step.durationSec / totalBase) * 100).toFixed(2)}%;background:${step.color};" title="${escapeHtml(step.memberName)} · ${escapeHtml(step.inputLabel || step.actionTag)} (${step.durationSec.toFixed(1)}s)"></div>`
      ).join("");
      const buffRows = (res.buffWindows || []).map((bf) => `
        <div class="rot-buff-row">
          <span>${escapeHtml(bf.label)}</span>
          <div class="rot-buff-track">
            <div class="rot-buff-fill" style="left:${bf.startPct}%;width:${bf.widthPct}%;background:${bf.color};"></div>
          </div>
        </div>
      `).join("");
      barsEl.innerHTML = `<div class="rot-timeline-track">${trackSegs}</div>${buffRows}`;
    }
  };

  const renderBreakdownRows = (res) => {
    const bodyEl = document.getElementById("rotBreakdownBody");
    if (!bodyEl) return;
    bodyEl.innerHTML = res.timelineSteps.map((s) => `
      <tr>
        <td><strong>${escapeHtml(s.memberName)}</strong></td>
        <td>${escapeHtml(s.inputLabel || s.actionTag)} · ${escapeHtml(s.label)} <span style="color:#94a3b8;font-size:0.74rem;">×${s.hits}</span></td>
        <td>${escapeHtml(REACTION_LABELS[s.reaction] || s.reaction)}</td>
        <td>${formatNum(s.avgDamage)}</td>
        <td>${s.sharePct.toFixed(1)}%</td>
        <td>${(s.multipliers.defMult * 100).toFixed(1)}%</td>
        <td>${(s.multipliers.resMult * 100).toFixed(1)}%</td>
        <td>${s.multipliers.critMultAvg.toFixed(2)}×</td>
      </tr>
    `).join("");
  };

  const renderAdvancedEditor = (res) => {
    const editorEl = document.getElementById("rotActionsEditor");
    if (editorEl) {
      const inputTypes = RotationEngine.ACTION_INPUT_TYPES || {};
      const memberOpts = (selectedIdx) => rotTeamState.members.map((m, idx) =>
        `<option value="${idx}"${idx === selectedIdx ? " selected" : ""}>${idx + 1}. ${escapeHtml(m.name)}</option>`
      ).join("");
      const inputOpts = (selectedInput) => Object.values(inputTypes).map((it) =>
        `<option value="${it.id}"${it.id === selectedInput ? " selected" : ""}>${escapeHtml(it.label)}</option>`
      ).join("");
      const rxOpts = (selectedRx) => Object.keys(REACTION_LABELS).map((k) =>
        `<option value="${k}"${k === selectedRx ? " selected" : ""}>${escapeHtml(REACTION_LABELS[k])}</option>`
      ).join("");

      editorEl.innerHTML = rotTeamState.actions.map((act, idx) => `
        <div class="rot-adv-action-row" data-act-idx="${idx}">
          <select class="input-field rot-a-member" aria-label="Personaje">${memberOpts(Number(act.memberIndex) || 0)}</select>
          <select class="input-field rot-a-input" aria-label="Tipo de pulsación">${inputOpts(act.inputType || "e_tap")}</select>
          <input type="text" class="input-field rot-a-label" value="${escapeHtml(act.label || "")}" placeholder="Acción" aria-label="Descripción" />
          <input type="number" class="input-field rot-a-tal" value="${act.talentPct}" step="5" title="Talento %" aria-label="Talento %" />
          <input type="number" class="input-field rot-a-hits" value="${act.hits}" min="1" max="40" title="Golpes" aria-label="Golpes" />
          <input type="number" class="input-field rot-a-dur" value="${act.durationSec}" step="0.2" min="0.4" max="20" title="Duración (s)" aria-label="Duración en segundos" />
          <select class="input-field rot-a-rx" aria-label="Reacción">${rxOpts(act.reaction || "none")}</select>
          <label class="rot-action-direct-lbl" title="Talento directo Lunar/Estelar (3x)">
            <input type="checkbox" class="rot-a-direct"${act.isDirectTalent ? " checked" : ""} /> 3x
          </label>
          <button type="button" class="action-btn danger btn-sm rot-a-del" title="Eliminar paso" aria-label="Eliminar paso">✕</button>
        </div>
      `).join("");

      editorEl.querySelectorAll(".rot-adv-action-row").forEach((row) => {
        const idx = Number(row.dataset.actIdx);
        const syncAct = () => {
          const a = rotTeamState.actions[idx];
          if (!a) return;
          const itKey = row.querySelector(".rot-a-input").value;
          const itDef = inputTypes[itKey] || inputTypes.e_tap;
          a.memberIndex = Number(row.querySelector(".rot-a-member").value) || 0;
          a.inputType = itKey;
          a.talentSlot = itDef ? itDef.slot : "e";
          a.actionTag = itDef ? itDef.label : itKey;
          a.label = row.querySelector(".rot-a-label").value;
          a.talentPct = Number(row.querySelector(".rot-a-tal").value) || 0;
          a.hits = Math.max(1, Number(row.querySelector(".rot-a-hits").value) || 1);
          a.durationSec = Math.max(0.4, Number(row.querySelector(".rot-a-dur").value) || 1);
          a.reaction = row.querySelector(".rot-a-rx").value;
          a.isDirectTalent = !!row.querySelector(".rot-a-direct").checked;
          recalcOnly();
        };
        row.querySelectorAll("input, select").forEach((inp) => {
          inp.addEventListener("input", syncAct);
          inp.addEventListener("change", syncAct);
        });
        row.querySelector(".rot-a-del").addEventListener("click", () => {
          if (rotTeamState.actions.length <= 1) return;
          rotTeamState.actions.splice(idx, 1);
          renderAll(false);
        });
      });
    }
    renderBreakdownRows(res);
  };

  const recalcOnly = () => {
    const res = RotationEngine.simulateTeamRotation(getCurrentConfig());
    renderVerdictAndCharts(res);
    renderPartyCards(res, false);
    renderTimeline(res);
    if (rotTeamState.advancedMode) renderBreakdownRows(res);
    return res;
  };

  const renderAll = (rebuildCards = true) => {
    syncToggleControls();
    const res = RotationEngine.simulateTeamRotation(getCurrentConfig());
    renderVerdictAndCharts(res);
    renderPartyCards(res, rebuildCards);
    renderTimeline(res);
    if (rotTeamState.advancedMode) renderAdvancedEditor(res);
    return res;
  };

  const loadTeamPreset = (presetKey) => {
    const preset = RotationEngine.TEAM_PRESETS[presetKey] || RotationEngine.TEAM_PRESETS.mavuika_melt_kazuha;
    rotTeamState.presetKey = preset.id;
    rotTeamState.members = preset.memberIds.map((id, i) => {
      const base = RotationEngine.estimateCharacterStatsFromBuild(getBuild(id), rotTeamState.investmentTier);
      const ov = (preset.overrides && preset.overrides[i]) ? preset.overrides[i] : null;
      if (!ov) return base;
      return {
        ...base,
        ...ov,
        talents: ov.talents ? { ...ov.talents } : { ...base.talents }
      };
    });
    rotTeamState.actions = (preset.actions && preset.actions.length > 0)
      ? preset.actions.map((a) => ({ ...a }))
      : RotationEngine.buildDefaultTeamActions(rotTeamState.members);
    renderPresetPills();
    renderAll(true);
  };

  document.querySelectorAll("#rotInvestmentGroup .rot-seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      rotTeamState.investmentTier = btn.dataset.investment || "kqm";
      rotTeamState.members = rotTeamState.members.map((m) => {
        const fresh = RotationEngine.estimateCharacterStatsFromBuild(getBuild(m.id), rotTeamState.investmentTier);
        return {
          ...fresh,
          constellation: m.constellation,
          talents: m.talents,
          artifactMode: m.artifactMode,
          artifactSet2: m.artifactSet2
        };
      });
      renderAll(true);
    });
  });

  document.querySelectorAll("#rotPingGroup .rot-seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      rotTeamState.pingMs = Number(btn.dataset.ping) || 80;
      syncToggleControls();
      recalcOnly();
    });
  });

  document.querySelectorAll("#rotModeToggle .rot-seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      rotTeamState.advancedMode = btn.dataset.rotMode === "advanced";
      renderAll(false);
    });
  });

  const pinBtn = document.getElementById("btnRotPinBaseline");
  if (pinBtn) {
    pinBtn.addEventListener("click", () => {
      const snap = RotationEngine.simulateTeamRotation(getCurrentConfig());
      rotTeamState.baselineA = JSON.parse(JSON.stringify(snap));
      renderAll(false);
    });
  }
  const clearBtn = document.getElementById("btnRotClearBaseline");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      rotTeamState.baselineA = null;
      renderAll(false);
    });
  }

  const autoBtn = document.getElementById("btnRotAutoTimeline");
  if (autoBtn) {
    autoBtn.addEventListener("click", () => {
      rotTeamState.actions = RotationEngine.buildDefaultTeamActions(rotTeamState.members);
      renderAll(false);
    });
  }

  const addStepBtn = document.getElementById("btnRotAddAction");
  if (addStepBtn) {
    addStepBtn.addEventListener("click", () => {
      rotTeamState.actions.push({
        memberIndex: 0,
        inputType: "e_tap",
        talentSlot: "e",
        actionTag: "E (Pulsar)",
        label: "Acción extra",
        talentPct: 200,
        hits: 1,
        durationSec: 1.5,
        hitlagFrames: 0,
        reaction: "none",
        isDirectTalent: false
      });
      renderAll(false);
    });
  }

  [
    ["rotEnemyLevel", "enemyLevel"],
    ["rotEnemyRes", "baseResPct"],
    ["rotExtraResShred", "extraResShredPct"],
    ["rotDefShred", "defShredPct"],
    ["rotDefIgnore", "defIgnorePct"],
    ["rotPingMs", "pingMs"]
  ].forEach(([elId, field]) => {
    const el = document.getElementById(elId);
    if (!el) return;
    const handler = () => {
      rotTeamState[field] = Number(el.value) || 0;
      if (field === "pingMs") syncToggleControls();
      recalcOnly();
    };
    el.addEventListener("input", handler);
    el.addEventListener("change", handler);
  });

  const buildRotationShareUrl = () => {
    const membersCode = rotTeamState.members
      .map((m) => `${m.id}:c${m.constellation || 0}:r${m.weaponRefinement || 1}`)
      .join(",");
    const inv = rotTeamState.investmentTier || "kqm";
    const ping = Number(rotTeamState.pingMs) || 80;
    return `${window.location.origin}/?rot=${encodeURIComponent(membersCode)}&inv=${encodeURIComponent(inv)}&ping=${ping}#theory`;
  };

  const rotShareBtn = document.getElementById("btnRotShareLink");
  if (rotShareBtn) {
    rotShareBtn.addEventListener("click", () => {
      spiriflyShareUrl(buildRotationShareUrl(), "Rotación DPS — Spirifly", "🔗 Enlace de rotación y equipo copiado al portapapeles");
    });
  }

  const rotShareCardBtn = document.getElementById("btnRotShareCard");
  if (rotShareCardBtn) {
    rotShareCardBtn.addEventListener("click", () => {
      if (typeof SpiriflyShareCards === "undefined") return;
      const simRes = RotationEngine.simulateTeamRotation(getCurrentConfig());
      SpiriflyShareCards.openRotationCard(simRes, rotTeamState, state.lang, buildRotationShareUrl());
    });
  }

  loadTeamPreset("mavuika_melt_kazuha");

  // Hidratar equipo y rotación desde enlace compartido (?rot=id:c0:r1,...&inv=kqm&ping=80)
  try {
    const rotParams = new URLSearchParams(window.location.search);
    const rawRot = rotParams.get("rot");
    if (rawRot) {
      const invParam = (rotParams.get("inv") || "").trim().toLowerCase();
      if (["f2p", "kqm", "r1"].includes(invParam)) rotTeamState.investmentTier = invParam;
      const pingParam = parseInt(rotParams.get("ping"), 10);
      if (Number.isFinite(pingParam) && pingParam >= 0 && pingParam <= 500) rotTeamState.pingMs = pingParam;

      const parsedMembers = [];
      rawRot.split(",").slice(0, 4).forEach((entry) => {
        const m = /^([a-z0-9_\-]+)(?::c([0-6]))?(?::r([1-5]))?$/i.exec(entry.trim());
        if (!m) return;
        const build = getBuild(m[1]);
        if (!build) return;
        const member = RotationEngine.estimateCharacterStatsFromBuild(build, rotTeamState.investmentTier);
        if (m[2] !== undefined) member.constellation = Number(m[2]);
        if (m[3] !== undefined) member.weaponRefinement = Number(m[3]);
        parsedMembers.push(member);
      });

      if (parsedMembers.length > 0) {
        while (parsedMembers.length < 4) {
          parsedMembers.push(rotTeamState.members[parsedMembers.length] || rotTeamState.members[0]);
        }
        rotTeamState.members = parsedMembers.slice(0, 4);
        rotTeamState.presetKey = "custom";
        rotTeamState.actions = RotationEngine.buildDefaultTeamActions(rotTeamState.members);
        document.querySelector('[data-tab="theory"]')?.click();
        document.getElementById("btnTheorySubRotations")?.click();
        renderPresetPills();
        renderAll(true);
      }
    }
  } catch (e) {
    console.warn("[Spirifly] Error hidratando ?rot=:", e);
  }
}

async function spiriflyShareUrl(url, title, toastMsg) {
  const isCoarse = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  if (isCoarse && typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({ title: title || document.title, url });
      return true;
    } catch (err) {
      if (err && err.name === "AbortError") return false;
    }
  }
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(url);
      if (typeof showSynthToast === "function") showSynthToast(toastMsg || "🔗 Enlace copiado al portapapeles");
      return true;
    }
  } catch (_) {}
  if (typeof showSynthToast === "function") showSynthToast(`Enlace: ${escapeHtml(url)}`);
  return false;
}
if (typeof window !== "undefined") window.spiriflyShareUrl = spiriflyShareUrl;

let _globalStatsSummaryCache = null;
let _globalStatsLoading = false;
let _globalStatsBound = false;

function renderGlobalStatsDetail(detailData, bannerMeta) {
  const kpiEl = document.getElementById("wishGlobalStatsKpis");
  const barsEl = document.getElementById("wishGlobalPityBars");
  const emptyEl = document.getElementById("wishGlobalStatsEmpty");
  if (!kpiEl || !barsEl || !emptyEl) return;

  const agg = detailData && detailData.aggregate;
  if (!agg || agg.total_pulls <= 0) {
    kpiEl.innerHTML = "";
    barsEl.innerHTML = "";
    barsEl.style.display = "none";
    emptyEl.style.display = "block";
    emptyEl.textContent = bannerMeta
      ? `Aún no hay aportes anónimos suficientes para "${bannerMeta.name}". Marca la casilla opcional al importar tus deseos para sumar tu muestra.`
      : "Aún no hay estadísticas comunitarias disponibles en este banner.";
    return;
  }

  emptyEl.style.display = "none";
  const rateText = agg.win_5050_rate_pct !== null
    ? `${agg.win_5050_rate_pct.toFixed(1)}%`
    : (agg.win_7525_rate_pct !== null ? `${agg.win_7525_rate_pct.toFixed(1)}%` : "—");
  const rateLabel = agg.win_7525_rate_pct !== null && agg.win_5050_rate_pct === null
    ? "Tasa 75/25 ganada"
    : "Tasa 50/50 ganada";
  const radNote = agg.capturing_radiance > 0 ? ` · ${agg.capturing_radiance} Radiance` : "";

  kpiEl.innerHTML = `
    <div class="wish-global-kpi"><span class="lbl">Tiradas globales</span><strong class="val">${agg.total_pulls.toLocaleString()}</strong><span class="meta">${agg.five_star_count.toLocaleString()} drops 5★</span></div>
    <div class="wish-global-kpi"><span class="lbl">Aportes anónimos</span><strong class="val">${agg.contributors_count.toLocaleString()}</strong><span class="meta">100% opt-in</span></div>
    <div class="wish-global-kpi"><span class="lbl">Pity 5★ promedio</span><strong class="val">${agg.avg_pity_5 !== null ? agg.avg_pity_5.toFixed(1) : "—"}</strong><span class="meta">Media teórica: 62.5</span></div>
    <div class="wish-global-kpi"><span class="lbl">${rateLabel}</span><strong class="val">${rateText}</strong><span class="meta">${agg.won_5050 || agg.won_7525}W / ${agg.lost_5050 || agg.lost_7525}L${radNote}</span></div>
  `;

  const dist = Array.isArray(detailData.pity_distribution) ? detailData.pity_distribution : [];
  if (!dist.length) {
    barsEl.innerHTML = "";
    barsEl.style.display = "none";
    return;
  }
  const byPity = new Map();
  let maxHit = 1;
  dist.forEach((d) => {
    const p = Number(d.pity) || 0;
    const h = Number(d.hit_count) || 0;
    if (p >= 1 && p <= 90) {
      byPity.set(p, h);
      if (h > maxHit) maxHit = h;
    }
  });
  const barsHtml = [];
  for (let p = 1; p <= 90; p++) {
    const h = byPity.get(p) || 0;
    const pct = h > 0 ? Math.max(8, Math.round((h / maxHit) * 100)) : 2;
    barsHtml.push(`<div class="wish-global-pity-bar${p >= 74 ? " is-soft" : ""}" style="height:${pct}%;" title="Pity ${p}: ${h} cinco estrellas"></div>`);
  }
  barsEl.innerHTML = barsHtml.join("");
  barsEl.style.display = "flex";
}

async function refreshGlobalCommunityStats() {
  const card = document.getElementById("wishGlobalCommunityStats");
  const select = document.getElementById("selGlobalStatsBanner");
  if (!card || !select) return;
  if (typeof window === "undefined" || window.location.protocol === "file:") return;

  if (!_globalStatsBound) {
    _globalStatsBound = true;
    const shareBtn = document.getElementById("btnShareGlobalStats");
    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        spiriflyShareUrl(
          `${window.location.origin}/#wishes`,
          "Estadísticas Globales de Deseos — Spirifly",
          "🔗 Enlace del tracker global de deseos copiado"
        );
      });
    }
    select.addEventListener("change", async () => {
      const bid = select.value;
      if (!bid) return;
      try {
        const res = await fetch(`/api/stats/global?game_id=genshin&banner_id=${encodeURIComponent(bid)}`);
        if (!res.ok) return;
        const detail = await res.json();
        const opt = select.options[select.selectedIndex];
        renderGlobalStatsDetail(detail, opt ? { name: opt.textContent } : null);
      } catch (_) {}
    });
  }

  if (_globalStatsLoading || _globalStatsSummaryCache) return;
  _globalStatsLoading = true;
  try {
    const res = await fetch("/api/stats/global?game_id=genshin", { cache: "default" });
    if (!res.ok) return;
    const data = await res.json();
    if (!data || !data.ok || !data.available) return;
    _globalStatsSummaryCache = data;

    const list = Array.isArray(data.banners) ? data.banners : [];
    const catalog = await loadBannersCatalogCached().catch(() => null);
    const catalogBanners = catalog && catalog.games && catalog.games.genshin && Array.isArray(catalog.games.genshin.banners)
      ? catalog.games.genshin.banners
      : [];
    const nameMap = new Map();
    const metaMap = new Map();
    catalogBanners.forEach((b) => {
      nameMap.set(b.banner_id, `${b.version ? `v${b.version} · ` : ""}${b.name || b.banner_id}`);
      metaMap.set(b.banner_id, b);
    });

    const statsMap = new Map();
    list.forEach((b) => {
      const sample = Number(b.total_pulls ?? b.pulls ?? b.sample_size ?? b.count ?? 0) || 0;
      statsMap.set(b.banner_id, sample);
    });

    const parseVer = (v) => {
      const parts = String(v || "0").split(".").map((n) => parseFloat(n) || 0);
      return (parts[0] || 0) * 100 + (parts[1] || 0);
    };
    const isPromoBanner = (id) => {
      const s = String(id || "");
      return !/novice|std_|standard|wanderlust|beginner/i.test(s);
    };
    const promoPriority = (id) => {
      const s = String(id || "");
      if (s.includes("_char_")) return 3;
      if (s.includes("_weap_")) return 2;
      if (s.includes("_chron_")) return 1;
      return isPromoBanner(s) ? 1 : 0;
    };

    const options = [];
    const seen = new Set();
    list.forEach((b) => {
      if (!seen.has(b.banner_id)) {
        seen.add(b.banner_id);
        options.push({ id: b.banner_id, label: nameMap.get(b.banner_id) || b.banner_id });
      }
    });
    catalogBanners.filter((b) => b.is_active).forEach((b) => {
      if (!seen.has(b.banner_id)) {
        seen.add(b.banner_id);
        options.push({ id: b.banner_id, label: nameMap.get(b.banner_id) || b.banner_id });
      }
    });
    if (!options.length) return;

    select.innerHTML = options.map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.label)}</option>`).join("");
    card.style.display = "block";

    // Preseleccionar banner promocional activo más reciente; desempate por muestra y versión
    const ranked = [...options].sort((a, b) => {
      const ma = metaMap.get(a.id) || {};
      const mb = metaMap.get(b.id) || {};
      const pa = ma.is_active && isPromoBanner(a.id) ? promoPriority(a.id) : 0;
      const pb = mb.is_active && isPromoBanner(b.id) ? promoPriority(b.id) : 0;
      if (pb !== pa) return pb - pa;
      const va = parseVer(ma.version);
      const vb = parseVer(mb.version);
      if (pa > 0 && vb !== va) return vb - va;
      const sa = statsMap.get(a.id) || 0;
      const sb = statsMap.get(b.id) || 0;
      if (sb !== sa) return sb - sa;
      if (vb !== va) return vb - va;
      return promoPriority(b.id) - promoPriority(a.id);
    });

    const defaultOption = ranked[0];
    select.value = defaultOption.id;
    const detailRes = await fetch(`/api/stats/global?game_id=genshin&banner_id=${encodeURIComponent(defaultOption.id)}`);
    if (detailRes.ok) {
      const detail = await detailRes.json();
      renderGlobalStatsDetail(detail, { name: defaultOption.label });
    }
  } catch (_) {
    // Silencioso si no hay D1 o falla red
  } finally {
    _globalStatsLoading = false;
  }
}


// =====================================================================
// GUÍA RÁPIDA / TUTORIAL INTERACTIVO DE SPIRIFLY
// =====================================================================
function initInteractiveTutorial() {
  const modal = document.getElementById("modalInteractiveTutorial");
  if (!modal) return;

  const totalSteps = 6;
  let currentStep = 0;

  const slides = modal.querySelectorAll(".tutorial-slide");
  const chips = modal.querySelectorAll(".step-chip");
  const stepCounter = document.getElementById("tutorialStepCounter");
  const btnPrev = document.getElementById("btnTutorialPrev");
  const btnNext = document.getElementById("btnTutorialNext");
  const btnFinish = document.getElementById("btnTutorialFinish");
  const btnSkip = document.getElementById("btnTutorialSkip");
  const btnCloseX = document.getElementById("btnCloseTutorialX");
  const btnOpenHeader = document.getElementById("btnOpenTutorialModal");

  function updateTutorialStep(step) {
    currentStep = Math.max(0, Math.min(totalSteps - 1, step));

    slides.forEach((slide, idx) => {
      slide.classList.toggle("active", idx === currentStep);
    });

    chips.forEach((chip, idx) => {
      chip.classList.toggle("active", idx === currentStep);
      chip.classList.toggle("completed", idx < currentStep);
    });

    modal.dataset.step = String(currentStep);
    chips.forEach((chip, idx) => {
      if (idx === currentStep) chip.setAttribute("aria-current", "step");
      else chip.removeAttribute("aria-current");
    });
    if (stepCounter) stepCounter.textContent = formatTutorialStep(state.lang, currentStep + 1, totalSteps);
    modal.querySelector(".tutorial-body").scrollTop = 0;
    if (modal.classList.contains("open")) chips[currentStep].scrollIntoView({ block: "nearest", inline: "nearest" });

    if (btnPrev) btnPrev.style.display = currentStep > 0 ? "inline-flex" : "none";
    if (btnNext && btnFinish) {
      if (currentStep === totalSteps - 1) {
        btnNext.style.display = "none";
        btnFinish.style.display = "inline-flex";
      } else {
        btnNext.style.display = "inline-flex";
        btnFinish.style.display = "none";
      }
    }
  }

  let previousFocus = null;
  let previousBodyOverflow = "";
  function openTutorial() {
    if (modal.classList.contains("open")) return;
    previousFocus = document.activeElement;
    previousBodyOverflow = document.body.style.overflow;
    translateInteractiveTutorial(state.lang);
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    updateTutorialStep(0);
    btnCloseX.focus({ preventScroll: true });
  }

  function closeTutorial() {
    modal.classList.remove("open");
    document.body.style.overflow = previousBodyOverflow;
    if (previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    sessionStorage.setItem("spirifly_tut_dismissed", "true");
  }

  if (btnNext) btnNext.addEventListener("click", () => updateTutorialStep(currentStep + 1));
  if (btnPrev) btnPrev.addEventListener("click", () => updateTutorialStep(currentStep - 1));

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const step = parseInt(chip.dataset.step, 10);
      updateTutorialStep(step);
    });
  });

  if (btnFinish) btnFinish.addEventListener("click", closeTutorial);
  if (btnSkip) btnSkip.addEventListener("click", closeTutorial);
  if (btnCloseX) btnCloseX.addEventListener("click", closeTutorial);
  if (btnOpenHeader) btnOpenHeader.addEventListener("click", openTutorial);

  // Soporte para teclado (flechas y Escape)
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Tab") {
      const focusable = [...modal.querySelectorAll("button:not([disabled]), a[href], input, select, [tabindex='0']")].filter(el => el.getClientRects().length);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    if (e.target.matches("select, input, textarea") && e.key !== "Escape") return;
    if (e.key === "ArrowRight" && currentStep < totalSteps - 1) updateTutorialStep(currentStep + 1);
    if (e.key === "ArrowLeft" && currentStep > 0) updateTutorialStep(currentStep - 1);
    if (e.key === "Escape") closeTutorial();
  });

  // Guía Rápida accesible bajo demanda desde #btnOpenTutorialModal (sin bloquear el landing inicial).
}
