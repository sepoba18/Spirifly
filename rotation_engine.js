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

  // =====================================================================
  // MOTOR DE EQUIPO DE 4 PERSONAJES (SIMULACIÓN, RESONANCIAS, ER% Y UX DUAL)
  // =====================================================================

  const ELEMENT_COLORS = {
    Pyro: '#ef4444',
    Hydro: '#3b82f6',
    Cryo: '#06b6d4',
    Electro: '#a855f7',
    Dendro: '#22c55e',
    Anemo: '#14b8a6',
    Geo: '#f59e0b'
  };

  const ELEMENTAL_RESONANCES = {
    pyro: {
      id: 'pyro',
      name: 'Fervor Pyro',
      element: 'Pyro',
      summary: '+25% ATQ al equipo',
      bonuses: { atkPct: 25 }
    },
    hydro: {
      id: 'hydro',
      name: 'Aguas Calmantes',
      element: 'Hydro',
      summary: '+25% Vida Máx. al equipo',
      bonuses: { hpPct: 25 }
    },
    cryo: {
      id: 'cryo',
      name: 'Hielo Rompedor',
      element: 'Cryo',
      summary: '+15% Prob. CRIT vs Cryo/Congelado',
      bonuses: { critRatePct: 15 }
    },
    electro: {
      id: 'electro',
      name: 'Alto Voltaje',
      element: 'Electro',
      summary: '+1 partícula Electro periódica (menor ER%)',
      bonuses: { extraElectroParticles: 2 }
    },
    dendro: {
      id: 'dendro',
      name: 'Follaje Fértil',
      element: 'Dendro',
      summary: '+80 EM promedio tras reacciones',
      bonuses: { em: 80 }
    },
    anemo: {
      id: 'anemo',
      name: 'Viento Impetuoso',
      element: 'Anemo',
      summary: '-5% CD habilidades (rotación más fluida)',
      bonuses: { cdrPct: 5 }
    },
    geo: {
      id: 'geo',
      name: 'Roca Firme',
      element: 'Geo',
      summary: '+15% Bono Daño y -20% RES Geo con escudo',
      bonuses: { dmgBonusPct: 15, geoResShredPct: 20 }
    },
    rainbow: {
      id: 'rainbow',
      name: 'Cubierta Protectora',
      element: 'Omni',
      summary: '+15% RES Elemental defensiva (4 elementos)',
      bonuses: { allResDefPct: 15 }
    }
  };

  const STELLAR_CHAR_IDS = new Set([
    'anastasya', 'danica', 'mitya', 'sandrone', 'odette', 'vesna', 'valeriy'
  ]);
  const LUNAR_CHAR_IDS = new Set([
    'flins', 'ineffa', 'nefer', 'lauma', 'zibai', 'columbina', 'linnea'
  ]);

  const SUPPORT_BUFF_PROFILES = {
    bennett: { atkPct: 20, flatAtk: 860, dmgBonusPct: 0, em: 0, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 60, particles: 2.25 },
    furina: { atkPct: 0, flatAtk: 0, dmgBonusPct: 52, em: 0, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: false, burstCost: 60, particles: 4 },
    kazuha: { atkPct: 0, flatAtk: 0, dmgBonusPct: 36, em: 0, resShredPct: 40, defShredPct: 0, critRatePct: 0, isSustain: false, burstCost: 60, particles: 3.5 },
    xilonen: { atkPct: 0, flatAtk: 0, dmgBonusPct: 40, em: 0, resShredPct: 36, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 60, particles: 4 },
    citlali: { atkPct: 0, flatAtk: 0, dmgBonusPct: 40, em: 0, resShredPct: 20, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 60, particles: 5 },
    nahida: { atkPct: 0, flatAtk: 0, dmgBonusPct: 0, em: 200, resShredPct: 30, defShredPct: 0, critRatePct: 0, isSustain: false, burstCost: 50, particles: 3 },
    danica: { atkPct: 18, flatAtk: 0, dmgBonusPct: 28, em: 60, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 70, particles: 4 },
    columbina: { atkPct: 0, flatAtk: 0, dmgBonusPct: 38, em: 90, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 60, particles: 4 },
    chevreuse: { atkPct: 40, flatAtk: 0, dmgBonusPct: 0, em: 0, resShredPct: 40, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 60, particles: 4 },
    escoffier: { atkPct: 0, flatAtk: 0, dmgBonusPct: 20, em: 0, resShredPct: 40, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 60, particles: 4 },
    zhongli: { atkPct: 20, flatAtk: 0, dmgBonusPct: 0, em: 0, resShredPct: 20, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 40, particles: 3 },
    xianyun: { atkPct: 0, flatAtk: 280, dmgBonusPct: 0, em: 0, resShredPct: 40, defShredPct: 0, critRatePct: 8, isSustain: true, burstCost: 70, particles: 5 },
    shenhe: { atkPct: 0, flatAtk: 420, dmgBonusPct: 15, em: 0, resShredPct: 15, defShredPct: 0, critRatePct: 0, isSustain: false, burstCost: 80, particles: 3.5 },
    sucrose: { atkPct: 0, flatAtk: 0, dmgBonusPct: 0, em: 190, resShredPct: 40, defShredPct: 0, critRatePct: 0, isSustain: false, burstCost: 80, particles: 4 },
    kuki_shinobu: { atkPct: 0, flatAtk: 0, dmgBonusPct: 0, em: 0, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 60, particles: 3 },
    xingqiu: { atkPct: 0, flatAtk: 0, dmgBonusPct: 0, em: 0, resShredPct: 15, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 80, particles: 5 },
    yelan: { atkPct: 0, flatAtk: 0, dmgBonusPct: 28, em: 0, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: false, burstCost: 70, particles: 4 },
    raiden: { atkPct: 0, flatAtk: 0, dmgBonusPct: 22, em: 0, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: false, burstCost: 90, particles: 5 },
    ineffa: { atkPct: 0, flatAtk: 0, dmgBonusPct: 15, em: 80, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 60, particles: 3.5 },
    lauma: { atkPct: 0, flatAtk: 0, dmgBonusPct: 15, em: 120, resShredPct: 20, defShredPct: 0, critRatePct: 0, isSustain: false, burstCost: 60, particles: 3.5 }
  };

  const ARTIFACT_TEAM_BUFFS = [
    { id: 'vv', match: /sombra verde|viridescent/i, bonuses: { resShredPct: 40 } },
    { id: 'cinder', match: /pergamino|cinder city|h[eé]roe de la ciudad/i, bonuses: { dmgBonusPct: 40 } },
    { id: 'noblesse', match: /nobleza|noblesse/i, bonuses: { atkPct: 20 } },
    { id: 'millelith', match: /tenacidad|millelith/i, bonuses: { atkPct: 20 } },
    { id: 'deepwood', match: /recuerdos del bosque|deepwood/i, bonuses: { resShredPct: 30 } },
    { id: 'instructor', match: /instructor/i, bonuses: { em: 120 } },
    { id: 'song', match: /sonata de anta[ñn]o|song of days/i, bonuses: { flatAtk: 140 } }
  ];

  function detectElementalResonances(members) {
    const counts = {};
    const valid = (Array.isArray(members) ? members : []).filter(function (m) { return m && m.element; });
    for (let i = 0; i < valid.length; i++) {
      const el = String(valid[i].element);
      counts[el] = (counts[el] || 0) + 1;
    }

    const active = [];
    const keys = ['Pyro', 'Hydro', 'Cryo', 'Electro', 'Dendro', 'Anemo', 'Geo'];
    for (let i = 0; i < keys.length; i++) {
      const el = keys[i];
      if ((counts[el] || 0) >= 2) {
        active.push(ELEMENTAL_RESONANCES[el.toLowerCase()]);
      }
    }
    if (valid.length >= 4 && Object.keys(counts).length >= 4) {
      active.push(ELEMENTAL_RESONANCES.rainbow);
    }
    return active;
  }

  function detectTeamReactions(members) {
    const valid = (Array.isArray(members) ? members : []).filter(Boolean);
    const els = new Set(valid.map(function (m) { return String(m.element || ''); }));
    const ids = valid.map(function (m) { return String(m.id || '').toLowerCase(); });
    const hasStellar = ids.some(function (id) { return STELLAR_CHAR_IDS.has(id); });
    const hasLunar = ids.some(function (id) { return LUNAR_CHAR_IDS.has(id); });

    const list = [];
    const push = function (id, label, category) {
      if (!list.some(function (x) { return x.id === id; })) {
        list.push({ id: id, label: label, category: category });
      }
    };

    if (hasStellar && els.has('Cryo') && els.has('Electro')) {
      push('stellar_conduct', 'Conducto Estelar', 'stellar');
    }
    if (hasStellar && els.has('Anemo') && (els.has('Cryo') || els.has('Electro'))) {
      push('stellar_swirl', 'Torbellino Estelar', 'stellar');
    }
    if (hasLunar && els.has('Hydro') && els.has('Electro')) {
      push('lunar_charged', 'Cargado Lunar', 'lunar');
    }
    if (hasLunar && els.has('Hydro') && els.has('Dendro')) {
      push('lunar_bloom', 'Florecimiento Lunar', 'lunar');
    }
    if (hasLunar && els.has('Hydro') && els.has('Geo')) {
      push('lunar_crystallize', 'Cristalización Lunar', 'lunar');
    }
    if (els.has('Pyro') && els.has('Cryo')) {
      push('melt_rev', 'Derretido', 'amp');
    }
    if (els.has('Pyro') && els.has('Hydro')) {
      push('vape_rev', 'Vaporizado', 'amp');
    }
    if (els.has('Dendro') && els.has('Hydro') && els.has('Electro')) {
      push('hyperbloom', 'Sobreflorecimiento', 'transformative');
    } else if (els.has('Dendro') && els.has('Electro')) {
      push('aggravate', 'Intensificación / Propagación', 'quicken');
    } else if (els.has('Dendro') && els.has('Hydro') && els.has('Pyro')) {
      push('burgeon', 'Crepitar', 'transformative');
    } else if (els.has('Dendro') && els.has('Hydro')) {
      push('bloom', 'Florecimiento', 'transformative');
    }
    if (els.has('Pyro') && els.has('Electro')) {
      push('overloaded', 'Sobrecarga', 'transformative');
    }
    if (els.has('Hydro') && els.has('Electro')) {
      push('electro_charged', 'Electrocargado', 'transformative');
    }
    if (els.has('Cryo') && els.has('Hydro')) {
      push('freeze', 'Congelado', 'control');
    }
    if (els.has('Anemo') && (els.has('Pyro') || els.has('Hydro') || els.has('Cryo') || els.has('Electro'))) {
      push('swirl', 'Torbellino (VV)', 'support');
    }

    const primary = list.find(function (r) { return r.id !== 'freeze' && r.id !== 'swirl'; }) || list[0] || { id: 'none', label: 'Daño elemental directo', category: 'raw' };
    return {
      list: list,
      primary: primary
    };
  }

  function _pickWeaponForTier(build, tier) {
    const list = (build && Array.isArray(build.bestWeapons)) ? build.bestWeapons : [];
    if (list.length === 0) return 'Arma estándar';
    const isMain = build && build.roleCategory === 'main_dps';
    const isFav = function (w) { return /favonius/i.test(String(w && w.name || '')); };
    if (tier === 'r1') {
      const five = list.find(function (w) { return Number(w.rarity) === 5; }) || list[0];
      return five.name || 'Firma R1';
    }
    if (tier === 'f2p') {
      const fourNonFav = isMain
        ? list.find(function (w) { return Number(w.rarity) <= 4 && !isFav(w); })
        : null;
      const four = fourNonFav || list.find(function (w) { return Number(w.rarity) <= 4; }) || list[list.length - 1];
      return four.name || 'Opción 4★ F2P';
    }
    if (isMain) {
      const nonFavFive = list.find(function (w) { return Number(w.rarity) === 5 && !isFav(w); });
      const nonFavFour = list.find(function (w) { return Number(w.rarity) === 4 && !isFav(w); });
      const pick = nonFavFour || nonFavFive || list[0];
      return pick.name || 'Estándar KQM';
    }
    const mid = list.find(function (w) { return Number(w.rarity) === 4; }) || list[0];
    return mid.name || 'Estándar KQM';
  }

  function _detectArtifactBuffs(setName) {
    const matchedIds = [];
    const out = { atkPct: 0, flatAtk: 0, dmgBonusPct: 0, em: 0, resShredPct: 0, defShredPct: 0, critRatePct: 0, matchedIds: matchedIds };
    const text = String(setName || '');
    for (let i = 0; i < ARTIFACT_TEAM_BUFFS.length; i++) {
      const rule = ARTIFACT_TEAM_BUFFS[i];
      if (rule.match.test(text)) {
        matchedIds.push(rule.id);
        const b = rule.bonuses;
        out.atkPct += Number(b.atkPct) || 0;
        out.flatAtk += Number(b.flatAtk) || 0;
        out.dmgBonusPct += Number(b.dmgBonusPct) || 0;
        out.em += Number(b.em) || 0;
        out.resShredPct += Number(b.resShredPct) || 0;
        out.defShredPct += Number(b.defShredPct) || 0;
        out.critRatePct += Number(b.critRatePct) || 0;
      }
    }
    return out;
  }

  function estimateCharacterStatsFromBuild(build, investmentTier) {
    const b = build || {};
    const tier = (investmentTier === 'f2p' || investmentTier === 'r1') ? investmentTier : 'kqm';
    const id = String(b.id || 'custom').toLowerCase();
    const nameEs = (b.name && typeof b.name === 'object') ? (b.name.es || b.name.en || id) : String(b.name || id);
    const element = String(b.element || 'Pyro');
    const roleCat = String(b.roleCategory || 'support');
    const scalingType = String(b.scalingType || 'ATK');
    const isMain = roleCat === 'main_dps';
    const isSub = roleCat === 'sub_dps';
    const isSustainRole = roleCat === 'healer_shield' || roleCat === 'healer_shielder';

    const base = b.baseStats || {};
    const baseAtk = Number(base.atk90) || (isMain ? 315 : 230);
    const baseHp = Number(base.hp90) || (scalingType.indexOf('HP') !== -1 ? 14200 : 11200);
    const baseDef = Number(base.def90) || (scalingType.indexOf('DEF') !== -1 ? 890 : 720);

    const tierScale = tier === 'r1' ? 1.13 : (tier === 'f2p' ? 0.88 : 1.0);
    let scalingStat = Math.round((baseAtk + (isMain ? 1680 : 1280)) * tierScale);
    let scalingKind = 'ATK';
    if (scalingType === 'HP' || scalingType === 'HP_EM') {
      scalingKind = 'HP';
      scalingStat = Math.round((baseHp * 2.55 + (tier === 'r1' ? 3500 : (tier === 'f2p' ? -2200 : 0))));
    } else if (scalingType === 'DEF' || scalingType === 'DEF_ATK' || scalingType === 'DEF_ER') {
      scalingKind = 'DEF';
      scalingStat = Math.round((baseDef * 2.65 + (tier === 'r1' ? 320 : (tier === 'f2p' ? -180 : 0))));
    } else if (scalingType === 'ATK_HP') {
      scalingKind = 'ATK';
      scalingStat = Math.round((baseAtk + 1500) * tierScale);
    }

    const usesEm = scalingType === 'EM' || scalingType === 'EM_ATK' || scalingType === 'EM_HP' || scalingType === 'ATK_EM' || scalingType === 'HP_EM';
    let em = usesEm ? (scalingType.indexOf('EM') === 0 ? 680 : 240) : 80;
    if (id === 'kuki_shinobu') em = tier === 'r1' ? 980 : (tier === 'f2p' ? 760 : 880);
    if (tier === 'r1' && usesEm) em = Math.round(em * 1.12);
    if (tier === 'f2p' && usesEm) em = Math.round(em * 0.86);

    let critRate = isMain ? 74 : (isSub ? 64 : 42);
    let critDmg = isMain ? 178 : (isSub ? 142 : 95);
    let dmgBonusPct = isMain ? 74 : (isSub ? 56 : 24);
    let currentErPct = isMain ? 128 : (isSub ? 158 : 185);
    if (scalingType === 'ER' || scalingType === 'ATK_ER' || scalingType === 'DEF_ER') {
      currentErPct = Math.max(currentErPct, 210);
    }
    if (tier === 'r1') {
      critRate = Math.min(95, critRate + 10);
      critDmg += 40;
      dmgBonusPct += 20;
    } else if (tier === 'f2p') {
      critRate = Math.max(30, critRate - 9);
      critDmg = Math.max(70, critDmg - 28);
      dmgBonusPct = Math.max(15, dmgBonusPct - 12);
    }

    const reactionBonusPct = (STELLAR_CHAR_IDS.has(id) || LUNAR_CHAR_IDS.has(id))
      ? (tier === 'r1' ? 28 : (tier === 'f2p' ? 10 : 18))
      : 0;

    const weapon = _pickWeaponForTier(b, tier);
    const artifactSet = (Array.isArray(b.bestArtifacts) && b.bestArtifacts[0] && b.bestArtifacts[0].set)
      ? b.bestArtifacts[0].set
      : 'Combinación 2p + 2p';

    const artBuffs = _detectArtifactBuffs(artifactSet);
    const profile = SUPPORT_BUFF_PROFILES[id] || {};
    const teamBuffs = {
      atkPct: Math.max(Number(profile.atkPct) || 0, artBuffs.atkPct),
      flatAtk: (Number(profile.flatAtk) || 0) + artBuffs.flatAtk,
      dmgBonusPct: (Number(profile.dmgBonusPct) || 0) + artBuffs.dmgBonusPct,
      em: Math.max(Number(profile.em) || 0, artBuffs.em),
      resShredPct: Math.min(60, Math.max(Number(profile.resShredPct) || 0, artBuffs.resShredPct)),
      defShredPct: (Number(profile.defShredPct) || 0) + artBuffs.defShredPct,
      critRatePct: (Number(profile.critRatePct) || 0) + artBuffs.critRatePct,
      artifactSetBuffIds: artBuffs.matchedIds
    };

    const burstCost = (id === 'mavuika' || id === 'skirk')
      ? 0
      : (profile.burstCost !== undefined ? profile.burstCost : (isMain ? 60 : 70));
    const particlesGen = profile.particles !== undefined ? profile.particles : (isMain ? 4 : 3.5);

    return {
      id: id,
      name: nameEs,
      element: element,
      weaponType: String(b.weaponType || 'Sword'),
      icon: b.icon || '',
      role: String(b.role || roleCat),
      roleCategory: roleCat,
      scalingType: scalingType,
      scalingKind: scalingKind,
      scalingLabel: String(b.scalingLabel || scalingKind),
      weapon: weapon,
      artifactSet: artifactSet,
      investment: tier,
      charLevel: 90,
      scalingStat: scalingStat,
      em: em,
      critRate: critRate,
      critDmg: critDmg,
      dmgBonusPct: dmgBonusPct,
      reactionBonusPct: reactionBonusPct,
      currentErPct: currentErPct,
      burstCost: burstCost,
      flatEnergy: id === 'anastasya' ? 6 : 0,
      particlesGen: particlesGen,
      teamBuffs: teamBuffs,
      isSustain: Boolean(isSustainRole || profile.isSustain)
    };
  }

  function _pickReactionForMember(member, teamReactionInfo) {
    const el = String(member.element || '');
    const id = String(member.id || '').toLowerCase();
    const list = (teamReactionInfo && teamReactionInfo.list) || [];
    const hasId = function (rId) { return list.some(function (x) { return x.id === rId; }); };

    if (hasId('stellar_conduct') && (STELLAR_CHAR_IDS.has(id) || el === 'Cryo' || el === 'Electro')) {
      return { reaction: 'stellar_conduct', isDirectTalent: STELLAR_CHAR_IDS.has(id) };
    }
    if (hasId('lunar_charged') && (LUNAR_CHAR_IDS.has(id) || el === 'Electro' || el === 'Hydro')) {
      return { reaction: 'lunar_charged', isDirectTalent: LUNAR_CHAR_IDS.has(id) };
    }
    if (hasId('lunar_bloom') && (LUNAR_CHAR_IDS.has(id) || el === 'Dendro')) {
      return { reaction: 'lunar_bloom', isDirectTalent: LUNAR_CHAR_IDS.has(id) };
    }
    if (hasId('hyperbloom') && (id === 'kuki_shinobu' || id === 'raiden')) {
      return { reaction: 'hyperbloom', isDirectTalent: false };
    }
    if (hasId('melt_rev') && el === 'Pyro') return { reaction: 'melt_fwd', isDirectTalent: false };
    if (hasId('melt_rev') && el === 'Cryo') return { reaction: 'melt_rev', isDirectTalent: false };
    if (hasId('vape_rev') && el === 'Pyro') return { reaction: 'vape_rev', isDirectTalent: false };
    if (hasId('aggravate') && el === 'Electro') return { reaction: 'aggravate', isDirectTalent: false };
    if (hasId('aggravate') && el === 'Dendro') return { reaction: 'spread', isDirectTalent: false };
    if (hasId('swirl') && el === 'Anemo') return { reaction: 'swirl', isDirectTalent: false };
    return { reaction: 'none', isDirectTalent: false };
  }

  function buildDefaultTeamActions(members) {
    const valid = Array.isArray(members) ? members : [];
    const rxInfo = detectTeamReactions(valid);

    const priorityOf = function (m) {
      if (!m) return 99;
      if (m.roleCategory === 'main_dps') return 3;
      if (m.roleCategory === 'sub_dps') return 2;
      if (m.roleCategory === 'healer_shield' || m.roleCategory === 'healer_shielder') return 1;
      return 0;
    };

    const indexed = valid
      .map(function (m, idx) { return { m: m, idx: idx, p: priorityOf(m) }; })
      .filter(function (x) { return Boolean(x.m); })
      .sort(function (a, b) { return a.p - b.p || a.idx - b.idx; });

    const mainCount = valid.filter(function (m) { return m && m.roleCategory === 'main_dps'; }).length;
    const isDualCarry = mainCount >= 2;

    const actions = [];
    for (let i = 0; i < indexed.length; i++) {
      const m = indexed[i].m;
      const idx = indexed[i].idx;
      const rx = _pickReactionForMember(m, rxInfo);
      const isHp = m.scalingKind === 'HP';
      const isDef = m.scalingKind === 'DEF';
      const baseScale = isHp ? 1 : (isDef ? 1 : 1);

      if (m.roleCategory === 'main_dps') {
        actions.push({
          memberIndex: idx,
          actionTag: 'E → Q',
          label: 'Apertura E + Q',
          talentPct: isHp ? 24 : 340 * baseScale,
          hits: 2,
          durationSec: isDualCarry ? 2.1 : 2.6,
          hitlagFrames: 6,
          reaction: rx.reaction,
          isDirectTalent: rx.isDirectTalent,
          buffNote: 'Ventana de buffs'
        });
        actions.push({
          memberIndex: idx,
          actionTag: 'Combo',
          label: isDualCarry ? 'Ventana rápida' : 'Combo principal',
          talentPct: isHp ? 14.5 : 215 * baseScale,
          hits: isHp ? (isDualCarry ? 12 : 18) : (isDualCarry ? 4 : 6),
          durationSec: isDualCarry ? 4.6 : 7.4,
          hitlagFrames: isDualCarry ? 12 : 18,
          reaction: rx.reaction === 'melt_fwd' || rx.reaction === 'vape_rev' ? rx.reaction : 'none',
          isDirectTalent: rx.isDirectTalent,
          buffNote: 'On-field DPS'
        });
      } else if (m.roleCategory === 'sub_dps') {
        actions.push({
          memberIndex: idx,
          actionTag: 'E → Q',
          label: 'Skill + Burst (Off-field)',
          talentPct: isHp ? 18 : 260,
          hits: isHp ? 6 : 5,
          durationSec: 2.4,
          hitlagFrames: 0,
          reaction: rx.reaction,
          isDirectTalent: rx.isDirectTalent,
          buffNote: 'Daño fuera de campo'
        });
      } else {
        actions.push({
          memberIndex: idx,
          actionTag: m.burstCost > 0 ? 'E → Q' : 'E',
          label: m.teamBuffs && m.teamBuffs.resShredPct > 0 ? 'Setup + Buff/RES' : 'Setup de equipo',
          talentPct: isHp ? 12 : 165,
          hits: m.id === 'kuki_shinobu' ? 6 : 2,
          durationSec: 2.1,
          hitlagFrames: 0,
          reaction: m.id === 'kuki_shinobu' ? 'hyperbloom' : (m.element === 'Anemo' ? 'swirl' : 'none'),
          isDirectTalent: false,
          buffNote: m.isSustain ? 'Sustain + Buff' : 'Buff de equipo'
        });
      }
    }
    return actions;
  }

  function analyzeTeamHealth(members, simResult) {
    const valid = (Array.isArray(members) ? members : []).filter(Boolean);
    const checks = [];
    let score = 0;

    // 1. Sinergia de reacciones y resonancias
    const rxCount = (simResult.reactions || []).length;
    const resCount = (simResult.resonances || []).length;
    if (rxCount > 0 && (simResult.teamBuffsApplied.resShredPct > 0 || resCount > 0)) {
      score += 30;
      checks.push({
        level: 'good',
        title: 'Sinergia y buffs cubiertos',
        detail: `${simResult.reactions[0].label} + ${simResult.teamBuffsApplied.resShredPct}% reducción RES.`
      });
    } else if (rxCount > 0) {
      score += 22;
      checks.push({
        level: 'warn',
        title: 'Sinergia buena, falta bajar RES',
        detail: 'Sumar Anemo (Sombra Verde), Xilonen o Chevreuse suele subir ~20–28% el DPS.'
      });
    } else {
      score += 10;
      checks.push({
        level: 'warn',
        title: 'Equipo sin reacción fuerte',
        detail: 'Combina elementos compatibles para multiplicar el daño de la rotación.'
      });
    }

    // 2. Composición de roles (DPS + Sustain)
    const hasMain = valid.some(function (m) { return m.roleCategory === 'main_dps'; });
    const hasSustain = valid.some(function (m) { return m.isSustain; });
    if (hasMain && hasSustain) {
      score += 25;
      checks.push({
        level: 'good',
        title: 'Roles bien equilibrados',
        detail: 'Tienes carry principal y curación/escudo para rotaciones cómodas.'
      });
    } else if (hasMain) {
      score += 15;
      checks.push({
        level: 'warn',
        title: 'Sin healer o escudero claro',
        detail: 'El DPS teórico es alto, pero en Abismo te costará sostener la rotación sin sustain.'
      });
    } else {
      score += 12;
      checks.push({
        level: 'warn',
        title: 'Estilo Quickswap (sin hypercarry)',
        detail: 'Funciona si todos aportan daño y recarga consistente en cada cambio.'
      });
    }

    // 3. Energía (ER% de los 4 personajes)
    const lowEr = (simResult.perCharacter || []).filter(function (c) { return c.erStatus === 'low'; });
    const tightEr = (simResult.perCharacter || []).filter(function (c) { return c.erStatus === 'tight'; });
    if (lowEr.length === 0 && tightEr.length === 0) {
      score += 25;
      checks.push({
        level: 'good',
        title: 'Recarga de Energía al día',
        detail: 'Los 4 integrantes logran tirar Definitiva (Q) cada rotación.'
      });
    } else if (lowEr.length === 0) {
      score += 18;
      checks.push({
        level: 'warn',
        title: `ER% ajustado (${tightEr.map(function (c) { return c.name; }).join(', ')})`,
        detail: 'Un arma de Favonius o 10–15% más de Recarga hará el ciclo más fluido.'
      });
    } else {
      score += 8;
      checks.push({
        level: 'bad',
        title: `Falta ER% en ${lowEr.map(function (c) { return c.name; }).join(', ')}`,
        detail: 'Sin recarga suficiente perderás DPS esperando la Definitiva (Q).'
      });
    }

    // 4. Duración y ping
    if (simResult.totalDurationSec <= 22.5 && simResult.pingPenaltyPct < 6) {
      score += 20;
      checks.push({
        level: 'good',
        title: `Rotación ágil (${simResult.totalDurationSec.toFixed(1)} s)`,
        detail: `Pérdida por ping baja (-${simResult.pingPenaltyPct.toFixed(1)}% con ${simResult.pingMs} ms).`
      });
    } else if (simResult.pingPenaltyPct >= 6) {
      score += 12;
      checks.push({
        level: 'warn',
        title: `Ping alto impacta (-${simResult.pingPenaltyPct.toFixed(1)}% DPS)`,
        detail: `Con ${simResult.pingMs} ms conviene reducir cambios innecesarios (swaps) y no abusar del pre-funneling.`
      });
    } else {
      score += 14;
      checks.push({
        level: 'warn',
        title: `Rotación larga (${simResult.totalDurationSec.toFixed(1)} s)`,
        detail: 'Intenta compactar a 18–21 s para no perder ventanas de buffs.'
      });
    }

    let grade = 'C';
    let headline = 'Equipo funcional con margen de mejora';
    let summary = 'Revisa los avisos de abajo para mejorar la energía o los buffs del equipo.';
    if (score >= 86) {
      grade = 'S';
      headline = 'Equipo meta listo para Abismo';
      summary = 'Sinergia sólida, buena recarga en los 4 integrantes y ventana de daño bien aprovechada.';
    } else if (score >= 70) {
      grade = 'A';
      headline = 'Equipo muy sólido y equilibrado';
      summary = 'Buen daño total; afinar ER% o un buff de equipo puede subirlo a nivel S.';
    } else if (score >= 52) {
      grade = 'B';
      headline = 'Equipo competente pero mejorable';
      summary = 'Cumple para contenido diario y Abismo medio; revisa los puntos ámbar/rojo.';
    }

    return {
      score: score,
      grade: grade,
      headline: headline,
      summary: summary,
      checks: checks
    };
  }

  function simulateTeamRotation(teamConfig) {
    const cfg = teamConfig || {};
    const members = Array.isArray(cfg.members) ? cfg.members.slice(0, 4) : [];
    const actions = (Array.isArray(cfg.actions) && cfg.actions.length > 0)
      ? cfg.actions
      : buildDefaultTeamActions(members);

    const enemyLevel = Number(cfg.enemyLevel) || 100;
    const baseResPct = cfg.baseResPct !== undefined ? Number(cfg.baseResPct) : 10;
    const pingMs = Math.max(0, Number(cfg.pingMs) || 60);
    const extraBuffs = cfg.extraTeamBuffs || {};

    const resonances = detectElementalResonances(members);
    const rxInfo = detectTeamReactions(members);

    const teamBuffs = {
      atkPct: Number(extraBuffs.atkPct) || 0,
      hpPct: Number(extraBuffs.hpPct) || 0,
      flatAtk: Number(extraBuffs.flatAtk) || 0,
      dmgBonusPct: Number(extraBuffs.dmgBonusPct) || 0,
      em: Number(extraBuffs.em) || 0,
      resShredPct: Number(extraBuffs.resShredPct) || 0,
      defShredPct: Number(extraBuffs.defShredPct) || 0,
      defIgnorePct: Number(extraBuffs.defIgnorePct) || 0,
      critRatePct: Number(extraBuffs.critRatePct) || 0,
      extraElectroParticles: 0
    };

    for (let i = 0; i < resonances.length; i++) {
      const b = resonances[i].bonuses || {};
      teamBuffs.atkPct += Number(b.atkPct) || 0;
      teamBuffs.hpPct += Number(b.hpPct) || 0;
      teamBuffs.em += Number(b.em) || 0;
      teamBuffs.dmgBonusPct += Number(b.dmgBonusPct) || 0;
      teamBuffs.critRatePct += Number(b.critRatePct) || 0;
      teamBuffs.extraElectroParticles += Number(b.extraElectroParticles) || 0;
    }

    // Evitar doble conteo de sets que no se acumulan (ej. 2x Pergamino Héroe, 2x Nobleza, 2x Sombra Verde)
    const seenArtifactBuffIds = new Set();
    for (let i = 0; i < members.length; i++) {
      const m = members[i];
      if (!m) continue;
      const artInfo = _detectArtifactBuffs(m.artifactSet);
      const profile = SUPPORT_BUFF_PROFILES[String(m.id || '').toLowerCase()] || {};
      teamBuffs.atkPct += Number(profile.atkPct) || 0;
      teamBuffs.flatAtk += Number(profile.flatAtk) || 0;
      teamBuffs.dmgBonusPct += Number(profile.dmgBonusPct) || 0;
      teamBuffs.em += Number(profile.em) || 0;
      teamBuffs.resShredPct += Number(profile.resShredPct) || 0;
      teamBuffs.defShredPct += Number(profile.defShredPct) || 0;
      teamBuffs.critRatePct += Number(profile.critRatePct) || 0;

      for (let k = 0; k < artInfo.matchedIds.length; k++) {
        const ruleId = artInfo.matchedIds[k];
        if (seenArtifactBuffIds.has(ruleId)) continue;
        seenArtifactBuffIds.add(ruleId);
        const rule = ARTIFACT_TEAM_BUFFS.find(function (r) { return r.id === ruleId; });
        if (!rule) continue;
        const rb = rule.bonuses;
        // No duplicar si el soporte ya incluye el efecto de su set BiS en SUPPORT_BUFF_PROFILES
        if (ruleId === 'cinder' && (Number(profile.dmgBonusPct) || 0) >= 40) continue;
        if (ruleId === 'vv' && (Number(profile.resShredPct) || 0) >= 40) continue;
        if (ruleId === 'noblesse' && (Number(profile.atkPct) || 0) >= 20) continue;
        if (ruleId === 'millelith' && (Number(profile.atkPct) || 0) >= 20) continue;
        if (ruleId === 'deepwood' && (Number(profile.resShredPct) || 0) >= 30) continue;
        teamBuffs.atkPct += Number(rb.atkPct) || 0;
        teamBuffs.flatAtk += Number(rb.flatAtk) || 0;
        teamBuffs.dmgBonusPct += Number(rb.dmgBonusPct) || 0;
        teamBuffs.em += Number(rb.em) || 0;
        teamBuffs.resShredPct += Number(rb.resShredPct) || 0;
        teamBuffs.defShredPct += Number(rb.defShredPct) || 0;
        teamBuffs.critRatePct += Number(rb.critRatePct) || 0;
      }
    }

    teamBuffs.resShredPct = Math.min(120, teamBuffs.resShredPct);
    teamBuffs.defShredPct = Math.min(90, teamBuffs.defShredPct);
    teamBuffs.dmgBonusPct = Math.min(180, teamBuffs.dmgBonusPct);

    const charAgg = members.map(function (m, idx) {
      return {
        memberIndex: idx,
        id: m ? m.id : `slot_${idx}`,
        name: m ? m.name : `Slot ${idx + 1}`,
        element: m ? m.element : 'Omni',
        color: m ? (ELEMENT_COLORS[m.element] || '#94a3b8') : '#64748b',
        icon: m ? (m.icon || '') : '',
        role: m ? (m.roleCategory || 'support') : 'support',
        weapon: m ? (m.weapon || '') : '',
        artifactSet: m ? (m.artifactSet || '') : '',
        totalDamage: 0,
        fieldTimeSec: 0,
        currentErPct: m ? (Number(m.currentErPct) || 100) : 100,
        burstCost: m ? (Number(m.burstCost) || 0) : 0
      };
    });

    const timelineSteps = [];
    let cursorSec = 0;
    let totalHitlagFrames = 0;
    let swapsCount = 0;
    let prevMemberIdx = -1;
    let teamTotalDamage = 0;

    for (let i = 0; i < actions.length; i++) {
      const act = actions[i];
      if (!act) continue;
      const mIdx = Math.max(0, Math.min(members.length - 1, Number(act.memberIndex) || 0));
      const m = members[mIdx];
      if (!m) continue;

      if (prevMemberIdx !== -1 && prevMemberIdx !== mIdx) swapsCount++;
      prevMemberIdx = mIdx;

      const hits = Math.max(1, Math.round(Number(act.hits) || 1));
      const baseDurSec = Math.max(0.4, Number(act.durationSec) || 1.5);
      const hitlagFrames = Math.max(0, Number(act.hitlagFrames) || 0);
      totalHitlagFrames += hitlagFrames;

      // Aplicar buffs de equipo según el tipo de escalado del personaje
      let effScale = Number(m.scalingStat) || 1800;
      if (m.scalingKind === 'ATK') {
        const refBaseAtk = 820;
        effScale += refBaseAtk * (teamBuffs.atkPct / 100) + teamBuffs.flatAtk;
      } else if (m.scalingKind === 'HP') {
        effScale *= (1 + teamBuffs.hpPct / 100);
      }

      const effCr = Math.min(100, Math.max(0, (Number(m.critRate) || 0) + teamBuffs.critRatePct));
      const effEm = Math.max(0, (Number(m.em) || 0) + teamBuffs.em);
      const effDmg = Math.max(0, (Number(m.dmgBonusPct) || 0) + teamBuffs.dmgBonusPct);

      const hitRes = calcHitDamage({
        charLevel: Number(m.charLevel) || 90,
        enemyLevel: enemyLevel,
        scalingStat: effScale,
        talentPct: Number(act.talentPct) || 0,
        flatBaseBonus: 0,
        dmgBonusPct: effDmg,
        em: effEm,
        critRate: effCr / 100,
        critDmg: (Number(m.critDmg) || 0) / 100,
        reaction: act.reaction || 'none',
        reactionBonusPct: Number(m.reactionBonusPct) || 0,
        isDirectTalent: Boolean(act.isDirectTalent),
        baseResPct: baseResPct,
        resShredPct: teamBuffs.resShredPct,
        defShredPct: teamBuffs.defShredPct,
        defIgnorePct: teamBuffs.defIgnorePct
      });

      const stepDmg = hitRes.avg * hits;
      teamTotalDamage += stepDmg;
      charAgg[mIdx].totalDamage += stepDmg;
      charAgg[mIdx].fieldTimeSec += baseDurSec;

      timelineSteps.push({
        index: i,
        memberIndex: mIdx,
        memberId: m.id,
        memberName: m.name,
        element: m.element,
        color: ELEMENT_COLORS[m.element] || '#94a3b8',
        icon: m.icon || '',
        actionTag: act.actionTag || 'E',
        label: act.label || 'Acción',
        talentPct: Number(act.talentPct) || 0,
        hits: hits,
        reaction: act.reaction || 'none',
        isDirectTalent: Boolean(act.isDirectTalent),
        buffNote: act.buffNote || '',
        startSec: cursorSec,
        endSec: cursorSec + baseDurSec,
        durationSec: baseDurSec,
        hitlagFrames: hitlagFrames,
        avgDamage: stepDmg,
        sharePct: 0,
        multipliers: hitRes.multipliers
      });
      cursorSec += baseDurSec;
    }

    const baseAnimSec = Math.max(1, cursorSec);
    const hitlagSec = totalHitlagFrames / BASE_FPS;
    const swapBaseSec = (swapsCount * DEFAULT_BASE_SWAP_FRAMES) / BASE_FPS;
    const pingOverheadSec = (swapsCount * pingMs) / 1000;
    const baselinePingSec = (swapsCount * BASELINE_PING_MS) / 1000;

    const totalDurationSec = Math.max(1, baseAnimSec + hitlagSec + swapBaseSec + pingOverheadSec);
    const baselineDurationSec = Math.max(1, baseAnimSec + hitlagSec + swapBaseSec + baselinePingSec);

    const teamDps = teamTotalDamage / totalDurationSec;
    const baselineTeamDps30ms = teamTotalDamage / baselineDurationSec;
    const pingPenaltyPct = baselineTeamDps30ms > 0
      ? ((baselineTeamDps30ms - teamDps) / baselineTeamDps30ms) * 100
      : 0;

    for (let i = 0; i < timelineSteps.length; i++) {
      timelineSteps[i].sharePct = teamTotalDamage > 0 ? (timelineSteps[i].avgDamage / teamTotalDamage) * 100 : 0;
    }

    // Cálculo realista de ER% por integrante (estándar KQM: 2 rotaciones E, Favonius y drops de jefe)
    const favCount = members.filter(function (m) {
      return m && /favonius/i.test(String(m.weapon || ''));
    }).length;
    const totalFieldSec = charAgg.reduce(function (sum, c) { return sum + c.fieldTimeSec; }, 0) || 1;
    const perCharacter = charAgg.map(function (c, idx) {
      const m = members[idx];
      const particles = [];
      for (let j = 0; j < members.length; j++) {
        const src = members[j];
        if (!src) continue;
        const pCount = (Number(src.particlesGen) || 3.5) * 1.45;
        const sameEl = src.element === c.element;
        const isSelf = j === idx;
        particles.push({
          type: sameEl ? 'same' : 'diff',
          onField: isSelf,
          count: pCount
        });
      }
      if (favCount > 0) {
        const isFavCarrier = m && /favonius/i.test(String(m.weapon || ''));
        particles.push({ type: 'clear', onField: isFavCarrier, count: favCount * 3 });
      }
      if (teamBuffs.extraElectroParticles > 0) {
        particles.push({ type: c.element === 'Electro' ? 'same' : 'diff', onField: false, count: teamBuffs.extraElectroParticles });
      }
      // Partículas neutras de combate (umbrales HP de enemigos / jefes)
      particles.push({ type: 'clear', onField: c.role === 'main_dps', count: 5 });

      const erInfo = calcEnergyRequirement({
        burstCost: c.burstCost,
        flatEnergy: m ? (Number(m.flatEnergy) || 0) : 0,
        pingMs: pingMs,
        particles: particles
      });
      const reqEr = Number.isFinite(erInfo.requiredErPct) ? Math.ceil(erInfo.requiredErPct) : 300;
      let erStatus = 'ok';
      if (c.burstCost > 0) {
        if (c.currentErPct + 1 < reqEr - 15) erStatus = 'low';
        else if (c.currentErPct < reqEr) erStatus = 'tight';
      }

      return {
        ...c,
        dps: c.totalDamage / totalDurationSec,
        sharePct: teamTotalDamage > 0 ? (c.totalDamage / teamTotalDamage) * 100 : 0,
        fieldTimePct: (c.fieldTimeSec / totalFieldSec) * 100,
        erRequiredPct: c.burstCost > 0 ? reqEr : 100,
        erStatus: erStatus,
        preFunnelWarning: erInfo.preFunnelWarning
      };
    });

    // Ventanas visuales de buffs activos para el timeline
    const buffWindows = [];
    if (teamBuffs.resShredPct > 0) {
      buffWindows.push({ label: `RES -${Math.round(teamBuffs.resShredPct)}%`, startPct: 12, widthPct: 76, color: '#14b8a6' });
    }
    if (teamBuffs.dmgBonusPct > 0) {
      buffWindows.push({ label: `Bono Daño +${Math.round(teamBuffs.dmgBonusPct)}%`, startPct: 18, widthPct: 74, color: '#3b82f6' });
    }
    if (teamBuffs.atkPct > 0 || teamBuffs.flatAtk > 0) {
      const atkTxt = [
        teamBuffs.atkPct > 0 ? `+${Math.round(teamBuffs.atkPct)}% ATQ` : '',
        teamBuffs.flatAtk > 0 ? `+${Math.round(teamBuffs.flatAtk)} ATQ` : ''
      ].filter(Boolean).join(' ');
      buffWindows.push({ label: atkTxt, startPct: 24, widthPct: 68, color: '#f59e0b' });
    }
    if (teamBuffs.em > 0) {
      buffWindows.push({ label: `+${Math.round(teamBuffs.em)} EM`, startPct: 10, widthPct: 80, color: '#22c55e' });
    }

    const result = {
      name: cfg.name || 'Equipo',
      teamTotalDamage: teamTotalDamage,
      teamDps: teamDps,
      baselineTeamDps30ms: baselineTeamDps30ms,
      pingPenaltyPct: pingPenaltyPct,
      baseAnimSec: baseAnimSec,
      hitlagSec: hitlagSec,
      swapBaseSec: swapBaseSec,
      pingOverheadSec: pingOverheadSec,
      totalDurationSec: totalDurationSec,
      baselineDurationSec: baselineDurationSec,
      swapsCount: swapsCount,
      pingMs: pingMs,
      resonances: resonances,
      reactions: rxInfo.list,
      primaryReaction: rxInfo.primary,
      teamBuffsApplied: teamBuffs,
      buffWindows: buffWindows,
      perCharacter: perCharacter,
      timelineSteps: timelineSteps
    };

    result.diagnosis = analyzeTeamHealth(members, result);
    return result;
  }

  function compareTeamRotations(configOrResA, configOrResB) {
    const a = (configOrResA && configOrResA.teamDps !== undefined)
      ? configOrResA
      : simulateTeamRotation(configOrResA);
    const b = (configOrResB && configOrResB.teamDps !== undefined)
      ? configOrResB
      : simulateTeamRotation(configOrResB);

    const deltaDpsAbs = b.teamDps - a.teamDps;
    const deltaDpsPct = a.teamDps > 0 ? (deltaDpsAbs / a.teamDps) * 100 : 0;
    const deltaDamagePct = a.teamTotalDamage > 0
      ? ((b.teamTotalDamage - a.teamTotalDamage) / a.teamTotalDamage) * 100
      : 0;
    const deltaDurationSec = b.totalDurationSec - a.totalDurationSec;
    const winner = Math.abs(deltaDpsPct) < 0.05 ? 'tie' : (deltaDpsPct > 0 ? 'B' : 'A');

    const perCharDelta = b.perCharacter.map(function (cb, i) {
      const ca = a.perCharacter[i] || { dps: 0, sharePct: 0, name: cb.name };
      return {
        slot: i,
        name: cb.name,
        deltaDps: cb.dps - ca.dps,
        deltaSharePct: cb.sharePct - ca.sharePct
      };
    });

    return {
      a: a,
      b: b,
      deltaDpsAbs: deltaDpsAbs,
      deltaDpsPct: deltaDpsPct,
      deltaDamagePct: deltaDamagePct,
      deltaDurationSec: deltaDurationSec,
      winner: winner,
      perCharDelta: perCharDelta
    };
  }

  const TEAM_PRESETS = {
    anastasya_stellar: {
      id: 'anastasya_stellar',
      name: 'Anastasia Estelar',
      subtitle: 'Conducto Estelar · v7.3',
      tag: 'v7.3',
      memberIds: ['anastasya', 'danica', 'mitya', 'xilonen']
    },
    mitya_stellar: {
      id: 'mitya_stellar',
      name: 'Mitya Premium',
      subtitle: 'Estelar + Hydro · v7.2',
      tag: 'Meta',
      memberIds: ['mitya', 'sandrone', 'columbina', 'xilonen']
    },
    mavuika_melt: {
      id: 'mavuika_melt',
      name: 'Mavuika Derretido',
      subtitle: 'Melt Forward',
      tag: 'Meta',
      memberIds: ['mavuika', 'citlali', 'xilonen', 'bennett']
    },
    neuvillette_hyper: {
      id: 'neuvillette_hyper',
      name: 'Neuvillette Hyper',
      subtitle: 'Cargados Hydro',
      tag: 'T0',
      memberIds: ['neuvillette', 'furina', 'kazuha', 'xilonen']
    },
    arlecchino_vape: {
      id: 'arlecchino_vape',
      name: 'Arlecchino Vape',
      subtitle: 'Vaporizado clásico',
      tag: 'Fácil',
      memberIds: ['arlecchino', 'yelan', 'kazuha', 'bennett']
    },
    alhaitham_hyperbloom: {
      id: 'alhaitham_hyperbloom',
      name: 'Alhaitham Hyperbloom',
      subtitle: 'Muy amigable F2P',
      tag: 'F2P',
      memberIds: ['alhaitham', 'nahida', 'xingqiu', 'kuki_shinobu']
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
    ELEMENT_COLORS: ELEMENT_COLORS,
    ELEMENTAL_RESONANCES: ELEMENTAL_RESONANCES,
    BASE_FPS: BASE_FPS,
    BASELINE_PING_MS: BASELINE_PING_MS,
    DEFAULT_BASE_SWAP_FRAMES: DEFAULT_BASE_SWAP_FRAMES,
    ROTATION_PRESETS: ROTATION_PRESETS,
    TEAM_PRESETS: TEAM_PRESETS,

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
    compareRotations: compareRotations,

    detectElementalResonances: detectElementalResonances,
    detectTeamReactions: detectTeamReactions,
    estimateCharacterStatsFromBuild: estimateCharacterStatsFromBuild,
    buildDefaultTeamActions: buildDefaultTeamActions,
    analyzeTeamHealth: analyzeTeamHealth,
    simulateTeamRotation: simulateTeamRotation,
    compareTeamRotations: compareTeamRotations
  };
});
