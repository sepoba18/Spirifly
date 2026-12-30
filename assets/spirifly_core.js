/**
 * Spirifly Core — Núcleo Compartido Multi-Juego (Genshin Impact / Silver Palace / futuros)
 * Centraliza registro de juegos (game_id), adaptadores, storage namespaced,
 * escape HTML, hashing determinista SHA-256, primitivas de Google Drive appDataFolder
 * y cálculos genéricos de presupuesto/pity gacha.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.SpiriflyCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function () {
  'use strict';

  const GAMES = {
    genshin: {
      game_id: 'genshin',
      slug: 'genshin',
      name: 'Genshin Impact',
      path: '/',
      backupFileName: 'spirifly_genshin_backup.json',
      legacyBackupFileName: 'seelie_genshin_backup.json',
      storagePrefix: 'teyvat_',
      currencyPerPull: 160,
      hasLiveBanners: true,
      hasD1Stats: true
    },
    silver_palace: {
      game_id: 'silver_palace',
      slug: 'silver-palace',
      name: 'Silver Palace',
      path: '/silver-palace/',
      backupFileName: 'spirifly_silver_palace_backup.json',
      legacyBackupFileName: null,
      storagePrefix: 'spirifly_sp_',
      currencyPerPull: 160,
      hasLiveBanners: false,
      hasD1Stats: true
    }
  };

  const OAUTH_CONFIG = {
    defaultClientId: '862973166451-jemrhst4kj0fnr9ik1b4s51kvdjc8koi.apps.googleusercontent.com',
    appDataScope: 'https://www.googleapis.com/auth/drive.appdata email',
    linkKeys: ['spirifly_drive_linked', 'teyvat_drive_linked', 'spirifly_sp_drive_linked'],
    autoResolveKey: 'gdrive_auto_resolve_conflict',
    tokenKeys: {
      accessToken: 'gdrive_access_token',
      timestamp: 'gdrive_token_timestamp',
      expiresAt: 'gdrive_token_expires_at',
      email: 'gdrive_user_email',
      legacyEmail: 'teyvat_drive_email',
      clientId: 'gdrive_client_id'
    }
  };

  const DRIVE_LINK_KEYS = OAUTH_CONFIG.linkKeys;

  const GAME_ADAPTERS = new Map();

  function normalizeGameId(raw) {
    const clean = String(raw || '')
      .trim()
      .toLowerCase()
      .replace(/[\s\-]+/g, '_')
      .replace(/[^a-z0-9_]/g, '')
      .replace(/__+/g, '_')
      .replace(/^_+|_+$/g, '');
    if (!clean || clean === 'genshin' || clean === 'genshin_impact' || clean === 'gi') {
      return 'genshin';
    }
    if (clean === 'silver_palace' || clean === 'sp') {
      return 'silver_palace';
    }
    return clean;
  }

  function getGameConfig(gameId) {
    const id = normalizeGameId(gameId);
    return GAMES[id] || null;
  }

  function listGames() {
    return Object.keys(GAMES).map(function (k) {
      return GAMES[k];
    });
  }

  function registerGameAdapter(gameId, adapter) {
    const id = normalizeGameId(gameId);
    if (!adapter || typeof adapter !== 'object') return null;
    GAME_ADAPTERS.set(id, Object.assign({ game_id: id }, adapter));
    return GAME_ADAPTERS.get(id);
  }

  function getGameAdapter(gameId) {
    return GAME_ADAPTERS.get(normalizeGameId(gameId)) || null;
  }

  function listGameAdapters() {
    return Array.from(GAME_ADAPTERS.keys());
  }

  function createSafeStorage(rawStorage) {
    if (rawStorage && typeof rawStorage.getItem === 'function' && typeof rawStorage.setItem === 'function') {
      return rawStorage;
    }
    if (typeof globalThis !== 'undefined' && typeof globalThis.localStorage !== 'undefined') {
      return globalThis.localStorage;
    }
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
    const mem = {};
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
      setItem: function (k, v) { mem[k] = String(v); },
      removeItem: function (k) { delete mem[k]; }
    };
  }

  function createGameStorage(gameId, rawStorage) {
    const cfg = getGameConfig(gameId);
    const prefix = cfg ? cfg.storagePrefix : (normalizeGameId(gameId) + '_');
    const store = createSafeStorage(rawStorage);
    const fullKey = function (key) { return prefix + String(key); };
    return {
      game_id: normalizeGameId(gameId),
      prefix: prefix,
      raw: store,
      key: fullKey,
      get: function (key) { return store.getItem(fullKey(key)); },
      set: function (key, val) { store.setItem(fullKey(key), String(val)); },
      remove: function (key) { store.removeItem(fullKey(key)); },
      getJson: function (key, fallback) {
        try {
          const raw = store.getItem(fullKey(key));
          return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
          return fallback;
        }
      },
      setJson: function (key, val) {
        store.setItem(fullKey(key), JSON.stringify(val));
      }
    };
  }

  function escapeHtml(text) {
    if (text === null || text === undefined) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function getDefaultClientId(rawStorage) {
    const store = createSafeStorage(rawStorage);
    return store.getItem(OAUTH_CONFIG.tokenKeys.clientId) || OAUTH_CONFIG.defaultClientId;
  }

  function isDriveTokenFresh(rawStorage) {
    const store = createSafeStorage(rawStorage);
    const token = store.getItem(OAUTH_CONFIG.tokenKeys.accessToken);
    if (!token) return false;
    const expiresAt = Number(store.getItem(OAUTH_CONFIG.tokenKeys.expiresAt)) ||
      (Number(store.getItem(OAUTH_CONFIG.tokenKeys.timestamp)) + 58 * 60 * 1000);
    return Date.now() < expiresAt;
  }

  function saveDriveToken(rawStorage, tokenResponse) {
    if (!tokenResponse || !tokenResponse.access_token) return false;
    const store = createSafeStorage(rawStorage);
    const expiresInSec = Number(tokenResponse.expires_in) || 3599;
    store.setItem(OAUTH_CONFIG.tokenKeys.accessToken, tokenResponse.access_token);
    store.setItem(OAUTH_CONFIG.tokenKeys.timestamp, String(Date.now()));
    store.setItem(OAUTH_CONFIG.tokenKeys.expiresAt, String(Date.now() + Math.max(60, expiresInSec - 120) * 1000));
    return true;
  }

  function clearDriveToken(rawStorage) {
    const store = createSafeStorage(rawStorage);
    store.removeItem(OAUTH_CONFIG.tokenKeys.accessToken);
    store.removeItem(OAUTH_CONFIG.tokenKeys.timestamp);
    store.removeItem(OAUTH_CONFIG.tokenKeys.expiresAt);
    store.removeItem(OAUTH_CONFIG.tokenKeys.email);
    store.removeItem(OAUTH_CONFIG.tokenKeys.legacyEmail);
  }

  function isDriveLinked(rawStorage) {
    const store = createSafeStorage(rawStorage);
    return DRIVE_LINK_KEYS.some(function (k) {
      return store.getItem(k) === 'true';
    });
  }

  function setDriveLinked(rawStorage, linked) {
    const store = createSafeStorage(rawStorage);
    if (linked) {
      DRIVE_LINK_KEYS.forEach(function (k) {
        store.setItem(k, 'true');
      });
    } else {
      store.setItem('teyvat_drive_linked', 'false');
      store.removeItem('spirifly_drive_linked');
      store.removeItem('spirifly_sp_drive_linked');
    }
  }

  function getDriveEmail(rawStorage) {
    const store = createSafeStorage(rawStorage);
    return store.getItem(OAUTH_CONFIG.tokenKeys.email) ||
      store.getItem(OAUTH_CONFIG.tokenKeys.legacyEmail) ||
      '';
  }

  function setDriveEmail(rawStorage, email) {
    const store = createSafeStorage(rawStorage);
    const clean = String(email || '').trim();
    if (clean) {
      store.setItem(OAUTH_CONFIG.tokenKeys.email, clean);
      store.setItem(OAUTH_CONFIG.tokenKeys.legacyEmail, clean);
    } else {
      store.removeItem(OAUTH_CONFIG.tokenKeys.email);
      store.removeItem(OAUTH_CONFIG.tokenKeys.legacyEmail);
    }
  }

  function isAutoResolveEnabled(rawStorage) {
    const store = createSafeStorage(rawStorage);
    return store.getItem(OAUTH_CONFIG.autoResolveKey) !== 'false';
  }

  function setAutoResolveEnabled(rawStorage, enabled) {
    const store = createSafeStorage(rawStorage);
    store.setItem(OAUTH_CONFIG.autoResolveKey, String(Boolean(enabled)));
  }

  function stableSort(obj, ignoreKeys) {
    const ignored = Array.isArray(ignoreKeys) ? ignoreKeys : ['_sync', 'lastUpdate'];
    if (Array.isArray(obj)) {
      return obj.map(function (item) { return stableSort(item, ignored); });
    }
    if (obj && typeof obj === 'object') {
      const sorted = {};
      const keys = Object.keys(obj).sort();
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        if (ignored.indexOf(k) !== -1) continue;
        sorted[k] = stableSort(obj[k], ignored);
      }
      return sorted;
    }
    return obj;
  }

  async function sha256Fingerprint(payload, ignoreKeys) {
    const json = JSON.stringify(stableSort(payload, ignoreKeys));
    const cryptoObj = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
    if (cryptoObj && cryptoObj.subtle && typeof TextEncoder !== 'undefined') {
      const bytes = new TextEncoder().encode(json);
      const digest = await cryptoObj.subtle.digest('SHA-256', bytes);
      return Array.from(new Uint8Array(digest)).map(function (b) {
        return b.toString(16).padStart(2, '0');
      }).join('');
    }
    let hash = 0;
    for (let i = 0; i < json.length; i++) {
      hash = ((hash << 5) - hash + json.charCodeAt(i)) | 0;
    }
    return 'fallback_' + hash;
  }

  async function driveRequest(url, token, options, rawStorage) {
    const opts = options || {};
    const store = createSafeStorage(rawStorage);
    const res = await fetch(url, Object.assign({}, opts, {
      headers: Object.assign({ Authorization: 'Bearer ' + token }, opts.headers || {})
    }));
    if (res.status === 401) {
      store.removeItem(OAUTH_CONFIG.tokenKeys.accessToken);
      store.removeItem(OAUTH_CONFIG.tokenKeys.expiresAt);
      const err = new Error('La sesión de Google expiró (401). Conecta nuevamente.');
      err.status = 401;
      throw err;
    }
    if (!res.ok) {
      const err = new Error('Error de Google Drive (' + res.status + ')');
      err.status = res.status;
      throw err;
    }
    return res.json();
  }

  function buildDriveMultipartBody(metadata, payload, boundaryPrefix) {
    const prefix = boundaryPrefix || 'spirifly';
    const boundary = prefix + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
    const body =
      '--' + boundary + '\r\n' +
      'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
      JSON.stringify(metadata) + '\r\n' +
      '--' + boundary + '\r\n' +
      'Content-Type: application/json\r\n\r\n' +
      JSON.stringify(payload) + '\r\n' +
      '--' + boundary + '--';
    return {
      boundary: boundary,
      contentType: 'multipart/related; boundary=' + boundary,
      body: body
    };
  }

  async function findDriveFilesByName(fileName, token, rawStorage, fields) {
    const q = encodeURIComponent("name = '" + String(fileName) + "' and trashed = false");
    const f = fields || 'files(id,name,modifiedTime,version)';
    const data = await driveRequest(
      'https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=' + q + '&fields=' + encodeURIComponent(f),
      token,
      {},
      rawStorage
    );
    return Array.isArray(data && data.files) ? data.files : [];
  }

  async function downloadDriveFileJson(fileId, token, rawStorage) {
    return driveRequest(
      'https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(String(fileId)) + '?alt=media',
      token,
      {},
      rawStorage
    );
  }

  async function uploadDriveFileJson(fileName, payload, token, remoteId, rawStorage, extraMeta, extraHeaders) {
    const metadata = Object.assign(
      remoteId ? { name: fileName } : { name: fileName, parents: ['appDataFolder'] },
      extraMeta || {}
    );
    const mp = buildDriveMultipartBody(metadata, payload, 'spirifly_sync');
    const endpoint = remoteId
      ? 'https://www.googleapis.com/upload/drive/v3/files/' + encodeURIComponent(String(remoteId)) + '?uploadType=multipart'
      : 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart';
    return driveRequest(
      endpoint,
      token,
      {
        method: remoteId ? 'PATCH' : 'POST',
        headers: Object.assign({ 'Content-Type': mp.contentType }, extraHeaders || {}),
        body: mp.body
      },
      rawStorage
    );
  }

  function computeCurrencyPullBudget(opts) {
    const o = opts || {};
    const costPerPull = Math.max(1, parseInt(o.costPerPull, 10) || 160);
    const currency = Math.max(0, parseInt(o.currency, 10) || 0);
    const pullsFromCurrency = Math.floor(currency / costPerPull);
    const remainderCurrency = currency % costPerPull;
    const currencyForNextPull = remainderCurrency === 0 ? costPerPull : costPerPull - remainderCurrency;
    const extraPools = o.extraPools && typeof o.extraPools === 'object' ? o.extraPools : {};
    const poolTotals = {};
    Object.keys(extraPools).forEach(function (poolKey) {
      const count = Math.max(0, parseInt(extraPools[poolKey], 10) || 0);
      poolTotals[poolKey] = pullsFromCurrency + count;
    });
    return {
      costPerPull: costPerPull,
      currency: currency,
      pullsFromCurrency: pullsFromCurrency,
      remainderCurrency: remainderCurrency,
      currencyForNextPull: currencyForNextPull,
      poolTotals: poolTotals
    };
  }

  function computeLinearPitySummary(opts) {
    const o = opts || {};
    const pity = Math.max(0, parseInt(o.pity, 10) || 0);
    const pityCap = Math.max(1, parseInt(o.pityCap, 10) || 80);
    const hardCap = Math.max(pityCap, parseInt(o.hardGuaranteeCap, 10) || pityCap);
    const guaranteed = o.alwaysGuaranteed ? true : Boolean(o.guaranteed);
    const toNext5Star = Math.max(0, pityCap - pity);
    const toGuaranteedFeatured = guaranteed ? toNext5Star : Math.max(0, hardCap - pity);
    return {
      pity: pity,
      pityCap: pityCap,
      hardGuaranteeCap: hardCap,
      guaranteed: guaranteed,
      toNext5Star: toNext5Star,
      toGuaranteedFeatured: toGuaranteedFeatured,
      progressPct: Math.min(100, Math.round((pity / pityCap) * 100))
    };
  }

  return {
    GAMES: GAMES,
    OAUTH_CONFIG: OAUTH_CONFIG,
    DRIVE_LINK_KEYS: DRIVE_LINK_KEYS,
    normalizeGameId: normalizeGameId,
    getGameConfig: getGameConfig,
    listGames: listGames,
    registerGameAdapter: registerGameAdapter,
    getGameAdapter: getGameAdapter,
    listGameAdapters: listGameAdapters,
    createSafeStorage: createSafeStorage,
    createGameStorage: createGameStorage,
    escapeHtml: escapeHtml,
    getDefaultClientId: getDefaultClientId,
    isDriveTokenFresh: isDriveTokenFresh,
    saveDriveToken: saveDriveToken,
    clearDriveToken: clearDriveToken,
    isDriveLinked: isDriveLinked,
    setDriveLinked: setDriveLinked,
    getDriveEmail: getDriveEmail,
    setDriveEmail: setDriveEmail,
    isAutoResolveEnabled: isAutoResolveEnabled,
    setAutoResolveEnabled: setAutoResolveEnabled,
    stableSort: stableSort,
    sha256Fingerprint: sha256Fingerprint,
    driveRequest: driveRequest,
    buildDriveMultipartBody: buildDriveMultipartBody,
    findDriveFilesByName: findDriveFilesByName,
    downloadDriveFileJson: downloadDriveFileJson,
    uploadDriveFileJson: uploadDriveFileJson,
    computeCurrencyPullBudget: computeCurrencyPullBudget,
    computeLinearPitySummary: computeLinearPitySummary
  };
});
