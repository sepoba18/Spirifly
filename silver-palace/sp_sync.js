// =====================================================================
// MOTOR DE ESTADO, CALCULADORA GACHA Y GOOGLE DRIVE SYNC — SILVER PALACE
// Totalmente aislado del estado de Genshin Impact:
//   - LocalStorage: spirifly_sp_*
//   - Google Drive appDataFolder: spirifly_silver_palace_backup.json
//   - Reutiliza el mismo Client ID OAuth de Spirifly (sin backend externo)
// =====================================================================
(function (global) {
  "use strict";

  const storage = (typeof globalThis !== "undefined" && typeof globalThis.localStorage !== "undefined")
    ? globalThis.localStorage
    : (typeof window !== "undefined" && window.localStorage)
      ? window.localStorage
      : {
          _d: {},
          getItem(k) { return this._d[k] !== undefined ? this._d[k] : null; },
          setItem(k, v) { this._d[k] = String(v); },
          removeItem(k) { delete this._d[k]; }
        };

  const SP_STORAGE_KEYS = {
    STATE: "spirifly_sp_state_v1",
    LAST_MODIFIED: "spirifly_sp_last_modified",
    BASE_HASH: "spirifly_sp_sync_base_hash",
    PENDING: "spirifly_sp_sync_pending",
    LAST_SYNC: "spirifly_sp_last_sync",
    DRIVE_LINKED: "spirifly_sp_drive_linked",
    ACTIVE_TAB: "spirifly_sp_active_tab"
  };

  const DRIVE_CONFIG = {
    fileName: "spirifly_silver_palace_backup.json",
    appDataScope: "https://www.googleapis.com/auth/drive.appdata email",
    defaultClientId: storage.getItem("gdrive_client_id") || "862973166451-jemrhst4kj0fnr9ik1b4s51kvdjc8koi.apps.googleusercontent.com"
  };

  function createDefaultState() {
    return {
      version: 1,
      game: "silver-palace",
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
      lastUpdate: new Date().toISOString()
    };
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
      game: "silver-palace",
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
      lastUpdate: typeof raw.lastUpdate === "string" && !Number.isNaN(Date.parse(raw.lastUpdate))
        ? raw.lastUpdate
        : new Date().toISOString()
    };
  }

  function computePullBudget(resources) {
    const r = resources || {};
    const crystals = Math.max(0, parseInt(r.reactorCrystals, 10) || 0);
    const repertoirePasses = Math.max(0, parseInt(r.repertoirePasses, 10) || 0);
    const deductionShots = Math.max(0, parseInt(r.deductionShots, 10) || 0);
    const pullsFromCrystals = Math.floor(crystals / 160);
    const remainderCrystals = crystals % 160;
    return {
      crystals,
      pullsFromCrystals,
      remainderCrystals,
      crystalsForNextPull: remainderCrystals === 0 ? 160 : 160 - remainderCrystals,
      repertoireTotalPulls: pullsFromCrystals + repertoirePasses,
      monologueTotalPulls: pullsFromCrystals + deductionShots
    };
  }

  function computePitySummary(bannerState, bannerType) {
    const b = bannerState || { pity: 0, guaranteed: false, totalPulls: 0, history: [] };
    const pity = Math.max(0, parseInt(b.pity, 10) || 0);
    if (bannerType === "repertoire") {
      const toNext5Star = Math.max(0, 80 - pity);
      // Si ya está garantizado, el próximo 5★ (máx 80) es promocional;
      // si está en 50/50, el peor caso duro oficial es 100 tiradas acumuladas.
      const toGuaranteedFeatured = b.guaranteed
        ? toNext5Star
        : Math.max(0, 100 - pity);
      return {
        pity,
        pityCap: 80,
        hardGuaranteeCap: 100,
        guaranteed: Boolean(b.guaranteed),
        toNext5Star,
        toGuaranteedFeatured,
        progressPct: Math.min(100, Math.round((pity / 80) * 100))
      };
    }
    const toNext5Star = Math.max(0, 80 - pity);
    return {
      pity,
      pityCap: 80,
      hardGuaranteeCap: 80,
      guaranteed: true,
      toNext5Star,
      toGuaranteedFeatured: toNext5Star,
      progressPct: Math.min(100, Math.round((pity / 80) * 100))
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

  function stableSort(obj) {
    if (Array.isArray(obj)) return obj.map(stableSort);
    if (obj && typeof obj === "object") {
      return Object.keys(obj).sort().reduce((acc, k) => {
        if (k === "_sync" || k === "lastUpdate") return acc;
        acc[k] = stableSort(obj[k]);
        return acc;
      }, {});
    }
    return obj;
  }

  async function fingerprint(payload) {
    const json = JSON.stringify(stableSort(payload));
    const cryptoObj = globalThis.crypto;
    if (cryptoObj && cryptoObj.subtle && typeof TextEncoder !== "undefined") {
      const bytes = new TextEncoder().encode(json);
      const digest = await cryptoObj.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
    }
    let hash = 0;
    for (let i = 0; i < json.length; i++) {
      hash = ((hash << 5) - hash + json.charCodeAt(i)) | 0;
    }
    return `fallback_${hash}`;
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
      const token = storage.getItem("gdrive_access_token");
      if (!token) return false;
      const expires = Number(storage.getItem("gdrive_token_expires_at")) ||
        (Number(storage.getItem("gdrive_token_timestamp")) + 58 * 60 * 1000);
      return Date.now() < expires;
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
          callback: async (tokenResponse) => {
            if (!tokenResponse || tokenResponse.error) {
              this.setStatus("auth", (tokenResponse && tokenResponse.error) || "Autorización cancelada");
              return;
            }
            const expiresInSec = Number(tokenResponse.expires_in) || 3599;
            storage.setItem("gdrive_access_token", tokenResponse.access_token);
            storage.setItem("gdrive_token_timestamp", String(Date.now()));
            storage.setItem("gdrive_token_expires_at", String(Date.now() + Math.max(60, expiresInSec - 120) * 1000));
            storage.setItem(SP_STORAGE_KEYS.DRIVE_LINKED, "true");
            storage.setItem("teyvat_drive_linked", "true");
            try {
              const infoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
                headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
              });
              if (infoRes.ok) {
                const info = await infoRes.json();
                if (info && info.email) storage.setItem("gdrive_user_email", info.email);
              }
            } catch (_) {}
            this.syncWithDrive(true).catch(() => {});
          }
        });
      }
      tokenClient.requestAccessToken({ prompt: "" });
      return true;
    }

    static disconnectGoogleDrive() {
      storage.removeItem(SP_STORAGE_KEYS.DRIVE_LINKED);
      storage.removeItem(SP_STORAGE_KEYS.BASE_HASH);
      storage.removeItem(SP_STORAGE_KEYS.PENDING);
      storage.removeItem("gdrive_access_token");
      storage.removeItem("gdrive_token_timestamp");
      storage.removeItem("gdrive_token_expires_at");
      storage.removeItem("gdrive_user_email");
      this.setStatus("local", "Desconectado de Google Drive");
    }

    static scheduleSync() {
      clearTimeout(this._scheduled);
      if (this.tokenIsFresh() && storage.getItem(SP_STORAGE_KEYS.DRIVE_LINKED) === "true") {
        this.setStatus("pending");
        this._scheduled = setTimeout(() => this.syncWithDrive(false).catch(() => {}), 1500);
      } else if (storage.getItem(SP_STORAGE_KEYS.DRIVE_LINKED) === "true") {
        this.setStatus("auth", "Sesión expirada: pulsa Sincronizar para renovar");
      } else {
        this.setStatus("local");
      }
    }

    static async _request(url, token, options) {
      const opts = options || {};
      const res = await fetch(url, {
        ...opts,
        headers: {
          Authorization: `Bearer ${token}`,
          ...(opts.headers || {})
        }
      });
      if (res.status === 401) {
        storage.removeItem("gdrive_access_token");
        storage.removeItem("gdrive_token_expires_at");
        const err = new Error("La sesión de Google expiró (401). Conecta nuevamente.");
        err.status = 401;
        throw err;
      }
      if (!res.ok) {
        const err = new Error(`Error de Google Drive (${res.status})`);
        err.status = res.status;
        throw err;
      }
      return res.json();
    }

    static async _readRemote(token) {
      const q = encodeURIComponent(`name = '${DRIVE_CONFIG.fileName}' and trashed = false`);
      const list = await this._request(
        `https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id,name,modifiedTime,version)`,
        token
      );
      const files = Array.isArray(list.files) ? list.files : [];
      if (!files.length) return null;
      if (files.length > 1) {
        throw new Error("Se detectaron múltiples archivos de respaldo de Silver Palace en appDataFolder.");
      }
      const file = files[0];
      const rawPayload = await this._request(
        `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`,
        token
      );
      const clean = sanitizeState(rawPayload);
      return {
        id: file.id,
        payload: clean,
        fingerprint: await fingerprint(clean)
      };
    }

    static async _uploadRemote(token, remoteId, payload) {
      const boundary = `spirifly_sp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const metadata = remoteId
        ? { name: DRIVE_CONFIG.fileName }
        : { name: DRIVE_CONFIG.fileName, parents: ["appDataFolder"] };
      const body = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadata)}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n${JSON.stringify(payload)}\r\n--${boundary}--`;
      const endpoint = remoteId
        ? `https://www.googleapis.com/upload/drive/v3/files/${remoteId}?uploadType=multipart`
        : "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart";
      await this._request(endpoint, token, {
        method: remoteId ? "PATCH" : "POST",
        headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
        body
      });
    }

    static hasMeaningfulData(stateObj) {
      const s = sanitizeState(stateObj);
      const res = s.resources;
      const b = s.banners;
      return (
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
      if (!this.tokenIsFresh()) {
        this.setStatus(storage.getItem(SP_STORAGE_KEYS.DRIVE_LINKED) === "true" ? "auth" : "local");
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
        const remoteTime = Date.parse(remote.payload.lastUpdate) || 0;
        const localTime = Date.parse(local.lastUpdate) || 0;

        if ((!this.hasMeaningfulData(local) && !pending) || (!pending && baseHash === localHash && remoteTime > localTime)) {
          saveState(remote.payload, { skipStamp: true });
          storage.setItem(SP_STORAGE_KEYS.BASE_HASH, remote.fingerprint);
          storage.removeItem(SP_STORAGE_KEYS.PENDING);
          storage.setItem(SP_STORAGE_KEYS.LAST_SYNC, new Date().toLocaleString("es-CL"));
          this.setStatus("synced", "Datos descargados desde Google Drive");
          return;
        }

        if (pending && (!baseHash || baseHash === remote.fingerprint || localTime >= remoteTime)) {
          await this._uploadRemote(token, remote.id, local);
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
      if (choice === "drive") {
        saveState(remote.payload, { skipStamp: true });
        storage.setItem(SP_STORAGE_KEYS.BASE_HASH, remote.fingerprint);
        storage.removeItem(SP_STORAGE_KEYS.PENDING);
        storage.setItem(SP_STORAGE_KEYS.LAST_SYNC, new Date().toLocaleString("es-CL"));
        this._lastConflict = null;
        this.setStatus("synced", "Se aplicó la copia de Google Drive");
      } else if (choice === "local") {
        const localHash = await fingerprint(local);
        await this._uploadRemote(token, remote.id, local);
        storage.setItem(SP_STORAGE_KEYS.BASE_HASH, localHash);
        storage.removeItem(SP_STORAGE_KEYS.PENDING);
        storage.setItem(SP_STORAGE_KEYS.LAST_SYNC, new Date().toLocaleString("es-CL"));
        this._lastConflict = null;
        this.setStatus("synced", "Se subió tu copia local a Google Drive");
      }
    }
  }

  const api = {
    SP_STORAGE_KEYS,
    DRIVE_CONFIG,
    createDefaultState,
    sanitizeState,
    loadState,
    saveState,
    computePullBudget,
    computePitySummary,
    fingerprint,
    SPDriveSync
  };

  global.SP_SYNC = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
