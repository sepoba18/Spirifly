/**
 * Teyvat Companion Pro - Motor Matemático y Almacén del Contador de Deseos
 * Basado en la Especificación Maestra de Ingeniería Inversa (Genshin 5.x)
 * Estándar UIGF v4.0 + Capturing Radiance + Senda Divina (1 Punto)
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.WishEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // 1. Constantes y Mapeo Oficial de Banners
  const GACHA_TYPES = {
    NOVICE: '100',
    STANDARD: '200',
    CHARACTER_1: '301',
    WEAPON: '302',
    CHARACTER_2: '400',
    CHRONICLED: '500'
  };

  const BANNER_KEYS = {
    '100': 'novice',
    '200': 'standard',
    '301': 'character',
    '400': 'character', // Comparte pity con 301
    '302': 'weapon',
    '500': 'chronicled'
  };

  // Personajes 5★ de Banner Permanente (actualizado con Tighnari, Dehya y Yumemizuki Mizuki)
  const STANDARD_5STAR_CHARACTERS = new Set([
    'Jean',
    'Diluc',
    'Mona',
    'Qiqi',
    'Keqing',
    'Keching',
    'Tighnari',
    'Tignari',
    'Dehya',
    'Yumemizuki Mizuki',
    'Mizuki',
    'Mizuki Yumemizuki'
  ]);

  /**
   * Determina de manera robusta si un personaje pertenece al banner estándar permanente (pérdida del 50/50)
   */
  function isStandard5StarCharacter(name) {
    if (!name) return false;
    const clean = String(name).trim();
    if (STANDARD_5STAR_CHARACTERS.has(clean)) return true;
    const lower = clean.toLowerCase();
    for (const std of STANDARD_5STAR_CHARACTERS) {
      if (std.toLowerCase() === lower) return true;
    }
    if (lower.includes('mizuki') || lower.includes('yumemizuki')) return true;
    if (lower.includes('tighnari') || lower.includes('tignari')) return true;
    if (lower.includes('keqing') || lower.includes('keching')) return true;
    if (lower === 'dehya') return true;
    if (lower === 'jean') return true;
    if (lower === 'diluc') return true;
    if (lower === 'mona') return true;
    if (lower === 'qiqi') return true;
    return false;
  }

  // Armas 5★ de Banner Permanente
  const STANDARD_5STAR_WEAPONS = new Set([
    'Aquila Favonia', 'Halcón de Jade', 'Espada Celestial', 'Skyward Blade',
    'Wolf\'s Gravestone', 'Lápida del Lobo', 'Orgullo Celestial', 'Skyward Pride',
    'Primordial Jade Winged-Spear', 'Halcón de Jade (Lanza)', 'Púa Celestial', 'Skyward Spine',
    'Lost Prayer to the Sacred Winds', 'Oración Perdida a los Vientos Sagrados', 'Atlas Celestial', 'Skyward Atlas',
    'Amos\' Bow', 'Arco de Amos', 'Alas Celestiales', 'Skyward Harp'
  ]);

  // Normalización robusta de armas 5★ del banner permanente (insensible a acentos/mayúsculas)
  function normalizeWeaponLookup(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/['’`]/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }

  const STANDARD_5STAR_WEAPONS_NORMALIZED = new Set(
    Array.from(STANDARD_5STAR_WEAPONS, function (w) {
      return normalizeWeaponLookup(w);
    })
  );

  function isStandard5StarWeapon(name) {
    if (!name) return false;
    if (STANDARD_5STAR_WEAPONS.has(name)) return true;
    const norm = normalizeWeaponLookup(name);
    return STANDARD_5STAR_WEAPONS_NORMALIZED.has(norm);
  }

  // Configuración de Pity por categoría
  const PITY_CONFIG = {
    character: {
      softPity: 74,
      hardPity: 90,
      baseRate5: 0.006, // 0.6%
      softRateInc5: 0.06, // +6% por tirada
      baseRate4: 0.051, // 5.1%
      softPity4: 9,
      hardPity4: 10,
      winRate5050Effective: 0.55 // Con Capturing Radiance 5.0+
    },
    weapon: {
      softPity: 63,
      hardPity: 80,
      baseRate5: 0.007, // 0.7%
      softRateInc5: 0.07, // +7% por tirada
      baseRate4: 0.060, // 6.0%
      softPity4: 8,
      hardPity4: 10,
      maxFatePoints: 1 // Actualizado 5.0+: Solo 1 punto de destino
    },
    standard: {
      softPity: 74,
      hardPity: 90,
      baseRate5: 0.006,
      softRateInc5: 0.06,
      baseRate4: 0.051,
      softPity4: 9,
      hardPity4: 10
    },
    chronicled: {
      softPity: 74,
      hardPity: 90,
      baseRate5: 0.006,
      softRateInc5: 0.06,
      baseRate4: 0.051,
      softPity4: 9,
      hardPity4: 10,
      maxFatePoints: 1
    }
  };

  /**
   * Ordena cronológicamente los deseos (de más antiguo a más reciente).
   * Usa timestamp 'time' ASC y como desempate 'id' numérico ASC.
   */
  function sortWishesAscending(wishes) {
    return [...wishes].sort(function (a, b) {
      const timeDiff = (a.time || '').localeCompare(b.time || '');
      if (timeDiff !== 0) return timeDiff;
      // Comparar IDs numéricamente para evitar desorden en tiradas múltiples de 10
      const idA = a.id || '0';
      const idB = b.id || '0';
      if (idA.length !== idB.length) {
        return idA.length - idB.length;
      }
      return idA.localeCompare(idB);
    });
  }

  /**
   * Procesa el historial de un banner específico calculando pity de 5★ y 4★,
   * detección de 50/50, garantía previa y Capturing Radiance (5.0+).
   * @param {Array} rawWishes - Lista de deseos crudos (RawWishItem)
   * @param {string} bannerKey - 'character', 'weapon', 'standard' o 'chronicled'
   * @returns {Object} { processedList: Array, stats: Object }
   */
  function processBannerPity(rawWishes, bannerKey) {
    const config = PITY_CONFIG[bannerKey] || PITY_CONFIG.character;
    const sorted = sortWishesAscending(rawWishes);

    let currentPity5 = 0;
    let currentPity4 = 0;
    let isGuaranteed = false;
    let fatePoints = 0;

    let won5050Count = 0;
    let lost5050Count = 0;
    let guaranteed5Count = 0;
    let capturingRadianceCount = 0;

    let won7525Count = 0;
    let lost7525Count = 0;

    const fiveStarList = [];
    const fourStarList = [];
    const monthlyStats = {};
    const luckBuckets = { early: 0, mid: 0, soft: 0, hard: 0 };

    const processedList = [];

    for (let i = 0; i < sorted.length; i++) {
      const wish = sorted[i];
      currentPity5++;
      currentPity4++;

      const rank = String(wish.rank_type || '3');
      const itemType = wish.item_type || (rank === '5' && STANDARD_5STAR_WEAPONS.has(wish.name) ? 'Arma' : 'Personaje');
      const monthKey = /^\d{4}-(0[1-9]|1[0-2])(?:-|$)/.test(wish.time || '') ? wish.time.substring(0, 7) : null;

      if (monthKey && !monthlyStats[monthKey]) {
        monthlyStats[monthKey] = { month: monthKey, pulls: 0, star5: 0, star4: 0, star3: 0 };
      }
      if (monthKey) monthlyStats[monthKey].pulls++;

      const item = {
        id: wish.id || String(Date.now() + i),
        uid: wish.uid || '',
        gacha_type: wish.gacha_type || '301',
        time: wish.time || '',
        name: wish.name || 'Desconocido',
        lang: wish.lang || 'es-es',
        item_type: itemType,
        rank_type: rank,
        pity: currentPity5,
        pity4: currentPity4,
        isWon5050: null,
        isGuaranteed: false,
        isCapturingRadiance: false,
        isWon7525: null
      };

      if (rank === '3') {
        if (monthKey) monthlyStats[monthKey].star3++;
      } else if (rank === '4') {
        if (monthKey) monthlyStats[monthKey].star4++;
        item.pity = null; // En la vista de tabla, pity principal se enfoca en 5★
        item.pity4 = currentPity4;
        fourStarList.push({
          name: item.name,
          pity: currentPity4,
          item_type: itemType,
          time: item.time
        });
        currentPity4 = 0; // Reseteo de pity 4★
      } else if (rank === '5') {
        if (monthKey) monthlyStats[monthKey].star5++;
        const pityHit = currentPity5;
        item.pity = pityHit;

        // Histograma de suerte
        if (bannerKey === 'weapon') {
          if (pityHit <= 30) luckBuckets.early++;
          else if (pityHit <= 62) luckBuckets.mid++;
          else if (pityHit <= 73) luckBuckets.soft++;
          else luckBuckets.hard++;
        } else {
          if (pityHit <= 30) luckBuckets.early++;
          else if (pityHit <= 73) luckBuckets.mid++;
          else if (pityHit <= 82) luckBuckets.soft++;
          else luckBuckets.hard++;
        }

        // Lógica de 50/50 y Garantizado para Personajes
        if (bannerKey === 'character') {
          const isStandardChar = isStandard5StarCharacter(item.name);
          const isPromo = !isStandardChar;

          if (isGuaranteed) {
            item.isGuaranteed = true;
            item.isWon5050 = null; // No era 50/50, era 100% garantizado
            guaranteed5Count++;
            isGuaranteed = false; // Se consumió la garantía
          } else {
            item.isGuaranteed = false;
            if (isPromo) {
              item.isWon5050 = true;
              won5050Count++;
              // Verificamos si vino etiquetado como Capturing Radiance (Genshin 5.0+)
              if (wish.is_capturing_radiance || wish.isCapturingRadiance) {
                item.isCapturingRadiance = true;
                capturingRadianceCount++;
              }
              isGuaranteed = false;
            } else {
              item.isWon5050 = false;
              lost5050Count++;
              isGuaranteed = true; // Próximo 5★ queda 100% asegurado
            }
          }
        } else if (bannerKey === 'weapon') {
          // Lógica de Armas (75/25 y Senda Divina de 1 punto en 5.0+)
          const isStandardWeap = isStandard5StarWeapon(item.name) || wish.manualCondition === 'lost';
          const isPromoWeap = !isStandardWeap;

          // La Senda elegida no figura en el historial; solo inferimos el 75/25.
          if (isGuaranteed) {
            item.isGuaranteed = true;
            item.isWon7525 = null;
            isGuaranteed = false;
          } else {
            if (isPromoWeap) {
              item.isWon7525 = true;
              won7525Count++;
              isGuaranteed = false;
            } else {
              item.isWon7525 = false;
              lost7525Count++;
              isGuaranteed = true;
            }
          }
        }

        fiveStarList.push({
          name: item.name,
          pity: pityHit,
          time: item.time,
          isWon5050: item.isWon5050,
          isGuaranteed: item.isGuaranteed,
          isCapturingRadiance: item.isCapturingRadiance,
          isWon7525: item.isWon7525
        });

        currentPity5 = 0; // Reseteo de pity 5★
      }

      processedList.push(item);
    }

    // Calcular estadísticas globales del banner
    const totalPulls = sorted.length;
    const total5050 = won5050Count + lost5050Count;
    const win5050Pct = total5050 > 0 ? ((won5050Count / total5050) * 100).toFixed(1) : '0.0';

    const total7525 = won7525Count + lost7525Count;
    const win7525Pct = total7525 > 0 ? ((won7525Count / total7525) * 100).toFixed(1) : '0.0';

    const total5PitySum = fiveStarList.reduce(function (sum, h) { return sum + h.pity; }, 0);
    const avg5Pity = fiveStarList.length > 0 ? (total5PitySum / fiveStarList.length).toFixed(1) : '0.0';

    const total4PitySum = fourStarList.reduce(function (sum, h) { return sum + h.pity; }, 0);
    const avg4Pity = fourStarList.length > 0 ? (total4PitySum / fourStarList.length).toFixed(1) : '0.0';

    const fourStarCharCount = fourStarList.filter(function (f) { return f.item_type === 'Personaje'; }).length;
    const fourStarWeapCount = fourStarList.filter(function (f) { return f.item_type === 'Arma'; }).length;

    // Calcular probabilidad acumulada para el siguiente 5★
    const nextPullProb = calculateProbAtPity(currentPity5 + 1, config);
    const pullsToSoft = Math.max(0, config.softPity - currentPity5);
    const pullsToHard = Math.max(0, config.hardPity - currentPity5);

    const stats = {
      bannerKey: bannerKey,
      totalPulls: totalPulls,
      currentPity5: currentPity5,
      currentPity4: currentPity4,
      isGuaranteed: isGuaranteed,
      fatePoints: fatePoints,
      pullsToSoft: pullsToSoft,
      pullsToHard: pullsToHard,
      nextPullProb: (nextPullProb * 100).toFixed(2),
      fiveStarsCount: fiveStarList.length,
      fourStarsCount: fourStarList.length,
      fourStarCharCount: fourStarCharCount,
      fourStarWeapCount: fourStarWeapCount,
      avg5Pity: avg5Pity,
      avg4Pity: avg4Pity,
      won5050Count: won5050Count,
      lost5050Count: lost5050Count,
      guaranteed5Count: guaranteed5Count,
      capturingRadianceCount: capturingRadianceCount,
      win5050Pct: win5050Pct,
      won7525Count: won7525Count,
      lost7525Count: lost7525Count,
      win7525Pct: win7525Pct,
      primoCost: totalPulls * 160,
      luckBuckets: luckBuckets,
      fiveStarHistory: [...fiveStarList].reverse(), // Más recientes primero para la UI
      monthlyChart: Object.values(monthlyStats).sort(function (a, b) { return a.month.localeCompare(b.month); })
    };

    return {
      // Devolvemos la lista en orden cronológico inverso (el más reciente arriba) para la tabla UI
      processedList: [...processedList].reverse(),
      stats: stats
    };
  }

  /**
   * Calcula la probabilidad puntual de sacar 5★ en la tirada número N
   */
  function calculateProbAtPity(pullNumber, config) {
    if (pullNumber >= config.hardPity) return 1.0;
    if (pullNumber < config.softPity) return config.baseRate5;
    // Crecimiento lineal en Soft Pity
    return Math.min(1.0, config.baseRate5 + config.softRateInc5 * (pullNumber - config.softPity + 1));
  }

  /**
   * Simulación probabilística acumulada:
   * Calcula la probabilidad de conseguir al menos un 5★ con K tiradas adicionales partiendo de pity actual.
   */
  function calculateCumulativeChance(currentPity, additionalPulls, bannerKey) {
    const config = PITY_CONFIG[bannerKey] || PITY_CONFIG.character;
    let probMissAll = 1.0;
    for (let i = 1; i <= additionalPulls; i++) {
      const p = calculateProbAtPity(currentPity + i, config);
      probMissAll *= (1.0 - p);
      if (currentPity + i >= config.hardPity) {
        probMissAll = 0.0;
        break;
      }
    }
    return Math.min(1.0, Math.max(0.0, 1.0 - probMissAll));
  }

  /**
   * Clasifica todos los deseos crudos en los 4 banners principales
   */
  function categorizeWishes(wishes) {
    const categorized = {
      character: [],
      weapon: [],
      standard: [],
      chronicled: []
    };

    for (let i = 0; i < wishes.length; i++) {
      const w = wishes[i];
      const gType = String(w.gacha_type || '301');
      if (gType === '301' || gType === '400') {
        categorized.character.push(w);
      } else if (gType === '302') {
        categorized.weapon.push(w);
      } else if (gType === '200' || gType === '100') {
        categorized.standard.push(w);
      } else if (gType === '500') {
        categorized.chronicled.push(w);
      } else {
        categorized.character.push(w);
      }
    }

    return categorized;
  }

  /**
   * Procesa todo el historial del usuario devolviendo estadísticas consolidadas
   */
  function processFullHistory(allWishes) {
    const categorized = categorizeWishes(allWishes);
    const charData = processBannerPity(categorized.character, 'character');
    const weapData = processBannerPity(categorized.weapon, 'weapon');
    const stdData = processBannerPity(categorized.standard, 'standard');
    const chrData = processBannerPity(categorized.chronicled, 'chronicled');

    const totalPullsAll = charData.stats.totalPulls + weapData.stats.totalPulls + stdData.stats.totalPulls + chrData.stats.totalPulls;
    const totalPrimosAll = totalPullsAll * 160;

    return {
      character: charData,
      weapon: weapData,
      standard: stdData,
      chronicled: chrData,
      summary: {
        totalPullsAll: totalPullsAll,
        totalPrimosAll: totalPrimosAll,
        total5StarsAll: charData.stats.fiveStarsCount + weapData.stats.fiveStarsCount + stdData.stats.fiveStarsCount + chrData.stats.fiveStarsCount,
        total4StarsAll: charData.stats.fourStarsCount + weapData.stats.fourStarsCount + stdData.stats.fourStarsCount + chrData.stats.fourStarsCount
      }
    };
  }

  // =========================================================================
  // 2. PARSER Y SERIALIZADOR ESTÁNDAR UNIVERSAL UIGF v4.0
  // =========================================================================

  /**
   * Exporta toda la base de datos de deseos en formato JSON compatible con UIGF v4.0
   */
  function exportToUIGF(allWishes, uid, lang) {
    const sorted = sortWishesAscending(allWishes);
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);

    const uigfJson = {
      info: {
        uid: uid || (sorted.length > 0 ? sorted[0].uid : '000000000'),
        lang: lang || 'es-es',
        export_time: nowStr,
        export_app: 'Teyvat Companion Pro',
        export_app_version: 'v2.5.0',
        uigf_version: 'v4.0'
      },
      list: sorted.map(function (w) {
        return {
          uid: w.uid || uid || '',
          gacha_type: String(w.gacha_type || '301'),
          item_id: w.item_id || '',
          count: String(w.count || '1'),
          time: w.time || '',
          name: w.name || '',
          lang: w.lang || lang || 'es-es',
          item_type: w.item_type || 'Personaje',
          rank_type: String(w.rank_type || '3'),
          id: String(w.id || '')
        };
      })
    };

    return uigfJson;
  }

  /**
   * Importa cualquier formato de JSON (UIGF v4.0, v3.0, Paimon.moe, Seelie o Teyvat Backup)
   * y devuelve una lista normalizada de RawWishItem sin duplicados.
   */
  function importFromUniversalJSON(jsonContent) {
    let parsed;
    if (typeof jsonContent === 'string') {
      try {
        const cleanContent = jsonContent.charCodeAt(0) === 0xFEFF ? jsonContent.slice(1) : jsonContent;
        parsed = JSON.parse(cleanContent);
      } catch (e) {
        // Fallback inteligente: Si no es JSON pero contiene estructura tabular/CSV de Paimon.moe
        if (jsonContent.includes('Type,Name') || jsonContent.includes('Paimon.moe') || jsonContent.includes('Weapon,') || jsonContent.includes('Character,')) {
          return importFromPaimonMoeCSV(jsonContent);
        }
        throw new Error('El archivo no contiene un JSON ni CSV válido: ' + e.message);
      }
    } else {
      parsed = jsonContent;
    }

    const rawList = [];

    // Caso A: Estándar UIGF (v4.0, v3.0, v2.2)
    if (parsed && Array.isArray(parsed.list)) {
      const defaultUid = (parsed.info && parsed.info.uid) ? parsed.info.uid : '';
      for (let i = 0; i < parsed.list.length; i++) {
        const item = parsed.list[i];
        rawList.push(normalizeWishItem(item, defaultUid));
      }
    }
    // Caso B: Formato de Paimon.moe (objeto con claves character, weapon, standard)
    else if (parsed && (parsed.character || parsed.weapon || parsed.standard || parsed.chronicled)) {
      const banners = ['character', 'weapon', 'standard', 'chronicled'];
      const defaultGacha = { character: '301', weapon: '302', standard: '200', chronicled: '500' };

      banners.forEach(function (bKey) {
        const bData = parsed[bKey];
        if (bData && Array.isArray(bData.list)) {
          bData.list.forEach(function (item) {
            rawList.push(normalizeWishItem(item, '', defaultGacha[bKey]));
          });
        } else if (bData && Array.isArray(bData.history5)) {
          // Backup simplificado de Paimon.moe
          bData.history5.forEach(function (h, idx) {
            rawList.push({
              uid: parsed.uid || '',
              gacha_type: defaultGacha[bKey],
              item_id: '',
              count: '1',
              time: h.time || '2026-01-01 00:00:00',
              name: h.name,
              lang: 'es-es',
              item_type: STANDARD_5STAR_WEAPONS.has(h.name) ? 'Arma' : 'Personaje',
              rank_type: '5',
              id: 'imp_' + bKey + '_' + (Date.now() + idx)
            });
          });
        }
      });
    }
    // Caso C: Array directo de deseos
    else if (Array.isArray(parsed)) {
      parsed.forEach(function (item) {
        rawList.push(normalizeWishItem(item, ''));
      });
    }
    // Caso D: Backup global con propiedad 'allWishes' o 'wishData'
    else if (parsed && parsed.allWishes && Array.isArray(parsed.allWishes)) {
      parsed.allWishes.forEach(function (item) {
        rawList.push(normalizeWishItem(item, ''));
      });
    } else {
      throw new Error('Formato de deseos desconocido. Asegúrate de que sea un archivo UIGF v4.0, Excel o CSV de historial.');
    }

    // Filtrar y eliminar duplicados por 'id'
    return deduplicateWishes(rawList);
  }

  /**
   * Importa desde un archivo Excel (.xlsx o .xls) exportado por Paimon.moe
   * Requiere SheetJS (window.XLSX en navegador o require('./xlsx.full.min.js') en Node)
   */
  function importFromPaimonMoeXLSX(data) {
    const XLSXLib = typeof window !== 'undefined' && window.XLSX
      ? window.XLSX
      : (typeof require !== 'undefined' ? (function() { try { return require('./xlsx.full.min.js'); } catch(e) { return null; } })() : null);

    if (!XLSXLib) {
      throw new Error('La librería SheetJS (XLSX) no está cargada. Asegúrate de incluir xlsx.full.min.js.');
    }

    let workbook;
    if (data && data.SheetNames) {
      workbook = data;
    } else if (data instanceof ArrayBuffer) {
      workbook = XLSXLib.read(new Uint8Array(data), { type: 'array' });
    } else if (typeof Buffer !== 'undefined' && Buffer.isBuffer && Buffer.isBuffer(data)) {
      workbook = XLSXLib.read(data, { type: 'buffer' });
    } else {
      workbook = XLSXLib.read(data, { type: 'binary' });
    }

    const rawList = [];

    workbook.SheetNames.forEach(function (sheetName) {
      const lower = sheetName.toLowerCase();
      let defaultGacha = null;
      if (lower.includes('character') || lower.includes('personaje')) defaultGacha = '301';
      else if (lower.includes('weapon') || lower.includes('arma')) defaultGacha = '302';
      else if (lower.includes('standard') || lower.includes('estándar') || lower.includes('permanente')) defaultGacha = '200';
      else if (lower.includes('beginner') || lower.includes('principiante')) defaultGacha = '100';
      else if (lower.includes('chronicled') || lower.includes('crónica')) defaultGacha = '500';

      if (!defaultGacha) return; // Omitir 'Banner List' o 'Information'

      const ws = workbook.Sheets[sheetName];
      const rows = XLSXLib.utils.sheet_to_json(ws);

      rows.forEach(function (r, idx) {
        const itemType = (r.Type && String(r.Type).toLowerCase() === 'character') ? 'Personaje' : 'Arma';
        const rank = String(r['⭐'] || r.Rarity || r.Rank || '3');
        const name = String(r.Name || '').trim();
        const time = String(r.Time || '').trim();
        const banner = String(r.Banner || '').trim();
        const rollNum = String(r['#Roll'] || (idx + 1)).trim();

        if (!name) return;

        let gacha = defaultGacha;
        // Verificación complementaria por nombre de banner
        if (banner === 'Epitome Invocation') gacha = '302';
        else if (banner === 'Wanderlust Invocation') gacha = '200';
        else if (banner === "Beginners' Wish") gacha = '100';

        const cleanTime = time.replace(/[^0-9]/g, '');
        const id = 'pm_' + gacha + '_' + cleanTime + '_' + rollNum + '_' + idx;

        rawList.push({
          uid: '',
          gacha_type: gacha,
          item_id: '',
          count: '1',
          time: time,
          name: name,
          lang: 'es-es',
          item_type: itemType,
          rank_type: rank,
          id: id
        });
      });
    });

    return deduplicateWishes(sortWishesAscending(rawList));
  }

  /**
   * Importa desde texto CSV o copiado directamente de Paimon.moe
   */
  function importFromPaimonMoeCSV(csvText) {
    if (!csvText || typeof csvText !== 'string') return [];
    const lines = csvText.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(function (l) { return l.length > 0; });
    const rawList = [];

    let headerIndices = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Detección de fila de encabezados
      if (line.includes('Type') && line.includes('Name') && line.includes('Time')) {
        const cols = line.split(',').map(function (c) { return c.trim().replace(/^"|"$/g, ''); });
        headerIndices = {
          type: cols.indexOf('Type'),
          name: cols.indexOf('Name'),
          time: cols.indexOf('Time'),
          rank: cols.findIndex(function (c) { return c.includes('⭐') || c.toLowerCase().includes('rarity') || c.toLowerCase().includes('rank'); }),
          pity: cols.indexOf('Pity'),
          roll: cols.indexOf('#Roll'),
          banner: cols.indexOf('Banner')
        };
        continue;
      }

      if (!headerIndices) continue;

      if (line.startsWith('Name,Start,End') || line.startsWith('Paimon.moe') || line.startsWith('Version,')) {
        headerIndices = null;
        continue;
      }

      // Parser CSV considerando comillas
      const cols = [];
      let inQuote = false;
      let curr = '';
      for (let c = 0; c < line.length; c++) {
        const char = line[c];
        if (char === '"') {
          inQuote = !inQuote;
        } else if (char === ',' && !inQuote) {
          cols.push(curr.trim());
          curr = '';
        } else {
          curr += char;
        }
      }
      cols.push(curr.trim());

      if (cols.length < 3) continue;

      const typeVal = headerIndices.type >= 0 ? cols[headerIndices.type] : 'Weapon';
      const nameVal = headerIndices.name >= 0 ? cols[headerIndices.name] : '';
      const timeVal = headerIndices.time >= 0 ? cols[headerIndices.time] : '';
      const rankVal = headerIndices.rank >= 0 ? cols[headerIndices.rank] : '3';
      const rollVal = headerIndices.roll >= 0 ? cols[headerIndices.roll] : String(i);
      const bannerVal = headerIndices.banner >= 0 ? cols[headerIndices.banner] : '';

      if (!nameVal || !timeVal) continue;

      let gacha = '301';
      if (bannerVal === 'Epitome Invocation') {
        gacha = '302';
      } else if (bannerVal === 'Wanderlust Invocation') {
        gacha = '200';
      } else if (bannerVal === "Beginners' Wish") {
        gacha = '100';
      } else if (['Ode to the Dawn Breeze', 'Remembrance of Jade and Stone', 'Thunder Rends the Plains on High', 'Roving Chalice of Dewgrass', 'Dewlit Tranquility', 'Heavenlit Prophecy'].includes(bannerVal)) {
        gacha = '500';
      } else {
        gacha = '301';
      }

      const itemType = (typeVal && typeVal.toLowerCase() === 'character') ? 'Personaje' : 'Arma';
      const cleanTime = timeVal.replace(/[^0-9]/g, '');
      const id = 'csv_' + gacha + '_' + cleanTime + '_' + rollVal + '_' + i;

      rawList.push({
        uid: '',
        gacha_type: gacha,
        item_id: '',
        count: '1',
        time: timeVal,
        name: nameVal,
        lang: 'es-es',
        item_type: itemType,
        rank_type: rankVal,
        id: id
      });
    }

    return deduplicateWishes(sortWishesAscending(rawList));
  }

  function normalizeWishItem(item, fallbackUid, fallbackGachaType) {
    return {
      uid: String(item.uid || fallbackUid || ''),
      gacha_type: String(item.gacha_type || fallbackGachaType || '301'),
      item_id: String(item.item_id || ''),
      count: String(item.count || '1'),
      time: String(item.time || ''),
      name: String(item.name || 'Desconocido'),
      lang: String(item.lang || 'es-es'),
      item_type: item.item_type || (String(item.rank_type) === '5' && STANDARD_5STAR_WEAPONS.has(item.name) ? 'Arma' : 'Personaje'),
      rank_type: String(item.rank_type || '3'),
      id: String(item.id || ('gen_' + Math.random().toString(36).substring(2, 11)))
    };
  }

  // Diccionario canónico para normalización entre traducciones (ES <-> EN)
  const NAME_CANON_MAP = {
    // Armas 3★ comunes
    'debate club': 'garrote del debate',
    'garrote del debate': 'garrote del debate',
    'cool steel': 'hoja fria',
    'hoja fria': 'hoja fria',
    'harbinger of dawn': 'espada del alba',
    'espada del alba': 'espada del alba',
    'magic guide': 'guia magica',
    'guia magica': 'guia magica',
    'thrilling tales of dragon slayers': 'cuentos de cazadores de dragones',
    'cuentos de cazadores de dragones': 'cuentos de cazadores de dragones',
    'emerald orb': 'orbe esmeralda',
    'orbe esmeralda': 'orbe esmeralda',
    'black tassel': 'borla negra',
    'borla negra': 'borla negra',
    'bloodtainted greatsword': 'gran espada sangrienta',
    'gran espada sangrienta': 'gran espada sangrienta',
    'ferrous shadow': 'sombra ferrea',
    'sombra ferrea': 'sombra ferrea',
    'skyrider sword': 'espada surcacielos',
    'espada de jinete del viento': 'espada surcacielos',
    'espada surcacielos': 'espada surcacielos',
    'raven bow': 'arco de cuervo',
    'arco del cuervo': 'arco de cuervo',
    'arco de cuervo': 'arco de cuervo',
    'sharpshooter\'s oath': 'juramento del arquero',
    'sharpshooters oath': 'juramento del arquero',
    'juramento del arquero': 'juramento del arquero',
    'slingshot': 'tirachinas',
    'tirachinas': 'tirachinas',

    // Armas 4★
    'the stringless': 'ultimo acorde',
    'ultimo acorde': 'ultimo acorde',
    'sacrificial fragments': 'memorias de sacrificios',
    'memorias de sacrificios': 'memorias de sacrificios',
    'favonius codex': 'codice de favonius',
    'codice de favonius': 'codice de favonius',
    'lion\'s roar': 'rugido del leon',
    'lions roar': 'rugido del leon',
    'rugido del leon': 'rugido del leon',
    'eye of perception': 'ojo de la perspicacia',
    'ojo de la perspicacia': 'ojo de la perspicacia',
    'sacrificial bow': 'arco del sacrificio',
    'arco del sacrificio': 'arco del sacrificio',
    'favonius lance': 'lanza de favonius',
    'lanza de favonius': 'lanza de favonius',
    'dragon\'s bane': 'perdicion del dragon',
    'dragons bane': 'perdicion del dragon',
    'perdicion del dragon': 'perdicion del dragon',
    'favonius sword': 'espada de favonius',
    'espada de favonius': 'espada de favonius',
    'rainslasher': 'segadora de la lluvia',
    'segadora de la lluvia': 'segadora de la lluvia',
    'the widsith': 'sinfonia de los merodeadores',
    'sinfonia de los merodeadores': 'sinfonia de los merodeadores',
    'favonius greatsword': 'gran espada de favonius',
    'gran espada de favonius': 'gran espada de favonius',
    'favonius warbow': 'arco de favonius',
    'arco de favonius': 'arco de favonius',
    'the flute': 'flauta',
    'flauta': 'flauta',
    'sacrificial greatsword': 'gran espada de sacrificio',
    'gran espada de sacrificio': 'gran espada de sacrificio',
    'sacrificial sword': 'espada de sacrificio',
    'espada de sacrificio': 'espada de sacrificio',
    'the bell': 'espada del tiempo',
    'espada del tiempo': 'espada del tiempo',
    'winter\'s heavy heart': 'corazon del invierno',
    'winters heavy heart': 'corazon del invierno',
    'corazon del invierno': 'corazon del invierno',
    'windblume ode': 'estribillo del viento',
    'breezeborne refrain': 'estribillo del viento',
    'estribillo del viento': 'estribillo del viento',
    'new bough': 'nueva rama',
    'nueva rama': 'nueva rama',

    // Personajes y variantes de escritura
    'sacarosa': 'sucrose',
    'sucrose': 'sucrose',
    'barbara': 'barbara',
    'bárbara': 'barbara',
    'faruzan': 'faruzan',
    'faruzán': 'faruzan',
    'freminet': 'freminet',
    'fréminet': 'freminet',
    'ifa': 'ifa',
    'ifá': 'ifa',
    'alyosha': 'aliosha',
    'aliosha': 'aliosha',
    'columbina': 'colombina',
    'colombina': 'colombina',
    'linnea': 'linnea',
    'linnéa': 'linnea',
    'lan yan': 'lan yan',
    'lanyan': 'lan yan',
    'iansan': 'iansan',
    'iansán': 'iansan',
    'nefer': 'nefer',
    'néfer': 'nefer',
    'escoffier': 'escoffier',
    'alrecchino': 'arlecchino',
    'arrecchino': 'arlecchino',
    'alhacen': 'alhaitham',
    'alhacén': 'alhaitham',
    'alhaitham': 'alhaitham',
    'trotamundos': 'wanderer',
    'nomada': 'wanderer',
    'nómada': 'wanderer',
    'wanderer': 'wanderer',
    'tignari': 'tighnari',
    'tighnari': 'tighnari',
    'keching': 'keqing',
    'keqing': 'keqing',
    'xingchiu': 'xingqiu',
    'xingqiu': 'xingqiu',
    'ninguang': 'ningguang',
    'ningguang': 'ningguang',
    'mizuki': 'yumemizuki mizuki',
    'mizuki yumemizuki': 'yumemizuki mizuki',
    'yumemizuki mizuki': 'yumemizuki mizuki',
    'skyward pride': 'orgullo celestial',
    'orgullo celestial': 'orgullo celestial'
  };

  function getCanonicalGachaType(gachaType) {
    const g = String(gachaType || '301');
    if (g === '400') return '301'; // 301 y 400 comparten el banner promocional de personajes
    return g;
  }

  function getCanonicalItemName(name) {
    if (!name) return '';
    const clean = String(name).trim().toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/['’]/g, '');
    return NAME_CANON_MAP[clean] || clean;
  }

  function isOfficialHoYoId(id) {
    if (!id) return false;
    const str = String(id).trim();
    // Los IDs de la API de HoYoverse son numéricos puros de al menos 10 dígitos (usualmente 19)
    return /^\d{10,}$/.test(str);
  }

  /**
   * Elimina duplicados de una lista de deseos considerando IDs oficiales y huellas semánticas
   */
  function deduplicateWishes(wishes) {
    if (!wishes || wishes.length === 0) return [];
    const sorted = sortWishesAscending(wishes);
    const seenOfficialIds = new Set();
    const seenSignatures = new Set();
    const ordinalTracker = new Map();
    const result = [];

    for (let i = 0; i < sorted.length; i++) {
      const w = sorted[i];
      const hasOfficial = isOfficialHoYoId(w.id);

      if (hasOfficial && seenOfficialIds.has(String(w.id))) {
        continue;
      }

      const gacha = getCanonicalGachaType(w.gacha_type);
      const timeStr = String(w.time || '').trim();
      const canonName = getCanonicalItemName(w.name);
      const groupKey = `${gacha}|${timeStr}|${canonName}`;

      const currOrdinal = (ordinalTracker.get(groupKey) || 0) + 1;
      ordinalTracker.set(groupKey, currOrdinal);
      const fullSig = `${groupKey}|${currOrdinal}`;

      if (seenSignatures.has(fullSig)) {
        continue;
      }

      if (hasOfficial) {
        seenOfficialIds.add(String(w.id));
      }
      seenSignatures.add(fullSig);
      result.push(w);
    }

    return result;
  }

  /**
   * Fusiona dos listas de deseos reconociendo duplicados entre fuentes distintas
   * (Excel de Paimon.moe con IDs sintéticos 'pm_...' y la API de HoYoverse con IDs numéricos).
   * Solo agrega las tiradas verdaderamente nuevas y preserva o enriquece las existentes.
   *
   * @param {Array} existingWishes - Tiradas actualmente en la base de datos
   * @param {Array} newWishes - Tiradas entrantes (descargadas o importadas)
   * @returns {Object} { mergedWishes: Array, addedCount: number, duplicatesCount: number, totalCount: number }
   */
  function mergeWishesDetailed(existingWishes, newWishes) {
    const existing = existingWishes || [];
    const incoming = newWishes || [];

    if (!existing || existing.length === 0) {
      const deduped = deduplicateWishes(sortWishesAscending(incoming));
      return {
        mergedWishes: deduped,
        addedCount: deduped.length,
        duplicatesCount: 0,
        totalCount: deduped.length
      };
    }

    if (!incoming || incoming.length === 0) {
      return {
        mergedWishes: sortWishesAscending(existing),
        addedCount: 0,
        duplicatesCount: 0,
        totalCount: existing.length
      };
    }

    // 1. Indexar los deseos existentes en cubetas por banner y marca de tiempo
    const sortedExisting = sortWishesAscending(existing);
    const existingOfficialIds = new Set();
    const timeBuckets = new Map(); // bucketKey -> Array of { item, matched: bool }
    const mergedList = [];

    for (let i = 0; i < sortedExisting.length; i++) {
      const item = Object.assign({}, sortedExisting[i]);
      const idStr = String(item.id || '').trim();
      if (isOfficialHoYoId(idStr)) {
        existingOfficialIds.add(idStr);
      }

      const gacha = getCanonicalGachaType(item.gacha_type);
      const timeStr = String(item.time || '').trim();
      const bucketKey = `${gacha}|${timeStr}`;

      if (!timeBuckets.has(bucketKey)) {
        timeBuckets.set(bucketKey, []);
      }
      timeBuckets.get(bucketKey).push({ item: item, matched: false });
      mergedList.push(item);
    }

    // 2. Procesar incoming wishes (ordenados cronológicamente)
    const sortedIncoming = sortWishesAscending(incoming);
    let addedCount = 0;
    let duplicatesCount = 0;

    for (let i = 0; i < sortedIncoming.length; i++) {
      const newItem = Object.assign({}, sortedIncoming[i]);
      const idStr = String(newItem.id || '').trim();
      const hasOfficial = isOfficialHoYoId(idStr);

      // A) Coincidencia directa por ID oficial de HoYoverse
      if (hasOfficial && existingOfficialIds.has(idStr)) {
        duplicatesCount++;
        continue;
      }

      const gacha = getCanonicalGachaType(newItem.gacha_type);
      const timeStr = String(newItem.time || '').trim();
      const bucketKey = `${gacha}|${timeStr}`;

      const bucket = timeBuckets.get(bucketKey);
      let matchedEntry = null;

      if (bucket && bucket.length > 0) {
        const incomingCanon = getCanonicalItemName(newItem.name);

        // Prioridad 1: Coincidencia por nombre canónico (resuelve nombres inglés/español)
        let idx = bucket.findIndex(e => !e.matched && getCanonicalItemName(e.item.name) === incomingCanon);

        // Prioridad 2: Respaldo por rareza (rank_type) en el mismo segundo de la multi-tirada
        if (idx === -1) {
          idx = bucket.findIndex(e => !e.matched && String(e.item.rank_type) === String(newItem.rank_type));
        }

        if (idx !== -1) {
          matchedEntry = bucket[idx];
          matchedEntry.matched = true;
        }
      }

      if (matchedEntry) {
        // Enriquecer el registro existente con el ID oficial de HoYoverse si antes era sintético
        if (hasOfficial && !isOfficialHoYoId(matchedEntry.item.id)) {
          matchedEntry.item.id = idStr;
          existingOfficialIds.add(idStr);
        }
        duplicatesCount++;
      } else {
        // C) Es una tirada NUEVA: Agregarla
        if (hasOfficial) {
          existingOfficialIds.add(idStr);
        }
        mergedList.push(newItem);
        addedCount++;
      }
    }

    const finalSorted = sortWishesAscending(mergedList);

    return {
      mergedWishes: finalSorted,
      addedCount: addedCount,
      duplicatesCount: duplicatesCount,
      totalCount: finalSorted.length
    };
  }

  /**
   * Fusiona dos listas de deseos sin duplicados, conservando la integridad de datos
   */
  function mergeWishes(existingWishes, newWishes) {
    return mergeWishesDetailed(existingWishes, newWishes).mergedWishes;
  }

  // =========================================================================
  // 3. PERSISTENCIA LOCAL MULTI-CUENTA (IndexedDB con fallback a localStorage)
  // =========================================================================

  const DB_NAME = 'TeyvatCompanionWishesDB';
  const DB_VERSION = 2;
  const STORE_NAME = 'wishes';
  const ACCOUNTS_KEY = 'teyvat_wish_accounts_v1';
  const ACTIVE_UID_KEY = 'teyvat_active_wish_uid';

  function getWishDedupKey(w) {
    if (!w || typeof w !== 'object') return '';
    if (w.id !== undefined && w.id !== null && String(w.id).trim() !== '') {
      return 'id:' + String(w.id).trim();
    }
    return [
      String(w.gacha_type || ''),
      String(w.time || ''),
      String(w.name || ''),
      String(w.rank_type || ''),
      String(w.item_type || '')
    ].join('|');
  }

  function makeSafeWishId(w, index) {
    if (w && w.id !== undefined && w.id !== null && String(w.id).trim() !== '') {
      return String(w.id).trim();
    }
    return 'local_' + getWishDedupKey(w).replace(/[^a-zA-Z0-9_-]/g, '_') + '_' + String(index || 0);
  }

  function mergeWishListsByKey(primaryList, secondaryList) {
    const a = Array.isArray(primaryList) ? primaryList : [];
    const b = Array.isArray(secondaryList) ? secondaryList : [];
    if (a.length === 0) return b.slice();
    if (b.length === 0) return a.slice();
    const map = new Map();
    for (let i = 0; i < b.length; i++) {
      const w = b[i];
      const key = getWishDedupKey(w);
      if (key) map.set(key, w);
    }
    for (let i = 0; i < a.length; i++) {
      const w = a[i];
      const key = getWishDedupKey(w);
      if (key) map.set(key, w);
    }
    return Array.from(map.values());
  }

  function readLocalStorageWishes(storageKey) {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function notifyWishStorageIssue(msg) {
    try {
      if (typeof window !== 'undefined') {
        if (typeof window.showDriveToast === 'function') {
          window.showDriveToast(msg, 'warning');
          return;
        }
        if (typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
          window.dispatchEvent(new CustomEvent('spirifly:wish-storage-warning', { detail: { message: msg } }));
        }
      }
      if (typeof document !== 'undefined' && document.body) {
        let toast = document.getElementById('spiriflyGlobalToast');
        if (!toast) {
          toast = document.createElement('div');
          toast.id = 'spiriflyGlobalToast';
          toast.setAttribute('role', 'status');
          toast.setAttribute('aria-live', 'polite');
          document.body.appendChild(toast);
        }
        toast.textContent = String(msg || '');
        toast.className = 'spirifly-global-toast visible toast-warning';
        clearTimeout(notifyWishStorageIssue._timer);
        notifyWishStorageIssue._timer = setTimeout(function () {
          toast.classList.remove('visible');
        }, 5200);
      }
    } catch (_) {}
  }

  function openIndexedDB() {
    return new Promise(function (resolve) {
      const idb = (typeof window !== 'undefined' && window.indexedDB) || (typeof indexedDB !== 'undefined' ? indexedDB : null);
      if (!idb) {
        return resolve(null); // Fallback a localStorage
      }
      const req = idb.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = function (e) {
        const db = e.target.result;
        const tx = e.target.transaction;
        const createV2Store = function (rowsToMigrate) {
          if (db.objectStoreNames.contains(STORE_NAME)) {
            db.deleteObjectStore(STORE_NAME);
          }
          const newStore = db.createObjectStore(STORE_NAME, { keyPath: ['uid', 'id'] });
          newStore.createIndex('uid', 'uid', { unique: false });
          newStore.createIndex('gacha_type', 'gacha_type', { unique: false });
          newStore.createIndex('time', 'time', { unique: false });
          if (Array.isArray(rowsToMigrate) && rowsToMigrate.length > 0) {
            for (let i = 0; i < rowsToMigrate.length; i++) {
              const row = rowsToMigrate[i];
              if (!row || typeof row !== 'object') continue;
              const safeUid = String(row.uid || 'default');
              const safeId = makeSafeWishId(row, i);
              try {
                newStore.put(Object.assign({}, row, { uid: safeUid, id: safeId }));
              } catch (_) {}
            }
          }
        };

        if (!db.objectStoreNames.contains(STORE_NAME)) {
          createV2Store([]);
          return;
        }

        const existingStore = tx.objectStore(STORE_NAME);
        const keyPath = existingStore.keyPath;
        const isComposite = Array.isArray(keyPath) && keyPath.length === 2 && keyPath[0] === 'uid' && keyPath[1] === 'id';
        if (isComposite) return;

        // Migración segura desde v1 (keyPath: 'id' global) a v2 (keyPath: ['uid', 'id'] aislado por cuenta)
        const getAllReq = existingStore.getAll();
        getAllReq.onsuccess = function () {
          createV2Store(getAllReq.result || []);
        };
        getAllReq.onerror = function () {
          createV2Store([]);
        };
      };
      req.onsuccess = function (e) {
        resolve(e.target.result);
      };
      req.onerror = function (e) {
        console.warn('No se pudo abrir IndexedDB, usando fallback localStorage:', e.target.error);
        resolve(null);
      };
    });
  }

  /**
   * Guarda una lista de deseos para un UID específico.
   * Prioriza IndexedDB como fuente de verdad para historiales grandes y notifica en UI ante cuota llena.
   */
  async function saveWishesToStorage(uid, wishes) {
    const safeUid = String(uid || 'default');
    registerAccountUid(safeUid);

    const storageKey = 'teyvat_wishes_' + safeUid;
    let lsQuotaExceeded = false;
    try {
      localStorage.removeItem('teyvat_wishes_cleared_' + safeUid);
      localStorage.setItem(ACTIVE_UID_KEY, safeUid);
    } catch (_) {}

    // Intentar respaldo rápido en localStorage (puede exceder cuota en historiales muy grandes)
    try {
      localStorage.setItem(storageKey, JSON.stringify(wishes));
      localStorage.removeItem('teyvat_wishes_idb_only_' + safeUid);
      localStorage.setItem('teyvat_wishes_updated_at_' + safeUid, String(Date.now()));
    } catch (err) {
      lsQuotaExceeded = Boolean(
        err && (err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED' || err.code === 22 || err.code === 1014)
      );
      console.warn('Advertencia al escribir fallback en localStorage:', err);
      try { localStorage.setItem('teyvat_wishes_idb_only_' + safeUid, 'true'); } catch (_) {}
      try { localStorage.removeItem(storageKey); } catch (_) {}
    }

    const db = await openIndexedDB();
    if (db) {
      try {
        await new Promise(function (resolve, reject) {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          const store = tx.objectStore(STORE_NAME);
          // Replace this UID in one transaction, including deletions from a remote restore.
          const existing = store.index('uid').openCursor(safeUid);
          existing.onsuccess = function () {
            const cursor = existing.result;
            if (cursor) { cursor.delete(); cursor.continue(); return; }
            for (let i = 0; i < wishes.length; i++) {
              const w = Object.assign({}, wishes[i], { uid: safeUid, id: makeSafeWishId(wishes[i], i) });
              store.put(w);
            }
          };
          tx.oncomplete = function () { resolve(true); };
          tx.onerror = function (err) { reject(err); };
        });
        if (lsQuotaExceeded) {
          notifyWishStorageIssue('Tu historial de deseos es grande: se guardó completo en IndexedDB (el respaldo rápido localStorage alcanzó su límite).');
        }
        return true;
      } catch (err) {
        if (lsQuotaExceeded) {
          notifyWishStorageIssue('No se pudo guardar el historial de deseos: almacenamiento del navegador lleno. Exporta un respaldo JSON.');
        }
        throw err;
      }
    } else {
      if (lsQuotaExceeded) {
        notifyWishStorageIssue('No se pudo guardar el historial de deseos: localStorage lleno e IndexedDB no disponible. Exporta un respaldo JSON.');
        return false;
      }
      return true;
    }
  }

  /**
   * Carga los deseos almacenados para un UID.
   * Combina IndexedDB y localStorage (unión sin duplicados por id) para evitar
   * tanto truncamiento por cuota de localStorage como pérdidas por índices incompletos.
   */
  async function loadWishesFromStorage(uid) {
    const safeUid = String(uid || getActiveAccountUid() || 'default');
    const storageKey = 'teyvat_wishes_' + safeUid;
    if (localStorage.getItem('teyvat_wishes_cleared_' + safeUid) === 'true') return [];
    const idbOnly = localStorage.getItem('teyvat_wishes_idb_only_' + safeUid) === 'true';
    const lsList = idbOnly ? null : readLocalStorageWishes(storageKey);
    const db = await openIndexedDB();

    if (db) {
      return new Promise(function (resolve) {
        try {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const store = tx.objectStore(STORE_NAME);
          const index = store.index('uid');
          const req = index.getAll(safeUid);
          req.onsuccess = function (e) {
            const items = e.target.result || [];
            if (items.length > 0 && Array.isArray(lsList) && lsList.length > 0) {
              const merged = mergeWishListsByKey(items, lsList);
              if (merged.length > items.length) {
                // Reparar IndexedDB en segundo plano si faltaban deseos que seguían en localStorage
                saveWishesToStorage(safeUid, merged).catch(function () {});
              }
              return resolve(sortWishesAscending(merged));
            }
            if (items.length > 0) {
              return resolve(sortWishesAscending(items));
            }
            if (Array.isArray(lsList) && lsList.length > 0) {
              // Re-poblar IndexedDB en segundo plano
              saveWishesToStorage(safeUid, lsList).catch(function () {});
              return resolve(sortWishesAscending(lsList));
            }
            resolve([]);
          };
          req.onerror = function () {
            resolve(Array.isArray(lsList) ? sortWishesAscending(lsList) : []);
          };
        } catch (err) {
          resolve(Array.isArray(lsList) ? sortWishesAscending(lsList) : []);
        }
      });
    } else {
      return Array.isArray(lsList) ? sortWishesAscending(lsList) : [];
    }
  }

  /**
   * Lee de forma asíncrona el historial completo (IndexedDB prioritario) para múltiples UIDs.
   * Pensado para Drive Sync y respaldos sin truncar historiales grandes.
   */
  async function readAllWishesFromStorageAsync(uids) {
    const list = Array.isArray(uids) ? uids : getStoredAccounts();
    const out = {};
    for (let i = 0; i < list.length; i++) {
      const wUid = String(list[i] || '').trim();
      if (!wUid) continue;
      out[wUid] = await loadWishesFromStorage(wUid);
    }
    return out;
  }

  function registerAccountUid(uid) {
    if (!uid) return;
    try {
      const accounts = getStoredAccounts();
      if (!accounts.includes(uid)) {
        accounts.push(uid);
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      }
    } catch (e) {}
  }

  function getStoredAccounts() {
    try {
      return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  function getActiveAccountUid() {
    return localStorage.getItem(ACTIVE_UID_KEY) || 'default';
  }

  function setActiveAccountUid(uid) {
    if (uid) localStorage.setItem(ACTIVE_UID_KEY, uid);
  }

  function detectServerFromUid(uid) {
    const s = String(uid || '').trim();
    if (!s) return 'Global';
    if (/^18\d{8}$/.test(s)) return 'Asia';
    const first = s.charAt(0);
    if (first === '6') return 'América';
    if (first === '7') return 'Europa';
    if (first === '8') return 'Asia';
    if (first === '9') return 'TW/HK/MO';
    if (first === '1' || first === '2') return 'China (Celestia)';
    if (first === '5') return 'China (Irminsul)';
    return 'Global';
  }

  const PROFILES_KEY = 'teyvat_profiles_meta_v1';

  function getStoredProfiles() {
    let profiles = [];
    try {
      profiles = JSON.parse(localStorage.getItem(PROFILES_KEY) || '[]');
    } catch (e) {
      profiles = [];
    }

    const accounts = getStoredAccounts();
    let updated = false;

    accounts.forEach(function (uid) {
      if (!profiles.some(function (p) { return p.uid === uid; })) {
        profiles.push({
          uid: uid,
          name: 'UID: ' + uid,
          server: detectServerFromUid(uid),
          createdAt: new Date().toISOString()
        });
        updated = true;
      }
    });

    if (profiles.length === 0) {
      profiles.push({
        uid: 'default',
        name: 'UID: default',
        server: 'América',
        createdAt: new Date().toISOString()
      });
      updated = true;
    }

    // Normalizar nombres existentes para que siempre reflejen el UID
    profiles.forEach(function (p) {
      if (!p.name || !p.name.startsWith('UID:')) {
        p.name = 'UID: ' + p.uid;
        p.server = detectServerFromUid(p.uid);
        updated = true;
      }
    });

    if (updated) {
      try {
        localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
      } catch (e) {}
    }

    return profiles;
  }

  function saveProfile(profile) {
    if (!profile || !profile.uid) return getStoredProfiles();
    const cleanUid = String(profile.uid).trim();
    const profiles = getStoredProfiles();
    const server = profile.server || detectServerFromUid(cleanUid);

    const normProfile = {
      uid: cleanUid,
      name: 'UID: ' + cleanUid,
      server: server,
      createdAt: profile.createdAt || new Date().toISOString()
    };

    const idx = profiles.findIndex(function (p) { return p.uid === cleanUid; });
    if (idx >= 0) {
      profiles[idx] = Object.assign({}, profiles[idx], normProfile);
    } else {
      profiles.push(normProfile);
    }
    registerAccountUid(cleanUid);
    try {
      localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    } catch (e) {}
    return profiles;
  }

  async function renameProfileUid(oldUid, newUid) {
    if (!oldUid || !newUid || oldUid === newUid) return getStoredProfiles();
    const cleanNew = String(newUid).trim();
    const cleanOld = String(oldUid).trim();

    // 1. Cargar deseos del UID anterior
    const wishes = await loadWishesFromStorage(cleanOld);
    const updatedWishes = wishes.map(function (w) {
      return Object.assign({}, w, { uid: cleanNew });
    });

    // 2. Guardar bajo el nuevo UID
    await saveWishesToStorage(cleanNew, updatedWishes);

    // 3. Registrar el nuevo perfil con detección de servidor
    saveProfile({
      uid: cleanNew,
      name: 'UID: ' + cleanNew,
      server: detectServerFromUid(cleanNew),
      createdAt: new Date().toISOString()
    });

    // 4. Eliminar el UID antiguo
    await deleteProfile(cleanOld);

    // 5. Dejar activo el nuevo UID
    setActiveAccountUid(cleanNew);

    return cleanNew;
  }

  async function deleteProfile(uid) {
    if (!uid) return getStoredProfiles();
    let profiles = getStoredProfiles();
    profiles = profiles.filter(function (p) { return p.uid !== uid; });
    try {
      localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    } catch (e) {}

    let accounts = getStoredAccounts().filter(function (a) { return a !== uid; });
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (e) {}

    // Eliminar de IndexedDB esperando tx.oncomplete
    const db = await openIndexedDB();
    if (db) {
      await new Promise(function (resolve) {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          const store = tx.objectStore(STORE_NAME);
          const index = store.index('uid');
          const req = index.getAllKeys(uid);
          req.onsuccess = function (e) {
            const keys = e.target.result || [];
            for (let i = 0; i < keys.length; i++) {
              store.delete(keys[i]);
            }
          };
          tx.oncomplete = function () { resolve(true); };
          tx.onerror = function () { resolve(false); };
        } catch (e) {
          resolve(false);
        }
      });
    }

    localStorage.removeItem('teyvat_wishes_' + uid);

    if (getActiveAccountUid() === uid) {
      const nextUid = profiles.length > 0 ? profiles[0].uid : 'default';
      setActiveAccountUid(nextUid);
    }

    return profiles;
  }

  function clearWishesForUid(uid) {
    return clearWishesForTesting(uid);
  }

  async function clearWishesForTesting(uid) {
    const cleanUid = String(uid || getActiveAccountUid());
    const db = await openIndexedDB();
    if (db) {
      await new Promise(function (resolve) {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          const store = tx.objectStore(STORE_NAME);
          const index = store.index('uid');
          const req = index.getAllKeys(cleanUid);
          req.onsuccess = function (e) {
            const keys = e.target.result || [];
            for (let i = 0; i < keys.length; i++) {
              store.delete(keys[i]);
            }
          };
          tx.oncomplete = function () { resolve(true); };
          tx.onerror = function () { resolve(false); };
        } catch (e) {
          resolve(false);
        }
      });
    }
    localStorage.removeItem('teyvat_wishes_' + cleanUid);
    localStorage.setItem('teyvat_wishes_cleared_' + cleanUid, 'true');
    return true;
  }

  // =========================================================================
  // Resumen Anónimo por Banner (Opt-in Cloudflare D1)
  // =========================================================================
  const ANON_TIMESTAMP_RE = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;
  const ANON_WINDOW_GRACE_MS = 2 * 60 * 60 * 1000;
  const ANON_BATCH_LIMIT = 60;

  function normalizeServerKey(uid) {
    const s = String(uid || '').trim();
    if (!/^\d{8,10}$/.test(s)) return null;
    if (/^18\d{8}$/.test(s)) return 'asia';
    const first = s.charAt(0);
    if (first === '6') return 'america';
    if (first === '7') return 'europe';
    if (first === '8' || first === '9' || first === '1' || first === '2' || first === '3' || first === '5') {
      return 'asia';
    }
    return null;
  }

  function slugifyItemKey(name, itemId) {
    const raw = String(name || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '_')
      .replace(/__+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 64);
    if (raw) return raw;
    const cleanId = String(itemId || '').trim();
    if (/^\d+$/.test(cleanId)) return 'item_' + cleanId;
    return 'unknown_item';
  }

  function parseBannerTimeMs(ts) {
    if (typeof ts !== 'string' || !ANON_TIMESTAMP_RE.test(ts)) return NaN;
    const ms = Date.parse(ts.replace(' ', 'T') + 'Z');
    return Number.isNaN(ms) ? NaN : ms;
  }

  function findBannerForWish(wish, catalog, serverKey) {
    if (!wish || !catalog || !catalog.games || !catalog.games.genshin) return null;
    const banners = catalog.games.genshin.banners || [];
    const gType = String(wish.gacha_type || '');
    if (gType === '100') {
      for (let i = 0; i < banners.length; i++) {
        if (banners[i].category === 'novice') return banners[i];
      }
      return null;
    }
    if (gType === '200') {
      for (let i = 0; i < banners.length; i++) {
        if (banners[i].category === 'standard') return banners[i];
      }
      return null;
    }

    const wishMs = parseBannerTimeMs(wish.time);
    if (Number.isNaN(wishMs)) return null;

    let bestGraceBanner = null;
    let bestGraceDist = Infinity;

    for (let i = 0; i < banners.length; i++) {
      const b = banners[i];
      if (!Array.isArray(b.gacha_types) || b.gacha_types.indexOf(gType) === -1) continue;
      const win = b.servers && b.servers[serverKey];
      if (!win) continue;
      const startMs = parseBannerTimeMs(win.start);
      const endMs = parseBannerTimeMs(win.end);
      if (Number.isNaN(startMs) || Number.isNaN(endMs)) continue;

      if (wishMs >= startMs && wishMs <= endMs) {
        return b;
      }

      if (wishMs >= startMs - ANON_WINDOW_GRACE_MS && wishMs <= endMs + ANON_WINDOW_GRACE_MS) {
        const dist = wishMs < startMs ? (startMs - wishMs) : (wishMs - endMs);
        if (dist < bestGraceDist) {
          bestGraceDist = dist;
          bestGraceBanner = b;
        }
      }
    }
    return bestGraceBanner;
  }

  async function computeContributorHash(gameId, uid) {
    const cleanUid = String(uid || '').trim();
    if (!/^\d{8,10}$/.test(cleanUid)) return null;
    const cryptoObj = (typeof crypto !== 'undefined' && crypto && crypto.subtle) ? crypto : null;
    if (!cryptoObj || typeof TextEncoder === 'undefined') return null;
    const input = 'spirifly:v1:' + String(gameId || 'genshin') + ':' + cleanUid;
    const bytes = new TextEncoder().encode(input);
    const digest = await cryptoObj.subtle.digest('SHA-256', bytes);
    const view = new Uint8Array(digest);
    let hex = '';
    for (let i = 0; i < view.length; i++) {
      hex += view[i].toString(16).padStart(2, '0');
    }
    return hex;
  }

  function buildAnonymousBannerSummaries(allWishes, catalog, uid, gameId) {
    const gId = gameId || 'genshin';
    const server = normalizeServerKey(uid);
    if (!server || !catalog || !Array.isArray(allWishes) || allWishes.length === 0) return null;

    const realWishes = allWishes.filter(function (w) {
      if (!w) return false;
      const wid = String(w.id || '').toLowerCase();
      if (wid.indexOf('seed_') === 0 || wid.indexOf('manual_') === 0 || wid.indexOf('man_') === 0) return false;
      return true;
    });
    if (realWishes.length === 0) return null;

    const itemIdLookup = new Map();
    for (let i = 0; i < realWishes.length; i++) {
      const rw = realWishes[i];
      if (rw.id && rw.item_id) {
        itemIdLookup.set(String(rw.id), String(rw.item_id));
      }
    }

    const full = processFullHistory(realWishes);
    const buckets = new Map();
    const corruptIds = new Set();
    const poolKeys = ['character', 'weapon', 'chronicled', 'standard'];

    for (let p = 0; p < poolKeys.length; p++) {
      const pool = full[poolKeys[p]];
      if (!pool || !Array.isArray(pool.processedList)) continue;
      const ascList = [...pool.processedList].reverse();
      for (let i = 0; i < ascList.length; i++) {
        const w = ascList[i];
        const banner = findBannerForWish(w, catalog, server);
        if (!banner) continue;
        const bid = banner.banner_id;
        if (corruptIds.has(bid)) continue;

        let bucket = buckets.get(bid);
        if (!bucket) {
          bucket = {
            banner_id: bid,
            category: banner.category,
            total_pulls: 0,
            five_star_count: 0,
            four_star_count: 0,
            pity_5_sum: 0,
            won_5050: 0,
            lost_5050: 0,
            guaranteed_5: 0,
            capturing_radiance: 0,
            won_7525: 0,
            lost_7525: 0,
            pity_5_hist: {},
            items_5: {},
            items_4: {},
            first_pull_time: null,
            last_pull_time: null
          };
          buckets.set(bid, bucket);
        }

        bucket.total_pulls++;
        if (typeof w.time === 'string' && ANON_TIMESTAMP_RE.test(w.time)) {
          if (!bucket.first_pull_time || w.time < bucket.first_pull_time) bucket.first_pull_time = w.time;
          if (!bucket.last_pull_time || w.time > bucket.last_pull_time) bucket.last_pull_time = w.time;
        }

        const rank = String(w.rank_type || '3');
        const itemId = w.item_id || itemIdLookup.get(String(w.id)) || '';
        if (rank === '5') {
          const hardPity = banner.category === 'weapon' ? 80 : 90;
          const pityVal = Number(w.pity);
          if (!Number.isInteger(pityVal) || pityVal < 1 || pityVal > hardPity) {
            corruptIds.add(bid);
            buckets.delete(bid);
            continue;
          }
          bucket.five_star_count++;
          bucket.pity_5_sum += pityVal;
          const pKey = String(pityVal);
          bucket.pity_5_hist[pKey] = (bucket.pity_5_hist[pKey] || 0) + 1;
          const iKey5 = slugifyItemKey(w.name, itemId);
          bucket.items_5[iKey5] = (bucket.items_5[iKey5] || 0) + 1;

          if (banner.category === 'character' || banner.category === 'chronicled') {
            if (w.isGuaranteed === true) {
              bucket.guaranteed_5++;
            } else if (w.isWon5050 === true) {
              bucket.won_5050++;
              if (w.isCapturingRadiance === true) bucket.capturing_radiance++;
            } else if (w.isWon5050 === false) {
              bucket.lost_5050++;
            }
          } else if (banner.category === 'weapon') {
            if (w.isGuaranteed === true) {
              bucket.guaranteed_5++;
            } else if (w.isWon7525 === true) {
              bucket.won_7525++;
            } else if (w.isWon7525 === false) {
              bucket.lost_7525++;
            }
          }
        } else if (rank === '4') {
          bucket.four_star_count++;
          const iKey4 = slugifyItemKey(w.name, itemId);
          bucket.items_4[iKey4] = (bucket.items_4[iKey4] || 0) + 1;
        }
      }
    }

    const validSummaries = [];
    let totalPulls = 0;
    buckets.forEach(function (bucket) {
      if (bucket.total_pulls < 1) return;
      if (bucket.category === 'novice' && bucket.total_pulls > 20) return;
      totalPulls += bucket.total_pulls;
      validSummaries.push({
        banner_id: bucket.banner_id,
        total_pulls: bucket.total_pulls,
        five_star_count: bucket.five_star_count,
        four_star_count: bucket.four_star_count,
        pity_5_sum: bucket.pity_5_sum,
        won_5050: bucket.won_5050,
        lost_5050: bucket.lost_5050,
        guaranteed_5: bucket.guaranteed_5,
        capturing_radiance: bucket.capturing_radiance,
        won_7525: bucket.won_7525,
        lost_7525: bucket.lost_7525,
        pity_5_hist: bucket.pity_5_hist,
        items_5: bucket.items_5,
        items_4: bucket.items_4,
        first_pull_time: bucket.first_pull_time,
        last_pull_time: bucket.last_pull_time
      });
    });

    if (validSummaries.length === 0) return null;

    const batches = [];
    for (let i = 0; i < validSummaries.length; i += ANON_BATCH_LIMIT) {
      batches.push(validSummaries.slice(i, i + ANON_BATCH_LIMIT));
    }

    return {
      game_id: gId,
      server: server,
      batches: batches,
      totalBanners: validSummaries.length,
      totalPulls: totalPulls
    };
  }

  // =========================================================================
  // Calculadora Exacta de Probabilidad (DP) y Planificador de Protogemas
  // =========================================================================
  function clampInt(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Math.round(n)));
  }

  function extractMilestonesAndCurve(cumProb, requestedPulls, worstCase) {
    const targets = [
      ['p50', 0.50],
      ['p80', 0.80],
      ['p90', 0.90],
      ['p99', 0.99]
    ];
    const milestones = { p50: null, p80: null, p90: null, p99: null, p100: worstCase };
    for (let t = 0; t < targets.length; t++) {
      const key = targets[t][0];
      const threshold = targets[t][1];
      for (let s = 0; s < cumProb.length; s++) {
        if (cumProb[s] >= threshold - 1e-12) {
          milestones[key] = s;
          break;
        }
      }
    }

    const maxPlot = Math.min(cumProb.length - 1, Math.max(requestedPulls, milestones.p99 || worstCase, 10));
    const stride = Math.max(1, Math.ceil(maxPlot / 40));
    const curve = [];
    for (let s = 0; s <= maxPlot; s += stride) {
      curve.push({ pulls: s, prob: Math.min(1, Math.max(0, cumProb[s])) });
    }
    if (curve.length === 0 || curve[curve.length - 1].pulls !== maxPlot) {
      curve.push({ pulls: maxPlot, prob: Math.min(1, Math.max(0, cumProb[maxPlot])) });
    }
    return { milestones: milestones, curve: curve };
  }

  /**
   * Programación dinámica exacta para banner de Personaje (C0..C6)
   * incluyendo Soft Pity (74), Hard Pity (90) y contador Capturing Radiance (0..3).
   */
  function calculateExactCharacterProbability(opts) {
    const o = opts || {};
    const currentPity = clampInt(o.currentPity, 0, 89, 0);
    const isGuaranteed = o.isGuaranteed ? 1 : 0;
    const radianceCounter = clampInt(o.radianceCounter, 0, 3, 1);
    const pulls = clampInt(o.pulls, 0, 1260, 90);
    const targetCopies = clampInt(o.targetCopies, 1, 7, 1);

    const maxPity = 90;
    const maxStep = Math.max(pulls, targetCopies * 180);
    const cStride = 4; // counter 0..3
    const gStride = 2 * cStride; // guaranteed 0..1
    const pStride = maxPity * gStride;
    const totalStates = (targetCopies + 1) * pStride;

    let dp = new Float64Array(totalStates);
    let next = new Float64Array(totalStates);

    const initIdx = currentPity * gStride + isGuaranteed * cStride + radianceCounter;
    dp[initIdx] = 1.0;

    // Precomputar probabilidades puntuales de 5★ para pity 1..90
    const p5Table = new Float64Array(maxPity);
    for (let p = 0; p < maxPity; p++) {
      p5Table[p] = calculateProbAtPity(p + 1, PITY_CONFIG.character);
    }

    const cumProb = new Float64Array(maxStep + 1);
    cumProb[0] = 0.0;
    let distAtPulls = new Array(targetCopies + 1).fill(0);
    if (pulls === 0) distAtPulls[0] = 1.0;

    let probAtPulls = 0.0;
    let doneMass = 0.0;

    // Transición al obtener 5★: [probWin, nextCounterWin, probLose, nextCounterLose]
    const winProbByCounter = [0.50, 0.50, 0.55, 1.0];
    const winNextC = [0, 0, 1, 1];
    const loseNextC = [1, 2, 3, 1];

    for (let step = 1; step <= maxStep; step++) {
      next.fill(0);
      let newDone = doneMass;

      for (let copies = 0; copies < targetCopies; copies++) {
        const cBase = copies * pStride;
        const winBase = (copies + 1) * pStride;
        const isFinalCopy = (copies + 1) === targetCopies;

        for (let pity = 0; pity < maxPity; pity++) {
          const p5 = p5Table[pity];
          const pMiss = 1.0 - p5;
          const pBase = cBase + pity * gStride;
          const missPityBase = pity + 1 < maxPity ? cBase + (pity + 1) * gStride : -1;

          for (let g = 0; g <= 1; g++) {
            const gOff = g * cStride;
            for (let c = 0; c < 4; c++) {
              const idx = pBase + gOff + c;
              const prob = dp[idx];
              if (prob === 0) continue;

              // No sale 5★
              if (pMiss > 0 && missPityBase !== -1) {
                next[missPityBase + gOff + c] += prob * pMiss;
              }

              // Sale 5★
              const hitProb = prob * p5;
              if (g === 1) {
                if (isFinalCopy) {
                  newDone += hitProb;
                } else {
                  next[winBase + c] += hitProb; // pity=0, g=0, counter igual
                }
              } else {
                const pw = winProbByCounter[c];
                const winHit = hitProb * pw;
                if (isFinalCopy) {
                  newDone += winHit;
                } else {
                  next[winBase + winNextC[c]] += winHit; // pity=0, g=0, nextC
                }
                if (pw < 1.0) {
                  next[cBase + cStride + loseNextC[c]] += hitProb * (1.0 - pw); // pity=0, g=1, nextC
                }
              }
            }
          }
        }
      }

      doneMass = Math.min(1.0, newDone);
      cumProb[step] = doneMass;

      const tmp = dp;
      dp = next;
      next = tmp;

      if (step === pulls) {
        probAtPulls = doneMass;
        distAtPulls = new Array(targetCopies + 1).fill(0);
        distAtPulls[targetCopies] = doneMass;
        for (let copies = 0; copies < targetCopies; copies++) {
          let sumC = 0;
          const start = copies * pStride;
          const end = start + pStride;
          for (let i = start; i < end; i++) sumC += dp[i];
          distAtPulls[copies] = sumC;
        }
      }

      if (doneMass >= 1.0 - 1e-12 && step >= pulls) {
        for (let k = step + 1; k <= maxStep; k++) cumProb[k] = 1.0;
        break;
      }
    }

    // Peor caso exacto desde el estado inicial
    let worstCase = 0;
    let simG = isGuaranteed;
    let simC = radianceCounter;
    let simPity = currentPity;
    for (let k = 0; k < targetCopies; k++) {
      if (simG === 1) {
        worstCase += (90 - simPity);
        simG = 0;
      } else if (simC === 3) {
        worstCase += (90 - simPity);
        simC = 1;
      } else {
        worstCase += (90 - simPity) + 90;
        simC = Math.min(3, simC + 1);
      }
      simPity = 0;
    }

    const mc = extractMilestonesAndCurve(cumProb, pulls, worstCase);
    return {
      probability: probAtPulls,
      milestones: mc.milestones,
      distribution: distAtPulls,
      curve: mc.curve
    };
  }

  // =========================================================================
  // Sincronización Real de Banners por Servidor y Senda Divina Vigente
  // =========================================================================
  const SERVER_UTC_OFFSETS = {
    america: -5,
    europe: 1,
    asia: 8
  };

  function normalizeServerChoice(serverOrUid) {
    const raw = String(serverOrUid || '').trim();
    if (!raw) return null;
    if (/^\d{8,10}$/.test(raw)) {
      return normalizeServerKey(raw);
    }
    const clean = raw
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9_]+/g, '_')
      .replace(/^_+|_+$/g, '');
    if (clean === 'america' || clean === 'na' || clean === 'us' || clean === 'os_usa') return 'america';
    if (clean === 'europe' || clean === 'europa' || clean === 'eu' || clean === 'os_euro') return 'europe';
    if (
      clean === 'asia' || clean === 'tw_hk_mo' || clean === 'tw' || clean === 'hk' ||
      clean === 'mo' || clean === 'sar' || clean === 'os_asia' || clean === 'os_cht'
    ) {
      return 'asia';
    }
    return null;
  }

  function serverTimestampToUtcMs(ts, utcOffsetHours) {
    const rawMs = parseBannerTimeMs(ts);
    if (Number.isNaN(rawMs)) return NaN;
    const off = Number(utcOffsetHours);
    if (!Number.isFinite(off)) return NaN;
    return rawMs - off * 3600000;
  }

  function formatServerTimestamp(utcMs, serverKey) {
    const server = normalizeServerChoice(serverKey) || 'america';
    const offset = SERVER_UTC_OFFSETS[server];
    const baseMs = Number.isFinite(Number(utcMs)) ? Number(utcMs) : Date.now();
    const d = new Date(baseMs + offset * 3600000);
    const pad = function (n) { return String(n).padStart(2, '0'); };
    return (
      d.getUTCFullYear() + '-' +
      pad(d.getUTCMonth() + 1) + '-' +
      pad(d.getUTCDate()) + ' ' +
      pad(d.getUTCHours()) + ':' +
      pad(d.getUTCMinutes()) + ':' +
      pad(d.getUTCSeconds())
    );
  }

  function decomposeRemainingMs(ms) {
    const safeMs = Math.max(0, Number(ms) || 0);
    const totalMinutes = Math.floor(safeMs / 60000);
    const days = Math.floor(totalMinutes / 1440);
    const hours = Math.floor((totalMinutes % 1440) / 60);
    const minutes = totalMinutes % 60;
    const totalHours = Math.floor(safeMs / 3600000);
    return {
      days: days,
      hours: hours,
      minutes: minutes,
      totalHours: totalHours
    };
  }

  function compareVersionStrings(a, b) {
    const pa = String(a || '0').split('.').map(function (n) { return parseInt(n, 10) || 0; });
    const pb = String(b || '0').split('.').map(function (n) { return parseInt(n, 10) || 0; });
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const va = pa[i] || 0;
      const vb = pb[i] || 0;
      if (va !== vb) return va - vb;
    }
    return 0;
  }

  function resolveBannerCatalogGameId(gameId) {
    if (typeof globalThis !== 'undefined' && globalThis.SpiriflyCore && typeof globalThis.SpiriflyCore.normalizeGameId === 'function') {
      return globalThis.SpiriflyCore.normalizeGameId(gameId);
    }
    const clean = String(gameId || 'genshin').trim().toLowerCase().replace(/[\s\-]+/g, '_');
    return clean || 'genshin';
  }

  /**
   * Fusiona los banners vigentes oficiales de HoYoverse (/api/banners/active)
   * sobre el archivo histórico local banners_catalog.json sin perder historia.
   */
  function mergeLiveBannersIntoCatalog(baseCatalog, livePayload, gameId) {
    const gId = resolveBannerCatalogGameId(gameId);
    if (!baseCatalog || !baseCatalog.games || !baseCatalog.games[gId]) return baseCatalog;
    if (!livePayload || !Array.isArray(livePayload.banners) || livePayload.banners.length === 0) {
      return baseCatalog;
    }

    const gs = baseCatalog.games[gId];
    const baseBanners = Array.isArray(gs.banners) ? gs.banners : [];
    const mergedBanners = baseBanners.map(function (b) {
      const clonedServers = {};
      if (b.servers) {
        Object.keys(b.servers).forEach(function (srv) {
          clonedServers[srv] = Object.assign({}, b.servers[srv]);
        });
      }
      return Object.assign({}, b, { servers: clonedServers });
    });

    const idxById = new Map();
    let maxOrder = 0;
    for (let i = 0; i < mergedBanners.length; i++) {
      const b = mergedBanners[i];
      idxById.set(b.banner_id, i);
      if (Number(b.order_index) > maxOrder) maxOrder = Number(b.order_index);
    }

    let latestVer = gs.latest_version || '1.0';
    for (let i = 0; i < livePayload.banners.length; i++) {
      const lb = livePayload.banners[i];
      if (!lb || !lb.banner_id || !lb.category || !lb.servers) continue;
      if (!lb.servers.america || !lb.servers.europe || !lb.servers.asia) continue;

      if (idxById.has(lb.banner_id)) {
        const cur = mergedBanners[idxById.get(lb.banner_id)];
        ['america', 'europe', 'asia'].forEach(function (srv) {
          if (cur.servers[srv] && lb.servers[srv] && lb.servers[srv].end) {
            cur.servers[srv].end = lb.servers[srv].end;
          } else if (!cur.servers[srv] && lb.servers[srv]) {
            cur.servers[srv] = Object.assign({}, lb.servers[srv]);
          }
        });
        if (Array.isArray(lb.featured_5star) && lb.featured_5star.length > 0) {
          cur.featured_5star = lb.featured_5star.slice();
        }
        if (Array.isArray(lb.featured_4star) && lb.featured_4star.length > 0) {
          cur.featured_4star = lb.featured_4star.slice();
        }
      } else {
        maxOrder += 1;
        mergedBanners.push(Object.assign({}, lb, { order_index: maxOrder }));
        idxById.set(lb.banner_id, mergedBanners.length - 1);
      }

      if (lb.version && compareVersionStrings(lb.version, latestVer) > 0) {
        latestVer = String(lb.version);
      }
    }

    const nextDisplayBanners = (Array.isArray(livePayload.display_banners) && livePayload.display_banners.length > 0)
      ? livePayload.display_banners.slice()
      : (Array.isArray(gs.display_banners) ? gs.display_banners.slice() : []);

    return Object.assign({}, baseCatalog, {
      live_synced_at: livePayload.fetched_at || null,
      live_source: livePayload.source || 'hoyoverse_official_ann_api',
      games: Object.assign({}, baseCatalog.games, {
        [gId]: Object.assign({}, gs, {
          latest_version: latestVer,
          display_banners: nextDisplayBanners,
          banners: mergedBanners
        })
      })
    });
  }

  /**
   * Devuelve los banners visuales activos (2 personaje + 1 arma + recopilatorio si hay)
   * para el servidor indicado y la hora actual, con su tiempo restante exacto.
   */
  function getActiveDisplayBannersForServer(catalog, serverKey, nowMs, gameId) {
    const gId = resolveBannerCatalogGameId(gameId);
    const now = Number.isFinite(Number(nowMs)) ? Number(nowMs) : Date.now();
    const server = normalizeServerChoice(serverKey) || 'america';
    const offset = SERVER_UTC_OFFSETS[server];
    const list = (catalog && catalog.games && catalog.games[gId] && Array.isArray(catalog.games[gId].display_banners))
      ? catalog.games[gId].display_banners
      : [];

    const active = [];
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (!b || !b.servers) continue;
      const win = b.servers[server] || b.servers.america;
      if (!win) continue;
      const winOffset = Number.isFinite(Number(win.utc_offset)) ? Number(win.utc_offset) : offset;
      const startUtc = serverTimestampToUtcMs(win.start, winOffset);
      const endUtc = serverTimestampToUtcMs(win.end, winOffset);
      if (Number.isNaN(startUtc) || Number.isNaN(endUtc)) continue;
      if (startUtc <= now && now <= endUtc) {
        const remainingMs = Math.max(0, endUtc - now);
        active.push(Object.assign({}, b, {
          server: server,
          utcOffset: winOffset,
          startServerTime: win.start,
          endServerTime: win.end,
          startUtcMs: startUtc,
          endUtcMs: endUtc,
          remainingMs: remainingMs,
          remainingParts: decomposeRemainingMs(remainingMs)
        }));
      }
    }

    const catRank = { character: 0, weapon: 1, chronicled: 2 };
    active.sort(function (a, b) {
      const ra = catRank[a.category] !== undefined ? catRank[a.category] : 9;
      const rb = catRank[b.category] !== undefined ? catRank[b.category] : 9;
      if (ra !== rb) return ra - rb;
      return (Number(a.ann_id) || 0) - (Number(b.ann_id) || 0);
    });

    return {
      server: server,
      utcOffset: offset,
      banners: active
    };
  }

  /**
   * Determina el banner activo EN VIVO para una categoría y servidor usando
   * Date.now() (o nowMs) y las ventanas exactas start/end de banners_catalog.json.
   * Nunca confía en el booleano estático is_active del archivo JSON.
   */
  function getActiveBannerForServer(catalog, category, serverKey, nowMs, gameId) {
    const gId = resolveBannerCatalogGameId(gameId);
    const now = Number.isFinite(Number(nowMs)) ? Number(nowMs) : Date.now();
    const server = normalizeServerChoice(serverKey) || 'america';
    const offset = SERVER_UTC_OFFSETS[server];
    const allBanners = (catalog && catalog.games && catalog.games[gId] && Array.isArray(catalog.games[gId].banners))
      ? catalog.games[gId].banners
      : [];
    const catBanners = allBanners.filter(function (b) { return b && b.category === category; });

    if (catBanners.length === 0) {
      return {
        status: 'unavailable',
        server: server,
        utcOffset: offset,
        banner: null,
        bannerId: null,
        remainingMs: 0,
        remainingParts: null
      };
    }

    let active = null;
    let activeWin = null;
    let activeStartUtc = NaN;
    let activeEndUtc = NaN;

    let nextBanner = null;
    let nextStartUtc = Infinity;

    let latestBanner = null;
    let latestEndUtc = -Infinity;
    let latestEndServerTime = null;

    for (let i = 0; i < catBanners.length; i++) {
      const b = catBanners[i];
      const win = b.servers && (b.servers[server] || b.servers.america);
      if (!win) continue;
      const winOffset = Number.isFinite(Number(win.utc_offset)) ? Number(win.utc_offset) : offset;
      const startUtc = serverTimestampToUtcMs(win.start, winOffset);
      const endUtc = serverTimestampToUtcMs(win.end, winOffset);
      if (Number.isNaN(startUtc) || Number.isNaN(endUtc)) continue;

      if (startUtc <= now && now <= endUtc) {
        active = b;
        activeWin = { utc_offset: winOffset, start: win.start, end: win.end };
        activeStartUtc = startUtc;
        activeEndUtc = endUtc;
        break;
      }
      if (startUtc > now && startUtc < nextStartUtc) {
        nextStartUtc = startUtc;
        nextBanner = b;
      }
      if (endUtc > latestEndUtc) {
        latestEndUtc = endUtc;
        latestBanner = b;
        latestEndServerTime = win.end;
      }
    }

    if (active && activeWin) {
      const remainingMs = Math.max(0, activeEndUtc - now);
      return {
        status: 'active',
        server: server,
        utcOffset: activeWin.utc_offset,
        banner: active,
        bannerId: active.banner_id,
        version: active.version,
        phase: active.phase,
        shortName: active.short_name,
        name: active.name,
        featured5Star: Array.isArray(active.featured_5star) ? active.featured_5star : [],
        startServerTime: activeWin.start,
        endServerTime: activeWin.end,
        startUtcMs: activeStartUtc,
        endUtcMs: activeEndUtc,
        remainingMs: remainingMs,
        remainingParts: decomposeRemainingMs(remainingMs)
      };
    }

    if (nextBanner) {
      return {
        status: 'between_banners',
        server: server,
        utcOffset: offset,
        banner: null,
        bannerId: null,
        nextBanner: nextBanner,
        nextStartUtcMs: nextStartUtc,
        remainingMs: 0,
        remainingParts: null
      };
    }

    if (latestBanner && now > latestEndUtc) {
      return {
        status: 'catalog_outdated',
        server: server,
        utcOffset: offset,
        banner: null,
        bannerId: null,
        latestBanner: latestBanner,
        lastEndUtcMs: latestEndUtc,
        lastEndServerTime: latestEndServerTime,
        remainingMs: 0,
        remainingParts: null
      };
    }

    return {
      status: 'unavailable',
      server: server,
      utcOffset: offset,
      banner: null,
      bannerId: null,
      remainingMs: 0,
      remainingParts: null
    };
  }

  /**
   * Evalúa el estado REAL del banner de armas sincronizado con el servidor y hora actual:
   * - isFeaturedGuaranteed (75/25): SÍ se hereda entre banners.
   * - fatePoints (Senda Divina 0/1): SOLO vale durante el banner activo y se reinicia a 0
   *   automáticamente al cambiar o terminar el banner en el servidor de la cuenta.
   */
  function evaluateWeaponBannerState(weaponWishes, catalog, opts) {
    const o = opts || {};
    const activeInfo = getActiveBannerForServer(catalog, 'weapon', o.serverKey, o.nowMs);
    const wishesList = Array.isArray(weaponWishes) ? weaponWishes : [];
    const base = processBannerPity(wishesList, 'weapon');
    const isFeaturedGuaranteed = Boolean(base.stats && base.stats.isGuaranteed);
    const currentPity5 = Number((base.stats && base.stats.currentPity5) || 0);

    if (activeInfo.status !== 'active') {
      return {
        server: activeInfo.server,
        utcOffset: activeInfo.utcOffset,
        activeBannerInfo: activeInfo,
        hasActiveBanner: false,
        currentPity5: currentPity5,
        isFeaturedGuaranteed: isFeaturedGuaranteed,
        fatePoints: 0,
        inferredFatePoints: 0,
        fateSource: 'expired',
        activeBannerFiveStarCount: 0,
        lastActive5IsAmbiguousFeatured: false,
        expiresAtUtcMs: null,
        expiresAtServerTime: null,
        remainingMs: 0,
        remainingParts: null
      };
    }

    const sortedAsc = sortWishesAscending(wishesList);
    const active5Stars = [];
    let lastActive5UtcMs = null;

    for (let i = 0; i < sortedAsc.length; i++) {
      const w = sortedAsc[i];
      if (!w || String(w.rank_type || '3') !== '5') continue;
      const mapped = findBannerForWish(w, catalog, activeInfo.server);
      const wishUtcMs = serverTimestampToUtcMs(w.time, activeInfo.utcOffset);
      const inWindow = !Number.isNaN(wishUtcMs) && wishUtcMs >= activeInfo.startUtcMs && wishUtcMs <= activeInfo.endUtcMs;
      if ((mapped && mapped.banner_id === activeInfo.bannerId) || inWindow) {
        active5Stars.push(w);
        if (!Number.isNaN(wishUtcMs)) lastActive5UtcMs = wishUtcMs;
      }
    }

    let fp = 0;
    let lastAmbiguous = false;
    for (let i = 0; i < active5Stars.length; i++) {
      const w = active5Stars[i];
      const lostStandard = isStandard5StarWeapon(w.name) || w.manualCondition === 'lost';
      if (fp === 1) {
        fp = 0;
        lastAmbiguous = false;
      } else if (lostStandard) {
        fp = 1;
        lastAmbiguous = false;
      } else {
        fp = 0;
        lastAmbiguous = true;
      }
    }

    const inferredFatePoints = fp;
    let fatePoints = inferredFatePoints;
    let fateSource = inferredFatePoints === 1 ? 'history_current_banner' : 'none';

    const manual = o.manualFateState;
    if (manual && manual.bannerId === activeInfo.bannerId) {
      const savedAt = Number(manual.savedAtMs);
      const overrideStillFresh = !lastActive5UtcMs || (Number.isFinite(savedAt) && savedAt >= lastActive5UtcMs);
      if (overrideStillFresh) {
        fatePoints = clampInt(manual.fatePoints, 0, 1, inferredFatePoints);
        fateSource = 'manual_current_banner';
      }
    }

    return {
      server: activeInfo.server,
      utcOffset: activeInfo.utcOffset,
      activeBannerInfo: activeInfo,
      hasActiveBanner: true,
      currentPity5: currentPity5,
      isFeaturedGuaranteed: isFeaturedGuaranteed,
      fatePoints: fatePoints,
      inferredFatePoints: inferredFatePoints,
      fateSource: fateSource,
      activeBannerFiveStarCount: active5Stars.length,
      lastActive5IsAmbiguousFeatured: lastAmbiguous,
      expiresAtUtcMs: activeInfo.endUtcMs,
      expiresAtServerTime: activeInfo.endServerTime,
      remainingMs: activeInfo.remainingMs,
      remainingParts: activeInfo.remainingParts
    };
  }

  /**
   * Programación dinámica exacta para banner de Armas (R1..R5)
   * aplicando la regla estricta de Senda Divina (1 punto, solo válida durante el banner activo).
   */
  function calculateExactWeaponProbability(opts) {
    const o = opts || {};
    const currentPity = clampInt(o.currentPity, 0, 79, 0);
    const isFeaturedGuaranteed = o.isFeaturedGuaranteed ? 1 : 0;
    const rawFatePoints = clampInt(o.fatePoints, 0, 1, 0);
    const hasActiveBanner = o.hasActiveBanner !== false && o.targetBannerMode !== 'future';
    const pulls = clampInt(o.pulls, 0, 800, 80);
    const targetCopies = clampInt(o.targetCopies, 1, 5, 1);

    const fatePointResetWarning = !hasActiveBanner && rawFatePoints > 0;
    const effectiveFatePoints = hasActiveBanner ? rawFatePoints : 0;

    const maxPity = 80;
    const maxStep = Math.max(pulls, targetCopies * 160);
    const fpStride = 2; // fp 0..1
    const fgStride = 2 * fpStride; // fg 0..1
    const pStride = maxPity * fgStride;
    const totalStates = (targetCopies + 1) * pStride;

    let dp = new Float64Array(totalStates);
    let next = new Float64Array(totalStates);

    const initIdx = currentPity * fgStride + isFeaturedGuaranteed * fpStride + effectiveFatePoints;
    dp[initIdx] = 1.0;

    const p5Table = new Float64Array(maxPity);
    for (let p = 0; p < maxPity; p++) {
      p5Table[p] = calculateProbAtPity(p + 1, PITY_CONFIG.weapon);
    }

    const cumProb = new Float64Array(maxStep + 1);
    cumProb[0] = 0.0;
    let distAtPulls = new Array(targetCopies + 1).fill(0);
    if (pulls === 0) distAtPulls[0] = 1.0;
    let probAtPulls = 0.0;
    let doneMass = 0.0;

    for (let step = 1; step <= maxStep; step++) {
      next.fill(0);
      let newDone = doneMass;

      for (let copies = 0; copies < targetCopies; copies++) {
        const cBase = copies * pStride;
        const winBase = (copies + 1) * pStride;
        const isFinalCopy = (copies + 1) === targetCopies;

        for (let pity = 0; pity < maxPity; pity++) {
          const p5 = p5Table[pity];
          const pMiss = 1.0 - p5;
          const pBase = cBase + pity * fgStride;
          const missPityBase = pity + 1 < maxPity ? cBase + (pity + 1) * fgStride : -1;

          for (let fg = 0; fg <= 1; fg++) {
            const fgOff = fg * fpStride;
            for (let fp = 0; fp <= 1; fp++) {
              const idx = pBase + fgOff + fp;
              const prob = dp[idx];
              if (prob === 0) continue;

              if (pMiss > 0 && missPityBase !== -1) {
                next[missPityBase + fgOff + fp] += prob * pMiss;
              }

              const hitProb = prob * p5;
              if (fp === 1) {
                if (isFinalCopy) newDone += hitProb;
                else next[winBase] += hitProb; // pity=0, fg=0, fp=0
              } else if (fg === 1) {
                const winHit = hitProb * 0.50;
                if (isFinalCopy) newDone += winHit;
                else next[winBase] += winHit;
                next[cBase + 1] += hitProb * 0.50; // pity=0, fg=0, fp=1
              } else {
                const winHit = hitProb * 0.375;
                if (isFinalCopy) newDone += winHit;
                else next[winBase] += winHit;
                next[cBase + 1] += hitProb * 0.375; // otra promocional -> fg=0, fp=1
                next[cBase + fpStride + 1] += hitProb * 0.25; // estándar -> fg=1, fp=1
              }
            }
          }
        }
      }

      doneMass = Math.min(1.0, newDone);
      cumProb[step] = doneMass;

      const tmp = dp;
      dp = next;
      next = tmp;

      if (step === pulls) {
        probAtPulls = doneMass;
        distAtPulls = new Array(targetCopies + 1).fill(0);
        distAtPulls[targetCopies] = doneMass;
        for (let copies = 0; copies < targetCopies; copies++) {
          let sumC = 0;
          const start = copies * pStride;
          const end = start + pStride;
          for (let i = start; i < end; i++) sumC += dp[i];
          distAtPulls[copies] = sumC;
        }
      }

      if (doneMass >= 1.0 - 1e-12 && step >= pulls) {
        for (let k = step + 1; k <= maxStep; k++) cumProb[k] = 1.0;
        break;
      }
    }

    const firstWorst = effectiveFatePoints === 1 ? (80 - currentPity) : (80 - currentPity + 80);
    const worstCase = firstWorst + Math.max(0, targetCopies - 1) * 160;
    const mc = extractMilestonesAndCurve(cumProb, pulls, worstCase);

    return {
      probability: probAtPulls,
      effectiveFatePoints: effectiveFatePoints,
      fatePointResetWarning: fatePointResetWarning,
      milestones: mc.milestones,
      distribution: distAtPulls,
      curve: mc.curve
    };
  }

  // =========================================================================
  // API Pública del Módulo
  // =========================================================================
  return {
    GACHA_TYPES: GACHA_TYPES,
    BANNER_KEYS: BANNER_KEYS,
    PITY_CONFIG: PITY_CONFIG,
    STANDARD_5STAR_CHARACTERS: STANDARD_5STAR_CHARACTERS,
    STANDARD_5STAR_WEAPONS: STANDARD_5STAR_WEAPONS,
    isStandard5StarCharacter: isStandard5StarCharacter,
    isStandard5StarWeapon: isStandard5StarWeapon,

    // Algoritmos matemáticos y procesamiento
    sortWishesAscending: sortWishesAscending,
    processBannerPity: processBannerPity,
    calculateProbAtPity: calculateProbAtPity,
    calculateCumulativeChance: calculateCumulativeChance,
    categorizeWishes: categorizeWishes,
    processFullHistory: processFullHistory,

    // Formato Universal UIGF v4.0, Excel y CSV
    exportToUIGF: exportToUIGF,
    importFromUniversalJSON: importFromUniversalJSON,
    importFromPaimonMoeXLSX: importFromPaimonMoeXLSX,
    importFromPaimonMoeCSV: importFromPaimonMoeCSV,
    deduplicateWishes: deduplicateWishes,
    mergeWishes: mergeWishes,
    mergeWishesDetailed: mergeWishesDetailed,

    // Persistencia Multi-Cuenta y Perfiles
    saveWishesToStorage: saveWishesToStorage,
    loadWishesFromStorage: loadWishesFromStorage,
    loadWishesFromStorageAsync: loadWishesFromStorage,
    readAllWishesFromStorageAsync: readAllWishesFromStorageAsync,
    getStoredAccounts: getStoredAccounts,
    getActiveAccountUid: getActiveAccountUid,
    setActiveAccountUid: setActiveAccountUid,
    getStoredProfiles: getStoredProfiles,
    saveProfile: saveProfile,
    deleteProfile: deleteProfile,
    detectServerFromUid: detectServerFromUid,
    renameProfileUid: renameProfileUid,
    clearWishesForUid: clearWishesForUid,
    clearWishesForTesting: clearWishesForTesting,

    // Resumen anónimo opt-in para Cloudflare D1 y sincronización real de banners
    SERVER_UTC_OFFSETS: SERVER_UTC_OFFSETS,
    normalizeServerKey: normalizeServerKey,
    normalizeServerChoice: normalizeServerChoice,
    serverTimestampToUtcMs: serverTimestampToUtcMs,
    formatServerTimestamp: formatServerTimestamp,
    getActiveBannerForServer: getActiveBannerForServer,
    getActiveDisplayBannersForServer: getActiveDisplayBannersForServer,
    mergeLiveBannersIntoCatalog: mergeLiveBannersIntoCatalog,
    evaluateWeaponBannerState: evaluateWeaponBannerState,
    slugifyItemKey: slugifyItemKey,
    findBannerForWish: findBannerForWish,
    computeContributorHash: computeContributorHash,
    buildAnonymousBannerSummaries: buildAnonymousBannerSummaries,

    // Calculadoras exactas (DP)
    calculateExactCharacterProbability: calculateExactCharacterProbability,
    calculateExactWeaponProbability: calculateExactWeaponProbability
  };
});
