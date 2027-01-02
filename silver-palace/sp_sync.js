// =====================================================================
// MOTOR DE ESTADO, CALCULADORA GACHA Y GOOGLE DRIVE SYNC — SILVER PALACE
// Totalmente aislado del estado de Genshin Impact:
//   - LocalStorage: spirifly_sp_*
//   - Google Drive appDataFolder: spirifly_silver_palace_backup.json
//   - Reutiliza el mismo Client ID OAuth de Spirifly (sin backend externo)
// =====================================================================
(function (global) {
  "use strict";

  const Core = global.SpiriflyCore || (typeof require === "function" ? require("../assets/spirifly_core.js") : null);
  if (!Core) {
    throw new Error("SpiriflyCore no está cargado. Incluye assets/spirifly_core.js antes de sp_sync.js.");
  }

  const GAME_ID = "silver_palace";
  const GAME_CONFIG = Core.getGameConfig(GAME_ID);
  const storage = Core.createSafeStorage();

  const SP_STORAGE_KEYS = {
    STATE: GAME_CONFIG.storagePrefix + "state_v1",
    LAST_MODIFIED: GAME_CONFIG.storagePrefix + "last_modified",
    BASE_HASH: GAME_CONFIG.storagePrefix + "sync_base_hash",
    PENDING: GAME_CONFIG.storagePrefix + "sync_pending",
    LAST_SYNC: GAME_CONFIG.storagePrefix + "last_sync",
    DRIVE_LINKED: GAME_CONFIG.storagePrefix + "drive_linked",
    ACTIVE_TAB: GAME_CONFIG.storagePrefix + "active_tab"
  };

  const DRIVE_CONFIG = {
    fileName: GAME_CONFIG.backupFileName,
    appDataScope: Core.OAUTH_CONFIG.appDataScope,
    defaultClientId: Core.getDefaultClientId(storage)
  };

  function createDefaultState() {
    return {
      version: 1,
      game_id: GAME_ID,
      game: GAME_CONFIG.slug,
      vitality: {
        val: 240,
        max: 240,
        updated: Date.now()
      },
      resources: {
        reactorCrystals: 0,
        repertoirePasses: 0,
        deductionShots: 0,
        ounce: 0
      },
      plans: [
        {
          charId: "detective",
          owned: true,
          curLevel: 1,
          tarLevel: 60,
          motive: "The Doppelganger Mystery",
          checks: {
            motive: false,
            implements: false,
            epiphany: false,
            catalysts: false
          }
        }
      ],
      dailies: {
        d_vitality: false,
        d_commissions: false,
        d_freetime: false,
        w_breakthrough: false
      },
      banners: {
        repertoire: { pity: 0, guaranteed: false, totalPulls: 0, history: [] },
        monologue: { pity: 0, guaranteed: false, totalPulls: 0, history: [] },
        standard: { pity: 0, guaranteed: false, totalPulls: 0, history: [] }
      },
      notes: "",
      ownedCharacters: ["detective"],
      favoriteCharacters: [],
      buildChecks: {},
      customTeams: [],
      claimedCodes: [],
      lastUpdate: new Date().toISOString()
    };
  }

  function sanitizeCustomTeams(rawList) {
    if (!Array.isArray(rawList)) return [];
    const out = [];
    for (let i = 0; i < rawList.length && out.length < 12; i++) {
      const entry = rawList[i];
      if (!entry || typeof entry !== "object") continue;
      const members = Array.isArray(entry.members)
        ? entry.members.slice(0, 4).map(m => (typeof m === "string" ? m.trim().slice(0, 50) : ""))
        : [];
      if (!members.some(Boolean)) continue;
      while (members.length < 4) members.push("");
      out.push({
        id: String(entry.id || `team_${Date.now()}_${i}`).slice(0, 60),
        name: String(entry.name || "Equipo").trim().slice(0, 60) || "Equipo",
        members
      });
    }
    return out;
  }

  function computeRegeneratedVitality(vitalityObj, nowMs) {
    const v = vitalityObj && typeof vitalityObj === "object" ? vitalityObj : {};
    const max = 240;
    const baseVal = Math.max(0, Math.min(max, Number.isFinite(Number(v.val)) ? Math.round(Number(v.val)) : max));
    const updated = Number(v.updated) > 0 ? Number(v.updated) : (Number(nowMs) || Date.now());
    const now = Number(nowMs) || Date.now();
    const MS_PER_POINT = 6 * 60 * 1000;
    if (baseVal >= max) {
      return { current: max, max, minutesToFull: 0, isFull: true };
    }
    const elapsedMs = Math.max(0, now - updated);
    const gained = Math.floor(elapsedMs / MS_PER_POINT);
    const current = Math.min(max, baseVal + gained);
    if (current >= max) {
      return { current: max, max, minutesToFull: 0, isFull: true };
    }
    const msIntoCurrentPoint = elapsedMs % MS_PER_POINT;
    const remainingMs = (max - current) * MS_PER_POINT - msIntoCurrentPoint;
    return {
      current,
      max,
      minutesToFull: Math.max(1, Math.ceil(remainingMs / 60000)),
      isFull: false
    };
  }

  function sanitizeIdList(rawList) {
    if (!Array.isArray(rawList)) return null;
    const seen = new Set();
    const out = [];
    for (let i = 0; i < rawList.length && out.length < 100; i++) {
      const id = typeof rawList[i] === "string" ? rawList[i].trim().slice(0, 50) : "";
      if (!id || seen.has(id)) continue;
      seen.add(id);
      out.push(id);
    }
    return out;
  }

  function sanitizeBuildChecks(rawMap) {
    if (!rawMap || typeof rawMap !== "object" || Array.isArray(rawMap)) return {};
    const out = {};
    Object.keys(rawMap).slice(0, 100).forEach(k => {
      const id = String(k || "").trim().slice(0, 50);
      const entry = rawMap[k];
      if (!id || !entry || typeof entry !== "object") return;
      const clean = {
        motive: Boolean(entry.motive),
        implements: Boolean(entry.implements),
        epiphany: Boolean(entry.epiphany),
        catalysts: Boolean(entry.catalysts)
      };
      if (clean.motive || clean.implements || clean.epiphany || clean.catalysts) {
        out[id] = clean;
      }
    });
    return out;
  }

  function sanitizeBannerState(raw, fallback) {
    const src = raw && typeof raw === "object" ? raw : {};
    const pityNum = Math.max(0, Math.min(100, parseInt(src.pity, 10) || 0));
    const totalNum = Math.max(0, parseInt(src.totalPulls, 10) || 0);
    const history = Array.isArray(src.history)
      ? src.history.slice(0, 200).map(item => ({
          id: String(item.id || Date.now()),
          name: String(item.name || "5★").slice(0, 80),
          pity: Math.max(1, Math.min(100, parseInt(item.pity, 10) || 1)),
          won5050: item.won5050 === undefined ? true : Boolean(item.won5050),
          date: String(item.date || new Date().toISOString().slice(0, 10))
        }))
      : [];
    return {
      pity: pityNum,
      guaranteed: Boolean(src.guaranteed),
      totalPulls: totalNum,
      history
    };
  }

  function sanitizeState(raw) {
    const def = createDefaultState();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return def;

    const vit = raw.vitality && typeof raw.vitality === "object" ? raw.vitality : {};
    const res = raw.resources && typeof raw.resources === "object" ? raw.resources : {};
    const banners = raw.banners && typeof raw.banners === "object" ? raw.banners : {};
    const dailies = raw.dailies && typeof raw.dailies === "object" ? raw.dailies : {};

    const plans = Array.isArray(raw.plans)
      ? raw.plans
          .filter(p => p && typeof p === "object" && typeof p.charId === "string" && p.charId.trim())
          .slice(0, 60)
          .map(p => ({
            charId: String(p.charId).slice(0, 50),
            owned: Boolean(p.owned),
            curLevel: Math.max(1, Math.min(90, parseInt(p.curLevel, 10) || 1)),
            tarLevel: Math.max(1, Math.min(90, parseInt(p.tarLevel, 10) || 60)),
            motive: String(p.motive || "").slice(0, 100),
            checks: {
              motive: Boolean(p.checks && p.checks.motive),
              implements: Boolean(p.checks && p.checks.implements),
              epiphany: Boolean(p.checks && p.checks.epiphany),
              catalysts: Boolean(p.checks && p.checks.catalysts)
            }
          }))
      : def.plans;

    return {
      version: 1,
      game_id: GAME_ID,
      game: GAME_CONFIG.slug,
      vitality: {
        val: Math.max(0, Math.min(240, Number.isFinite(Number(vit.val)) ? Math.round(Number(vit.val)) : 240)),
        max: 240,
        updated: Number(vit.updated) > 0 ? Number(vit.updated) : Date.now()
      },
      resources: {
        reactorCrystals: Math.max(0, parseInt(res.reactorCrystals, 10) || 0),
        repertoirePasses: Math.max(0, parseInt(res.repertoirePasses, 10) || 0),
        deductionShots: Math.max(0, parseInt(res.deductionShots, 10) || 0),
        ounce: Math.max(0, parseInt(res.ounce, 10) || 0)
      },
      plans,
      dailies: {
        d_vitality: Boolean(dailies.d_vitality),
        d_commissions: Boolean(dailies.d_commissions),
        d_freetime: Boolean(dailies.d_freetime),
        w_breakthrough: Boolean(dailies.w_breakthrough)
      },
      banners: {
        repertoire: sanitizeBannerState(banners.repertoire, def.banners.repertoire),
        monologue: sanitizeBannerState(banners.monologue, def.banners.monologue),
        standard: sanitizeBannerState(banners.standard, def.banners.standard)
      },
      notes: typeof raw.notes === "string" ? raw.notes.slice(0, 2000) : "",
      ownedCharacters: sanitizeIdList(raw.ownedCharacters) || def.ownedCharacters,
      favoriteCharacters: sanitizeIdList(raw.favoriteCharacters) || [],
      buildChecks: sanitizeBuildChecks(raw.buildChecks),
      customTeams: sanitizeCustomTeams(raw.customTeams),
      claimedCodes: sanitizeIdList(raw.claimedCodes) || [],
      lastUpdate: typeof raw.lastUpdate === "string" && !Number.isNaN(Date.parse(raw.lastUpdate))
        ? raw.lastUpdate
        : new Date().toISOString()
    };
  }

  function computePullBudget(resources) {
    const r = resources || {};
    const res = Core.computeCurrencyPullBudget({
      currency: r.reactorCrystals,
      costPerPull: GAME_CONFIG.currencyPerPull,
      extraPools: {
        repertoireTotalPulls: r.repertoirePasses,
        monologueTotalPulls: r.deductionShots
      }
    });
    return {
      crystals: res.currency,
      pullsFromCrystals: res.pullsFromCurrency,
      remainderCrystals: res.remainderCurrency,
      crystalsForNextPull: res.currencyForNextPull,
      repertoireTotalPulls: res.poolTotals.repertoireTotalPulls,
      monologueTotalPulls: res.poolTotals.monologueTotalPulls
    };
  }

  function computePitySummary(bannerState, bannerType) {
    const b = bannerState || { pity: 0, guaranteed: false, totalPulls: 0, history: [] };
    if (bannerType === "repertoire") {
      // Si está garantizado, próximo 5★ (máx 80); si 50/50, peor caso duro oficial 100.
      return Core.computeLinearPitySummary({
        pity: b.pity,
        guaranteed: b.guaranteed,
        pityCap: 80,
        hardGuaranteeCap: 100
      });
    }
    return Core.computeLinearPitySummary({
      pity: b.pity,
      pityCap: 80,
      hardGuaranteeCap: 80,
      alwaysGuaranteed: true
    });
  }

  function computePullProbability(bannerState, availablePulls, bannerType) {
    const b = bannerState || { pity: 0, guaranteed: false };
    const pity = Math.max(0, Math.min(100, parseInt(b.pity, 10) || 0));
    const pulls = Math.max(0, parseInt(availablePulls, 10) || 0);
    const isRep = bannerType === "repertoire";
    const guaranteed = isRep ? Boolean(b.guaranteed) : true;
    const next5Cap = 80;
    const hardCap = isRep && !guaranteed ? 100 : 80;

    const pullsNeededForNext5 = Math.max(0, next5Cap - pity);
    const pullsNeededForGuarantee = Math.max(0, hardCap - pity);
    const deficitPulls = Math.max(0, pullsNeededForGuarantee - pulls);
    const deficitCrystals = deficitPulls * GAME_CONFIG.currencyPerPull;
    const canGuarantee = pulls >= pullsNeededForGuarantee;
    const inSoftPity = pity >= 65;

    let probabilityPct = 0;
    if (canGuarantee) {
      probabilityPct = 100;
    } else if (pulls <= 0) {
      probabilityPct = 0;
    } else {
      const baseRate5 = 0.008;
      const featuredFactor = isRep && !guaranteed ? 0.5 : 1.0;
      const softStart = 66;
      const softStep = (1 - baseRate5) / (next5Cap - softStart + 1);
      let failAny = 1;
      let cur = pity;
      for (let i = 0; i < pulls; i++) {
        cur += 1;
        const rate5 = cur >= next5Cap
          ? 1.0
          : (cur >= softStart ? Math.min(1.0, baseRate5 + (cur - softStart + 1) * softStep) : baseRate5);
        const featRate = rate5 * featuredFactor;
        failAny *= (1 - featRate);
      }
      probabilityPct = Math.max(0, Math.min(99.9, Number(((1 - failAny) * 100).toFixed(1))));
    }

    return {
      pullsNeededForNext5,
      pullsNeededForGuarantee,
      deficitPulls,
      deficitCrystals,
      canGuarantee,
      probabilityPct,
      inSoftPity
    };
  }

  function loadState() {
    try {
      const raw = storage.getItem(SP_STORAGE_KEYS.STATE);
      if (!raw) return createDefaultState();
      return sanitizeState(JSON.parse(raw));
    } catch (_) {
      return createDefaultState();
    }
  }

  function saveState(nextState, opts) {
    const clean = sanitizeState(nextState);
    const skipStamp = opts && opts.skipStamp;
    if (!skipStamp) {
      clean.lastUpdate = new Date().toISOString();
    }
    storage.setItem(SP_STORAGE_KEYS.STATE, JSON.stringify(clean));
    if (!skipStamp) {
      storage.setItem(SP_STORAGE_KEYS.LAST_MODIFIED, clean.lastUpdate);
      storage.setItem(SP_STORAGE_KEYS.PENDING, "true");
      SPDriveSync.scheduleSync();
    }
    return clean;
  }

  function fingerprint(payload) {
    return Core.sha256Fingerprint(payload);
  }

  let tokenClient = null;

  class SPDriveSync {
    static status = "local";
    static statusMessage = "";
    static _scheduled = null;
    static _syncTask = null;
    static _syncAgain = false;
    static _listeners = [];

    static onStatusChange(fn) {
      if (typeof fn === "function") this._listeners.push(fn);
    }

    static setStatus(status, message) {
      this.status = status;
      this.statusMessage = message || "";
      this._listeners.forEach(fn => {
        try { fn(this.status, this.statusMessage); } catch (_) {}
      });
    }

    static tokenIsFresh() {
      return Core.isDriveTokenFresh(storage);
    }

    static isLinked() {
      return Core.isDriveLinked(storage);
    }

    static getEmail() {
      return Core.getDriveEmail(storage);
    }

    static isAutoResolveEnabled() {
      return Core.isAutoResolveEnabled(storage);
    }

    static setAutoResolveEnabled(enabled) {
      Core.setAutoResolveEnabled(storage, enabled);
    }

    static connectGoogleDrive() {
      if (typeof global.google === "undefined" || !global.google.accounts || !global.google.accounts.oauth2) {
        this.setStatus("error", "El servicio de Google Identity aún está cargando. Intenta en unos segundos.");
        return false;
      }
      if (!tokenClient) {
        tokenClient = global.google.accounts.oauth2.initTokenClient({
          client_id: DRIVE_CONFIG.defaultClientId,
          scope: DRIVE_CONFIG.appDataScope,
          error_callback: () => {
            this.setStatus("auth", "No se completó el acceso a Google. Pulsa Sincronizar para reintentar.");
          },
          callback: async (tokenResponse) => {
            if (!tokenResponse || tokenResponse.error) {
              this.setStatus("auth", (tokenResponse && tokenResponse.error) || "Autorización cancelada");
              return;
            }
            Core.saveDriveToken(storage, tokenResponse);
            Core.setDriveLinked(storage, true);
            try {
              const infoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
                headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
              });
              if (infoRes.ok) {
                const info = await infoRes.json();
                if (info && info.email) Core.setDriveEmail(storage, info.email);
              }
            } catch (_) {}
            this.syncWithDrive(true).catch(() => {});
          }
        });
      }
      const savedEmail = this.getEmail();
      const reqOpts = savedEmail ? { login_hint: savedEmail } : {};
      this.setStatus("auth", "Completa el acceso en la ventana de Google.");
      try {
        tokenClient.requestAccessToken(reqOpts);
      } catch (_) {
        this.setStatus("error", "Tu navegador bloqueó la ventana de Google. Permite las ventanas emergentes.");
        return false;
      }
      return true;
    }

    static disconnectGoogleDrive() {
      clearTimeout(this._scheduled);
      const token = storage.getItem("gdrive_access_token");
      if (token && typeof global.google !== "undefined" && global.google.accounts && global.google.accounts.oauth2) {
        try {
          global.google.accounts.oauth2.revoke(token, () => {});
        } catch (_) {}
      }
      Core.setDriveLinked(storage, false);
      storage.removeItem(SP_STORAGE_KEYS.BASE_HASH);
      storage.removeItem(SP_STORAGE_KEYS.PENDING);
      storage.removeItem(SP_STORAGE_KEYS.LAST_SYNC);
      this._lastConflict = null;
      Core.clearDriveToken(storage);
      this.setStatus("local", "Desconectado de Google Drive (sesión compartida con Genshin Impact).");
    }

    static triggerAutoStartup() {
      if (!this.isLinked()) {
        this.setStatus("local");
        return;
      }
      if (this.tokenIsFresh()) {
        this.syncWithDrive(false).catch(() => {});
      } else {
        this.setStatus("auth", "Sesión expirada: pulsa Sincronizar para renovar");
      }
    }

    static scheduleSync() {
      clearTimeout(this._scheduled);
      if (this.tokenIsFresh() && this.isLinked()) {
        this.setStatus("pending");
        this._scheduled = setTimeout(() => this.syncWithDrive(false).catch(() => {}), 1500);
      } else if (this.isLinked()) {
        this.setStatus("auth", "Sesión expirada: pulsa Sincronizar para renovar");
      } else {
        this.setStatus("local");
      }
    }

    static async _localSnapshot(payload, label) {
      if (typeof indexedDB === "undefined") return;
      const key = `spirifly_sp_recovery_${Date.now()}_${(global.crypto && typeof global.crypto.randomUUID === "function") ? global.crypto.randomUUID() : Math.random().toString(36).slice(2)}`;
      try {
        await new Promise((resolve, reject) => {
          const open = indexedDB.open("spirifly_sp_recovery_v1", 1);
          open.onupgradeneeded = () => {
            if (!open.result.objectStoreNames.contains("snapshots")) {
              open.result.createObjectStore("snapshots", { keyPath: "id" });
            }
          };
          open.onerror = () => reject(new Error("No se pudo abrir el almacenamiento de recuperación."));
          open.onsuccess = () => {
            const db = open.result;
            const tx = db.transaction("snapshots", "readwrite");
            tx.objectStore("snapshots").add({ id: key, label: label || "Backup local", payload, createdAt: new Date().toISOString() });
            tx.oncomplete = () => { db.close(); resolve(); };
            tx.onerror = () => { db.close(); reject(new Error("No se pudo guardar el snapshot de recuperación.")); };
            tx.onabort = tx.onerror;
          };
        });
      } catch (_) {
        // No bloquear la sincronización si IndexedDB está restringido por el navegador.
      }
    }

    static _request(url, token, options) {
      return Core.driveRequest(url, token, options, storage);
    }

    static async _readRemote(token) {
      const files = await Core.findDriveFilesByName(DRIVE_CONFIG.fileName, token, storage);
      if (!files.length) return null;
      if (files.length > 1) {
        throw new Error("Se detectaron múltiples archivos de respaldo de Silver Palace en appDataFolder.");
      }
      const file = files[0];
      let etag = null;
      let version = file.version || null;
      try {
        const metaRes = await fetch(
          `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(String(file.id))}?fields=id,version,modifiedTime`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (metaRes && metaRes.ok) {
          if (metaRes.headers && typeof metaRes.headers.get === "function") {
            etag = metaRes.headers.get("ETag");
          }
          const metaJson = await metaRes.json();
          if (metaJson && metaJson.version) version = metaJson.version;
        } else if (metaRes && metaRes.status === 401) {
          storage.removeItem("gdrive_access_token");
          storage.removeItem("gdrive_token_expires_at");
          const err = new Error("La sesión de Google expiró (401). Conecta nuevamente.");
          err.status = 401;
          throw err;
        }
      } catch (err) {
        if (err && err.status === 401) throw err;
      }
      const rawPayload = await Core.downloadDriveFileJson(file.id, token, storage);
      const clean = sanitizeState(rawPayload);
      return {
        id: file.id,
        version,
        etag,
        payload: clean,
        fingerprint: await fingerprint(clean)
      };
    }

    static _uploadRemote(token, remoteOrId, payload) {
      const remoteId = typeof remoteOrId === "string" ? remoteOrId : (remoteOrId && remoteOrId.id) || null;
      const etag = (remoteOrId && typeof remoteOrId === "object" && remoteOrId.etag) ? remoteOrId.etag : null;
      const extraHeaders = remoteId && etag ? { "If-Match": etag } : undefined;
      return Core.uploadDriveFileJson(DRIVE_CONFIG.fileName, payload, token, remoteId, storage, undefined, extraHeaders);
    }

    static hasMeaningfulData(stateObj) {
      const s = sanitizeState(stateObj);
      const res = s.resources;
      const b = s.banners;
      const ownedChanged = !(s.ownedCharacters.length === 1 && s.ownedCharacters[0] === "detective");
      const hasChecks = Object.keys(s.buildChecks).length > 0;
      const hasDailies = Object.values(s.dailies || {}).some(Boolean);
      const vitChanged = s.vitality.val !== 240;
      return (
        ownedChanged ||
        s.favoriteCharacters.length > 0 ||
        hasChecks ||
        s.customTeams.length > 0 ||
        hasDailies ||
        vitChanged ||
        res.reactorCrystals > 0 ||
        res.repertoirePasses > 0 ||
        res.deductionShots > 0 ||
        res.ounce > 0 ||
        s.plans.length > 1 ||
        b.repertoire.totalPulls > 0 ||
        b.monologue.totalPulls > 0 ||
        b.standard.totalPulls > 0 ||
        s.notes.trim().length > 0
      );
    }

    static syncWithDrive(isUserTriggered) {
      if (this.status === "conflict" && !isUserTriggered) return Promise.resolve({ status: this.status });
      if (!this.tokenIsFresh()) {
        this.setStatus(this.isLinked() ? "auth" : "local");
        if (isUserTriggered) this.connectGoogleDrive();
        return Promise.resolve({ status: this.status });
      }
      if (this._syncTask) {
        this._syncAgain = true;
        return this._syncTask;
      }
      const run = async () => {
        do {
          this._syncAgain = false;
          await this._syncOnce(Boolean(isUserTriggered));
        } while (this._syncAgain);
      };
      this._syncTask = run().finally(() => { this._syncTask = null; });
      return this._syncTask;
    }

    static async _syncOnce(isUserTriggered) {
      this.setStatus("syncing");
      const token = storage.getItem("gdrive_access_token");
      if (!token) {
        if (isUserTriggered) this.connectGoogleDrive();
        return;
      }
      try {
        const local = loadState();
        const localHash = await fingerprint(local);
        const remote = await this._readRemote(token);

        if (!remote) {
          await this._uploadRemote(token, null, local);
          storage.setItem(SP_STORAGE_KEYS.BASE_HASH, localHash);
          storage.removeItem(SP_STORAGE_KEYS.PENDING);
          storage.setItem(SP_STORAGE_KEYS.LAST_SYNC, new Date().toLocaleString("es-CL"));
          this.setStatus("synced", "Respaldo creado en Google Drive");
          return;
        }

        if (remote.fingerprint === localHash) {
          storage.setItem(SP_STORAGE_KEYS.BASE_HASH, remote.fingerprint);
          storage.removeItem(SP_STORAGE_KEYS.PENDING);
          storage.setItem(SP_STORAGE_KEYS.LAST_SYNC, new Date().toLocaleString("es-CL"));
          this.setStatus("synced", "Datos al día con Google Drive");
          return;
        }

        const baseHash = storage.getItem(SP_STORAGE_KEYS.BASE_HASH);
        const pending = storage.getItem(SP_STORAGE_KEYS.PENDING) === "true";
        const autoResolve = this.isAutoResolveEnabled();
        const hasLocal = this.hasMeaningfulData(local);
        const remoteTime = Date.parse(remote.payload.lastUpdate) || 0;
        const localTime = Date.parse(local.lastUpdate) || 0;

        if ((!hasLocal && !pending) || (autoResolve && !pending && (!baseHash || baseHash === localHash) && remoteTime > localTime)) {
          await this._localSnapshot(local, "Antes de descargar desde Drive");
          saveState(remote.payload, { skipStamp: true });
          storage.setItem(SP_STORAGE_KEYS.BASE_HASH, remote.fingerprint);
          storage.removeItem(SP_STORAGE_KEYS.PENDING);
          storage.setItem(SP_STORAGE_KEYS.LAST_SYNC, new Date().toLocaleString("es-CL"));
          this.setStatus("synced", "Datos descargados desde Google Drive");
          return;
        }

        if (pending && (!baseHash || baseHash === remote.fingerprint || (autoResolve && localTime >= remoteTime))) {
          await this._localSnapshot(local, "Antes de subir a Drive");
          const fresh = await this._readRemote(token);
          if (!fresh || fresh.fingerprint !== remote.fingerprint || (remote.version && fresh.version && fresh.version !== remote.version)) {
            this.setStatus("conflict", "Otro dispositivo actualizó Drive mientras sincronizabas");
            if (fresh) this._lastConflict = { local, remote: fresh };
            return;
          }
          await this._uploadRemote(token, fresh, local);
          storage.setItem(SP_STORAGE_KEYS.BASE_HASH, localHash);
          storage.removeItem(SP_STORAGE_KEYS.PENDING);
          storage.setItem(SP_STORAGE_KEYS.LAST_SYNC, new Date().toLocaleString("es-CL"));
          this.setStatus("synced", "Cambios guardados en Google Drive");
          return;
        }

        this.setStatus("conflict", "Diferencia detectada entre este navegador y Google Drive");
        this._lastConflict = { local, remote };
      } catch (err) {
        this.setStatus(err.status === 401 ? "auth" : "error", err.message || "Error al sincronizar");
        if (err.status === 401 && isUserTriggered) this.connectGoogleDrive();
        throw err;
      }
    }

    static async resolveConflict(choice) {
      const token = storage.getItem("gdrive_access_token");
      if (!token || !this._lastConflict) return;
      const { local, remote } = this._lastConflict;
      await this._localSnapshot(local, `Antes de resolver conflicto (${choice})`);
      if (choice === "drive") {
        saveState(remote.payload, { skipStamp: true });
        storage.setItem(SP_STORAGE_KEYS.BASE_HASH, remote.fingerprint);
        storage.removeItem(SP_STORAGE_KEYS.PENDING);
        storage.setItem(SP_STORAGE_KEYS.LAST_SYNC, new Date().toLocaleString("es-CL"));
        this._lastConflict = null;
        this.setStatus("synced", "Se aplicó la copia de Google Drive");
      } else if (choice === "local") {
        const localHash = await fingerprint(local);
        await this._uploadRemote(token, remote, local);
        storage.setItem(SP_STORAGE_KEYS.BASE_HASH, localHash);
        storage.removeItem(SP_STORAGE_KEYS.PENDING);
        storage.setItem(SP_STORAGE_KEYS.LAST_SYNC, new Date().toLocaleString("es-CL"));
        this._lastConflict = null;
        this.setStatus("synced", "Se subió tu copia local a Google Drive");
      }
    }
  }

  function exportStateJson() {
    const stateObj = loadState();
    return JSON.stringify({
      format: "SPIRIFLY_SILVER_PALACE_BACKUP",
      version: 1,
      exportedAt: new Date().toISOString(),
      state: stateObj
    }, null, 2);
  }

  function importStateJson(jsonString) {
    let parsed;
    try {
      parsed = JSON.parse(jsonString);
    } catch (_) {
      throw new Error("El archivo no contiene un formato JSON válido.");
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("El respaldo debe ser un objeto JSON válido.");
    }
    const candidate = parsed.format === "SPIRIFLY_SILVER_PALACE_BACKUP" ? parsed.state : parsed;
    if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
      throw new Error("Archivo de respaldo de Silver Palace incompatible o corrupto.");
    }
    const hasExpected = candidate.resources !== undefined || candidate.banners !== undefined || candidate.plans !== undefined || candidate.ownedCharacters !== undefined;
    if (!hasExpected) {
      throw new Error("El archivo no contiene datos válidos de Silver Palace.");
    }
    const saved = saveState(candidate);
    return saved;
  }

  const api = {
    GAME_ID,
    SP_STORAGE_KEYS,
    DRIVE_CONFIG,
    createDefaultState,
    sanitizeState,
    loadState,
    saveState,
    exportStateJson,
    importStateJson,
    computePullBudget,
    computePitySummary,
    computePullProbability,
    computeRegeneratedVitality,
    fingerprint,
    SPDriveSync
  };

  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("online", () => SPDriveSync.triggerAutoStartup());
    if (typeof document !== "undefined" && document.addEventListener) {
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") SPDriveSync.triggerAutoStartup();
      });
    }
    window.addEventListener("focus", () => {
      if (SPDriveSync.isLinked()) {
        const lastFocus = parseInt(storage.getItem("gdrive_last_focus_sync") || "0", 10);
        if (Date.now() - lastFocus > 60000) {
          storage.setItem("gdrive_last_focus_sync", String(Date.now()));
          SPDriveSync.triggerAutoStartup();
        }
      }
    });
  }

  Core.registerGameAdapter(GAME_ID, {
    game_id: GAME_ID,
    loadState,
    saveState,
    sanitizeState,
    computePullBudget,
    computePitySummary,
    sync: SPDriveSync
  });

  global.SP_SYNC = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
