/**
 * Spirifly - Motor de Cálculo de Daño, Reacciones, Recarga de Energía y Rotaciones
 * Fórmulas contrastadas con fuentes multilingües (EN KQM TCL / Fandom Wiki / gcsim,
 * CN NGA / Bilibili, JP Wikiwiki / Altema, KR Namuwiki, DE).
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.RotationEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Anclas oficiales de multiplicador de nivel para reacciones transformativas y Aceleración
  const LEVEL_MULTIPLIER_ANCHORS = [
    [1, 17.165606],
    [10, 34.143343],
    [20, 80.584776],
    [30, 136.29291],
    [40, 207.382042],
    [50, 323.601597],
    [60, 492.88489],
    [70, 765.640231],
    [80, 1077.443668],
    [85, 1253.835659],
    [90, 1446.853458],
    [95, 1767.87],
    [100, 2145.43]
  ];

  // Coeficientes permanentes de reacciones transformativas (actualización v5.2+)
  const TRANSFORMATIVE_COEFFICIENTS = {
    burning: 0.25,
    swirl: 0.6,
    superconduct: 1.5,
    electro_charged: 2.0,
    bloom: 2.0,
    overloaded: 2.75,
    hyperbloom: 3.0,
    burgeon: 3.0,
    shattered: 3.0
  };

  // Coeficientes aditivos de Aceleración (Quicken)
  const QUICKEN_COEFFICIENTS = {
    aggravate: 1.15,
    spread: 1.25
  };

  // Coeficientes multiplicativos de reacciones amplificadoras
  const AMP_COEFFICIENTS = {
    vape_fwd: 2.0,
    vape_rev: 1.5,
    melt_fwd: 2.0,
    melt_rev: 1.5
  };

  // Reacciones Lunares y Estelares (v6.x–v7.x): ignoran DEF, permiten CRIT, curva EM 6*EM/(EM+2000),
  // talento directo aplica multiplicador 3x, y combinación de contribuyentes [1, 1/2, 1/12, 1/12].
  const LUNAR_STELLAR_COEFFICIENTS = {
    lunar_charged: 1.8,
    lunar_bloom: 2.0,
    lunar_crystallize: 1.6,
    stellar_conduct: 2.2,
    stellar_swirl: 1.5
  };

  const CONTRIBUTOR_WEIGHTS = [1.0, 0.5, 1 / 12, 1 / 12];

  // Tabla de energía por partícula para equipo de 4 personajes (Fandom Wiki / KQM TCL)
  const ENERGY_PARTICLE_TABLE = {
    same: { onField: 3.0, offField: 1.8 },
    clear: { onField: 2.0, offField: 1.2 },
    diff: { onField: 1.0, offField: 0.6 }
  };

  const BASE_FPS = 60;
  const BASELINE_PING_MS = 30;
  const DEFAULT_BASE_SWAP_FRAMES = 12; // ~200 ms lockout nativo del motor (NGA / KQM)

  function getLevelMultiplier(level) {
    const lv = Math.max(1, Math.min(100, Math.round(Number(level) || 90)));
    for (let i = 0; i < LEVEL_MULTIPLIER_ANCHORS.length; i++) {
      const anchor = LEVEL_MULTIPLIER_ANCHORS[i];
      if (lv === anchor[0]) return anchor[1];
      if (lv < anchor[0] && i > 0) {
        const prev = LEVEL_MULTIPLIER_ANCHORS[i - 1];
        const t = (lv - prev[0]) / (anchor[0] - prev[0]);
        return prev[1] + t * (anchor[1] - prev[1]);
      }
    }
    return LEVEL_MULTIPLIER_ANCHORS[LEVEL_MULTIPLIER_ANCHORS.length - 1][1];
  }

  function calcDefMultiplier(charLevel, enemyLevel, defShredPct, defIgnorePct) {
    const cLv = Math.max(1, Math.min(100, Number(charLevel) || 90));
    const eLv = Math.max(1, Math.min(120, Number(enemyLevel) || 90));
    const shred = Math.max(0, Math.min(0.9, (Number(defShredPct) || 0) / 100));
    const ignore = Math.max(0, Math.min(1.0, (Number(defIgnorePct) || 0) / 100));
    const num = cLv + 100;
    const den = num + (eLv + 100) * (1 - shred) * (1 - ignore);
    return den > 0 ? num / den : 1;
  }

  function calcResMultiplier(baseResPct, resShredPct) {
    const res = ((Number(baseResPct) || 0) - (Number(resShredPct) || 0)) / 100;
    if (res < 0) return 1 - res / 2;
    if (res < 0.75) return 1 - res;
    return 1 / (4 * res + 1);
  }

  function calcAmpMultiplier(reactionType, em, reactionBonusPct) {
    const base = AMP_COEFFICIENTS[reactionType];
    if (!base) return 1;
    const m = Math.max(0, Number(em) || 0);
    const bonus = (Number(reactionBonusPct) || 0) / 100;
    const emBonus = (2.78 * m) / (m + 1400);
    return base * (1 + emBonus + bonus);
  }

  function calcQuickenFlatBonus(reactionType, charLevel, em, reactionBonusPct) {
    const coeff = QUICKEN_COEFFICIENTS[reactionType];
    if (!coeff) return 0;
    const lvMult = getLevelMultiplier(charLevel);
    const m = Math.max(0, Number(em) || 0);
    const bonus = (Number(reactionBonusPct) || 0) / 100;
    const emBonus = (5 * m) / (m + 1200);
    return coeff * lvMult * (1 + emBonus + bonus);
  }

  function calcTransformativeDamage(params) {
    const opts = params || {};
    const coeff = TRANSFORMATIVE_COEFFICIENTS[opts.reactionType];
    if (!coeff) {
      return { nonCrit: 0, crit: 0, avg: 0, levelMult: 0, emBonus: 0, resMult: 1 };
    }
    const lvMult = getLevelMultiplier(opts.charLevel !== undefined ? opts.charLevel : 90);
    const m = Math.max(0, Number(opts.em) || 0);
    const bonus = (Number(opts.reactionBonusPct) || 0) / 100;
    const emBonus = (16 * m) / (m + 2000);
    const resMult = calcResMultiplier(
      opts.baseResPct !== undefined ? opts.baseResPct : 10,
      opts.resShredPct || 0
    );
    const dmg = lvMult * coeff * (1 + emBonus + bonus) * resMult;
    return {
      nonCrit: dmg,
      crit: dmg,
      avg: dmg,
      levelMult: lvMult,
      emBonus: emBonus,
      resMult: resMult
    };
  }

  function calcLunarStellarDamage(params) {
    const opts = params || {};
    const coeff = LUNAR_STELLAR_COEFFICIENTS[opts.reactionType];
    if (!coeff) {
      return { nonCrit: 0, crit: 0, avg: 0, defMult: 1, resMult: 1, emBonus: 0, directMult: 1 };
    }
    const lvMult = getLevelMultiplier(opts.charLevel !== undefined ? opts.charLevel : 90);
    const m = Math.max(0, Number(opts.em) || 0);
    const bonus = (Number(opts.reactionBonusPct) || 0) / 100;
    const emBonus = (6 * m) / (m + 2000);
    const critRate = Math.max(0, Math.min(1, Number(opts.critRate) || 0));
    const critDmg = Math.max(0, Number(opts.critDmg) || 0);
    const resMult = calcResMultiplier(
      opts.baseResPct !== undefined ? opts.baseResPct : 10,
      opts.resShredPct || 0
    );
    const directMult = opts.isDirectTalent ? 3.0 : 1.0;

    if (Array.isArray(opts.contributorDamages) && opts.contributorDamages.length > 0) {
      const sorted = [...opts.contributorDamages]
        .map(function (v) { return Math.max(0, Number(v) || 0); })
        .sort(function (a, b) { return b - a; });
      let combined = 0;
      for (let i = 0; i < sorted.length && i < CONTRIBUTOR_WEIGHTS.length; i++) {
        combined += sorted[i] * CONTRIBUTOR_WEIGHTS[i];
      }
      return {
        nonCrit: combined,
        crit: combined,
        avg: combined,
        defMult: 1.0,
        resMult: resMult,
        emBonus: emBonus,
        directMult: directMult
      };
    }

    const baseTerm = opts.isDirectTalent
      ? Math.max(0, Number(opts.scalingStat) || 0) * Math.max(0, Number(opts.talentPct) || 0)
      : lvMult * coeff;

    const nonCrit = baseTerm * (1 + emBonus + bonus) * resMult * directMult;
    const crit = nonCrit * (1 + critDmg);
    const avg = nonCrit * (1 + critRate * critDmg);

    return {
      nonCrit: nonCrit,
      crit: crit,
      avg: avg,
      defMult: 1.0,
      resMult: resMult,
      emBonus: emBonus,
      directMult: directMult
    };
  }

  function calcHitDamage(params) {
    const opts = params || {};
    const reaction = opts.reaction || 'none';
    const charLevel = opts.charLevel !== undefined ? opts.charLevel : 90;
    const enemyLevel = opts.enemyLevel !== undefined ? opts.enemyLevel : 90;
    const em = Math.max(0, Number(opts.em) || 0);
    const critRate = Math.max(0, Math.min(1, Number(opts.critRate) || 0));
    const critDmg = Math.max(0, Number(opts.critDmg) || 0);
    const reactionBonusPct = Number(opts.reactionBonusPct) || 0;
    const baseResPct = opts.baseResPct !== undefined ? opts.baseResPct : 10;
    const resShredPct = Number(opts.resShredPct) || 0;

    if (TRANSFORMATIVE_COEFFICIENTS[reaction]) {
      const tr = calcTransformativeDamage({
        reactionType: reaction,
        charLevel: charLevel,
        em: em,
        reactionBonusPct: reactionBonusPct,
        baseResPct: baseResPct,
        resShredPct: resShredPct
      });
      return {
        nonCrit: tr.nonCrit,
        crit: tr.crit,
        avg: tr.avg,
        multipliers: {
          baseDmg: tr.levelMult * TRANSFORMATIVE_COEFFICIENTS[reaction],
          quickenBonus: 0,
          dmgBonusMult: 1,
          critMultAvg: 1,
          defMult: 1,
          resMult: tr.resMult,
          ampMult: 1 + tr.emBonus + reactionBonusPct / 100
        }
      };
    }

    if (LUNAR_STELLAR_COEFFICIENTS[reaction]) {
      const ls = calcLunarStellarDamage({
        reactionType: reaction,
        charLevel: charLevel,
        scalingStat: opts.scalingStat || 0,
        talentPct: (opts.talentPct || 0) / 100,
        isDirectTalent: !!opts.isDirectTalent,
        em: em,
        reactionBonusPct: reactionBonusPct,
        critRate: critRate,
        critDmg: critDmg,
        baseResPct: baseResPct,
        resShredPct: resShredPct
      });
      const baseDmg = opts.isDirectTalent
        ? (Number(opts.scalingStat) || 0) * ((Number(opts.talentPct) || 0) / 100) * ls.directMult
        : getLevelMultiplier(charLevel) * LUNAR_STELLAR_COEFFICIENTS[reaction];
      return {
        nonCrit: ls.nonCrit,
        crit: ls.crit,
        avg: ls.avg,
        multipliers: {
          baseDmg: baseDmg,
          quickenBonus: 0,
          dmgBonusMult: 1 + ls.emBonus + reactionBonusPct / 100,
          critMultAvg: 1 + critRate * critDmg,
          defMult: 1.0,
          resMult: ls.resMult,
          ampMult: ls.directMult
        }
      };
    }

    const scalingStat = Math.max(0, Number(opts.scalingStat) || 0);
    const talentMult = Math.max(0, Number(opts.talentPct) || 0) / 100;
    const flatBase = Math.max(0, Number(opts.flatBaseBonus) || 0);
    const rawBase = scalingStat * talentMult + flatBase;

    const quickenBonus = QUICKEN_COEFFICIENTS[reaction]
      ? calcQuickenFlatBonus(reaction, charLevel, em, reactionBonusPct)
      : 0;

    const baseDmg = rawBase + quickenBonus;
    const dmgBonusMult = 1 + (Number(opts.dmgBonusPct) || 0) / 100;
    const defMult = calcDefMultiplier(charLevel, enemyLevel, opts.defShredPct || 0, opts.defIgnorePct || 0);
    const resMult = calcResMultiplier(baseResPct, resShredPct);
    const ampMult = AMP_COEFFICIENTS[reaction]
      ? calcAmpMultiplier(reaction, em, reactionBonusPct)
      : 1;

    const nonCrit = baseDmg * dmgBonusMult * defMult * resMult * ampMult;
    const crit = nonCrit * (1 + critDmg);
    const critMultAvg = 1 + critRate * critDmg;
    const avg = nonCrit * critMultAvg;

    return {
      nonCrit: nonCrit,
      crit: crit,
      avg: avg,
      multipliers: {
        baseDmg: baseDmg,
        quickenBonus: quickenBonus,
        dmgBonusMult: dmgBonusMult,
        critMultAvg: critMultAvg,
        defMult: defMult,
        resMult: resMult,
        ampMult: ampMult
      }
    };
  }

  function calcEnergyRequirement(opts) {
    const cfg = opts || {};
    const burstCost = Math.max(0, Number(cfg.burstCost) || 0);
    const flatEnergy = Math.max(0, Number(cfg.flatEnergy) || 0);
    const pingMs = Math.max(0, Number(cfg.pingMs) || 0);
    const particles = Array.isArray(cfg.particles) ? cfg.particles : [];

    let energyPer100Er = 0;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!p) continue;
      const typeKey = ENERGY_PARTICLE_TABLE[p.type] ? p.type : 'diff';
      const fieldKey = p.onField ? 'onField' : 'offField';
      const baseVal = ENERGY_PARTICLE_TABLE[typeKey][fieldKey] * (p.isOrb ? 3 : 1);
      energyPer100Er += baseVal * Math.max(0, Number(p.count) || 0);
    }

    const neededFromParticles = Math.max(0, burstCost - flatEnergy);
    const requiredErPct = neededFromParticles === 0
      ? 100
      : (energyPer100Er > 0 ? Math.max(100, (neededFromParticles / energyPer100Er) * 100) : Infinity);

    return {
      burstCost: burstCost,
      flatEnergy: flatEnergy,
      energyPer100Er: energyPer100Er,
      neededFromParticles: neededFromParticles,
      requiredErPct: requiredErPct,
      preFunnelWarning: pingMs >= 150
    };
  }

  function simulateRotation(config) {
    const cfg = config || {};
    const stats = cfg.stats || {};
    const actions = Array.isArray(cfg.actions) ? cfg.actions : [];
    const charLevel = cfg.charLevel !== undefined ? cfg.charLevel : 90;
    const enemyLevel = cfg.enemyLevel !== undefined ? cfg.enemyLevel : 90;
    const baseResPct = cfg.baseResPct !== undefined ? cfg.baseResPct : 10;
    const resShredPct = Number(cfg.resShredPct) || 0;
    const defShredPct = Number(cfg.defShredPct) || 0;
    const defIgnorePct = Number(cfg.defIgnorePct) || 0;
    const pingMs = Math.max(0, Number(cfg.pingMs) || 0);
    const baseSwapFrames = cfg.baseSwapFrames !== undefined ? Math.max(0, Number(cfg.baseSwapFrames)) : DEFAULT_BASE_SWAP_FRAMES;
    const swapsCount = Math.max(0, Number(cfg.swapsCount) || 0);

    let animFramesSum = 0;
    let actionHitlagSum = 0;
    let totalDamageNonCrit = 0;
    let totalDamageCrit = 0;
    let totalDamageAvg = 0;
    const breakdown = [];

    for (let i = 0; i < actions.length; i++) {
      const act = actions[i];
      if (!act) continue;
      const hits = Math.max(1, Math.round(Number(act.hits) || 1));
      const reaction = act.reaction || 'none';
      animFramesSum += Math.max(0, Number(act.animFrames) || 0);
      actionHitlagSum += Math.max(0, Number(act.hitlagFrames) || 0);

      const scaleStat = Number(stats.scalingStat !== undefined ? stats.scalingStat : (stats.atk || 0));
      const dmg = calcHitDamage({
        charLevel: charLevel,
        enemyLevel: enemyLevel,
        scalingStat: scaleStat,
        talentPct: Number(act.talentPct) || 0,
        flatBaseBonus: Number(act.flatBaseBonus) || 0,
        dmgBonusPct: Number(stats.dmgBonusPct) || 0,
        em: Number(stats.em) || 0,
        critRate: (Number(stats.critRate) || 0) / 100,
        critDmg: (Number(stats.critDmg) || 0) / 100,
        reaction: reaction,
        reactionBonusPct: Number(stats.reactionBonusPct) || 0,
        isDirectTalent: !!act.isDirectTalent,
        baseResPct: baseResPct,
        resShredPct: resShredPct,
        defShredPct: defShredPct,
        defIgnorePct: defIgnorePct
      });

      const subNonCrit = dmg.nonCrit * hits;
      const subCrit = dmg.crit * hits;
      const subAvg = dmg.avg * hits;

      totalDamageNonCrit += subNonCrit;
      totalDamageCrit += subCrit;
      totalDamageAvg += subAvg;

      breakdown.push({
        name: act.name || `Acción ${i + 1}`,
        hits: hits,
        reaction: reaction,
        talentPct: Number(act.talentPct) || 0,
        nonCrit: subNonCrit,
        crit: subCrit,
        avg: subAvg,
        multipliers: dmg.multipliers
      });
    }

    const totalHitlagFrames = cfg.totalHitlagFrames !== undefined
      ? Math.max(0, Number(cfg.totalHitlagFrames))
      : actionHitlagSum;

    const baseAnimSec = animFramesSum / BASE_FPS;
    const hitlagSec = totalHitlagFrames / BASE_FPS;
    const swapBaseSec = (swapsCount * baseSwapFrames) / BASE_FPS;
    const pingOverheadSec = (swapsCount * pingMs) / 1000;
    const baselinePingOverheadSec = (swapsCount * BASELINE_PING_MS) / 1000;

    const totalDurationSec = Math.max(1, baseAnimSec + hitlagSec + swapBaseSec + pingOverheadSec);
    const baselineDurationSec = Math.max(1, baseAnimSec + hitlagSec + swapBaseSec + baselinePingOverheadSec);

    const effectiveDps = totalDamageAvg / totalDurationSec;
    const baselineDps30ms = totalDamageAvg / baselineDurationSec;
    const pingPenaltyPct = baselineDps30ms > 0
      ? ((baselineDps30ms - effectiveDps) / baselineDps30ms) * 100
      : 0;

    const energyResult = cfg.energy
      ? calcEnergyRequirement({
          burstCost: cfg.energy.burstCost,
          flatEnergy: cfg.energy.flatEnergy,
          particles: cfg.energy.particles,
          pingMs: pingMs
        })
      : null;

    const defMultRef = calcDefMultiplier(charLevel, enemyLevel, defShredPct, defIgnorePct);
    const resMultRef = calcResMultiplier(baseResPct, resShredPct);

    return {
      label: cfg.label || 'Setup',
      totalDamageNonCrit: totalDamageNonCrit,
      totalDamageCrit: totalDamageCrit,
      totalDamageAvg: totalDamageAvg,
      baseAnimSec: baseAnimSec,
      hitlagSec: hitlagSec,
      swapBaseSec: swapBaseSec,
      pingOverheadSec: pingOverheadSec,
      totalDurationSec: totalDurationSec,
      baselineDurationSec: baselineDurationSec,
      effectiveDps: effectiveDps,
      baselineDps30ms: baselineDps30ms,
      pingPenaltyPct: pingPenaltyPct,
      defMult: defMultRef,
      resMult: resMultRef,
      critMultAvg: 1 + Math.max(0, Math.min(1, (Number(stats.critRate) || 0) / 100)) * Math.max(0, (Number(stats.critDmg) || 0) / 100),
      dmgBonusMult: 1 + (Number(stats.dmgBonusPct) || 0) / 100,
      energyResult: energyResult,
      breakdown: breakdown
    };
  }

  function compareRotations(configA, configB) {
    const a = simulateRotation(configA);
    const b = simulateRotation(configB);
    const deltaDamagePct = a.totalDamageAvg > 0
      ? ((b.totalDamageAvg - a.totalDamageAvg) / a.totalDamageAvg) * 100
      : 0;
    const deltaDpsPct = a.effectiveDps > 0
      ? ((b.effectiveDps - a.effectiveDps) / a.effectiveDps) * 100
      : 0;
    const deltaDurationSec = b.totalDurationSec - a.totalDurationSec;
    const winner = Math.abs(deltaDpsPct) < 0.05 ? 'tie' : (deltaDpsPct > 0 ? 'B' : 'A');

    return {
      a: a,
      b: b,
      deltaDamagePct: deltaDamagePct,
      deltaDpsPct: deltaDpsPct,
      deltaDurationSec: deltaDurationSec,
      winner: winner
    };
  }

  const ROTATION_PRESETS = {
    anastasya_cryo: {
      name: 'Anastasya (Cryo Carry — v7.3)',
      enemyLevel: 100,
      baseResPct: 10,
      resShredPct: 40,
      defShredPct: 0,
      defIgnorePct: 0,
      swapsCount: 6,
      totalHitlagFrames: 18,
      pingMs: 60,
      energy: {
        burstCost: 70,
        flatEnergy: 6,
        particles: [
          { type: 'same', onField: true, count: 6 },
          { type: 'same', onField: false, count: 4 },
          { type: 'diff', onField: false, count: 8 }
        ]
      },
      setupA: {
        label: 'Silverdawn R1 (BiS)',
        charLevel: 90,
        scalingStat: 2450,
        em: 120,
        critRate: 85,
        critDmg: 235,
        dmgBonusPct: 96,
        reactionBonusPct: 0
      },
      setupB: {
        label: 'Arco 4★ F2P R5',
        charLevel: 90,
        scalingStat: 2100,
        em: 80,
        critRate: 75,
        critDmg: 195,
        dmgBonusPct: 80,
        reactionBonusPct: 0
      },
      actions: [
        { name: 'Habilidad Elemental (E)', talentPct: 265, hits: 2, animFrames: 95, hitlagFrames: 0, reaction: 'melt_rev', isDirectTalent: false },
        { name: 'Definitiva (Q)', talentPct: 420, hits: 3, animFrames: 150, hitlagFrames: 0, reaction: 'melt_rev', isDirectTalent: false },
        { name: 'Ataques Cargados / Combo', talentPct: 215, hits: 5, animFrames: 420, hitlagFrames: 18, reaction: 'none', isDirectTalent: false }
      ]
    },
    mitya_stellar: {
      name: 'Mitya (Conducto Estelar — v7.2)',
      enemyLevel: 100,
      baseResPct: 10,
      resShredPct: 40,
      defShredPct: 0,
      defIgnorePct: 0,
      swapsCount: 7,
      totalHitlagFrames: 12,
      pingMs: 60,
      energy: {
        burstCost: 60,
        flatEnergy: 0,
        particles: [
          { type: 'same', onField: true, count: 6 },
          { type: 'diff', onField: false, count: 10 }
        ]
      },
      setupA: {
        label: 'Catalizador BiS R1',
        charLevel: 90,
        scalingStat: 2250,
        em: 360,
        critRate: 82,
        critDmg: 210,
        dmgBonusPct: 78,
        reactionBonusPct: 25
      },
      setupB: {
        label: 'Sinfonía R5 (Prom.)',
        charLevel: 90,
        scalingStat: 1950,
        em: 280,
        critRate: 78,
        critDmg: 195,
        dmgBonusPct: 70,
        reactionBonusPct: 15
      },
      actions: [
        { name: 'Habilidad Elemental (E)', talentPct: 210, hits: 3, animFrames: 120, hitlagFrames: 0, reaction: 'stellar_conduct', isDirectTalent: true },
        { name: 'Procs Conducto Estelar', talentPct: 0, hits: 6, animFrames: 360, hitlagFrames: 0, reaction: 'stellar_conduct', isDirectTalent: false },
        { name: 'Definitiva (Q)', talentPct: 310, hits: 2, animFrames: 145, hitlagFrames: 0, reaction: 'stellar_conduct', isDirectTalent: true }
      ]
    },
    mavuika_melt: {
      name: 'Mavuika (Derretidos Forward)',
      enemyLevel: 100,
      baseResPct: 10,
      resShredPct: 36,
      defShredPct: 0,
      defIgnorePct: 0,
      swapsCount: 6,
      totalHitlagFrames: 36,
      pingMs: 60,
      energy: {
        burstCost: 0,
        flatEnergy: 0,
        particles: []
      },
      setupA: {
        label: 'Sol Abrasador R1',
        charLevel: 90,
        scalingStat: 2850,
        em: 240,
        critRate: 92,
        critDmg: 225,
        dmgBonusPct: 112,
        reactionBonusPct: 15
      },
      setupB: {
        label: 'Médula de la Serpiente R5',
        charLevel: 90,
        scalingStat: 2520,
        em: 220,
        critRate: 95,
        critDmg: 205,
        dmgBonusPct: 102,
        reactionBonusPct: 0
      },
      actions: [
        { name: 'Impacto Definitiva (Q)', talentPct: 860, hits: 1, animFrames: 165, hitlagFrames: 8, reaction: 'melt_fwd', isDirectTalent: false },
        { name: 'Cargado (Melt Forward)', talentPct: 240, hits: 4, animFrames: 310, hitlagFrames: 16, reaction: 'melt_fwd', isDirectTalent: false },
        { name: 'Cargado (Raw Pyro)', talentPct: 240, hits: 4, animFrames: 260, hitlagFrames: 12, reaction: 'none', isDirectTalent: false }
      ]
    },
    neuvillette_furina: {
      name: 'Neuvillette + Furina (Cargados)',
      enemyLevel: 100,
      baseResPct: 10,
      resShredPct: 76,
      defShredPct: 0,
      defIgnorePct: 0,
      swapsCount: 5,
      totalHitlagFrames: 0,
      pingMs: 60,
      energy: {
        burstCost: 70,
        flatEnergy: 0,
        particles: [
          { type: 'same', onField: true, count: 8 },
          { type: 'same', onField: false, count: 6 }
        ]
      },
      setupA: {
        label: 'Rito del Flujo Eterno R1',
        charLevel: 90,
        scalingStat: 41000,
        em: 40,
        critRate: 96,
        critDmg: 280,
        dmgBonusPct: 145,
        reactionBonusPct: 0
      },
      setupB: {
        label: 'Prototipo Ámbar R5',
        charLevel: 90,
        scalingStat: 43500,
        em: 40,
        critRate: 96,
        critDmg: 215,
        dmgBonusPct: 115,
        reactionBonusPct: 0
      },
      actions: [
        { name: 'Cargado (HP%) — Ticks', talentPct: 14.5, hits: 24, animFrames: 720, hitlagFrames: 0, reaction: 'none', isDirectTalent: false },
        { name: 'Habilidad (E) + Definitiva (Q)', talentPct: 28.0, hits: 3, animFrames: 185, hitlagFrames: 0, reaction: 'none', isDirectTalent: false }
      ]
    },
    custom: {
      name: 'Personalizada',
      enemyLevel: 90,
      baseResPct: 10,
      resShredPct: 0,
      defShredPct: 0,
      defIgnorePct: 0,
      swapsCount: 6,
      totalHitlagFrames: 18,
      pingMs: 60,
      energy: {
        burstCost: 60,
        flatEnergy: 0,
        particles: [
          { type: 'same', onField: true, count: 5 },
          { type: 'diff', onField: false, count: 6 }
        ]
      },
      setupA: {
        label: 'Opción A',
        charLevel: 90,
        scalingStat: 2200,
        em: 180,
        critRate: 75,
        critDmg: 180,
        dmgBonusPct: 75,
        reactionBonusPct: 0
      },
      setupB: {
        label: 'Opción B',
        charLevel: 90,
        scalingStat: 2050,
        em: 260,
        critRate: 80,
        critDmg: 165,
        dmgBonusPct: 68,
        reactionBonusPct: 15
      },
      actions: [
        { name: 'Habilidad Principal', talentPct: 300, hits: 3, animFrames: 180, hitlagFrames: 6, reaction: 'vape_rev', isDirectTalent: false },
        { name: 'Combo / Ataques', talentPct: 180, hits: 5, animFrames: 360, hitlagFrames: 12, reaction: 'none', isDirectTalent: false }
      ]
    }
  };

  return {
    LEVEL_MULTIPLIER_ANCHORS: LEVEL_MULTIPLIER_ANCHORS,
    TRANSFORMATIVE_COEFFICIENTS: TRANSFORMATIVE_COEFFICIENTS,
    QUICKEN_COEFFICIENTS: QUICKEN_COEFFICIENTS,
    AMP_COEFFICIENTS: AMP_COEFFICIENTS,
    LUNAR_STELLAR_COEFFICIENTS: LUNAR_STELLAR_COEFFICIENTS,
    CONTRIBUTOR_WEIGHTS: CONTRIBUTOR_WEIGHTS,
    ENERGY_PARTICLE_TABLE: ENERGY_PARTICLE_TABLE,
    BASE_FPS: BASE_FPS,
    BASELINE_PING_MS: BASELINE_PING_MS,
    DEFAULT_BASE_SWAP_FRAMES: DEFAULT_BASE_SWAP_FRAMES,
    ROTATION_PRESETS: ROTATION_PRESETS,

    getLevelMultiplier: getLevelMultiplier,
    calcDefMultiplier: calcDefMultiplier,
    calcResMultiplier: calcResMultiplier,
    calcAmpMultiplier: calcAmpMultiplier,
    calcQuickenFlatBonus: calcQuickenFlatBonus,
    calcTransformativeDamage: calcTransformativeDamage,
    calcLunarStellarDamage: calcLunarStellarDamage,
    calcHitDamage: calcHitDamage,
    calcEnergyRequirement: calcEnergyRequirement,
    simulateRotation: simulateRotation,
    compareRotations: compareRotations
  };
});
