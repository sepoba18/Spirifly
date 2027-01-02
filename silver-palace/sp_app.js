// =====================================================================
// INTERFAZ INTERACTIVA SILVER PALACE — VERSIÓN 1.2
// =====================================================================
(function () {
  "use strict";

  const DATA = window.SP_DATA;
  const ITEMS = window.SP_ITEMS_DATA || { motives: [], implements: [], epiphanies: [], catalysts: [], categoryIcons: {} };
  const SYNC = window.SP_SYNC;
  if (!DATA || !SYNC) return;

  const {
    SP_ELEMENTS,
    SP_IDENTITIES,
    SP_ROLES,
    SP_GEAR_PILLARS,
    SP_CHARACTERS,
    SP_META_TEAMS,
    SP_REDEEM_CODES,
    SP_REDEEM_STEPS,
    SP_CONSTANTS
  } = DATA;

  const {
    SP_STORAGE_KEYS,
    loadState,
    saveState,
    computeRegeneratedVitality,
    SPDriveSync
  } = SYNC;

  let appState = loadState();
  let activeTab = "builds";
  let spLang = "es";
  try {
    const savedLang = localStorage.getItem("spirifly_sp_lang");
    if (savedLang === "en" || savedLang === "es") spLang = savedLang;
    const qpLang = (new URLSearchParams(window.location.search).get("lang") || "").trim().toLowerCase();
    if (qpLang === "en" || qpLang === "es") {
      spLang = qpLang;
      localStorage.setItem("spirifly_sp_lang", qpLang);
    }
  } catch (_) {}

  async function copyTextToClipboard(text) {
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = String(text || "");
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      ta.style.top = "0";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      const ok = typeof document.execCommand === "function" && document.execCommand("copy");
      document.body.removeChild(ta);
      return Boolean(ok);
    } catch (_) {
      return false;
    }
  }

  function announceCodesLive(msg) {
    const live = document.getElementById("spCodesLive");
    if (!live) return;
    live.textContent = "";
    setTimeout(() => { live.textContent = String(msg || ""); }, 20);
  }

  function formatVerifiedDate(isoDate) {
    if (!isoDate) return "";
    const parts = String(isoDate).split("-").map(n => parseInt(n, 10));
    if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) return String(isoDate);
    try {
      const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12, 0, 0));
      return new Intl.DateTimeFormat(spLang === "en" ? "en-US" : "es-CL", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC"
      }).format(dt);
    } catch (_) {
      return String(isoDate);
    }
  }

  async function shareSpUrl(url, title, toastMsg) {
    const isCoarse = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse && typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: title || document.title, url });
        return true;
      } catch (err) {
        if (err && err.name === "AbortError") return false;
      }
    }
    const ok = await copyTextToClipboard(url);
    showToast(ok ? (toastMsg || (spLang === "en" ? "Share link copied!" : "¡Enlace copiado!")) : url);
    return ok;
  }
  let activeTierRole = "all";
  let modalCharId = null;
  let toastTimer = null;
  let confirmCallback = null;
  let confirmOpener = null;
  let resCommitTimer = null;
  let pityCommitTimer = null;
  let builderSlots = ["detective", "", "", ""];
  let builderOwnedOnly = false;
  let vitalityTimer = null;
  let activeBannerType = "repertoire";

  const SP_UI_COPY = {
    es: {
      docTitle: "Spirifly Silver Palace — Builds Meta 1.0, Códigos de Canje, Tiradas e Ítems",
      heroKicker: "Guía de Lanzamiento · Versión 1.0",
      heroTitle: "Guía de Builds, Motives e Ítems de Silver Palace",
      heroDesc: "Todo lo esencial para armar tus personajes y entender el equipamiento sin perder recursos en tus primeros días:",
      note1Title: "1. Regla de Identidad",
      note1Body: "La pasiva del Motive solo se activa si coincide con la Identidad del personaje (Hero, Guardian, Outlaw, Saviour, Witness o Victim).",
      note2Title: "2. Equipo en 4 Pilares",
      note2Body: "Combina 1 Motive, 4 Implements (bono de set), 1 Epiphany y hasta 3 Catalysts en tu Reactor.",
      note3Title: "3. Resonancia de Equipo",
      note3Body: "Llevar 2 o 3 personajes del mismo Atributo Reactor acelera la carga elemental junto a un Breaker y un Sustain.",
      tabBuilds: "Builds",
      tabTierlist: "Tier List",
      tabItems: "Ítems",
      tabTools: "Equipos",
      tabGacha: "Códigos y Tiradas",
      tabMechanics: "Mecánicas",
      tabSync: "Drive",
      rosterTitle: "Directorio de Personajes y Builds Meta (v1.0)",
      rosterSub: "Filtra por atributo Reactor, Identidad de Motive o rol de combate. Toca cualquier ficha para ver su equipo BiS completo y arte en grande.",
      lblSearch: "Buscar",
      searchPlaceholder: "Ej. Cinderella, Tinsley, Doppelganger...",
      lblCollection: "Colección",
      colAll: "Todos",
      colOwned: "Mis personajes (Tengo)",
      colFav: "Favoritos (★)",
      lblRarity: "Rareza",
      rarityAll: "Todas",
      rarity5: "★ 5 Estrellas (5★)",
      rarity4: "★ 4 Estrellas (4★)",
      lblAttr: "Atributo",
      attrAll: "Todos los atributos",
      lblId: "Identidad (Motive)",
      idAll: "Todas las identidades",
      lblRole: "Rol",
      roleAll: "Todos los roles",
      btnResetFilters: "Limpiar Filtros",
      rosterCount: (n, total) => `${n} de ${total} personajes`,
      noChars: "No hay personajes que coincidan con los filtros actuales.",
      btnOpenBuild: "Ver Build Completa",
      btnOwned: "Lo tengo",
      btnNotOwned: "No lo tengo",
      btnFav: "Favorito",
      zoomFullArt: "Ver arte completo",
      zoomIn: "Zoom 1.6x",
      zoomOut: "Ajustar (1x)",
      tierTitle: "Tier List de Lanzamiento (v1.0)",
      tierSub: "Clasificación basada en el rendimiento en endgame (Thought Experiment) a P0. Toca cualquier personaje para ver su build completa.",
      tierAllRole: "Todos",
      tierRoleLabel: { Striker: "Striker (DPS)", Breaker: "Breaker (Ruptura)", Support: "Support (Soporte)", Sustain: "Sustain (Curación)" },
      tierCorner: "Tier \\ Rol",
      metaTeamsTitle: "Mejores Equipos Meta 1.0",
      metaTeamsSub: "Composiciones probadas de lanzamiento (Mobalytics, Prydwen, Silver Palace Meta) con opciones F2P y reemplazos recomendados. Toca cualquier retrato para abrir su build.",
      altsLabel: "Reemplazos",
      noTierChars: "No hay personajes para este filtro de rol/atributo.",
      itemsTitle: "Armería e Ítems de Silver Palace (v1.0)",
      itemsSub: "Explora los Motives (armas), Implements (sets de 4 piezas), Epiphanies y Catalysts con sus efectos en español e inglés.",
      lblSearchItem: "Buscar Ítem",
      itemSearchPlaceholder: "Ej. Doppelganger, Embers, Red Shoes...",
      lblCat: "Categoría",
      catAll: "Todas las categorías",
      catMotives: "Motives (Armas)",
      catImplements: "Implements (Sets 4 pzs)",
      catEpiphanies: "Epiphanies",
      catCatalysts: "Catalysts (Reactor)",
      lblItemRarity: "Rareza",
      itemRar5: "★ 5★ (Dorado)",
      itemRar4: "★ 4★ (Morado)",
      itemRar3: "★ 3★ (Azul)",
      lblItemId: "Identidad (Motives)",
      btnClear: "Limpiar",
      itemsCount: (n, total) => `${n} de ${total} ítems`,
      noItems: "No hay ítems que coincidan con la búsqueda.",
      mechGearTitle: "Los 4 Pilares de Equipamiento",
      mechGearSub: "Entender cómo funcionan estas 4 piezas y el bloqueo por Identidad en los Motives evita desperdiciar recursos en el día 1.",
      mechElTitle: "7 Atributos Reactor y Reacciones de Resonancia",
      mechElSub: "Al llenar el medidor Reactor de un atributo se activa su efecto de Resonancia. Usar 2 o 3 personajes del mismo atributo acelera drásticamente la carga.",
      mechIdTitle: "Las 6 Identidades de Combate (Regla de Motives)",
      syncTitle: "Respaldo en tu Google Drive (Unificado con Genshin Impact)",
      syncDescHtml: "Funciona igual que en Genshin Impact y comparte tu misma sesión de Google: si ya conectaste tu cuenta en Genshin, aquí se sincroniza automáticamente (y viceversa). Spirifly no guarda tus datos en servidores propios: Silver Palace usa su archivo privado <code>spirifly_silver_palace_backup.json</code> en <code>appDataFolder</code>, totalmente separado de Genshin (<code>spirifly_genshin_backup.json</code>), para que puedas jugar uno o ambos juegos sin mezclar datos.",
      syncStatusHeading: "Estado Actual",
      statOwnedLbl: "Mis personajes",
      statFavsLbl: "Favoritos",
      statChecksLbl: "Checks de build",
      statTeamsLbl: "Equipos guardados",
      tbTitle: "Constructor Visual de Equipos",
      tbSub: "Arma tu escuadra de 4 personajes, revisa en vivo el balance de roles y las Resonancias activas, guárdala en tu Google Drive o compártela por enlace.",
      tbOwnedOnly: "Solo mis personajes",
      tbNameLbl: "Nombre del equipo",
      tbNamePlaceholder: "Ej. Mi equipo Ignis",
      tbSaveBtn: "Guardar equipo",
      tbShareBtn: "Copiar enlace",
      tbClearBtn: "Limpiar",
      tbSavedTitle: "Mis Equipos Guardados (sincronizados en Google Drive)",
      tbEmptySlot: "Elegir personaje...",
      tbSlotLabel: (n) => `Ranura ${n}`,
      tbRolesTitle: "Balance de Roles",
      tbResTitle: "Resonancias del Equipo",
      tbNoMembers: "Selecciona al menos 1 personaje para analizar sinergias.",
      tbSavedNone: "Aún no tienes equipos guardados. Arma uno arriba y pulsa Guardar equipo.",
      tbLoadBtn: "Cargar",
      tbDeleteBtn: "Eliminar",
      tbToastEmpty: "Agrega al menos un personaje antes de guardar o compartir.",
      tbToastSaved: "Equipo guardado y respaldado en tu progreso.",
      tbToastShared: "Enlace del equipo copiado al portapapeles.",
      tbToastLoaded: "Equipo cargado en el constructor.",
      tbToastNoRole: "Falta:",
      tbResFast: (n) => `${n}x — Carga acelerada`,
      tbResSingle: "1x — Carga base",
      vitTitle: "Vitalidad Diaria (máx. 240)",
      vitSub: "Se regenera automáticamente (1 punto cada 6 minutos) y se guarda junto con tu progreso en Google Drive.",
      vitFillBtn: "240 (Máx)",
      vitFullText: "Al máximo — ¡Hora de farmear!",
      vitEtaText: (h, m) => h > 0 ? `Llena en ${h} h ${m} min` : `Llena en ${m} min`,
      dailyTitle: "Rutina Diaria y Semanal",
      dailyResetBtn: "Reiniciar",
      dailySub: "Checklist rápido para no perder Vitalidad ni recompensas semanales.",
      dailyItems: {
        d_vitality: "Gastar Vitalidad diaria (máx. 240) en Implement Overhaul / Jefes",
        d_commissions: "Completar encargos diarios de detective (Reactor Crystals)",
        d_freetime: "Revisar actividades de Free Time / eventos activos",
        w_breakthrough: "Mental Breakthrough / Jefes semanales de Epiphany"
      },
      seoGuideBtn: "Abrir página de guía",
      ftrSpGuides: "Guías Silver Palace",
      codesTitle: "Códigos de Canje Activos",
      codesSub: "Marca los códigos que ya canjeaste; se guardan en tu progreso y se respaldan en Google Drive.",
      codesCopyAll: "Copiar pendientes",
      codesShare: "Compartir enlace",
      codesHowTitle: "Cómo canjear códigos y códigos expirados",
      codesExpiredTitle: "Códigos expirados",
      codesPendingCount: (p, total) => `${p}/${total} pendientes`,
      codesVerifiedFmt: (d) => `Verificado el ${d} · Solo códigos oficiales activos.`,
      codesNew: "Nuevo",
      codesActive: "Activo",
      codesCopy: "Copiar",
      codesCopied: "¡Copiado!",
      codesClaimed: "Canjeado",
      codesMarkClaimed: "Marcar",
      codesAllDoneSub: "Todos al día · vuelve cuando haya nuevos códigos",
      codesCodeCopiedLive: (code) => `Código ${code} copiado al portapapeles.`,
      codesCopySkippedTitle: (s) => s > 0 ? `${s} código${s === 1 ? "" : "s"} ya reclamado${s === 1 ? "" : "s"} será${s === 1 ? "" : "n"} omitido${s === 1 ? "" : "s"}.` : "Copia todos los códigos activos pendientes.",
      codesAllCopied: (n, skipped = 0) => skipped > 0
        ? `${n} código${n === 1 ? "" : "s"} pendiente${n === 1 ? "" : "s"} copiado${n === 1 ? "" : "s"} (${skipped} ya reclamado${skipped === 1 ? "" : "s"} omitido${skipped === 1 ? "" : "s"}).`
        : `${n} código${n === 1 ? "" : "s"} pendiente${n === 1 ? "" : "s"} copiado${n === 1 ? "" : "s"}.`,
      codesNonePending: (skipped = 0) => skipped > 0
        ? `Todos al día · vuelve cuando haya nuevos códigos (${skipped} ya reclamado${skipped === 1 ? "" : "s"} omitido${skipped === 1 ? "" : "s"}).`
        : "Todos al día · vuelve cuando haya nuevos códigos.",
      gachaTitle: "Calculadora de Tiradas y Tracker de Pity",
      gachaSub: "Calcula tus tiradas disponibles, tu pity exacto (soft pity desde tirada 66, límite duro 80/100) y registra tus 5★ con respaldo en Google Drive.",
      lblCrystals: "Reactor Crystals",
      lblRepPasses: "Pases Repertoire (Judgement)",
      lblMonoPasses: "Deduction Shots (Monologue)",
      lblCurrentPity: "Pity actual",
      lblGuaranteed: "Garantizado promocional",
      btnResetPity: "Reset",
      kpiRepPulls: "Tiradas Repertoire",
      kpiMonoPulls: "Tiradas Monologue",
      kpiFromCrystals: "Desde cristales",
      kpiNextPull: "Para 1 tirada más",
      kpiTo5: "Faltan al 5★",
      kpiToGuar: "Faltan al garantizado",
      kpiProb: "Probabilidad estimada",
      kpiStatusOk: "¡Garantizado!",
      kpiDeficit: (p, c) => `Faltan ${p} (${c.toLocaleString("es")} crist.)`,
      badgeSoftPity: "Soft Pity",
      badgeGuar: "Garantizado",
      badge5050: "50/50",
      histTitle: "Registro rápido de 5★",
      lblPullName: "Nombre del 5★",
      lblPullPity: "Pity obtenido",
      lblWon5050: "Ganó 50/50",
      btnAddPull: "Registrar",
      histEmpty: "Aún no registras pulls 5★ en este banner.",
      histWon: "50/50 ganado",
      histLost: "50/50 perdido",
      histDel: "Quitar",
      toastPullAdded: "5★ registrado y pity actualizado.",
      toastPullNeedName: "Escribe el nombre del 5★.",
      syncAutoTitle: "Auto-resolver conflictos con la copia más reciente",
      syncAutoSub: "Si está activado (igual que en Genshin), al entrar desde otro dispositivo descarga la versión más nueva automáticamente si no tienes cambios locales pendientes.",
      syncConflictTitle: "Conflicto Detectado entre Navegador y Google Drive",
      syncConflictSub: "Tanto este navegador como tu Google Drive tienen cambios distintos. Elige qué versión conservar:",
      btnUseDrive: "Usar copia de Google Drive",
      btnUseLocal: "Mantener copia local y subirla",
      btnConnectDrive: "Conectar Google Drive",
      btnSyncNow: "Sincronizar Ahora",
      btnDisconnectDrive: "Desconectar",
      manualBackupTitle: "Respaldo Manual en Archivo JSON",
      manualBackupSub: "También puedes descargar o importar tu progreso de Silver Palace (colección, favoritos, checklist de builds y futuros módulos de farmeo) como archivo local.",
      btnExportJson: "Exportar JSON",
      btnImportJson: "Importar JSON",
      btnResetLocal: "Reiniciar datos de Silver Palace",
      statusLabels: {
        local: "Solo local",
        synced: "Drive sincronizado",
        pending: "Cambios pendientes",
        syncing: "Sincronizando...",
        auth: "Reconectar Google",
        conflict: "Conflicto de copia",
        error: "Error de Drive"
      },
      accountConnected: (email) => `Cuenta conectada: ${email}`,
      accountNone: "Ninguna cuenta de Google vinculada todavía.",
      lastSyncFmt: (t) => `Última sincronización: ${t}`,
      lastSyncNone: "Aún no sincronizado con la nube.",
      modalSub: (ch, elTag) => `${ch.rarity}★ · ${ch.element} (${elTag}) · Identidad ${ch.identity} · Rol ${ch.role} · Tier ${ch.tier}`,
      modalTitle: (name) => `${name} — Build Meta v1.0`,
      idRuleTitle: "Regla de Identidad de Motive",
      idRuleBody: (name, id) => `<strong>${escapeHtml(name)}</strong> es <strong>${escapeHtml(id)}</strong>. Equípale un Motive también <strong>${escapeHtml(id)}</strong> para activar su pasiva (si no coinciden, solo da HP y ATK base).`,
      motiveBoxTitle: "Motive Recomendado",
      implBoxTitle: "Implements (Set de 4 piezas)",
      epiBoxTitle: "Epiphany",
      catBoxTitle: "Catalysts (Reactor)",
      altLabel: "Alternativa",
      seeInArmory: "Ver en Armería",
      statsHeading: "Prioridad de Stats y Habilidades",
      statsLbl: "Stats",
      skillsLbl: "Habilidades",
      checkHeading: "Mi progreso de build (guardado en Google Drive)",
      chkMotive: "Motive listo",
      chkImpl: "Implements 4/4",
      chkEpi: "Epiphany lista",
      chkCat: "Catalysts 3/3",
      teamsHeading: "Equipos Recomendados",
      teamsNote: "Basados en guías de lanzamiento 1.0 (Mobalytics, Prydwen, Silver Palace Meta) y balance Striker + Breaker + Support + Sustain. Toca cualquier compañero para ver su build:",
      closeLabel: "Cerrar",
      footerDisclaimer: "Spirifly es un proyecto independiente para la comunidad. No está afiliado ni respaldado por Elementa Games, Silver Studio ni HoYoverse.",
      ftrGenshinGuides: "Guías Genshin",
      ftrPrivacy: "Política de Privacidad",
      ftrTerms: "Términos de Uso",
      ftrCookies: "Política de Cookies",
      ftrGuide: "Guía de uso",
      ftrAbout: "Proyecto y contacto",
      ftrAnalytics: "Preferencias de analítica",
      ftrAds: "Privacidad de anuncios",
      toastResetConfirm: "¿Seguro que quieres reiniciar tus datos locales de Silver Palace?",
      toastResetDone: "Datos locales de Silver Palace reiniciados.",
      undoBtn: "Deshacer",
      cancelBtn: "Cancelar",
      confirmBtn: "Confirmar",
      disconnectModalTitle: "Desconectar Google Drive",
      disconnectModalBody: "Esta sesión de Google Drive es compartida con Genshin Impact. Al desconectarla aquí, también se detendrá la sincronización en Genshin Impact hasta que vuelvas a iniciar sesión. Tus datos locales en este navegador se conservarán.",
      disconnectConfirmBtn: "Desconectar",
      toastTeamDeleted: "Equipo eliminado.",
      toastPullDeleted: "Registro 5★ eliminado.",
      toastPityResetUndo: "Pity reiniciado a 0.",
      toastUndoDone: "Acción deshecha.",
      toastImportOk: "Respaldo de Silver Palace importado con éxito.",
      toastImportErr: "El archivo JSON no es válido.",
      toastDriveLoaded: "Se cargó el respaldo desde Google Drive.",
      toastDriveUploaded: "Se subió tu respaldo local a Google Drive.",
      toastDriveDisconnected: "Desconectado de Google Drive."
    },
    en: {
      docTitle: "Spirifly Silver Palace — Meta 1.0 Builds, Motives, Items & Mechanics",
      heroKicker: "Global Launch Guide · Version 1.0",
      heroTitle: "Silver Palace Builds, Motives & Items Guide",
      heroDesc: "Everything essential to build your characters properly and understand gear synergies from day one:",
      note1Title: "1. Identity Match Rule",
      note1Body: "A Motive's passive only activates when equipped on a character sharing its exact Identity (Hero, Guardian, Outlaw, Saviour, Witness, or Victim).",
      note2Title: "2. Four Gear Pillars",
      note2Body: "Combine 1 Motive, 4 Implements (set bonus), 1 Epiphany, and up to 3 Catalysts in your Reactor.",
      note3Title: "3. Team Resonance",
      note3Body: "Running 2–3 teammates of the same Reactor Attribute speeds up Resonance gauge generation alongside a Breaker and Sustain.",
      tabBuilds: "Builds",
      tabTierlist: "Tier List",
      tabItems: "Items",
      tabTools: "Teams",
      tabGacha: "Codes & Pulls",
      tabMechanics: "Mechanics",
      tabSync: "Drive",
      rosterTitle: "Character Directory & Meta Builds (v1.0)",
      rosterSub: "Filter by Reactor Attribute, Motive Identity, or combat role. Tap any card to open their full BiS build and high-res artwork.",
      lblSearch: "Search",
      searchPlaceholder: "e.g. Cinderella, Tinsley, Doppelganger...",
      lblCollection: "Collection",
      colAll: "All",
      colOwned: "My Characters (Owned)",
      colFav: "Favorites (★)",
      lblRarity: "Rarity",
      rarityAll: "All",
      rarity5: "★ 5-Star (5★)",
      rarity4: "★ 4-Star (4★)",
      lblAttr: "Attribute",
      attrAll: "All attributes",
      lblId: "Identity (Motive)",
      idAll: "All identities",
      lblRole: "Role",
      roleAll: "All roles",
      btnResetFilters: "Clear Filters",
      rosterCount: (n, total) => `${n} of ${total} characters`,
      noChars: "No characters match the current filters.",
      btnOpenBuild: "View Full Build",
      btnOwned: "Owned",
      btnNotOwned: "Mark Owned",
      btnFav: "Favorite",
      zoomFullArt: "Full Art",
      zoomIn: "Zoom 1.6x",
      zoomOut: "Fit (1x)",
      tierTitle: "Launch Tier List (v1.0)",
      tierSub: "Ranked by endgame performance (Thought Experiment) at P0. Click any character to view their full build.",
      tierAllRole: "All",
      tierRoleLabel: { Striker: "Striker (DPS)", Breaker: "Breaker (Stunner)", Support: "Support (Amplifier)", Sustain: "Sustain (Healer)" },
      tierCorner: "Tier \\ Role",
      metaTeamsTitle: "Best Meta Teams (v1.0)",
      metaTeamsSub: "Proven launch lineups (Mobalytics, Prydwen, Silver Palace Meta) with F2P options and recommended substitutes. Click any portrait to open their build.",
      altsLabel: "Substitutes",
      noTierChars: "No characters match the selected role/attribute.",
      itemsTitle: "Silver Palace Armory & Items (v1.0)",
      itemsSub: "Browse Motives (weapons), Implements (4-piece sets), Epiphanies, and Catalysts with full effects in English & Spanish.",
      lblSearchItem: "Search Item",
      itemSearchPlaceholder: "e.g. Doppelganger, Embers, Red Shoes...",
      lblCat: "Category",
      catAll: "All categories",
      catMotives: "Motives (Weapons)",
      catImplements: "Implements (4-pc Sets)",
      catEpiphanies: "Epiphanies",
      catCatalysts: "Catalysts (Reactor)",
      lblItemRarity: "Rarity",
      itemRar5: "★ 5★ (Gold)",
      itemRar4: "★ 4★ (Purple)",
      itemRar3: "★ 3★ (Blue)",
      lblItemId: "Identity (Motives)",
      btnClear: "Clear",
      itemsCount: (n, total) => `${n} of ${total} items`,
      noItems: "No items match your filters.",
      mechGearTitle: "The 4 Gear Pillars",
      mechGearSub: "Understanding these 4 slots and the Motive Identity lock prevents wasted resources on day one.",
      mechElTitle: "7 Reactor Attributes & Resonance Reactions",
      mechElSub: "Filling an attribute's Reactor gauge triggers its Resonance effect. Running 2–3 matching teammates greatly speeds up gauge gain.",
      mechIdTitle: "The 6 Combat Identities (Motive Rule)",
      syncTitle: "Google Drive Backup (Unified with Genshin Impact)",
      syncDescHtml: "Works the exact same way as Genshin Impact and shares your Google session: if you already signed in on Genshin, Silver Palace syncs automatically (and vice versa). Spirifly stores nothing on its own servers: Silver Palace uses its private file <code>spirifly_silver_palace_backup.json</code> inside <code>appDataFolder</code>, completely separate from Genshin (<code>spirifly_genshin_backup.json</code>), so you can play either or both games cleanly.",
      syncStatusHeading: "Current Status",
      statOwnedLbl: "Owned characters",
      statFavsLbl: "Favorites",
      statChecksLbl: "Build checks",
      statTeamsLbl: "Saved teams",
      tbTitle: "Visual Team Builder",
      tbSub: "Build your 4-character squad, inspect live role balance and Reactor Resonances, save it to Google Drive, or share it by link.",
      tbOwnedOnly: "Owned only",
      tbNameLbl: "Team name",
      tbNamePlaceholder: "e.g. My Ignis Squad",
      tbSaveBtn: "Save team",
      tbShareBtn: "Copy link",
      tbClearBtn: "Clear",
      tbSavedTitle: "My Saved Teams (synced to Google Drive)",
      tbEmptySlot: "Select character...",
      tbSlotLabel: (n) => `Slot ${n}`,
      tbRolesTitle: "Role Balance",
      tbResTitle: "Team Resonances",
      tbNoMembers: "Pick at least 1 character to analyze team synergies.",
      tbSavedNone: "No saved teams yet. Build one above and click Save team.",
      tbLoadBtn: "Load",
      tbDeleteBtn: "Delete",
      tbToastEmpty: "Add at least one character before saving or sharing.",
      tbToastSaved: "Team saved to your progress.",
      tbToastShared: "Shareable team link copied to clipboard.",
      tbToastLoaded: "Team loaded into the builder.",
      tbToastNoRole: "Missing:",
      tbResFast: (n) => `${n}x — Faster charge`,
      tbResSingle: "1x — Base charge",
      vitTitle: "Daily Vitality (max 240)",
      vitSub: "Regenerates automatically (1 point every 6 minutes) and syncs with your Google Drive backup.",
      vitFillBtn: "240 (Max)",
      vitFullText: "Full — Time to farm!",
      vitEtaText: (h, m) => h > 0 ? `Full in ${h}h ${m}m` : `Full in ${m}m`,
      dailyTitle: "Daily & Weekly Routine",
      dailyResetBtn: "Reset",
      dailySub: "Quick checklist so you never cap Vitality or miss weekly rewards.",
      dailyItems: {
        d_vitality: "Spend daily Vitality (max 240) on Implement Overhaul / Bosses",
        d_commissions: "Complete daily detective commissions (Reactor Crystals)",
        d_freetime: "Check Free Time activities / active events",
        w_breakthrough: "Mental Breakthrough / Weekly Epiphany bosses"
      },
      seoGuideBtn: "Open full guide page",
      ftrSpGuides: "Silver Palace Guides",
      codesTitle: "Active Redeem Codes",
      codesSub: "Check off codes you already redeemed; progress saves locally and syncs to Google Drive.",
      codesCopyAll: "Copy unclaimed",
      codesShare: "Share link",
      codesHowTitle: "How to redeem codes & expired codes",
      codesExpiredTitle: "Expired codes",
      codesPendingCount: (p, total) => `${p}/${total} unclaimed`,
      codesVerifiedFmt: (d) => `Verified on ${d} · Official active codes only.`,
      codesNew: "New",
      codesActive: "Active",
      codesCopy: "Copy",
      codesCopied: "Copied!",
      codesClaimed: "Claimed",
      codesMarkClaimed: "Mark",
      codesAllDoneSub: "All caught up · check back when new codes drop",
      codesCodeCopiedLive: (code) => `Code ${code} copied to clipboard.`,
      codesCopySkippedTitle: (s) => s > 0 ? `${s} already claimed code${s === 1 ? "" : "s"} will be skipped.` : "Copy all active unclaimed codes.",
      codesAllCopied: (n, skipped = 0) => skipped > 0
        ? `${n} unclaimed code${n === 1 ? "" : "s"} copied (${skipped} already claimed skipped).`
        : `${n} unclaimed code${n === 1 ? "" : "s"} copied.`,
      codesNonePending: (skipped = 0) => skipped > 0
        ? `All caught up · check back when new codes drop (${skipped} already claimed skipped).`
        : "All caught up · check back when new codes drop.",
      gachaTitle: "Pull Calculator & Pity Tracker",
      gachaSub: "Calculate your pull budget, exact pity (soft pity at pull 66, hard cap 80/100), and log 5★ pulls with Google Drive backup.",
      lblCrystals: "Reactor Crystals",
      lblRepPasses: "Repertoire Passes (Judgement)",
      lblMonoPasses: "Deduction Shots (Monologue)",
      lblCurrentPity: "Current pity",
      lblGuaranteed: "Featured guaranteed",
      btnResetPity: "Reset",
      kpiRepPulls: "Repertoire Pulls",
      kpiMonoPulls: "Monologue Pulls",
      kpiFromCrystals: "From crystals",
      kpiNextPull: "For 1 more pull",
      kpiTo5: "To next 5★",
      kpiToGuar: "To guarantee",
      kpiProb: "Estimated odds",
      kpiStatusOk: "Guaranteed!",
      kpiDeficit: (p, c) => `Need ${p} (${c.toLocaleString("en")} cryst.)`,
      badgeSoftPity: "Soft Pity",
      badgeGuar: "Guaranteed",
      badge5050: "50/50",
      histTitle: "Quick 5★ Log",
      lblPullName: "5★ Name",
      lblPullPity: "Pity pulled",
      lblWon5050: "Won 50/50",
      btnAddPull: "Add pull",
      histEmpty: "No 5★ pulls logged for this banner yet.",
      histWon: "Won 50/50",
      histLost: "Lost 50/50",
      histDel: "Remove",
      toastPullAdded: "5★ logged and pity updated.",
      toastPullNeedName: "Enter the 5★ name.",
      syncAutoTitle: "Auto-resolve conflicts with the newest backup",
      syncAutoSub: "When enabled (same as Genshin), opening Spirifly on another device automatically pulls the newer copy as long as no local edits are pending.",
      syncConflictTitle: "Conflict Detected Between Browser & Google Drive",
      syncConflictSub: "Both this browser and your Google Drive have different changes. Choose which copy to keep:",
      btnUseDrive: "Use Google Drive copy",
      btnUseLocal: "Keep local copy & upload",
      btnConnectDrive: "Connect Google Drive",
      btnSyncNow: "Sync Now",
      btnDisconnectDrive: "Disconnect",
      manualBackupTitle: "Manual JSON File Backup",
      manualBackupSub: "You can also export or import your Silver Palace progress (collection, favorites, build checklists, and future farming modules) as a local file.",
      btnExportJson: "Export JSON",
      btnImportJson: "Import JSON",
      btnResetLocal: "Reset Silver Palace data",
      statusLabels: {
        local: "Local only",
        synced: "Drive synced",
        pending: "Pending changes",
        syncing: "Syncing...",
        auth: "Reconnect Google",
        conflict: "Backup conflict",
        error: "Drive error"
      },
      accountConnected: (email) => `Connected account: ${email}`,
      accountNone: "No Google account linked yet.",
      lastSyncFmt: (t) => `Last sync: ${t}`,
      lastSyncNone: "Not synced to the cloud yet.",
      modalSub: (ch, elTag) => `${ch.rarity}★ · ${ch.element} (${elTag}) · ${ch.identity} Identity · ${ch.role} · Tier ${localizeTier(ch.tier)}`,
      modalTitle: (name) => `${name} — Meta Build v1.0`,
      idRuleTitle: "Motive Identity Match Rule",
      idRuleBody: (name, id) => {
        const art = /^[AEIOU]/i.test(id) ? "an" : "a";
        return `<strong>${escapeHtml(name)}</strong> is <strong>${escapeHtml(id)}</strong>. Equip ${art} <strong>${escapeHtml(id)}</strong> Motive to trigger its passive (mismatched Motives only grant base HP and ATK).`;
      },
      motiveBoxTitle: "Recommended Motive",
      implBoxTitle: "Implements (4-Piece Set)",
      epiBoxTitle: "Epiphany",
      catBoxTitle: "Catalysts (Reactor)",
      altLabel: "Alternative",
      seeInArmory: "View in Armory",
      statsHeading: "Stat & Skill Priority",
      statsLbl: "Stats",
      skillsLbl: "Skills",
      checkHeading: "My build checklist (saved to Google Drive)",
      chkMotive: "Motive ready",
      chkImpl: "Implements 4/4",
      chkEpi: "Epiphany ready",
      chkCat: "Catalysts 3/3",
      teamsHeading: "Recommended Teams",
      teamsNote: "Based on v1.0 launch guides (Mobalytics, Prydwen, Silver Palace Meta) balancing Striker + Breaker + Support + Sustain. Click any teammate to open their build:",
      closeLabel: "Close",
      footerDisclaimer: "Spirifly is an independent community project. Not affiliated with or endorsed by Elementa Games, Silver Studio, or HoYoverse.",
      ftrGenshinGuides: "Genshin Guides",
      ftrPrivacy: "Privacy Policy",
      ftrTerms: "Terms of Use",
      ftrCookies: "Cookie Policy",
      ftrGuide: "User Guide",
      ftrAbout: "About & Contact",
      ftrAnalytics: "Analytics preferences",
      ftrAds: "Ad privacy",
      toastResetConfirm: "Are you sure you want to reset your local Silver Palace data?",
      toastResetDone: "Local Silver Palace data has been reset.",
      undoBtn: "Undo",
      cancelBtn: "Cancel",
      confirmBtn: "Confirm",
      disconnectModalTitle: "Disconnect Google Drive",
      disconnectModalBody: "This Google Drive session is shared with Genshin Impact. Disconnecting here will also stop syncing Genshin Impact until you sign in again. Your local data in this browser will be kept.",
      disconnectConfirmBtn: "Disconnect",
      toastTeamDeleted: "Team deleted.",
      toastPullDeleted: "5★ log entry removed.",
      toastPityResetUndo: "Pity reset to 0.",
      toastUndoDone: "Action undone.",
      toastImportOk: "Silver Palace backup imported successfully.",
      toastImportErr: "Invalid JSON file.",
      toastDriveLoaded: "Backup loaded from Google Drive.",
      toastDriveUploaded: "Local backup uploaded to Google Drive.",
      toastDriveDisconnected: "Disconnected from Google Drive."
    }
  };

  function T() {
    return SP_UI_COPY[spLang] || SP_UI_COPY.es;
  }

  const STAT_SKILL_MAP_ES = {
    "CRIT Rate": "Prob. CRIT",
    "CRIT Rate (50%+)": "Prob. CRIT (50%+)",
    "CRIT DMG": "Daño CRIT",
    "CRIT DMG (150%+)": "Daño CRIT (150%+)",
    "ATK%": "ATK%",
    "HP%": "HP%",
    "Ignis DMG%": "Daño Ignis%",
    "Glacies DMG%": "Daño Glacies%",
    "Fulmen DMG%": "Daño Fulmen%",
    "Radiatio DMG%": "Daño Radiatio%",
    "Skill DMG%": "Daño de Habilidad%",
    "Stun / Break": "Aturdimiento / Ruptura",
    "Ultimate Charge Efficiency": "Eficiencia Carga Ultimate",
    "Ultimate Charge": "Carga de Ultimate",
    "Healing / Shield%": "Curación / Escudo%",
    "Healing Bonus": "Bono de Curación",
    "Amplitude Coefficient": "Coef. Amplitud",
    "Amplitude / Ignis DMG%": "Amplitud / Daño Ignis%",
    "Amplitude": "Amplitud",
    "Resonance / Amplitude": "Resonancia / Amplitud",
    "CRIT DMG / Support": "Daño CRIT / Soporte",
    "Por confirmar en v1.1": "Por confirmar en v1.1",
    "Basic Attack": "Ataque Básico",
    "Skill": "Habilidad",
    "Skill (Raven Slayer)": "Habilidad (Raven Slayer)",
    "Charged / Skill": "Cargado / Habilidad",
    "Ultimate": "Ultimate",
    "Tactical Assault": "Tactical Assault"
  };

  function localizeTier(tier) {
    if (spLang === "en" && tier === "Próximo") return "Upcoming";
    return tier;
  }

  function localizeBuildText(text) {
    if (!text) return "";
    if (spLang !== "en") return text;
    return String(text)
      .replace(/\(4 pzs\)/g, "(4 pcs)")
      .replace(/Signature gratuita/g, "Free Signature")
      .replace(/5★ alternativa de daño/g, "5★ DMG alternative")
      .replace(/Por confirmar en v1\.1/g, "TBD in v1.1")
      .replace(/Motives Guardian 5★\/4★/g, "5★/4★ Guardian Motives");
  }

  function localizeToken(tok) {
    if (spLang === "en") {
      return tok === "Por confirmar en v1.1" ? "TBD in v1.1" : tok;
    }
    return STAT_SKILL_MAP_ES[tok] || tok;
  }

  function localizeCharName(ch) {
    return (spLang === "en" && ch.nameEn) ? ch.nameEn : ch.name;
  }

  function localizeBannerType(ch) {
    return (spLang === "en" && ch.bannerTypeEn) ? ch.bannerTypeEn : ch.bannerType;
  }

  function localizeCharSummary(ch) {
    return (spLang === "en" && ch.summaryEn) ? ch.summaryEn : ch.summary;
  }

  function localizeElementTag(elInfo) {
    return (spLang === "en" && elInfo.tagEn) ? elInfo.tagEn : elInfo.tagEs;
  }

  function localizeRoleLabel(roleInfo) {
    if (spLang === "en") return roleInfo.labelEn || roleInfo.label;
    return roleInfo.labelEs || roleInfo.label;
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

  function showToast(msg, options = null) {
    const el = document.getElementById("spToast");
    if (!el) return;
    const hasUndo = Boolean(options && typeof options.onUndo === "function");
    const duration = (options && Number.isFinite(options.duration)) ? options.duration : (hasUndo ? 6000 : 3200);
    el.innerHTML = "";
    const msgSpan = document.createElement("span");
    msgSpan.className = "sp-toast-msg";
    msgSpan.textContent = String(msg || "");
    el.appendChild(msgSpan);
    if (hasUndo) {
      const undoBtn = document.createElement("button");
      undoBtn.type = "button";
      undoBtn.className = "sp-toast-undo";
      undoBtn.textContent = (options && options.undoLabel) || T().undoBtn;
      undoBtn.addEventListener("click", () => {
        clearTimeout(toastTimer);
        el.classList.remove("show");
        options.onUndo();
      });
      el.appendChild(undoBtn);
    }
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, duration);
  }

  function isConfirmModalOpen() {
    const modal = document.getElementById("spConfirmModal");
    return Boolean(modal && modal.classList.contains("open"));
  }

  function openConfirmModal({ title, body, confirmLabel, cancelLabel, onConfirm }) {
    const modal = document.getElementById("spConfirmModal");
    const titleEl = document.getElementById("spConfirmModalTitle");
    const bodyEl = document.getElementById("spConfirmModalBody");
    const okBtn = document.getElementById("btnSpConfirmOk");
    const cancelBtn = document.getElementById("btnSpConfirmCancel");
    if (!modal || !okBtn || !cancelBtn) return;
    confirmOpener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    confirmCallback = typeof onConfirm === "function" ? onConfirm : null;
    if (titleEl) titleEl.textContent = title || "";
    if (bodyEl) bodyEl.textContent = body || "";
    okBtn.textContent = confirmLabel || T().confirmBtn;
    cancelBtn.textContent = cancelLabel || T().cancelBtn;
    modal.classList.add("open");
    cancelBtn.focus();
  }

  function closeConfirmModal() {
    const modal = document.getElementById("spConfirmModal");
    if (modal) modal.classList.remove("open");
    confirmCallback = null;
    if (confirmOpener && typeof confirmOpener.focus === "function" && document.contains(confirmOpener)) {
      confirmOpener.focus();
    }
    confirmOpener = null;
  }

  function flushPendingGachaCommits() {
    let dirty = false;
    if (resCommitTimer) {
      clearTimeout(resCommitTimer);
      resCommitTimer = null;
      dirty = true;
    }
    if (pityCommitTimer) {
      clearTimeout(pityCommitTimer);
      pityCommitTimer = null;
      dirty = true;
    }
    if (dirty) commitState(appState, false);
  }

  function scheduleResCommit() {
    clearTimeout(resCommitTimer);
    resCommitTimer = setTimeout(() => {
      resCommitTimer = null;
      commitState(appState, false);
    }, 250);
  }

  function schedulePityCommit() {
    clearTimeout(pityCommitTimer);
    pityCommitTimer = setTimeout(() => {
      pityCommitTimer = null;
      commitState(appState, false);
    }, 250);
  }

  function commitState(nextState, reRender = true) {
    appState = saveState(nextState);
    if (reRender) renderAll();
  }

  function isOwned(charId) {
    return Array.isArray(appState.ownedCharacters) && appState.ownedCharacters.includes(charId);
  }

  function isFav(charId) {
    return Array.isArray(appState.favoriteCharacters) && appState.favoriteCharacters.includes(charId);
  }

  function toggleOwned(charId) {
    const cur = new Set(appState.ownedCharacters || []);
    if (cur.has(charId)) cur.delete(charId);
    else cur.add(charId);
    commitState({ ...appState, ownedCharacters: Array.from(cur) });
    if (modalCharId === charId) openBuildModal(charId, false);
  }

  function toggleFav(charId) {
    const cur = new Set(appState.favoriteCharacters || []);
    if (cur.has(charId)) cur.delete(charId);
    else cur.add(charId);
    commitState({ ...appState, favoriteCharacters: Array.from(cur) });
    if (modalCharId === charId) openBuildModal(charId, false);
  }

  function getCharChecks(charId) {
    const map = appState.buildChecks || {};
    const entry = map[charId] || {};
    return {
      motive: Boolean(entry.motive),
      implements: Boolean(entry.implements),
      epiphany: Boolean(entry.epiphany),
      catalysts: Boolean(entry.catalysts)
    };
  }

  function toggleBuildCheck(charId, key, checked) {
    const nextMap = { ...(appState.buildChecks || {}) };
    const cur = getCharChecks(charId);
    cur[key] = Boolean(checked);
    if (cur.motive || cur.implements || cur.epiphany || cur.catalysts) {
      nextMap[charId] = cur;
    } else {
      delete nextMap[charId];
    }
    commitState({ ...appState, buildChecks: nextMap }, false);
    renderSyncSummary();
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

  function getItemDesc(item) {
    if (!item) return "";
    return spLang === "en"
      ? (item.descriptionEn || item.description || "")
      : (item.descriptionEs || item.description || "");
  }

  function renderImgTag(src, alt, cls, lazy = true) {
    if (!src) return "";
    const loadingAttr = lazy ? 'loading="lazy"' : 'decoding="async"';
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt || "")}" class="${escapeHtml(cls || "")}" ${loadingAttr} referrerpolicy="no-referrer" />`;
  }

  function applyLanguage() {
    const copy = T();
    document.documentElement.lang = spLang;
    if (copy.docTitle) document.title = copy.docTitle;
    document.querySelectorAll("[data-sp-lang]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.spLang === spLang);
    });
    const navMap = {
      builds: copy.tabBuilds,
      tierlist: copy.tabTierlist,
      items: copy.tabItems,
      tools: copy.tabTools,
      gacha: copy.tabGacha,
      mechanics: copy.tabMechanics,
      sync: copy.tabSync
    };
    document.querySelectorAll(".sp-nav-btn").forEach(btn => {
      if (navMap[btn.dataset.tab]) btn.textContent = navMap[btn.dataset.tab];
    });
    const teamNameInput = document.getElementById("inputTeamName");
    if (teamNameInput) teamNameInput.placeholder = copy.tbNamePlaceholder;
    const tEl = document.getElementById("spItemsTitle");
    const sEl = document.getElementById("spItemsSub");
    if (tEl) tEl.textContent = copy.itemsTitle;
    if (sEl) sEl.textContent = copy.itemsSub;

    const searchEl = document.getElementById("filterSearch");
    if (searchEl) searchEl.placeholder = copy.searchPlaceholder;
    const itemSearchEl = document.getElementById("filterItemSearch");
    if (itemSearchEl) itemSearchEl.placeholder = copy.itemSearchPlaceholder;

    const allRoleBtn = document.querySelector('[data-tier-role="all"]');
    if (allRoleBtn) allRoleBtn.textContent = copy.tierAllRole;
    Object.entries(copy.tierRoleLabel).forEach(([k, lbl]) => {
      const btn = document.querySelector(`[data-tier-role="${k}"]`);
      if (btn) btn.textContent = lbl;
    });

    const closeBtn = document.getElementById("btnCloseBuildModal");
    if (closeBtn) closeBtn.setAttribute("aria-label", copy.closeLabel);
    const closeLbBtn = document.getElementById("btnCloseArtLightbox");
    if (closeLbBtn) closeLbBtn.setAttribute("aria-label", copy.closeLabel);
    const closeConfirmBtn = document.getElementById("btnCloseConfirmModal");
    if (closeConfirmBtn) closeConfirmBtn.setAttribute("aria-label", copy.closeLabel);

    const syncDescEl = document.querySelector('[data-i18n="syncDesc"]');
    if (syncDescEl) syncDescEl.innerHTML = copy.syncDescHtml;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (k === "syncDesc") return;
      if (typeof copy[k] === "string") el.textContent = copy[k];
    });

    populateFilterSelects(true);
    updateZoomBtnText();
  }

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

  function rebuildSelect(selectId, optionsSpec) {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    const prev = sel.value || "all";
    const supportsBaseSelect = (() => {
      try {
        return typeof CSS !== "undefined" && CSS.supports && CSS.supports("appearance", "base-select");
      } catch (_) {
        return false;
      }
    })();
    sel.innerHTML = "";
    if (supportsBaseSelect) {
      const btn = document.createElement("button");
      const sc = document.createElement("selectedcontent");
      btn.appendChild(sc);
      sel.appendChild(btn);
    }
    optionsSpec.forEach(o => {
      sel.appendChild(createRichOption(o.value, o.label, o.icon));
    });
    if (Array.from(sel.options).some(opt => opt.value === prev)) {
      sel.value = prev;
    }
  }

  function populateFilterSelects(force = false) {
    const copy = T();
    if (!force && document.getElementById("filterElement")?.options.length > 1) return;

    rebuildSelect("filterCollection", [
      { value: "all", label: copy.colAll },
      { value: "owned", label: copy.colOwned },
      { value: "favorite", label: copy.colFav }
    ]);
    rebuildSelect("filterRarity", [
      { value: "all", label: copy.rarityAll },
      { value: "5", label: copy.rarity5 },
      { value: "4", label: copy.rarity4 }
    ]);
    const elOptions = [
      { value: "all", label: copy.attrAll },
      ...Object.values(SP_ELEMENTS).map(el => ({
        value: el.id,
        label: `${el.label} (${localizeElementTag(el)})`,
        icon: el.icon
      }))
    ];
    rebuildSelect("filterElement", elOptions);
    rebuildSelect("filterTierElement", elOptions);

    const idOptions = [
      { value: "all", label: copy.idAll },
      ...Object.values(SP_IDENTITIES).map(idObj => ({
        value: idObj.id,
        label: idObj.label,
        icon: idObj.icon
      }))
    ];
    rebuildSelect("filterIdentity", idOptions);
    rebuildSelect("filterItemIdentity", idOptions);

    rebuildSelect("filterRole", [
      { value: "all", label: copy.roleAll },
      ...Object.values(SP_ROLES).map(role => ({
        value: role.id,
        label: localizeRoleLabel(role),
        icon: role.icon
      }))
    ]);

    rebuildSelect("filterItemCategory", [
      { value: "all", label: copy.catAll },
      { value: "motives", label: copy.catMotives },
      { value: "implements", label: copy.catImplements },
      { value: "epiphanies", label: copy.catEpiphanies },
      { value: "catalysts", label: copy.catCatalysts }
    ]);
    rebuildSelect("filterItemRarity", [
      { value: "all", label: copy.rarityAll },
      { value: "5", label: copy.itemRar5 },
      { value: "4", label: copy.itemRar4 },
      { value: "3", label: copy.itemRar3 }
    ]);
  }

  function switchTab(tabId, updateHash = true) {
    const valid = ["builds", "tierlist", "items", "tools", "gacha", "mechanics", "sync"];
    activeTab = valid.includes(tabId) ? tabId : "builds";
    try { localStorage.setItem(SP_STORAGE_KEYS.ACTIVE_TAB, activeTab); } catch (_) {}
    let activeBtn = null;
    document.querySelectorAll(".sp-nav-btn").forEach(btn => {
      const isAct = btn.dataset.tab === activeTab;
      btn.classList.toggle("active", isAct);
      if (isAct) activeBtn = btn;
    });
    if (activeBtn && typeof activeBtn.scrollIntoView === "function") {
      try { activeBtn.scrollIntoView({ inline: "center", block: "nearest" }); } catch (_) {}
    }
    document.querySelectorAll(".sp-panel").forEach(panel => {
      panel.classList.toggle("active", panel.id === `panel-${activeTab}`);
    });
    if (updateHash && window.history && window.history.replaceState && !modalCharId) {
      window.history.replaceState(null, "", `#${activeTab}`);
    }
  }

  function navigateToArmoryItem(itemName) {
    closeBuildModal(false);
    switchTab("items");
    const s = document.getElementById("filterItemSearch");
    if (s) s.value = itemName;
    ["filterItemCategory", "filterItemRarity", "filterItemIdentity"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "all";
    });
    renderItemsGallery();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- TAB 1: BUILDS Y PERSONAJES ---
  function renderRoster() {
    const grid = document.getElementById("spRosterGrid");
    if (!grid) return;
    const copy = T();

    const query = (document.getElementById("filterSearch")?.value || "").trim().toLowerCase();
    const collection = document.getElementById("filterCollection")?.value || "all";
    const rarity = document.getElementById("filterRarity")?.value || "all";
    const element = document.getElementById("filterElement")?.value || "all";
    const identity = document.getElementById("filterIdentity")?.value || "all";
    const role = document.getElementById("filterRole")?.value || "all";

    const filtered = SP_CHARACTERS.filter(c => {
      if (collection === "owned" && !isOwned(c.id)) return false;
      if (collection === "favorite" && !isFav(c.id)) return false;
      if (rarity !== "all" && String(c.rarity) !== rarity) return false;
      if (element !== "all" && c.element !== element) return false;
      if (identity !== "all" && c.identity !== identity) return false;
      if (role !== "all" && c.role !== role) return false;
      if (query) {
        const haystack = `${c.name} ${c.nameEn || ""} ${c.element} ${c.identity} ${c.role} ${c.build.motiveBis} ${c.build.implements}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const countEl = document.getElementById("spRosterCount");
    if (countEl) countEl.textContent = copy.rosterCount(filtered.length, SP_CHARACTERS.length);

    if (!filtered.length) {
      grid.innerHTML = `<div class="sp-card" style="grid-column:1/-1;"><p class="sp-muted">${escapeHtml(copy.noChars)}</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map(c => {
      const elInfo = SP_ELEMENTS[c.element] || { color: "#94a3b8", tagEs: c.element, tagEn: c.element, icon: "" };
      const idInfo = SP_IDENTITIES[c.identity] || { label: c.identity, icon: "" };
      const roleInfo = SP_ROLES[c.role] || { label: c.role, icon: "" };
      const tierClass = c.tier === "SS" ? "tier-ss" : c.tier === "S+" ? "tier-splus" : c.tier === "S" ? "tier-s" : c.tier === "A" ? "tier-a" : "";
      const owned = isOwned(c.id);
      const fav = isFav(c.id);
      const motiveIcon = resolveItemIcon("motives", c.build.motiveBis, idInfo.icon);
      const implIcon = resolveItemIcon("implements", c.build.implements, ITEMS.categoryIcons?.implements);
      const charName = localizeCharName(c);
      const avatarCls = c.isIconFallback ? "sp-char-avatar is-icon-fallback" : "sp-char-avatar";
      const previewBadge = c.isPreview
        ? `<span class="sp-preview-badge">${escapeHtml(spLang === "en" ? (c.previewBadgeEn || "Preview v1.1") : (c.previewBadge || "Preview v1.1"))}</span>`
        : "";

      return `
        <article class="sp-char-card">
          <div>
            <div class="sp-char-head">
              <div style="display:flex;gap:0.8rem;align-items:flex-start;min-width:0;flex:1;">
                <div class="sp-char-avatar-wrap rar-${c.rarity}" data-action="open-build" data-char="${escapeHtml(c.id)}" title="${escapeHtml(copy.btnOpenBuild)}">
                  ${renderImgTag(c.image, charName, avatarCls, false)}
                </div>
                <div style="min-width:0;flex:1;">
                  <div class="sp-char-name">${escapeHtml(charName)}</div>
                  <div class="sp-char-rarity">${"★".repeat(c.rarity)} · ${escapeHtml(localizeBannerType(c))}</div>
                  <div class="sp-char-quick-actions">
                    <button type="button" class="sp-mini-toggle ${owned ? "is-owned" : ""}" data-action="toggle-owned" data-char="${escapeHtml(c.id)}" aria-pressed="${owned}">
                      <span>${owned ? "✓" : "+"}</span>
                      <span>${escapeHtml(owned ? copy.btnOwned : copy.btnNotOwned)}</span>
                    </button>
                    <button type="button" class="sp-mini-toggle ${fav ? "is-fav" : ""}" data-action="toggle-fav" data-char="${escapeHtml(c.id)}" aria-pressed="${fav}" aria-label="${escapeHtml(copy.btnFav)}" title="${escapeHtml(copy.btnFav)}">
                      <span>${fav ? "★" : "☆"}</span>
                    </button>
                  </div>
                </div>
              </div>
              <div class="sp-card-tier-col">
                <span class="sp-tier-badge ${tierClass}">Tier ${escapeHtml(localizeTier(c.tier))}</span>
                ${previewBadge}
              </div>
            </div>
            <div class="sp-badges" style="margin:0.7rem 0;">
              <span class="sp-tag" style="border-color:${escapeHtml(elInfo.color)};color:${escapeHtml(elInfo.color)};">
                ${renderImgTag(elInfo.icon, c.element, "sp-inline-icon")}
                <span>${escapeHtml(c.element)} (${escapeHtml(localizeElementTag(elInfo))})</span>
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
            <p class="sp-muted" style="font-size:0.82rem;margin-bottom:0.65rem;">${escapeHtml(localizeCharSummary(c))}</p>
            <div class="sp-char-bis">
              <div class="sp-bis-row">
                ${renderImgTag(motiveIcon, c.build.motiveBis, "sp-item-thumb")}
                <div><strong>Motive BiS:</strong> ${escapeHtml(localizeBuildText(c.build.motiveBis))}</div>
              </div>
              <div class="sp-bis-row">
                ${renderImgTag(implIcon, c.build.implements, "sp-item-thumb")}
                <div><strong>Implements:</strong> ${escapeHtml(localizeBuildText(c.build.implements))}</div>
              </div>
            </div>
          </div>
          <div class="sp-btn-row">
            <button type="button" class="sp-btn sp-btn-primary" style="width:100%;" data-action="open-build" data-char="${escapeHtml(c.id)}">${escapeHtml(copy.btnOpenBuild)}</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderBuildItemEffectBox(matches) {
    if (!matches.length) return "";
    const copy = T();
    const first = matches[0];
    const desc = getItemDesc(first);
    if (!desc) return "";
    return `
      <div class="sp-modal-item-effect">
        <strong>${escapeHtml(first.name)}:</strong> ${escapeHtml(desc)}
      </div>
      <button type="button" class="sp-armory-link-btn" data-armory-search="${escapeHtml(first.name)}">${escapeHtml(copy.seeInArmory)} →</button>
    `;
  }

  function openBuildModal(charId, updateHash = true) {
    const ch = SP_CHARACTERS.find(c => c.id === charId);
    const modal = document.getElementById("spBuildModal");
    const body = document.getElementById("spBuildModalBody");
    if (!ch || !modal || !body) return;
    modalCharId = ch.id;
    const copy = T();
    const elInfo = SP_ELEMENTS[ch.element] || { color: "#94a3b8", tagEs: ch.element, tagEn: ch.element, icon: "" };
    const idInfo = SP_IDENTITIES[ch.identity] || { label: ch.identity, icon: "" };
    const roleInfo = SP_ROLES[ch.role] || { label: cRole(ch.role), icon: "" };
    const charName = localizeCharName(ch);

    const motiveBisMatches = resolveItemMatches("motives", ch.build.motiveBis);
    const motiveAltMatches = resolveItemMatches("motives", ch.build.motiveAlt);
    const implMatches = resolveItemMatches("implements", ch.build.implements);
    const epiMatches = resolveItemMatches("epiphanies", ch.build.epiphany);
    const catMatches = resolveItemMatches("catalysts", ch.build.catalysts);

    const motiveBisIcon = motiveBisMatches.length ? motiveBisMatches[0].icon : idInfo.icon;
    const implIcon = implMatches.length ? implMatches[0].icon : ITEMS.categoryIcons?.implements;
    const epiIcon = epiMatches.length ? epiMatches[0].icon : ITEMS.categoryIcons?.epiphanies;
    const catIcon = catMatches.length ? catMatches[0].icon : ITEMS.categoryIcons?.catalysts;

    const owned = isOwned(ch.id);
    const fav = isFav(ch.id);
    const checks = getCharChecks(ch.id);
    const canZoom = Boolean(ch.fullImage);
    const portraitCls = ch.isIconFallback ? "sp-modal-portrait is-icon-fallback" : "sp-modal-portrait";

    document.getElementById("spBuildModalTitle").textContent = copy.modalTitle(charName);
    document.getElementById("spBuildModalSub").textContent = copy.modalSub(ch, localizeElementTag(elInfo));

    body.innerHTML = `
      <div class="sp-modal-hero">
        <div class="sp-modal-portrait-wrap rar-${ch.rarity} ${canZoom ? "can-zoom" : ""}" ${canZoom ? `data-open-art="${escapeHtml(ch.id)}"` : ""}>
          ${renderImgTag(ch.image, charName, portraitCls, false)}
          ${canZoom ? `<button type="button" class="sp-portrait-zoom-btn" data-open-art="${escapeHtml(ch.id)}">🔍 ${escapeHtml(copy.zoomFullArt)}</button>` : ""}
        </div>
        <div style="flex:1;min-width:230px;display:flex;flex-direction:column;gap:0.65rem;justify-content:space-between;">
          <div>
            <div class="sp-badges" style="margin-bottom:0.55rem;">
              <span class="sp-tag" style="border-color:${escapeHtml(elInfo.color)};color:${escapeHtml(elInfo.color)};">${renderImgTag(elInfo.icon, ch.element, "sp-inline-icon")} ${escapeHtml(ch.element)}</span>
              <span class="sp-tag">${renderImgTag(idInfo.icon, ch.identity, "sp-inline-icon")} ${escapeHtml(ch.identity)}</span>
              <span class="sp-tag">${renderImgTag(roleInfo.icon, ch.role, "sp-inline-icon")} ${escapeHtml(ch.role)}</span>
            </div>
            <div class="sp-char-quick-actions" style="margin-top:0;margin-bottom:0.55rem;">
              <button type="button" class="sp-mini-toggle ${owned ? "is-owned" : ""}" data-modal-owned="${escapeHtml(ch.id)}">
                <span>${owned ? "✓" : "+"}</span>
                <span>${escapeHtml(owned ? copy.btnOwned : copy.btnNotOwned)}</span>
              </button>
              <button type="button" class="sp-mini-toggle ${fav ? "is-fav" : ""}" data-modal-fav="${escapeHtml(ch.id)}">
                <span>${fav ? "★" : "☆"}</span>
                <span>${escapeHtml(copy.btnFav)}</span>
              </button>
              ${ch.id !== "bunsen" ? `<a href="/silver-palace/${spLang === "en" ? "en/characters" : "personajes"}/${escapeHtml(ch.id.replace(/_/g, "-"))}" class="sp-mini-toggle" style="text-decoration:none;">${escapeHtml(copy.seoGuideBtn)} →</a>` : ""}
              <button type="button" class="sp-mini-toggle" data-modal-share="${escapeHtml(ch.id)}">🔗 ${escapeHtml(spLang === "en" ? "Share Build" : "Compartir Build")}</button>
            </div>
            <p class="sp-muted" style="font-size:0.84rem;line-height:1.48;">${escapeHtml(localizeCharSummary(ch))}</p>
          </div>
          <div class="sp-build-box" style="border-color:rgba(212,175,106,0.4);margin-bottom:0;">
            <h4>${escapeHtml(copy.idRuleTitle)}</h4>
            <p class="sp-muted" style="font-size:0.82rem;">${copy.idRuleBody(charName, ch.identity)}</p>
          </div>
        </div>
      </div>

      <div class="sp-grid-2">
        <div class="sp-build-box" style="display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(motiveBisIcon, ch.build.motiveBis, "sp-item-thumb-lg")}
          <div style="min-width:0;flex:1;">
            <h4>${escapeHtml(copy.motiveBoxTitle)}</h4>
            <p style="font-size:0.86rem;"><strong>BiS:</strong> ${escapeHtml(localizeBuildText(ch.build.motiveBis))}</p>
            <p class="sp-muted" style="margin-top:0.25rem;font-size:0.8rem;"><strong>${escapeHtml(copy.altLabel)}:</strong> ${escapeHtml(localizeBuildText(ch.build.motiveAlt))}</p>
            ${motiveAltMatches.length ? `<div style="display:flex;gap:0.35rem;margin-top:0.35rem;flex-wrap:wrap;">${motiveAltMatches.slice(0, 3).map(m => renderImgTag(m.icon, m.name, "sp-item-thumb")).join("")}</div>` : ""}
            ${renderBuildItemEffectBox(motiveBisMatches)}
          </div>
        </div>
        <div class="sp-build-box" style="display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(implIcon, ch.build.implements, "sp-item-thumb-lg")}
          <div style="min-width:0;flex:1;">
            <h4>${escapeHtml(copy.implBoxTitle)}</h4>
            <p style="font-size:0.86rem;">${escapeHtml(localizeBuildText(ch.build.implements))}</p>
            ${renderBuildItemEffectBox(implMatches)}
          </div>
        </div>
        <div class="sp-build-box" style="display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(epiIcon, ch.build.epiphany, "sp-item-thumb-lg")}
          <div style="min-width:0;flex:1;">
            <h4>${escapeHtml(copy.epiBoxTitle)}</h4>
            <p style="font-size:0.86rem;">${escapeHtml(localizeBuildText(ch.build.epiphany))}</p>
            ${renderBuildItemEffectBox(epiMatches)}
          </div>
        </div>
        <div class="sp-build-box" style="display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(catIcon, ch.build.catalysts, "sp-item-thumb-lg")}
          <div style="min-width:0;flex:1;">
            <h4>${escapeHtml(copy.catBoxTitle)}</h4>
            <p style="font-size:0.86rem;">${escapeHtml(localizeBuildText(ch.build.catalysts))}</p>
            ${catMatches.length > 1 ? `<div style="display:flex;gap:0.35rem;margin-top:0.35rem;flex-wrap:wrap;">${catMatches.map(m => renderImgTag(m.icon, m.name, "sp-item-thumb")).join("")}</div>` : ""}
            ${renderBuildItemEffectBox(catMatches)}
          </div>
        </div>
      </div>

      <div class="sp-build-box">
        <h4>${escapeHtml(copy.statsHeading)}</h4>
        <p style="font-size:0.86rem;"><strong>${escapeHtml(copy.statsLbl)}:</strong> ${escapeHtml(ch.build.statPriority.map(localizeToken).join(" > "))}</p>
        <p style="margin-top:0.35rem;font-size:0.86rem;"><strong>${escapeHtml(copy.skillsLbl)}:</strong> ${escapeHtml(ch.build.skillPriority.map(localizeToken).join(" > "))}</p>
      </div>

      <div class="sp-build-box">
        <h4>${escapeHtml(copy.checkHeading)}</h4>
        <div class="sp-check-grid">
          <label class="sp-check-pill">
            <input type="checkbox" data-build-check="motive" ${checks.motive ? "checked" : ""} />
            <span>${escapeHtml(copy.chkMotive)}</span>
          </label>
          <label class="sp-check-pill">
            <input type="checkbox" data-build-check="implements" ${checks.implements ? "checked" : ""} />
            <span>${escapeHtml(copy.chkImpl)}</span>
          </label>
          <label class="sp-check-pill">
            <input type="checkbox" data-build-check="epiphany" ${checks.epiphany ? "checked" : ""} />
            <span>${escapeHtml(copy.chkEpi)}</span>
          </label>
          <label class="sp-check-pill">
            <input type="checkbox" data-build-check="catalysts" ${checks.catalysts ? "checked" : ""} />
            <span>${escapeHtml(copy.chkCat)}</span>
          </label>
        </div>
      </div>

      <div class="sp-build-box">
        <h4>${escapeHtml(copy.teamsHeading)}</h4>
        <p class="sp-muted" style="font-size:0.78rem;margin-bottom:0.5rem;">${escapeHtml(copy.teamsNote)}</p>
        <div class="sp-teams-list">
          ${ch.build.teams.map(team => {
            const label = (spLang === "en" && team.labelEn) ? team.labelEn : team.label;
            const memberIds = team.members || [];
            return `
              <div class="sp-team-row">
                <div class="sp-team-label">${escapeHtml(label)}</div>
                <div class="sp-team-members">
                  ${memberIds.map(mid => {
                    const mate = SP_CHARACTERS.find(x => x.id === mid);
                    if (!mate) return "";
                    const mateEl = SP_ELEMENTS[mate.element] || { color: "#94a3b8" };
                    const isSelf = mate.id === ch.id;
                    const mateName = localizeCharName(mate);
                    const mateCls = mate.isIconFallback ? "sp-team-avatar is-icon-fallback" : "sp-team-avatar";
                    return `
                      <button type="button" class="sp-team-member-btn ${isSelf ? "is-current" : ""}" data-team-char="${escapeHtml(mate.id)}" title="${escapeHtml(mateName)}">
                        <div class="sp-team-avatar-wrap rar-${mate.rarity}">
                          ${renderImgTag(mate.image, mateName, mateCls, false)}
                        </div>
                        <span class="sp-team-member-name">${escapeHtml(mateName)}</span>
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

    body.querySelectorAll("[data-open-art]").forEach(el => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        openArtLightbox(el.dataset.openArt);
      });
    });
    body.querySelectorAll("[data-modal-owned]").forEach(btn => {
      btn.addEventListener("click", () => toggleOwned(btn.dataset.modalOwned));
    });
    body.querySelectorAll("[data-modal-fav]").forEach(btn => {
      btn.addEventListener("click", () => toggleFav(btn.dataset.modalFav));
    });
    body.querySelectorAll("[data-modal-share]").forEach(btn => {
      btn.addEventListener("click", () => {
        const cid = btn.dataset.modalShare;
        const slug = cid.replace(/_/g, "-");
        const url = cid !== "bunsen"
          ? `${window.location.origin}/silver-palace/${spLang === "en" ? "en/characters" : "personajes"}/${slug}`
          : `${window.location.origin}/silver-palace/?lang=${spLang}#char=${encodeURIComponent(cid)}`;
        shareSpUrl(url, `${charName} — Silver Palace | Spirifly`, spLang === "en" ? "Build link copied!" : "Enlace de la build copiado");
      });
    });
    body.querySelectorAll("[data-build-check]").forEach(inp => {
      inp.addEventListener("change", () => toggleBuildCheck(ch.id, inp.dataset.buildCheck, inp.checked));
    });
    body.querySelectorAll("[data-armory-search]").forEach(btn => {
      btn.addEventListener("click", () => navigateToArmoryItem(btn.dataset.armorySearch));
    });
    body.querySelectorAll("[data-team-char]").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.teamChar;
        if (targetId && targetId !== ch.id) openBuildModal(targetId);
      });
    });

    modal.classList.add("open");
    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", `#char=${encodeURIComponent(ch.id)}`);
    }
  }

  function cRole(role) {
    return role;
  }

  function closeBuildModal(restoreHash = true) {
    const modal = document.getElementById("spBuildModal");
    if (modal) modal.classList.remove("open");
    modalCharId = null;
    if (restoreHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", `#${activeTab}`);
    }
  }

  function updateZoomBtnText() {
    const img = document.getElementById("spArtLightboxImg");
    const btn = document.getElementById("btnToggleArtZoom");
    if (!img || !btn) return;
    const copy = T();
    btn.textContent = img.classList.contains("is-zoomed") ? copy.zoomOut : copy.zoomIn;
  }

  function openArtLightbox(charId) {
    const ch = SP_CHARACTERS.find(c => c.id === charId);
    const lb = document.getElementById("spArtLightbox");
    const img = document.getElementById("spArtLightboxImg");
    const title = document.getElementById("spArtLightboxTitle");
    if (!ch || !ch.fullImage || !lb || !img || !title) return;
    title.textContent = localizeCharName(ch);
    img.src = ch.fullImage;
    img.alt = localizeCharName(ch);
    img.classList.remove("is-zoomed");
    updateZoomBtnText();
    lb.classList.add("open");
  }

  function closeArtLightbox() {
    const lb = document.getElementById("spArtLightbox");
    const img = document.getElementById("spArtLightboxImg");
    if (lb) lb.classList.remove("open");
    if (img) img.classList.remove("is-zoomed");
  }

  // --- TAB 1B: MOTIVES E ÍTEMS ---
  function renderItemsGallery() {
    const grid = document.getElementById("spItemsGrid");
    if (!grid) return;
    const copy = T();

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
    if (countEl) countEl.textContent = copy.itemsCount(allItems.length, totalAll);

    if (!allItems.length) {
      grid.innerHTML = `<div class="sp-card" style="grid-column:1/-1;"><p class="sp-muted">${escapeHtml(copy.noItems)}</p></div>`;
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
      const descText = getItemDesc(it) || (spLang === "en" ? "Description pending." : "Sin descripción registrada.");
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
    const copy = T();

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
      { key: "Breaker", title: "Breaker", sub: spLang === "en" ? "Stunner" : "Ruptura", icon: SP_ROLES.Breaker?.icon || "" },
      { key: "Support", title: "Support", sub: spLang === "en" ? "Amplifier" : "Soporte", icon: SP_ROLES.Support?.icon || "" },
      { key: "Sustain", title: "Sustain", sub: spLang === "en" ? "Healer" : "Curación", icon: SP_ROLES.Sustain?.icon || "" }
    ].filter(r => activeTierRole === "all" || r.key === activeTierRole);

    matrixEl.style.setProperty("--role-cols", String(roleCols.length));

    const pool = SP_CHARACTERS.filter(c => {
      if (c.tier === "Próximo") return false;
      if (elFilter !== "all" && c.element !== elFilter) return false;
      return true;
    });

    const headHtml = `
      <div class="sp-tier-grid-head">
        <div class="sp-tier-corner">${escapeHtml(copy.tierCorner)}</div>
        ${roleCols.map(r => `
          <div class="sp-tier-role-head">
            ${renderImgTag(r.icon, r.title, "", false)}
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
                <span class="sp-tier-mobile-badge">${renderImgTag(r.icon, r.title, "sp-inline-icon", false)} ${escapeHtml(r.title)} (${escapeHtml(r.sub)})</span>
                ${chars.length ? chars.map(c => {
                  const elInfo = SP_ELEMENTS[c.element] || { icon: "" };
                  const cName = localizeCharName(c);
                  const portraitCls = c.isIconFallback ? "sp-tier-portrait is-icon-fallback" : "sp-tier-portrait";
                  return `
                    <button type="button" class="sp-tier-char rar-${c.rarity}" data-tier-char="${escapeHtml(c.id)}" title="${escapeHtml(cName)} — ${escapeHtml(r.title)}">
                      <div class="sp-tier-portrait-wrap">
                        ${renderImgTag(c.image, cName, portraitCls, false)}
                      </div>
                      <span class="sp-tier-char-name">${escapeHtml(cName)}</span>
                      <span class="sp-tier-char-meta">
                        ${renderImgTag(elInfo.icon, c.element, "sp-inline-icon", false)}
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

    matrixEl.innerHTML = rowsHtml
      ? headHtml + rowsHtml
      : `<div class="sp-card"><p class="sp-muted">${escapeHtml(copy.noTierChars)}</p></div>`;

    matrixEl.querySelectorAll("[data-tier-char]").forEach(btn => {
      btn.addEventListener("click", () => openBuildModal(btn.dataset.tierChar));
    });
  }

  function renderMetaTeams() {
    const grid = document.getElementById("spMetaTeamsGrid");
    if (!grid) return;
    const copy = T();
    const teams = Array.isArray(SP_META_TEAMS) ? SP_META_TEAMS : [];
    grid.innerHTML = teams.map(team => {
      const title = spLang === "en" ? team.nameEn : team.nameEs;
      const desc = spLang === "en" ? team.descEn : team.descEs;
      const badge = (spLang === "en" && team.badgeEn) ? team.badgeEn : team.badge;
      const synergy = (spLang === "en" && team.synergyEn) ? team.synergyEn : team.synergy;
      const alts = (spLang === "en" && team.altsEn) ? team.altsEn : team.alts;
      return `
        <article class="sp-meta-team-card">
          <div class="sp-meta-team-head">
            <div>
              <h3>${escapeHtml(title)}</h3>
              <span class="sp-muted" style="font-size:0.78rem;">${escapeHtml(synergy)}</span>
            </div>
            <span class="sp-tier-badge tier-s">${escapeHtml(badge)}</span>
          </div>
          <div class="sp-team-members">
            ${team.members.map(mid => {
              const mate = SP_CHARACTERS.find(x => x.id === mid);
              if (!mate) return "";
              const mateEl = SP_ELEMENTS[mate.element] || { color: "#94a3b8" };
              const mateName = localizeCharName(mate);
              const mateCls = mate.isIconFallback ? "sp-team-avatar is-icon-fallback" : "sp-team-avatar";
              return `
                <button type="button" class="sp-team-member-btn" data-meta-char="${escapeHtml(mate.id)}" title="${escapeHtml(mateName)}">
                  <div class="sp-team-avatar-wrap rar-${mate.rarity}">
                    ${renderImgTag(mate.image, mateName, mateCls, false)}
                  </div>
                  <span class="sp-team-member-name">${escapeHtml(mateName)}</span>
                  <span class="sp-team-member-role" style="color:${escapeHtml(mateEl.color)};">${escapeHtml(mate.element)} · ${escapeHtml(mate.role)}</span>
                </button>
              `;
            }).join("")}
          </div>
          <p class="sp-muted" style="font-size:0.83rem;line-height:1.48;">${escapeHtml(desc)}</p>
          <div class="sp-meta-team-alts"><strong>${escapeHtml(copy.altsLabel)}:</strong> ${escapeHtml(alts)}</div>
          <div class="sp-btn-row" style="margin-top:0.65rem;">
            <button type="button" class="sp-btn sp-btn-secondary" data-meta-share="${escapeHtml(team.members.join(","))}" style="font-size:0.78rem;padding:0.35rem 0.7rem;">🔗 ${escapeHtml(spLang === "en" ? "Share Team" : "Compartir equipo")}</button>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-meta-char]").forEach(btn => {
      btn.addEventListener("click", () => openBuildModal(btn.dataset.metaChar));
    });
    grid.querySelectorAll("[data-meta-share]").forEach(btn => {
      btn.addEventListener("click", () => {
        const ids = btn.dataset.metaShare;
        const url = `${window.location.origin}/silver-palace/?lang=${spLang}#team=${encodeURIComponent(ids)}`;
        shareSpUrl(url, "Silver Palace Team — Spirifly", T().tbToastShared);
      });
    });
  }

  // --- TAB 4: MECÁNICAS 1.0 ---
  function renderMechanics() {
    const gearWrap = document.getElementById("spGearPillarsGrid");
    if (gearWrap) {
      gearWrap.innerHTML = SP_GEAR_PILLARS.map(p => `
        <article class="sp-build-box" style="display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(p.icon, spLang === "en" ? p.nameEn : p.name, "sp-item-thumb-lg")}
          <div>
            <h4>${escapeHtml(spLang === "en" ? p.nameEn : p.name)}</h4>
            <p style="font-size:0.78rem;color:var(--sp-accent);font-weight:700;margin-bottom:0.35rem;">${escapeHtml(spLang === "en" ? p.slotsEn : p.slots)} · ${escapeHtml(spLang === "en" ? p.ruleEn : p.rule)}</p>
            <p class="sp-muted">${escapeHtml(spLang === "en" ? p.summaryEn : p.summary)}</p>
          </div>
        </article>
      `).join("");
    }

    const elWrap = document.getElementById("spElementsGrid");
    if (elWrap) {
      elWrap.innerHTML = Object.values(SP_ELEMENTS).map(el => `
        <article class="sp-build-box" style="border-left:3px solid ${escapeHtml(el.color)};display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(el.icon, el.label, "sp-item-thumb")}
          <div>
            <h4 style="color:${escapeHtml(el.color)};">${escapeHtml(el.label)} (${escapeHtml(localizeElementTag(el))}) — ${escapeHtml(el.resonanceName)}</h4>
            <p class="sp-muted">${escapeHtml(spLang === "en" ? el.resonanceDescEn : el.resonanceDesc)}</p>
          </div>
        </article>
      `).join("");
    }

    const idWrap = document.getElementById("spIdentitiesGrid");
    if (idWrap) {
      idWrap.innerHTML = Object.values(SP_IDENTITIES).map(idObj => `
        <article class="sp-build-box" style="display:flex;gap:0.75rem;align-items:flex-start;">
          ${renderImgTag(idObj.icon, idObj.label, "sp-item-thumb")}
          <div>
            <h4>${escapeHtml(idObj.label)}</h4>
            <p class="sp-muted">${escapeHtml(spLang === "en" ? idObj.descEn : idObj.desc)}</p>
          </div>
        </article>
      `).join("");
    }
  }

  // --- TAB: CONSTRUCTOR DE EQUIPOS, VITALIDAD Y RUTINA DIARIA ---
  function renderTeamBuilder() {
    const slotsEl = document.getElementById("spTeamSlots");
    const analysisEl = document.getElementById("spTeamAnalysis");
    const savedEl = document.getElementById("spSavedTeamsList");
    if (!slotsEl || !analysisEl || !savedEl) return;
    const copy = T();

    const pool = SP_CHARACTERS.filter(c => {
      if (c.id === "bunsen") return false;
      if (builderOwnedOnly && !isOwned(c.id)) return false;
      return true;
    });

    slotsEl.innerHTML = builderSlots.map((cid, idx) => {
      const ch = cid ? SP_CHARACTERS.find(c => c.id === cid) : null;
      const elInfo = ch ? (SP_ELEMENTS[ch.element] || { color: "#94a3b8", icon: "" }) : null;
      const roleInfo = ch ? (SP_ROLES[ch.role] || { icon: "" }) : null;
      const opts = pool.map(p => {
        const selected = p.id === cid ? "selected" : "";
        return `<option value="${escapeHtml(p.id)}" ${selected}>${escapeHtml(localizeCharName(p))} (${escapeHtml(p.element)} · ${escapeHtml(p.role)})</option>`;
      }).join("");
      const keepMissing = ch && !pool.some(p => p.id === ch.id)
        ? `<option value="${escapeHtml(ch.id)}" selected>${escapeHtml(localizeCharName(ch))} (${escapeHtml(ch.element)} · ${escapeHtml(ch.role)})</option>`
        : "";
      return `
        <div class="sp-builder-slot ${ch ? "filled" : ""}">
          <span class="sp-label" style="margin:0;">${escapeHtml(copy.tbSlotLabel(idx + 1))}</span>
          <div class="sp-slot-portrait-wrap ${ch ? `rar-${ch.rarity}` : ""}">
            ${ch ? renderImgTag(ch.image, localizeCharName(ch), ch.isIconFallback ? "sp-slot-portrait is-icon-fallback" : "sp-slot-portrait", false) : "+"}
          </div>
          <select class="sp-select" data-slot-idx="${idx}" aria-label="${escapeHtml(copy.tbSlotLabel(idx + 1))}">
            <option value="">${escapeHtml(copy.tbEmptySlot)}</option>
            ${keepMissing}
            ${opts}
          </select>
          <div class="sp-slot-meta">
            ${ch ? `<span style="color:${escapeHtml(elInfo.color)};font-weight:700;">${renderImgTag(elInfo.icon, ch.element, "sp-inline-icon", false)} ${escapeHtml(ch.element)}</span> · ${renderImgTag(roleInfo.icon, ch.role, "sp-inline-icon", false)} ${escapeHtml(ch.role)}` : "&nbsp;"}
          </div>
        </div>
      `;
    }).join("");

    slotsEl.querySelectorAll("[data-slot-idx]").forEach(sel => {
      sel.addEventListener("change", () => {
        const idx = parseInt(sel.dataset.slotIdx, 10);
        const val = sel.value || "";
        if (val) {
          builderSlots = builderSlots.map((prev, i) => (i !== idx && prev === val ? "" : prev));
        }
        builderSlots[idx] = val;
        renderTeamBuilder();
      });
    });

    const chosen = builderSlots.map(id => SP_CHARACTERS.find(c => c.id === id)).filter(Boolean);
    if (!chosen.length) {
      analysisEl.innerHTML = `<div class="sp-analysis-box"><p class="sp-muted">${escapeHtml(copy.tbNoMembers)}</p></div>`;
    } else {
      const rolesPresent = new Set(chosen.map(c => c.role));
      const roleBadges = ["Striker", "Breaker", "Support", "Sustain"].map(r => {
        const ok = rolesPresent.has(r);
        const rInfo = SP_ROLES[r] || { icon: "" };
        return `<span class="sp-role-check-badge ${ok ? "ok" : "missing"}">${ok ? "✓" : "!"} ${renderImgTag(rInfo.icon, r, "sp-inline-icon", false)} ${escapeHtml(r)}</span>`;
      }).join("");

      const elCounts = {};
      chosen.forEach(c => { elCounts[c.element] = (elCounts[c.element] || 0) + 1; });
      const resBadges = Object.entries(elCounts)
        .sort((a, b) => b[1] - a[1])
        .map(([elKey, count]) => {
          const info = SP_ELEMENTS[elKey] || { color: "#94a3b8", icon: "", resonanceName: elKey };
          const statusTxt = count >= 2 ? copy.tbResFast(count) : copy.tbResSingle;
          return `<span class="sp-tag" style="border-color:${escapeHtml(info.color)};color:${escapeHtml(info.color)};">${renderImgTag(info.icon, elKey, "sp-inline-icon", false)} ${escapeHtml(elKey)} (${escapeHtml(info.resonanceName)}) · ${escapeHtml(statusTxt)}</span>`;
        }).join("");

      analysisEl.innerHTML = `
        <div class="sp-analysis-box">
          <h4>${escapeHtml(copy.tbRolesTitle)}</h4>
          <div class="sp-role-check-list">${roleBadges}</div>
        </div>
        <div class="sp-analysis-box">
          <h4>${escapeHtml(copy.tbResTitle)}</h4>
          <div class="sp-role-check-list">${resBadges}</div>
        </div>
      `;
    }

    const saved = Array.isArray(appState.customTeams) ? appState.customTeams : [];
    if (!saved.length) {
      savedEl.innerHTML = `<p class="sp-muted">${escapeHtml(copy.tbSavedNone)}</p>`;
    } else {
      savedEl.innerHTML = saved.map(team => `
        <div class="sp-saved-team-card">
          <div class="sp-saved-team-top">
            <strong style="color:#ffffff;font-size:0.9rem;">${escapeHtml(team.name)}</strong>
            <div class="sp-btn-row">
              <button type="button" class="sp-btn sp-btn-secondary" style="padding:0.25rem 0.55rem;font-size:0.75rem;" data-load-team="${escapeHtml(team.id)}">${escapeHtml(copy.tbLoadBtn)}</button>
              <button type="button" class="sp-btn sp-btn-danger" style="padding:0.25rem 0.55rem;font-size:0.75rem;" data-del-team="${escapeHtml(team.id)}">${escapeHtml(copy.tbDeleteBtn)}</button>
            </div>
          </div>
          <div class="sp-saved-team-avatars">
            ${(team.members || []).filter(Boolean).map(mid => {
              const mate = SP_CHARACTERS.find(c => c.id === mid);
              if (!mate) return "";
              return `<div class="sp-saved-mini" title="${escapeHtml(localizeCharName(mate))}">${renderImgTag(mate.image, localizeCharName(mate), mate.isIconFallback ? "is-icon-fallback" : "", false)}</div>`;
            }).join("")}
          </div>
        </div>
      `).join("");

      savedEl.querySelectorAll("[data-load-team]").forEach(btn => {
        btn.addEventListener("click", () => {
          const t = saved.find(x => x.id === btn.dataset.loadTeam);
          if (!t) return;
          builderSlots = [t.members[0] || "", t.members[1] || "", t.members[2] || "", t.members[3] || ""];
          const nameEl = document.getElementById("inputTeamName");
          if (nameEl) nameEl.value = t.name;
          renderTeamBuilder();
          showToast(copy.tbToastLoaded);
        });
      });
      savedEl.querySelectorAll("[data-del-team]").forEach(btn => {
        btn.addEventListener("click", () => {
          const teamId = btn.dataset.delTeam;
          const currentTeams = Array.isArray(appState.customTeams) ? appState.customTeams : [];
          const removedIdx = currentTeams.findIndex(x => x.id === teamId);
          if (removedIdx === -1) return;
          const removedTeam = currentTeams[removedIdx];
          const nextTeams = currentTeams.filter(x => x.id !== teamId);
          commitState({ ...appState, customTeams: nextTeams }, false);
          renderTeamBuilder();
          renderSyncSummary();
          showToast(copy.toastTeamDeleted, {
            duration: 6000,
            onUndo: () => {
              const restored = Array.isArray(appState.customTeams) ? [...appState.customTeams] : [];
              if (!restored.some(x => x.id === removedTeam.id)) {
                restored.splice(Math.min(removedIdx, restored.length), 0, removedTeam);
              }
              commitState({ ...appState, customTeams: restored }, false);
              renderTeamBuilder();
              renderSyncSummary();
              showToast(copy.toastUndoDone);
            }
          });
        });
      });
    }
  }

  function renderVitalityAndDailies() {
    const copy = T();
    const vitInfo = computeRegeneratedVitality(appState.vitality, Date.now());
    const textEl = document.getElementById("spVitCurrentText");
    const etaEl = document.getElementById("spVitFullEta");
    const barEl = document.getElementById("spVitProgressBar");
    const inpEl = document.getElementById("inputSpVitality");

    if (textEl) textEl.textContent = `${vitInfo.current} / ${vitInfo.max}`;
    if (barEl) barEl.style.width = `${Math.min(100, Math.round((vitInfo.current / vitInfo.max) * 100))}%`;
    if (etaEl) {
      if (vitInfo.isFull) {
        etaEl.textContent = copy.vitFullText;
      } else {
        const hrs = Math.floor(vitInfo.minutesToFull / 60);
        const mins = vitInfo.minutesToFull % 60;
        etaEl.textContent = copy.vitEtaText(hrs, mins);
      }
    }
    if (inpEl && document.activeElement !== inpEl) {
      inpEl.value = String(vitInfo.current);
    }

    const checklistEl = document.getElementById("spDailiesChecklist");
    if (checklistEl) {
      checklistEl.innerHTML = Object.entries(copy.dailyItems).map(([id, label]) => {
        const checked = Boolean(appState.dailies && appState.dailies[id]);
        return `
          <label class="sp-check-pill">
            <input type="checkbox" data-sp-daily="${escapeHtml(id)}" ${checked ? "checked" : ""} />
            <span style="${checked ? "text-decoration:line-through;color:var(--sp-silver-muted);" : ""}">${escapeHtml(label)}</span>
          </label>
        `;
      }).join("");
    }
  }

  // --- TAB 5: GOOGLE DRIVE SYNC ---
  function renderSyncSummary() {
    const ownedEl = document.getElementById("spStatOwned");
    const favsEl = document.getElementById("spStatFavs");
    const checksEl = document.getElementById("spStatChecks");
    const teamsEl = document.getElementById("spStatTeams");
    if (ownedEl) ownedEl.textContent = String((appState.ownedCharacters || []).length);
    if (favsEl) favsEl.textContent = String((appState.favoriteCharacters || []).length);
    if (teamsEl) teamsEl.textContent = String((appState.customTeams || []).length);
    if (checksEl) {
      let total = 0;
      Object.values(appState.buildChecks || {}).forEach(entry => {
        if (!entry) return;
        ["motive", "implements", "epiphany", "catalysts"].forEach(k => {
          if (entry[k]) total++;
        });
      });
      checksEl.textContent = String(total);
    }
  }

  function renderDriveStatus(status, message) {
    const copy = T();
    const dot = document.getElementById("spDriveDot");
    const pillText = document.getElementById("spDrivePillText");
    const statusBox = document.getElementById("spSyncStatusText");
    const emailEl = document.getElementById("spDriveEmail");
    const lastSyncEl = document.getElementById("spDriveLastSync");
    const conflictBox = document.getElementById("spConflictBox");
    const autoChk = document.getElementById("chkSpAutoResolve");
    const btnConnect = document.getElementById("btnSpConnectDrive");
    const btnSync = document.getElementById("btnSpSyncNow");
    const btnDisconnect = document.getElementById("btnSpDisconnectDrive");

    const isLinked = SPDriveSync.isLinked();
    const st = status || SPDriveSync.status || (isLinked ? (SPDriveSync.tokenIsFresh() ? "pending" : "auth") : "local");
    const label = copy.statusLabels[st] || copy.statusLabels.local;

    if (dot) dot.className = `sp-drive-dot ${st}`;
    if (pillText) pillText.textContent = label;
    if (statusBox) statusBox.textContent = message || SPDriveSync.statusMessage || label;
    if (emailEl) {
      const email = SPDriveSync.getEmail();
      emailEl.textContent = email ? copy.accountConnected(email) : copy.accountNone;
    }
    if (lastSyncEl) {
      const last = localStorage.getItem(SP_STORAGE_KEYS.LAST_SYNC);
      lastSyncEl.textContent = last ? copy.lastSyncFmt(last) : copy.lastSyncNone;
    }
    if (conflictBox) conflictBox.style.display = st === "conflict" ? "block" : "none";
    if (autoChk) autoChk.checked = SPDriveSync.isAutoResolveEnabled();
    if (btnConnect) btnConnect.style.display = (!isLinked || st === "auth") ? "inline-flex" : "none";
    if (btnSync) btnSync.style.display = isLinked ? "inline-flex" : "none";
    if (btnDisconnect) btnDisconnect.style.display = isLinked ? "inline-flex" : "none";
    renderSyncSummary();
  }

  function renderAll() {
    renderRoster();
    renderTierList();
    renderMetaTeams();
    renderItemsGallery();
    renderTeamBuilder();
    renderVitalityAndDailies();
    renderCodesSection();
    renderGachaCalculator();
    renderMechanics();
    renderDriveStatus();
  }

  function renderCodesSection() {
    const activeWrap = document.getElementById("spActiveCodesList");
    const expiredWrap = document.getElementById("spExpiredCodesList");
    const stepsWrap = document.getElementById("spRedeemStepsList");
    const counterEl = document.getElementById("spCodesCounter");
    const verifiedEl = document.getElementById("spCodesVerifiedLine");
    if (!activeWrap) return;

    const copy = T();
    const list = Array.isArray(SP_REDEEM_CODES) ? SP_REDEEM_CODES : [];
    const activeCodes = list.filter(c => c.status === "active");
    const expiredCodes = list.filter(c => c.status === "expired");
    const claimedSet = new Set(Array.isArray(appState.claimedCodes) ? appState.claimedCodes : []);
    const pendingCount = activeCodes.filter(c => !claimedSet.has(c.code)).length;
    const skippedCount = activeCodes.length - pendingCount;

    const codesSubEl = document.getElementById("spCodesSub");
    if (codesSubEl) {
      codesSubEl.textContent = pendingCount === 0 ? copy.codesAllDoneSub : copy.codesSub;
    }

    const copyAllBtn = document.getElementById("btnSpCopyAllCodes");
    if (copyAllBtn) {
      const tip = copy.codesCopySkippedTitle(skippedCount);
      copyAllBtn.title = tip;
      copyAllBtn.setAttribute("aria-label", skippedCount > 0 ? `${copy.codesCopyAll} (${tip})` : copy.codesCopyAll);
    }

    if (counterEl) counterEl.textContent = copy.codesPendingCount(pendingCount, activeCodes.length);
    if (verifiedEl) {
      const maxIso = activeCodes
        .map(c => c.verifiedAt || "")
        .filter(Boolean)
        .sort()
        .pop() || "2026-12-30";
      verifiedEl.textContent = copy.codesVerifiedFmt(formatVerifiedDate(maxIso));
    }

    activeWrap.innerHTML = activeCodes.map(c => {
      const isClaimed = claimedSet.has(c.code);
      const reward = spLang === "en" ? c.rewardsEn : c.rewardsEs;
      const badge = c.isNew
        ? `<span class="sp-code-badge is-new">${escapeHtml(copy.codesNew)}</span>`
        : `<span class="sp-code-badge is-active">${escapeHtml(copy.codesActive)}</span>`;
      return `
        <div class="sp-code-row${isClaimed ? " is-claimed" : ""}">
          <div class="sp-code-main">
            <div class="sp-code-top">
              <span class="sp-code-token">${escapeHtml(c.code)}</span>
              ${badge}
            </div>
            <div class="sp-code-rewards">${escapeHtml(reward)}</div>
          </div>
          <div class="sp-code-actions">
            <button type="button" class="sp-btn sp-btn-brass" data-sp-copy-code="${escapeHtml(c.code)}">${escapeHtml(copy.codesCopy)}</button>
            <button type="button" class="sp-btn ${isClaimed ? "sp-btn-primary" : "sp-btn-secondary"}" data-sp-toggle-code="${escapeHtml(c.code)}">${escapeHtml(isClaimed ? copy.codesClaimed : copy.codesMarkClaimed)}</button>
          </div>
        </div>
      `;
    }).join("");

    activeWrap.querySelectorAll("[data-sp-copy-code]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const code = btn.dataset.spCopyCode;
        const ok = await copyTextToClipboard(code);
        if (ok) {
          btn.textContent = copy.codesCopied;
          const liveMsg = copy.codesCodeCopiedLive(code);
          announceCodesLive(liveMsg);
          showToast(liveMsg, { duration: 2200 });
          setTimeout(() => { btn.textContent = copy.codesCopy; }, 1400);
        } else {
          showToast(code);
        }
      });
    });

    activeWrap.querySelectorAll("[data-sp-toggle-code]").forEach(btn => {
      btn.addEventListener("click", () => {
        const code = btn.dataset.spToggleCode;
        const cur = new Set(Array.isArray(appState.claimedCodes) ? appState.claimedCodes : []);
        if (cur.has(code)) cur.delete(code);
        else cur.add(code);
        appState.claimedCodes = Array.from(cur);
        commitState(appState, false);
        renderCodesSection();
      });
    });

    if (stepsWrap && SP_REDEEM_STEPS) {
      const steps = SP_REDEEM_STEPS[spLang] || SP_REDEEM_STEPS.es || [];
      stepsWrap.innerHTML = steps.map(s => `<li>${escapeHtml(s)}</li>`).join("");
    }
    if (expiredWrap) {
      expiredWrap.innerHTML = expiredCodes.map(c => `<span class="sp-expired-chip" title="${escapeHtml(spLang === "en" ? c.rewardsEn : c.rewardsEs)}">${escapeHtml(c.code)}</span>`).join("");
    }
  }

  function renderGachaCalculator() {
    const budgetEl = document.getElementById("spBudgetSummary");
    const statsEl = document.getElementById("spPityStatsGrid");
    if (!budgetEl || !statsEl) return;

    const copy = T();
    const res = appState.resources || {};
    const cInp = document.getElementById("inputSpCrystals");
    const rInp = document.getElementById("inputSpRepPasses");
    const mInp = document.getElementById("inputSpMonoPasses");
    if (cInp && document.activeElement !== cInp) cInp.value = String(res.reactorCrystals || 0);
    if (rInp && document.activeElement !== rInp) rInp.value = String(res.repertoirePasses || 0);
    if (mInp && document.activeElement !== mInp) mInp.value = String(res.deductionShots || 0);

    const budget = SYNC.computePullBudget(res);
    budgetEl.innerHTML = `
      <div class="sp-gacha-kpi is-accent"><span>${escapeHtml(copy.kpiRepPulls)}</span><strong>${budget.repertoireTotalPulls}</strong></div>
      <div class="sp-gacha-kpi is-accent"><span>${escapeHtml(copy.kpiMonoPulls)}</span><strong>${budget.monologueTotalPulls}</strong></div>
      <div class="sp-gacha-kpi"><span>${escapeHtml(copy.kpiFromCrystals)}</span><strong>${budget.pullsFromCrystals}</strong></div>
      <div class="sp-gacha-kpi"><span>${escapeHtml(copy.kpiNextPull)}</span><strong>${budget.crystalsForNextPull}</strong></div>
    `;

    document.querySelectorAll("[data-sp-banner]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.spBanner === activeBannerType);
    });

    const bMeta = (SP_CONSTANTS && SP_CONSTANTS.BANNERS && SP_CONSTANTS.BANNERS[activeBannerType]) || {};
    const bState = (appState.banners && appState.banners[activeBannerType]) || { pity: 0, guaranteed: false, history: [] };
    const isRep = activeBannerType === "repertoire";
    const hardCap = isRep && !bState.guaranteed ? 100 : 80;
    const availPulls = activeBannerType === "monologue"
      ? budget.monologueTotalPulls
      : (activeBannerType === "repertoire" ? budget.repertoireTotalPulls : budget.pullsFromCrystals);
    const prob = SYNC.computePullProbability(bState, availPulls, activeBannerType);

    const nameEl = document.getElementById("spBannerName");
    const featEl = document.getElementById("spBannerFeatured");
    const noteEl = document.getElementById("spBannerNote");
    const badgeEl = document.getElementById("spBannerStatusBadge");
    const pityInp = document.getElementById("inputSpBannerPity");
    const guarWrap = document.getElementById("lblSpBannerGuaranteed");
    const guarChk = document.getElementById("chkSpBannerGuaranteed");
    const wonWrap = document.getElementById("lblSpPullWon5050");
    const barEl = document.getElementById("spPityProgressBar");
    const softMark = document.getElementById("spPitySoftMark");

    if (nameEl) nameEl.textContent = (spLang === "en" && bMeta.nameEn) ? bMeta.nameEn : (bMeta.name || activeBannerType);
    if (featEl) featEl.textContent = (spLang === "en" && bMeta.featuredCurrentEn) ? bMeta.featuredCurrentEn : (bMeta.featuredCurrent || "");
    if (noteEl) noteEl.textContent = (spLang === "en" && bMeta.noteEn) ? bMeta.noteEn : (bMeta.note || "");
    if (pityInp && document.activeElement !== pityInp) pityInp.value = String(bState.pity || 0);
    if (guarWrap) guarWrap.style.display = isRep ? "inline-flex" : "none";
    if (guarChk) guarChk.checked = Boolean(bState.guaranteed);
    if (wonWrap) wonWrap.style.display = isRep ? "inline-flex" : "none";
    if (badgeEl) {
      if (prob.inSoftPity) {
        badgeEl.textContent = copy.badgeSoftPity;
        badgeEl.className = "sp-code-badge is-new";
      } else if (!isRep || bState.guaranteed) {
        badgeEl.textContent = copy.badgeGuar;
        badgeEl.className = "sp-code-badge is-guar";
      } else {
        badgeEl.textContent = copy.badge5050;
        badgeEl.className = "sp-code-badge";
      }
    }
    if (barEl) barEl.style.width = `${Math.max(0, Math.min(100, (bState.pity / hardCap) * 100)).toFixed(1)}%`;
    if (softMark) softMark.style.left = `${Math.min(95, (66 / hardCap) * 100).toFixed(1)}%`;

    statsEl.innerHTML = `
      <div class="sp-gacha-kpi"><span>${escapeHtml(copy.kpiTo5)}</span><strong>${prob.pullsNeededForNext5}</strong></div>
      <div class="sp-gacha-kpi"><span>${escapeHtml(copy.kpiToGuar)}</span><strong>${prob.pullsNeededForGuarantee}</strong></div>
      <div class="sp-gacha-kpi ${prob.canGuarantee ? "is-ok" : "is-warn"}"><span>${escapeHtml(copy.kpiProb)}</span><strong>${prob.probabilityPct}%</strong></div>
      <div class="sp-gacha-kpi ${prob.canGuarantee ? "is-ok" : "is-warn"}"><span>${escapeHtml(prob.canGuarantee ? copy.badgeGuar : copy.kpiToGuar)}</span><strong>${escapeHtml(prob.canGuarantee ? copy.kpiStatusOk : copy.kpiDeficit(prob.deficitPulls, prob.deficitCrystals))}</strong></div>
    `;

    const histEl = document.getElementById("spBannerHistoryList");
    if (histEl) {
      const history = Array.isArray(bState.history) ? bState.history : [];
      if (!history.length) {
        histEl.innerHTML = `<p class="sp-muted" style="font-size:0.8rem;">${escapeHtml(copy.histEmpty)}</p>`;
      } else {
        histEl.innerHTML = history.map((item, idx) => `
          <div class="sp-history-row">
            <div class="sp-history-meta">
              <strong>${escapeHtml(item.name)}</strong>
              <span class="sp-code-badge">Pity ${item.pity}</span>
              ${isRep ? `<span class="sp-code-badge ${item.won5050 ? "is-active" : ""}">${escapeHtml(item.won5050 ? copy.histWon : copy.histLost)}</span>` : ""}
              <span class="sp-muted">${escapeHtml(item.date || "")}</span>
            </div>
            <button type="button" class="sp-btn sp-btn-secondary" data-sp-del-pull="${idx}">${escapeHtml(copy.histDel)}</button>
          </div>
        `).join("");
        histEl.querySelectorAll("[data-sp-del-pull]").forEach(btn => {
          btn.addEventListener("click", () => {
            const idx = parseInt(btn.dataset.spDelPull, 10);
            const bannerKey = activeBannerType;
            const targetBanner = appState.banners[bannerKey];
            if (!targetBanner || !Array.isArray(targetBanner.history) || idx < 0 || idx >= targetBanner.history.length) return;
            const [removedItem] = targetBanner.history.splice(idx, 1);
            commitState(appState, false);
            renderGachaCalculator();
            showToast(copy.toastPullDeleted, {
              duration: 6000,
              onUndo: () => {
                if (!appState.banners[bannerKey]) {
                  appState.banners[bannerKey] = { pity: 0, guaranteed: false, totalPulls: 0, history: [] };
                }
                const hist = appState.banners[bannerKey].history;
                hist.splice(Math.min(idx, hist.length), 0, removedItem);
                commitState(appState, false);
                renderGachaCalculator();
                showToast(copy.toastUndoDone);
              }
            });
          });
        });
      }
    }
  }

  function handleHashRoute() {
    const raw = (window.location.hash || "").replace(/^#/, "");
    const sp = new URLSearchParams(window.location.search || "");
    const charQ = raw.startsWith("char=") ? decodeURIComponent(raw.slice(5)) : (sp.get("char") || "");
    if (charQ) {
      if (SP_CHARACTERS.some(c => c.id === charQ)) {
        openBuildModal(charQ, false);
      }
      return;
    }
    const teamQ = raw.startsWith("team=") ? decodeURIComponent(raw.slice(5)) : (sp.get("team") || "");
    if (teamQ) {
      const ids = teamQ
        .split(",")
        .map(s => s.trim())
        .filter(id => SP_CHARACTERS.some(c => c.id === id))
        .slice(0, 4);
      if (ids.length) {
        builderSlots = [ids[0] || "", ids[1] || "", ids[2] || "", ids[3] || ""];
        switchTab("tools", false);
        renderTeamBuilder();
      }
      return;
    }
    if (raw === "codes") {
      switchTab("gacha", false);
      document.getElementById("spCodesCard")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (["builds", "tierlist", "items", "tools", "gacha", "mechanics", "sync"].includes(raw)) {
      switchTab(raw, false);
    }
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
        renderAll();
        if (modalCharId) openBuildModal(modalCharId, false);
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

    // Quick Drive Pill (paridad con Genshin)
    document.getElementById("btnSpDrivePill")?.addEventListener("click", () => {
      if (!SPDriveSync.isLinked()) {
        switchTab("sync");
        return;
      }
      if (!SPDriveSync.tokenIsFresh()) {
        SPDriveSync.connectGoogleDrive();
        return;
      }
      SPDriveSync.syncWithDrive(true).catch(() => {});
    });

    // Roster filters
    ["filterSearch", "filterCollection", "filterRarity", "filterElement", "filterIdentity", "filterRole"].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(id === "filterSearch" ? "input" : "change", renderRoster);
    });

    document.getElementById("btnResetFilters")?.addEventListener("click", () => {
      const s = document.getElementById("filterSearch");
      if (s) s.value = "";
      ["filterCollection", "filterRarity", "filterElement", "filterIdentity", "filterRole"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "all";
      });
      renderRoster();
    });

    // Items filters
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

    // Roster card actions
    document.getElementById("spRosterGrid")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const charId = btn.dataset.char;
      if (btn.dataset.action === "open-build") openBuildModal(charId);
      if (btn.dataset.action === "toggle-owned") toggleOwned(charId);
      if (btn.dataset.action === "toggle-fav") toggleFav(charId);
    });

    // Modal & Lightbox close
    document.getElementById("btnCloseBuildModal")?.addEventListener("click", () => closeBuildModal());
    document.getElementById("spBuildModal")?.addEventListener("click", (e) => {
      if (e.target.id === "spBuildModal") closeBuildModal();
    });
    document.getElementById("btnCloseArtLightbox")?.addEventListener("click", closeArtLightbox);
    document.getElementById("spArtLightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "spArtLightbox" || e.target.classList.contains("sp-art-lightbox-stage")) {
        closeArtLightbox();
      }
    });
    const toggleZoom = () => {
      const img = document.getElementById("spArtLightboxImg");
      if (!img) return;
      img.classList.toggle("is-zoomed");
      updateZoomBtnText();
    };
    document.getElementById("btnToggleArtZoom")?.addEventListener("click", toggleZoom);
    document.getElementById("spArtLightboxImg")?.addEventListener("click", toggleZoom);

    // Confirmation Modal events
    document.getElementById("btnCloseConfirmModal")?.addEventListener("click", closeConfirmModal);
    document.getElementById("btnSpConfirmCancel")?.addEventListener("click", closeConfirmModal);
    document.getElementById("btnSpConfirmOk")?.addEventListener("click", () => {
      const fn = confirmCallback;
      closeConfirmModal();
      if (fn) fn();
    });
    document.getElementById("spConfirmModal")?.addEventListener("click", (e) => {
      if (e.target.id === "spConfirmModal") closeConfirmModal();
    });

    document.addEventListener("keydown", (e) => {
      if (isConfirmModalOpen()) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeConfirmModal();
          return;
        }
        if (e.key === "Tab") {
          const modal = document.getElementById("spConfirmModal");
          const focusables = modal ? Array.from(modal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')) : [];
          if (focusables.length) {
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
          return;
        }
      }
      if (e.key !== "Escape") return;
      const lb = document.getElementById("spArtLightbox");
      if (lb && lb.classList.contains("open")) {
        closeArtLightbox();
      } else if (modalCharId) {
        closeBuildModal();
      }
    });

    window.addEventListener("hashchange", handleHashRoute);

    // Team Builder actions
    document.getElementById("chkTeamOwnedOnly")?.addEventListener("change", (e) => {
      builderOwnedOnly = Boolean(e.target.checked);
      renderTeamBuilder();
    });
    document.getElementById("btnSaveCustomTeam")?.addEventListener("click", () => {
      if (!builderSlots.some(Boolean)) {
        showToast(T().tbToastEmpty);
        return;
      }
      const nameEl = document.getElementById("inputTeamName");
      const rawName = (nameEl?.value || "").trim() || `Equipo ${(appState.customTeams || []).length + 1}`;
      const newTeam = {
        id: `team_${Date.now()}`,
        name: rawName.slice(0, 60),
        members: [...builderSlots]
      };
      commitState({ ...appState, customTeams: [newTeam, ...(appState.customTeams || [])].slice(0, 12) });
      if (nameEl) nameEl.value = "";
      showToast(T().tbToastSaved);
    });
    document.getElementById("btnShareCustomTeam")?.addEventListener("click", async () => {
      const ids = builderSlots.filter(Boolean);
      if (!ids.length) {
        showToast(T().tbToastEmpty);
        return;
      }
      const shareUrl = `${window.location.origin}${window.location.pathname}?lang=${spLang}#team=${ids.join(",")}`;
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", `?lang=${spLang}#team=${ids.join(",")}`);
      }
      await shareSpUrl(shareUrl, "Silver Palace Team — Spirifly", T().tbToastShared);
    });
    document.getElementById("btnClearCustomTeam")?.addEventListener("click", () => {
      builderSlots = ["", "", "", ""];
      const nameEl = document.getElementById("inputTeamName");
      if (nameEl) nameEl.value = "";
      renderTeamBuilder();
    });

    // Vitality & Dailies actions
    document.querySelectorAll("[data-sp-vit]").forEach(btn => {
      btn.addEventListener("click", () => {
        const cur = computeRegeneratedVitality(appState.vitality, Date.now()).current;
        const delta = parseInt(btn.dataset.spVit, 10) || 0;
        const nextVal = Math.max(0, Math.min(240, cur + delta));
        commitState({ ...appState, vitality: { val: nextVal, max: 240, updated: Date.now() } });
      });
    });
    document.getElementById("btnSpVitFill")?.addEventListener("click", () => {
      commitState({ ...appState, vitality: { val: 240, max: 240, updated: Date.now() } });
    });
    document.getElementById("inputSpVitality")?.addEventListener("change", (e) => {
      const nextVal = Math.max(0, Math.min(240, parseInt(e.target.value, 10) || 0));
      commitState({ ...appState, vitality: { val: nextVal, max: 240, updated: Date.now() } });
    });
    document.getElementById("spDailiesChecklist")?.addEventListener("change", (e) => {
      const key = e.target.dataset.spDaily;
      if (!key) return;
      commitState({ ...appState, dailies: { ...(appState.dailies || {}), [key]: e.target.checked } });
    });
    document.getElementById("btnResetSpDailies")?.addEventListener("click", () => {
      commitState({
        ...appState,
        dailies: { d_vitality: false, d_commissions: false, d_freetime: false, w_breakthrough: false }
      });
    });

    // Google Drive sync actions
    document.getElementById("btnSpConnectDrive")?.addEventListener("click", () => SPDriveSync.connectGoogleDrive());
    document.getElementById("btnSpSyncNow")?.addEventListener("click", () => SPDriveSync.syncWithDrive(true).catch(() => {}));
    document.getElementById("btnSpDisconnectDrive")?.addEventListener("click", () => {
      const copy = T();
      openConfirmModal({
        title: copy.disconnectModalTitle,
        body: copy.disconnectModalBody,
        confirmLabel: copy.disconnectConfirmBtn,
        cancelLabel: copy.cancelBtn,
        onConfirm: () => {
          SPDriveSync.disconnectGoogleDrive();
          showToast(T().toastDriveDisconnected);
        }
      });
    });
    document.getElementById("chkSpAutoResolve")?.addEventListener("change", (e) => {
      SPDriveSync.setAutoResolveEnabled(e.target.checked);
    });
    document.getElementById("btnSpUseDrive")?.addEventListener("click", async () => {
      await SPDriveSync.resolveConflict("drive");
      appState = loadState();
      renderAll();
      showToast(T().toastDriveLoaded);
    });
    document.getElementById("btnSpUseLocal")?.addEventListener("click", async () => {
      await SPDriveSync.resolveConflict("local");
      renderAll();
      showToast(T().toastDriveUploaded);
    });

    // Export / Import / Reset
    document.getElementById("btnSpExportJson")?.addEventListener("click", () => {
      const jsonText = typeof SYNC.exportStateJson === "function"
        ? SYNC.exportStateJson()
        : JSON.stringify(appState, null, 2);
      const blob = new Blob([jsonText], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `spirifly_silver_palace_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
    document.getElementById("btnSpImportJson")?.addEventListener("click", () => {
      const input = document.getElementById("fileSpImportJson");
      if (input) {
        input.value = "";
        input.click();
      }
    });
    document.getElementById("fileSpImportJson")?.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          if (typeof SYNC.importStateJson === "function") {
            appState = SYNC.importStateJson(evt.target.result);
            renderAll();
          } else {
            const parsed = JSON.parse(evt.target.result);
            commitState(parsed);
          }
          showToast(T().toastImportOk);
        } catch (_) {
          showToast(T().toastImportErr);
        }
      };
      reader.readAsText(file);
    });
    document.getElementById("btnSpResetLocal")?.addEventListener("click", () => {
      flushPendingGachaCommits();
      const snapshot = JSON.parse(JSON.stringify(appState));
      commitState(SYNC.createDefaultState());
      showToast(T().toastResetDone, {
        duration: 6000,
        onUndo: () => {
          commitState(snapshot);
          showToast(T().toastUndoDone);
        }
      });
    });

    // Codes & Gacha Calculator events
    document.getElementById("btnSpCopyAllCodes")?.addEventListener("click", async () => {
      const copy = T();
      const active = (SP_REDEEM_CODES || []).filter(c => c.status === "active");
      const claimed = new Set(Array.isArray(appState.claimedCodes) ? appState.claimedCodes : []);
      const pending = active.filter(c => !claimed.has(c.code)).map(c => c.code);
      const skipped = active.length - pending.length;
      if (!pending.length) {
        const noneMsg = copy.codesNonePending(skipped);
        announceCodesLive(noneMsg);
        showToast(noneMsg);
        return;
      }
      const text = pending.join("\n");
      const ok = await copyTextToClipboard(text);
      if (ok) {
        const okMsg = copy.codesAllCopied(pending.length, skipped);
        announceCodesLive(okMsg);
        showToast(okMsg);
      } else {
        showToast(pending.join(", "));
      }
    });

    document.getElementById("btnSpShareCodes")?.addEventListener("click", () => {
      const url = `${window.location.origin}/silver-palace/?lang=${spLang}#codes`;
      shareSpUrl(url, T().codesTitle, T().tbToastShared);
    });

    const bindResInput = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", (e) => {
        if (!appState.resources) appState.resources = {};
        appState.resources[key] = Math.max(0, parseInt(e.target.value, 10) || 0);
        renderGachaCalculator();
        scheduleResCommit();
      });
      el.addEventListener("change", () => {
        flushPendingGachaCommits();
      });
      el.addEventListener("blur", () => {
        flushPendingGachaCommits();
      });
    };
    bindResInput("inputSpCrystals", "reactorCrystals");
    bindResInput("inputSpRepPasses", "repertoirePasses");
    bindResInput("inputSpMonoPasses", "deductionShots");

    document.querySelectorAll("[data-sp-banner]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeBannerType = btn.dataset.spBanner || "repertoire";
        renderGachaCalculator();
      });
    });

    const setBannerPity = (val, debounce = false) => {
      const maxCap = activeBannerType === "repertoire" ? 100 : 80;
      if (!appState.banners[activeBannerType]) {
        appState.banners[activeBannerType] = { pity: 0, guaranteed: false, totalPulls: 0, history: [] };
      }
      appState.banners[activeBannerType].pity = Math.max(0, Math.min(maxCap, parseInt(val, 10) || 0));
      renderGachaCalculator();
      if (debounce) {
        schedulePityCommit();
      } else {
        clearTimeout(pityCommitTimer);
        pityCommitTimer = null;
        commitState(appState, false);
      }
    };
    const pityInputEl = document.getElementById("inputSpBannerPity");
    pityInputEl?.addEventListener("input", (e) => setBannerPity(e.target.value, true));
    pityInputEl?.addEventListener("change", flushPendingGachaCommits);
    pityInputEl?.addEventListener("blur", flushPendingGachaCommits);
    window.addEventListener("beforeunload", flushPendingGachaCommits);

    document.querySelectorAll("[data-sp-pity-delta]").forEach(btn => {
      btn.addEventListener("click", () => {
        const cur = (appState.banners[activeBannerType] && appState.banners[activeBannerType].pity) || 0;
        setBannerPity(cur + (parseInt(btn.dataset.spPityDelta, 10) || 0), false);
      });
    });
    document.getElementById("btnSpPityReset")?.addEventListener("click", () => {
      const bannerKey = activeBannerType;
      const prevPity = (appState.banners[bannerKey] && appState.banners[bannerKey].pity) || 0;
      setBannerPity(0, false);
      if (prevPity > 0) {
        showToast(T().toastPityResetUndo, {
          duration: 6000,
          onUndo: () => {
            if (!appState.banners[bannerKey]) {
              appState.banners[bannerKey] = { pity: 0, guaranteed: false, totalPulls: 0, history: [] };
            }
            appState.banners[bannerKey].pity = prevPity;
            commitState(appState, false);
            renderGachaCalculator();
            showToast(T().toastUndoDone);
          }
        });
      }
    });
    document.getElementById("chkSpBannerGuaranteed")?.addEventListener("change", (e) => {
      if (!appState.banners[activeBannerType]) {
        appState.banners[activeBannerType] = { pity: 0, guaranteed: false, totalPulls: 0, history: [] };
      }
      appState.banners[activeBannerType].guaranteed = Boolean(e.target.checked);
      commitState(appState, false);
      renderGachaCalculator();
    });

    document.getElementById("btnSpAddPull")?.addEventListener("click", () => {
      const copy = T();
      const nameInp = document.getElementById("inputSpPullName");
      const pityInp = document.getElementById("inputSpPullPity");
      const wonChk = document.getElementById("chkSpPullWon5050");
      const name = (nameInp?.value || "").trim();
      if (!name) {
        showToast(copy.toastPullNeedName);
        return;
      }
      const b = appState.banners[activeBannerType] || (appState.banners[activeBannerType] = { pity: 0, guaranteed: false, totalPulls: 0, history: [] });
      const pityVal = Math.max(1, Math.min(100, parseInt(pityInp?.value, 10) || b.pity || 1));
      const won = activeBannerType === "repertoire" ? Boolean(wonChk?.checked) : true;
      b.history.unshift({
        id: String(Date.now()),
        name,
        pity: pityVal,
        won5050: won,
        date: new Date().toISOString().slice(0, 10)
      });
      b.pity = 0;
      if (activeBannerType === "repertoire") b.guaranteed = !won;
      if (nameInp) nameInp.value = "";
      if (pityInp) pityInp.value = "";
      commitState(appState, false);
      renderGachaCalculator();
      showToast(copy.toastPullAdded);
    });
  }

  function init() {
    applyLanguage();
    SPDriveSync.onStatusChange((status, message) => {
      renderDriveStatus(status, message);
      if (status === "synced") {
        appState = loadState();
        renderAll();
        if (modalCharId) openBuildModal(modalCharId, false);
      }
    });

    try {
      const savedTab = localStorage.getItem(SP_STORAGE_KEYS.ACTIVE_TAB);
      if (savedTab) switchTab(savedTab, false);
    } catch (_) {}

    bindEvents();
    renderAll();
    handleHashRoute();

    clearInterval(vitalityTimer);
    vitalityTimer = setInterval(renderVitalityAndDailies, 60000);

    // Auto-sync silencioso si el usuario conectó Drive aquí o en Genshin Impact
    SPDriveSync.triggerAutoStartup();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
