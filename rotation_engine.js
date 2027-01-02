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
      name: 'Anastasia (Conducto Estelar — v7.3)',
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
        label: 'Alba Argéntea R1 (BiS)',
        charLevel: 90,
        scalingStat: 2450,
        em: 140,
        critRate: 85,
        critDmg: 235,
        dmgBonusPct: 96,
        reactionBonusPct: 25
      },
      setupB: {
        label: 'Visión de Jade R5 (F2P)',
        charLevel: 90,
        scalingStat: 2100,
        em: 100,
        critRate: 75,
        critDmg: 195,
        dmgBonusPct: 80,
        reactionBonusPct: 15
      },
      actions: [
        { name: 'Habilidad Elemental (E)', talentPct: 265, hits: 2, animFrames: 95, hitlagFrames: 0, reaction: 'stellar_conduct', isDirectTalent: true },
        { name: 'Procs Conducto Estelar', talentPct: 0, hits: 5, animFrames: 260, hitlagFrames: 0, reaction: 'stellar_conduct', isDirectTalent: false },
        { name: 'Definitiva (Q)', talentPct: 420, hits: 3, animFrames: 150, hitlagFrames: 0, reaction: 'stellar_conduct', isDirectTalent: true },
        { name: 'Ataques Cargados / Combo', talentPct: 215, hits: 5, animFrames: 160, hitlagFrames: 18, reaction: 'none', isDirectTalent: false }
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
    'anastasya', 'danica', 'mitya', 'sandrone', 'odette', 'vesna', 'valeriy', 'alyosha', 'traveler_cryo'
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
    danica: { atkPct: 20, flatAtk: 0, dmgBonusPct: 25, em: 0, resShredPct: 20, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 70, particles: 4 },
    odette: { atkPct: 0, flatAtk: 0, dmgBonusPct: 30, em: 120, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: false, burstCost: 60, particles: 4 },
    vodyanitsa: { atkPct: 20, flatAtk: 0, dmgBonusPct: 28, em: 0, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 60, particles: 4 },
    alyosha: { atkPct: 25, flatAtk: 0, dmgBonusPct: 25, em: 80, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: false, burstCost: 70, particles: 4 },
    valeriy: { atkPct: 20, flatAtk: 0, dmgBonusPct: 20, em: 60, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 60, particles: 3.5 },
    durin: { atkPct: 20, flatAtk: 0, dmgBonusPct: 25, em: 0, resShredPct: 20, defShredPct: 0, critRatePct: 0, isSustain: false, burstCost: 60, particles: 4 },
    iansan: { atkPct: 25, flatAtk: 690, dmgBonusPct: 0, em: 0, resShredPct: 0, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 70, particles: 4 },
    nicole: { atkPct: 20, flatAtk: 0, dmgBonusPct: 35, em: 0, resShredPct: 15, defShredPct: 0, critRatePct: 0, isSustain: true, burstCost: 60, particles: 4 },
    prune: { atkPct: 0, flatAtk: 0, dmgBonusPct: 15, em: 0, resShredPct: 40, defShredPct: 0, critRatePct: 0, isSustain: false, burstCost: 60, particles: 4 },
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
    { id: 'song', match: /sonata de anta[ñn]o|song of days/i, bonuses: { flatAtk: 140 } },
    { id: 'furnace', match: /heart of the furnace|coraz[oó]n de la forja|coraz[oó]n del horno/i, bonuses: { atkPct: 12, reactionBonusPct: 50 } },
    { id: 'silken', match: /silken moon|serenata de la luna/i, bonuses: { em: 120 } },
    { id: 'celestial_gift', match: /celestial gift|don celestial/i, bonuses: { atkPct: 20, dmgBonusPct: 15 } }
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
    const out = { atkPct: 0, flatAtk: 0, dmgBonusPct: 0, em: 0, resShredPct: 0, defShredPct: 0, critRatePct: 0, reactionBonusPct: 0, matchedIds: matchedIds };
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
        out.reactionBonusPct += Number(b.reactionBonusPct) || 0;
      }
    }
    return out;
  }

  // Escala oficial aproximada de multiplicadores de talento (Nv. 1..15)
  const TALENT_LEVEL_SCALE = {
    1: 0.55,
    2: 0.59,
    3: 0.635,
    4: 0.68,
    5: 0.73,
    6: 0.78,
    7: 0.835,
    8: 0.89,
    9: 0.945,
    10: 1.0,
    11: 1.06,
    12: 1.125,
    13: 1.19,
    14: 1.255,
    15: 1.32
  };

  // Tipos de pulsación para la secuencia visual y cálculo de talento
  const ACTION_INPUT_TYPES = {
    e_tap: { id: 'e_tap', label: 'E (Pulsar)', short: 'E Pulsar', slot: 'e' },
    e_hold: { id: 'e_hold', label: 'E (Mantener)', short: 'E Mantener', slot: 'e' },
    e_hold_release: { id: 'e_hold_release', label: 'E (Mantener y soltar)', short: 'E Mant.+Soltar', slot: 'e' },
    q: { id: 'q', label: 'Q (Definitiva)', short: 'Q', slot: 'q' },
    na: { id: 'na', label: 'Normales (NA)', short: 'NA', slot: 'na' },
    ca: { id: 'ca', label: 'Cargados (CA)', short: 'CA', slot: 'na' },
    plunge: { id: 'plunge', label: 'Descendente', short: 'Plunge', slot: 'na' },
    dash_combo: { id: 'dash_combo', label: 'Combo + Dash', short: 'Combo', slot: 'na' }
  };

  // Mapeo de +3 niveles por C3/C5 (0=NA, 1=E, 2=Q)
  const BUILTIN_TALENT_BOOSTS = {
    mavuika: { C3: 2, C5: 1 },
    citlali: { C3: 1, C5: 2 },
    kazuha: { C3: 1, C5: 2 },
    bennett: { C3: 1, C5: 2 },
    furina: { C3: 2, C5: 1 },
    xilonen: { C3: 1, C5: 2 },
    arlecchino: { C3: 0, C5: 2 },
    neuvillette: { C3: 0, C5: 2 },
    nahida: { C3: 1, C5: 2 },
    mitya: { C3: 1, C5: 0 },
    anastasya: { C3: 2, C5: 1 },
    danica: { C3: 2, C5: 1 }
  };

  const ARTIFACT_2P_RULES = [
    { match: /c[oó]dice de obsidiana|obsidian codex/i, label: '+15% Daño en Alma Nocturna', bonus: { dmgBonusPct: 15 } },
    { match: /pergamino|cinder city|h[eé]roe de la ciudad/i, label: '+6 Energía / ER', bonus: { flatEnergyHint: 6 } },
    { match: /sombra verde|viridescent/i, label: '+15% Bono Anemo', bonus: { dmgBonusPct: 15, onlyElement: 'Anemo' } },
    { match: /bruja carmes[ií]|crimson witch/i, label: '+15% Bono Pyro', bonus: { dmgBonusPct: 15, onlyElement: 'Pyro' } },
    { match: /n[oó]mada del invierno|blizzard/i, label: '+15% Bono Cryo', bonus: { dmgBonusPct: 15, onlyElement: 'Cryo' } },
    { match: /furia del trueno|thundering fury/i, label: '+15% Bono Electro', bonus: { dmgBonusPct: 15, onlyElement: 'Electro' } },
    { match: /coraz[oó]n de las profundidades|heart of depth|ninfa|nymph/i, label: '+15% Bono Hydro', bonus: { dmgBonusPct: 15, onlyElement: 'Hydro' } },
    { match: /recuerdos del bosque|deepwood/i, label: '+15% Bono Dendro', bonus: { dmgBonusPct: 15, onlyElement: 'Dendro' } },
    { match: /petra arcaica|archaic petra/i, label: '+15% Bono Geo', bonus: { dmgBonusPct: 15, onlyElement: 'Geo' } },
    { match: /gladiador|reminiscencia|shimenawa|deceso|eco|advenimiento|epochal|nocturno|compa[ñn][ií]a/i, label: '+18% ATQ', bonus: { atkPct: 18 } },
    { match: /orquesta del errante|wanderer|sue[ñn]os [aá]ureos|gilded|flor olvidada|instructor|noche de la revelaci[oó]n/i, label: '+80 EM', bonus: { em: 80 } },
    { match: /emblema|exiliado|exile|scholar/i, label: '+20% ER', bonus: { erPct: 20 } },
    { match: /tenacidad|millelith|fulgor de vourukasha/i, label: '+20% Vida', bonus: { hpPct: 20 } },
    { match: /c[aá]scara|husk|defender/i, label: '+30% DEF', bonus: { defPct: 30 } },
    { match: /compa[ñn][ií]a dorada|golden troupe/i, label: '+20% Daño Elemental (E)', bonus: { dmgBonusPct: 20 } },
    { match: /nobleza|noblesse/i, label: '+20% Daño Definitiva (Q)', bonus: { dmgBonusPct: 15 } },
    { match: /cazador fantasmal|marechaussee/i, label: '+15% Daño NA/CA', bonus: { dmgBonusPct: 15 } }
  ];

  const ARTIFACT_4P_PERSONAL = [
    { match: /c[oó]dice de obsidiana|obsidian codex/i, bonus: { critRatePct: 40 } },
    { match: /advenimiento de una [eé]poca|epochal/i, bonus: { critRatePct: 40 } },
    { match: /cazador fantasmal|marechaussee/i, bonus: { critRatePct: 36 } },
    { match: /n[oó]mada del invierno|blizzard/i, bonus: { critRatePct: 20 } },
    { match: /bruja carmes[ií]|crimson witch/i, bonus: { dmgBonusPct: 7.5, reactionBonusPct: 15 } },
    { match: /sue[ñn]os [aá]ureos|gilded/i, bonus: { em: 150, atkPct: 14 } },
    { match: /compa[ñn][ií]a dorada|golden troupe/i, bonus: { dmgBonusPct: 50 } },
    { match: /emblema del destino|emblem/i, bonus: { dmgBonusPct: 45 } },
    { match: /reminiscencia|shimenawa/i, bonus: { dmgBonusPct: 50 } },
    { match: /c[aá]scara|husk/i, bonus: { defPct: 24, dmgBonusPct: 24 } },
    { match: /fragmento de la armon[ií]a|harmonic whimsy/i, bonus: { dmgBonusPct: 54 } },
    { match: /coraz[oó]n de las profundidades|heart of depth/i, bonus: { dmgBonusPct: 30 } },
    { match: /desencanto en las sombras|disenchantment in deep shadows/i, bonus: { atkPct: 18, reactionBonusPct: 40 } },
    { match: /scarlet proof/i, bonus: { atkPct: 18, critRatePct: 16, reactionBonusPct: 40 } },
    { match: /vientos alzantes|a day carved from rising winds/i, bonus: { atkPct: 18, critRatePct: 20, dmgBonusPct: 25 } },
    { match: /night of the sky/i, bonus: { em: 80, critRatePct: 30, reactionBonusPct: 20 } },
    { match: /long night'?s oath/i, bonus: { dmgBonusPct: 60 } },
    { match: /finale of the deep galleries/i, bonus: { dmgBonusPct: 60 } },
    { match: /empyrean sojourn|traves[ií]a emp[ií]rea/i, bonus: { dmgBonusPct: 25 } }
  ];

  function getTalentBoostForId(id, externalBoosts) {
    const key = String(id || '').toLowerCase();
    if (BUILTIN_TALENT_BOOSTS[key]) return BUILTIN_TALENT_BOOSTS[key];
    if (externalBoosts && typeof externalBoosts === 'object') {
      const direct = externalBoosts[id] || externalBoosts[key];
      if (direct) return direct;
    }
    return { C3: 1, C5: 2 };
  }

  function getEffectiveTalents(member, externalBoosts) {
    const raw = (member && member.talents) || {};
    const c = Math.max(0, Math.min(6, Math.round(Number(member && member.constellation) || 0)));
    const boostMap = getTalentBoostForId(member && member.id, externalBoosts);
    const slotNames = ['na', 'e', 'q'];
    const base = {
      na: Math.max(1, Math.min(10, Math.round(Number(raw.na) || 9))),
      e: Math.max(1, Math.min(10, Math.round(Number(raw.e) || 9))),
      q: Math.max(1, Math.min(10, Math.round(Number(raw.q) || 9)))
    };
    const bonus = { na: 0, e: 0, q: 0 };
    if (c >= 3 && boostMap.C3 !== undefined) {
      const s = slotNames[Number(boostMap.C3)];
      if (s) bonus[s] += 3;
    }
    if (c >= 5 && boostMap.C5 !== undefined) {
      const s = slotNames[Number(boostMap.C5)];
      if (s) bonus[s] += 3;
    }
    return {
      base: base,
      bonus: bonus,
      effective: {
        na: Math.min(15, base.na + bonus.na),
        e: Math.min(15, base.e + bonus.e),
        q: Math.min(15, base.q + bonus.q)
      }
    };
  }

  function getConstellationModifiers(member) {
    const id = String((member && member.id) || '').toLowerCase();
    const c = Math.max(0, Math.min(6, Math.round(Number(member && member.constellation) || 0)));
    const personal = { atkPct: 0, flatBaseAtk: 0, hpPct: 0, defPct: 0, em: 0, critRatePct: 0, critDmgPct: 0, dmgBonusPct: 0, dmgMult: 1.0 };
    const team = { atkPct: 0, flatAtk: 0, dmgBonusPct: 0, pyroDmgPct: 0, em: 0, resShredPct: 0, defShredPct: 0, critRatePct: 0, critDmgPct: 0, extraParticles: 0 };
    const notes = [];

    if (c === 0) return { personal: personal, team: team, notes: notes };

    if (id === 'mavuika') {
      if (c >= 1) { personal.atkPct += 40; notes.push('C1: +40% ATQ'); }
      if (c >= 2) { personal.flatBaseAtk += 200; team.defShredPct += 20; personal.dmgMult *= 1.32; notes.push('C2: +200 ATQ base, -20% DEF, +moto'); }
      if (c >= 4) { team.dmgBonusPct += 10; notes.push('C4: +10% Bono Daño equipo'); }
      if (c >= 6) { team.defShredPct += 20; personal.dmgMult *= 1.22; notes.push('C6: -20% DEF extra + Anillo'); }
    } else if (id === 'bennett') {
      if (c >= 1) { team.flatAtk += 130; notes.push('C1: +20% ATQ base en Q'); }
      if (c >= 6) { team.pyroDmgPct += 15; notes.push('C6: +15% Daño Pyro equipo'); }
    } else if (id === 'citlali') {
      if (c >= 1) { team.dmgBonusPct += 16; notes.push('C1: Bono plano EM al equipo'); }
      if (c >= 2) { team.em += 125; team.resShredPct += 20; notes.push('C2: +125 EM y -20% RES extra'); }
    } else if (id === 'kazuha') {
      if (c >= 1) { team.extraParticles += 2; notes.push('C1: E reset tras Q'); }
      if (c >= 2) { team.em += 200; notes.push('C2: +200 EM dentro de Q'); }
    } else if (id === 'furina') {
      if (c >= 1) { team.dmgBonusPct += 25; notes.push('C1: +25% Fanfare inicial'); }
      if (c >= 2) { personal.hpPct += 40; personal.dmgMult *= 1.2; notes.push('C2: +HP y fanfarria rápida'); }
      if (c >= 3) { team.dmgBonusPct += 20; notes.push('C3: +Bono Daño máximo Q'); }
    } else if (id === 'xilonen') {
      if (c >= 2) { team.atkPct += 45; notes.push('C2: Buff masivo según elemento'); }
      if (c >= 4) { team.dmgBonusPct += 12; notes.push('C4: Bono plano DEF'); }
    } else if (id === 'arlecchino') {
      if (c >= 1) { personal.dmgMult *= 1.24; notes.push('C1: +100% Máscara Muerte Roja'); }
      if (c >= 2) { personal.dmgMult *= 1.16; notes.push('C2: Nuke inicial Pacto Vital'); }
      if (c >= 6) { personal.critRatePct += 10; personal.critDmgPct += 70; notes.push('C6: +10/70 CRIT en Q'); }
    } else if (id === 'neuvillette') {
      if (c >= 1) { personal.dmgMult *= 1.24; notes.push('C1: +1 stack Dracónico libre'); }
      if (c >= 2) { personal.critDmgPct += 42; notes.push('C2: +42% Daño CRIT en CA'); }
      if (c >= 6) { personal.dmgMult *= 1.25; notes.push('C6: CA extendido + torrentes'); }
    } else if (id === 'nahida') {
      if (c >= 2) { team.defShredPct += 30; notes.push('C2: -30% DEF en Aceleración / CRIT Bloom'); }
    } else if (id === 'anastasya') {
      if (c >= 1) { personal.dmgMult *= 1.15; notes.push('C1: Mejora Estelar'); }
      if (c >= 2) { team.resShredPct += 18; personal.dmgMult *= 1.2; notes.push('C2: -18% RES y escalado Cryo'); }
      if (c >= 6) { personal.critDmgPct += 50; personal.dmgMult *= 1.22; notes.push('C6: Burst Estelar mejorado'); }
    } else if (id === 'mitya') {
      if (c >= 1) { personal.em += 120; notes.push('C1: +120 EM en rotación'); }
      if (c >= 2) { team.defShredPct += 18; personal.dmgMult *= 1.22; notes.push('C2: -18% DEF Estelar'); }
    } else {
      if (c >= 1) { personal.dmgMult *= 1.06; notes.push('C1: +6% rendimiento'); }
      if (c >= 2) { personal.dmgMult *= 1.14; notes.push('C2: +14% rendimiento'); }
      if (c >= 4) { personal.dmgMult *= 1.06; notes.push('C4: +6% rendimiento'); }
      if (c >= 6) { personal.dmgMult *= 1.20; notes.push('C6: +20% rendimiento'); }
    }
    return { personal: personal, team: team, notes: notes };
  }

  function getWeaponModifiers(weaponName, refinement, member) {
    const r = Math.max(1, Math.min(5, Math.round(Number(refinement) || 1)));
    const scale = 1 + (r - 1) * 0.25;
    const w = String(weaponName || '').toLowerCase();
    const personal = { atkPct: 0, flatBaseAtk: 0, em: 0, critRatePct: 0, critDmgPct: 0, dmgBonusPct: 0, erPct: 0 };
    const team = { atkPct: 0, dmgBonusPct: 0, em: 0, extraClearParticles: 0 };
    let baseAtkEst = 542;

    if (/mil soles abrasadores|blazing sun/i.test(w)) {
      baseAtkEst = 741;
      personal.atkPct += Math.round(28 * scale);
      personal.critDmgPct += Math.round(20 * scale);
      personal.critRatePct += 11;
    } else if (/vig[ií]a de las estrellas|starcaller/i.test(w)) {
      baseAtkEst = 542;
      personal.em += 365;
      team.dmgBonusPct += Math.round(28 * scale);
    } else if (/juramento por la libertad|freedom/i.test(w)) {
      baseAtkEst = 608;
      personal.em += 198;
      team.atkPct += Math.round(20 * scale);
      team.dmgBonusPct += Math.round(16 * scale);
    } else if (/favonius/i.test(w)) {
      baseAtkEst = 454;
      personal.erPct += 61.3;
      team.extraClearParticles += 3;
    } else if (/cuentos de cazadores|thrilling tales|ttds/i.test(w)) {
      baseAtkEst = 401;
      team.atkPct += 24 + (r - 1) * 6;
    } else if (/espada de madera|sapwood/i.test(w)) {
      baseAtkEst = 565;
      personal.erPct += 30.6;
    } else if (/m[eé]dula de la serpiente|serpent spine/i.test(w)) {
      baseAtkEst = 510;
      personal.critRatePct += 27.6;
      personal.dmgBonusPct += 30 + (r - 1) * 5;
    } else if (/alba arg[eé]ntea|silverdawn/i.test(w)) {
      baseAtkEst = 608;
      personal.critDmgPct += 66.2;
      personal.atkPct += Math.round(20 * scale);
    } else if (/marea de la primavera|torrents of spring/i.test(w)) {
      baseAtkEst = 674;
      personal.atkPct += 49.6;
      team.dmgBonusPct += Math.round(20 * scale);
    } else if (/colmillo leoardiente|blazing lionfang/i.test(w)) {
      baseAtkEst = 510;
      personal.erPct += 45.9;
      personal.atkPct += Math.round(16 * scale);
    } else if (/visi[oó]n de jade|jade vista/i.test(w)) {
      baseAtkEst = 510;
      personal.critDmgPct += 55.1;
      personal.dmgBonusPct += Math.round(16 * scale);
    } else if (/eleg[ií]a del fin|elegy for the end/i.test(w)) {
      baseAtkEst = 608;
      personal.erPct += 55.1;
      team.em += Math.round(100 * scale);
      team.atkPct += Math.round(20 * scale);
    } else if (/rito del flujo|tome of the eternal/i.test(w)) {
      baseAtkEst = 542;
      personal.critDmgPct += 88.2;
      personal.dmgBonusPct += Math.round(42 * scale);
    } else if (/semblante de la luna|crimson moon/i.test(w)) {
      baseAtkEst = 674;
      personal.critRatePct += 22.1;
      personal.dmgBonusPct += Math.round(36 * scale);
    } else if (r > 1) {
      personal.dmgBonusPct += (r - 1) * 4;
    }

    return { baseAtkEst: baseAtkEst, personal: personal, team: team, refinement: r };
  }

  function _get2pBonusForSet(setName, element) {
    const out = { atkPct: 0, hpPct: 0, defPct: 0, em: 0, erPct: 0, dmgBonusPct: 0, label: 'Bono 2p' };
    const text = String(setName || '');
    for (let i = 0; i < ARTIFACT_2P_RULES.length; i++) {
      const rule = ARTIFACT_2P_RULES[i];
      if (rule.match.test(text)) {
        out.label = rule.label;
        if (rule.bonus.onlyElement && rule.bonus.onlyElement !== element) return out;
        out.atkPct += Number(rule.bonus.atkPct) || 0;
        out.hpPct += Number(rule.bonus.hpPct) || 0;
        out.defPct += Number(rule.bonus.defPct) || 0;
        out.em += Number(rule.bonus.em) || 0;
        out.erPct += Number(rule.bonus.erPct) || 0;
        out.dmgBonusPct += Number(rule.bonus.dmgBonusPct) || 0;
        return out;
      }
    }
    return out;
  }

  function getArtifactBonuses(mode, set1, set2, element) {
    const is2p2p = mode === '2p2p' && set2;
    const personal = { atkPct: 0, hpPct: 0, defPct: 0, em: 0, erPct: 0, critRatePct: 0, dmgBonusPct: 0, reactionBonusPct: 0 };
    const b1 = _get2pBonusForSet(set1, element);
    personal.atkPct += b1.atkPct;
    personal.hpPct += b1.hpPct;
    personal.defPct += b1.defPct;
    personal.em += b1.em;
    personal.erPct += b1.erPct;
    personal.dmgBonusPct += b1.dmgBonusPct;

    if (is2p2p) {
      const b2 = _get2pBonusForSet(set2, element);
      personal.atkPct += b2.atkPct;
      personal.hpPct += b2.hpPct;
      personal.defPct += b2.defPct;
      personal.em += b2.em;
      personal.erPct += b2.erPct;
      personal.dmgBonusPct += b2.dmgBonusPct;
      return { mode: '2p2p', personal: personal, teamRuleIds: [], summary2p: `${b1.label} + ${b2.label}` };
    }

    const text = String(set1 || '');
    for (let i = 0; i < ARTIFACT_4P_PERSONAL.length; i++) {
      const r = ARTIFACT_4P_PERSONAL[i];
      if (r.match.test(text)) {
        personal.atkPct += Number(r.bonus.atkPct) || 0;
        personal.defPct += Number(r.bonus.defPct) || 0;
        personal.em += Number(r.bonus.em) || 0;
        personal.critRatePct += Number(r.bonus.critRatePct) || 0;
        personal.dmgBonusPct += Number(r.bonus.dmgBonusPct) || 0;
        personal.reactionBonusPct += Number(r.bonus.reactionBonusPct) || 0;
        break;
      }
    }
    const artTeam = _detectArtifactBuffs(set1);
    return { mode: '4p', personal: personal, teamRuleIds: artTeam.matchedIds, summary2p: b1.label };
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
    const baseAtk = Number(base.atk90) || (isMain ? 335 : 230);
    const baseHp = Number(base.hp90) || (scalingType.indexOf('HP') !== -1 ? 14200 : 11200);
    const baseDef = Number(base.def90) || (scalingType.indexOf('DEF') !== -1 ? 890 : 720);

    const tierScale = tier === 'r1' ? 1.1 : (tier === 'f2p' ? 0.9 : 1.0);
    let scalingStat = Math.round((baseAtk + (isMain ? 1820 : 1280)) * tierScale);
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
    let em = usesEm ? (scalingType.indexOf('EM') === 0 ? 680 : 240) : 140;
    if (id === 'kuki_shinobu') em = tier === 'r1' ? 980 : (tier === 'f2p' ? 760 : 880);
    if (id === 'mavuika') em = tier === 'r1' ? 230 : (tier === 'f2p' ? 160 : 200);
    if (tier === 'r1' && usesEm) em = Math.round(em * 1.12);
    if (tier === 'f2p' && usesEm) em = Math.round(em * 0.86);

    let critRate = isMain ? 62 : (isSub ? 64 : 42);
    let critDmg = isMain ? 195 : (isSub ? 142 : 95);
    let dmgBonusPct = isMain ? 46.6 : (isSub ? 46.6 : 15);
    let currentErPct = isMain ? 125 : (isSub ? 160 : 195);
    if (scalingType === 'ER' || scalingType === 'ATK_ER' || scalingType === 'DEF_ER') {
      currentErPct = Math.max(currentErPct, 220);
    }
    if (tier === 'r1') {
      critRate = Math.min(92, critRate + 6);
      critDmg += 30;
    } else if (tier === 'f2p') {
      critRate = Math.max(30, critRate - 8);
      critDmg = Math.max(70, critDmg - 24);
      dmgBonusPct = Math.max(15, dmgBonusPct - 10);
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
    const tLvl = tier === 'r1' ? 10 : (tier === 'f2p' ? 8 : 9);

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
      weaponRefinement: 1,
      artifactMode: '4p',
      artifactSet: artifactSet,
      artifactSet2: '',
      constellation: 0,
      talents: { na: tLvl, e: tLvl, q: tLvl },
      investment: tier,
      charLevel: 90,
      baseAtk90: baseAtk,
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

  const ROTATION_DIAG_COPY = {
    es: {
      synGoodTitle: 'Sinergia y buffs cubiertos',
      synGoodDetail: '{rx} + {shred}% reducción RES.',
      synWarnTitle: 'Sinergia buena, falta bajar RES',
      synWarnDetail: 'Sumar Anemo (Sombra Verde), Xilonen o Chevreuse suele subir ~20–28% el DPS.',
      synBadTitle: 'Equipo sin reacción fuerte',
      synBadDetail: 'Combina elementos compatibles para multiplicar el daño de la rotación.',
      roleGoodTitle: 'Roles bien equilibrados',
      roleGoodDetail: 'Tienes carry principal y curación/escudo para rotaciones cómodas.',
      roleNoSustainTitle: 'Sin healer o escudero claro',
      roleNoSustainDetail: 'El DPS teórico es alto, pero en Abismo te costará sostener la rotación sin sustain.',
      roleQuickTitle: 'Estilo Quickswap (sin hypercarry)',
      roleQuickDetail: 'Funciona si todos aportan daño y recarga consistente en cada cambio.',
      erGoodTitle: 'Recarga de Energía al día',
      erGoodDetail: 'Los 4 integrantes logran tirar Definitiva (Q) cada rotación.',
      erTightTitle: 'ER% ajustado ({names})',
      erTightDetail: 'Un arma de Favonius o 10–15% más de Recarga hará el ciclo más fluido.',
      erLowTitle: 'Falta ER% en {names}',
      erLowDetail: 'Sin recarga suficiente perderás DPS esperando la Definitiva (Q).',
      durGoodTitle: 'Rotación ágil ({dur} s)',
      durGoodDetail: 'Pérdida por ping baja (-{pen}% con {ping} ms).',
      durPingTitle: 'Ping alto impacta (-{pen}% DPS)',
      durPingDetail: 'Con {ping} ms conviene reducir cambios innecesarios (swaps) y no abusar del pre-funneling.',
      durLongTitle: 'Rotación larga ({dur} s)',
      durLongDetail: 'Intenta compactar a 18–21 s para no perder ventanas de buffs.',
      gradeCHead: 'Equipo funcional con margen de mejora',
      gradeCSum: 'Revisa los avisos de abajo para mejorar la energía o los buffs del equipo.',
      gradeSHead: 'Equipo meta listo para Abismo',
      gradeSSum: 'Sinergia sólida, buena recarga en los 4 integrantes y ventana de daño bien aprovechada.',
      gradeAHead: 'Equipo muy sólido y equilibrado',
      gradeASum: 'Buen daño total; afinar ER% o un buff de equipo puede subirlo a nivel S.',
      gradeBHead: 'Equipo competente pero mejorable',
      gradeBSum: 'Cumple para contenido diario y Abismo medio; revisa los puntos ámbar/rojo.'
    },
    en: {
      synGoodTitle: 'Synergy & buffs covered',
      synGoodDetail: '{rx} + {shred}% RES shred.',
      synWarnTitle: 'Good synergy, missing RES shred',
      synWarnDetail: 'Adding Anemo (Viridescent), Xilonen or Chevreuse usually adds ~20–28% DPS.',
      synBadTitle: 'No strong elemental reaction',
      synBadDetail: 'Combine compatible elements to multiply rotation damage.',
      roleGoodTitle: 'Well-balanced roles',
      roleGoodDetail: 'You have a main carry plus healing/shielding for comfortable rotations.',
      roleNoSustainTitle: 'No clear healer or shielder',
      roleNoSustainDetail: 'Sheet DPS is high, but sustaining the rotation in Abyss will be harder without sustain.',
      roleQuickTitle: 'Quickswap style (no hypercarry)',
      roleQuickDetail: 'Works well when everyone deals damage and generates steady energy.',
      erGoodTitle: 'Energy Recharge on target',
      erGoodDetail: 'All 4 members can Burst (Q) every rotation.',
      erTightTitle: 'Tight ER% ({names})',
      erTightDetail: 'A Favonius weapon or 10–15% extra ER will make the cycle smoother.',
      erLowTitle: 'Low ER% on {names}',
      erLowDetail: 'Without enough recharge you will lose DPS waiting for Burst (Q).',
      durGoodTitle: 'Crisp rotation ({dur} s)',
      durGoodDetail: 'Low ping loss (-{pen}% at {ping} ms).',
      durPingTitle: 'High ping penalty (-{pen}% DPS)',
      durPingDetail: 'At {ping} ms, cut unnecessary swaps and avoid relying on tight pre-funneling.',
      durLongTitle: 'Long rotation ({dur} s)',
      durLongDetail: 'Try tightening to 18–21 s so buffs do not expire early.',
      gradeCHead: 'Functional team with room to grow',
      gradeCSum: 'Check the notes below to improve energy or team buffs.',
      gradeSHead: 'Abyss-ready meta team',
      gradeSSum: 'Strong synergy, solid ER on all 4 slots and well-used damage window.',
      gradeAHead: 'Very solid and balanced team',
      gradeASum: 'Great total damage; tuning ER% or one team buff can push it to S tier.',
      gradeBHead: 'Capable team, room to refine',
      gradeBSum: 'Fine for daily content and mid Abyss; check the amber/red notes.'
    },
    pt: {
      synGoodTitle: 'Sinergia e buffs cobertos',
      synGoodDetail: '{rx} + {shred}% redução de RES.',
      synWarnTitle: 'Boa sinergia, falta reduzir RES',
      synWarnDetail: 'Adicionar Anemo (Sombra Verde), Xilonen ou Chevreuse costuma elevar o DPS em ~20–28%.',
      synBadTitle: 'Time sem reação forte',
      synBadDetail: 'Combine elementos compatíveis para multiplicar o dano da rotação.',
      roleGoodTitle: 'Funções bem equilibradas',
      roleGoodDetail: 'Você tem carry principal e cura/escudo para rotações confortáveis.',
      roleNoSustainTitle: 'Sem healer ou escudo claro',
      roleNoSustainDetail: 'O DPS teórico é alto, mas no Abismo será difícil sustentar sem cura/escudo.',
      roleQuickTitle: 'Estilo Quickswap (sem hypercarry)',
      roleQuickDetail: 'Funciona quando todos contribuem com dano e recarga constante.',
      erGoodTitle: 'Recarga de Energia em dia',
      erGoodDetail: 'Os 4 integrantes conseguem usar o Supremo (Q) toda rotação.',
      erTightTitle: 'ER% apertado ({names})',
      erTightDetail: 'Uma arma de Favonius ou +10–15% de Recarga deixará o ciclo mais fluido.',
      erLowTitle: 'Falta ER% em {names}',
      erLowDetail: 'Sem recarga suficiente você perderá DPS esperando o Supremo (Q).',
      durGoodTitle: 'Rotação ágil ({dur} s)',
      durGoodDetail: 'Perda baixa por ping (-{pen}% com {ping} ms).',
      durPingTitle: 'Ping alto impacta (-{pen}% DPS)',
      durPingDetail: 'Com {ping} ms, reduza trocas desnecessárias e evite depender de pre-funneling.',
      durLongTitle: 'Rotação longa ({dur} s)',
      durLongDetail: 'Tente compactar para 18–21 s para não perder janelas de buffs.',
      gradeCHead: 'Time funcional com margem de melhoria',
      gradeCSum: 'Revise os avisos abaixo para melhorar energia ou buffs do time.',
      gradeSHead: 'Time meta pronto para o Abismo',
      gradeSSum: 'Ótima sinergia, boa recarga nos 4 slots e janela de dano bem aproveitada.',
      gradeAHead: 'Time muito sólido e equilibrado',
      gradeASum: 'Bom dano total; ajustar ER% ou um buff pode levar ao nível S.',
      gradeBHead: 'Time competente, mas melhorável',
      gradeBSum: 'Atende conteúdo diário e Abismo médio; revise os pontos âmbar/vermelho.'
    },
    ja: {
      synGoodTitle: 'シナジー・バフが充実',
      synGoodDetail: '{rx} + 耐性ダウン {shred}%。',
      synWarnTitle: '好相性だが耐性ダウン不足',
      synWarnDetail: '風(翠緑)・シロネン・シュヴルーズを加えるとDPSが約20〜28%伸びやすいです。',
      synBadTitle: '強力な元素反応が不足',
      synBadDetail: '相性の良い元素を組み合わせて火力を伸ばしましょう。',
      roleGoodTitle: 'バランスの良い役割構成',
      roleGoodDetail: 'メインアタッカーと回復/シールドが揃い、安定して回せます。',
      roleNoSustainTitle: '明確な耐久枠なし',
      roleNoSustainDetail: '理論DPSは高めですが、螺旋では回復/シールドなしだと維持が難しくなります。',
      roleQuickTitle: 'クイックスワップ構成',
      roleQuickDetail: '全員が火力と粒子生成を担うことで安定します。',
      erGoodTitle: '元素チャージ効率が十分',
      erGoodDetail: '全員が毎ローテーションで元素爆発(Q)を回せます。',
      erTightTitle: 'チャージやや不足 ({names})',
      erTightDetail: '西風武器やチャージ+10〜15%でより快適になります。',
      erLowTitle: 'チャージ不足: {names}',
      erLowDetail: '爆発(Q)待ちでDPSが低下する恐れがあります。',
      durGoodTitle: '軽快なローテーション ({dur}秒)',
      durGoodDetail: 'Ping損失が少なめ（{ping}ms で -{pen}%）。',
      durPingTitle: '高Pingの影響 (-{pen}% DPS)',
      durPingDetail: '{ping}ms環境では不要なキャラ切替を減らし、厳密な粒子受け渡しを避けましょう。',
      durLongTitle: '長めのローテーション ({dur}秒)',
      durLongDetail: 'バフ時間を無駄にしないよう18〜21秒を目安に短縮しましょう。',
      gradeCHead: '改善余地のある編成',
      gradeCSum: '下の項目を参考にチャージ効率やバフを見直しましょう。',
      gradeSHead: '螺旋対応のメタ編成',
      gradeSSum: '高いシナジーと十分なチャージ効率で火力枠を活かし切れています。',
      gradeAHead: '非常に安定した編成',
      gradeASum: '十分な総火力です。ER%やバフ1枠の調整でSランクに届きます。',
      gradeBHead: '実用的だが改善可能',
      gradeBSum: '日常や中層の螺旋には十分です。注意項目を確認しましょう。'
    },
    ko: {
      synGoodTitle: '시너지 및 버프 확보',
      synGoodDetail: '{rx} + 내성 감소 {shred}%.',
      synWarnTitle: '좋은 시너지, 내성 감소 부족',
      synWarnDetail: '바람(청록), 실로닌, 슈브르즈를 추가하면 DPS가 약 20~28% 오를 수 있습니다.',
      synBadTitle: '강력한 원소 반응 부족',
      synBadDetail: '호환되는 원소를 조합해 로테이션 피해를 높이세요.',
      roleGoodTitle: '균형 잡힌 역할 구성',
      roleGoodDetail: '메인 딜러와 힐/보호막이 있어 안정적으로 굴릴 수 있습니다.',
      roleNoSustainTitle: '명확한 힐러/보호막 없음',
      roleNoSustainDetail: '이론 DPS는 높지만 나선 비경에서는 유지력이 부족할 수 있습니다.',
      roleQuickTitle: '퀵스왑 스타일 (하이퍼캐리 없음)',
      roleQuickDetail: '모두가 피해와 원소 충전을 고르게 담당하면 잘 작동합니다.',
      erGoodTitle: '원소 충전 효율 충분',
      erGoodDetail: '4명 모두 매 로테이션마다 원소 폭발(Q)을 사용할 수 있습니다.',
      erTightTitle: '원충 다소 빠듯함 ({names})',
      erTightDetail: '페보니우스 무기나 원충 +10~15%로 훨씬 매끄러워집니다.',
      erLowTitle: '원충 부족: {names}',
      erLowDetail: '충전이 부족해 폭발(Q)을 기다리며 DPS가 떨어집니다.',
      durGoodTitle: '깔끔한 로테이션 ({dur}초)',
      durGoodDetail: '핑 손실 낮음 ({ping}ms 기준 -{pen}%).',
      durPingTitle: '높은 핑 영향 (-{pen}% DPS)',
      durPingDetail: '{ping}ms에서는 불필요한 교체를 줄이고 빡빡한 사전 구슬 수급에 의존하지 마세요.',
      durLongTitle: '긴 로테이션 ({dur}초)',
      durLongDetail: '버프 지속시간을 놓치지 않도록 18~21초로 줄여보세요.',
      gradeCHead: '개선 여지가 있는 파티',
      gradeCSum: '아래 알림을 확인해 원충이나 파티 버프를 보완하세요.',
      gradeSHead: '나선 비경 준비 완료 메타 파티',
      gradeSSum: '뛰어난 시너지, 4인 모두 안정적인 원충과 버프 활용이 돋보입니다.',
      gradeAHead: '매우 탄탄하고 균형 잡힌 파티',
      gradeASum: '총 피해가 좋습니다. 원충이나 버프 1개를 다듬으면 S등급에 도달합니다.',
      gradeBHead: '실전 가능하지만 개선 가능',
      gradeBSum: '일일 콘텐츠와 중층 나선에 충분합니다. 주황/빨강 항목을 확인하세요.'
    }
  };

  function resolveRotationLang(langOverride) {
    let raw = langOverride;
    if (!raw && typeof state !== 'undefined' && state && state.lang) raw = state.lang;
    if (!raw && typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) raw = document.documentElement.lang;
    raw = String(raw || 'es').toLowerCase().slice(0, 2);
    return ROTATION_DIAG_COPY[raw] ? raw : (ROTATION_DIAG_COPY.en && raw !== 'es' ? 'en' : 'es');
  }

  function fmtRot(tpl, vars) {
    return String(tpl || '').replace(/\{(\w+)\}/g, function (_, k) {
      return (vars && vars[k] !== undefined) ? String(vars[k]) : '';
    });
  }

  function analyzeTeamHealth(members, simResult, langOverride) {
    const valid = (Array.isArray(members) ? members : []).filter(Boolean);
    const t = ROTATION_DIAG_COPY[resolveRotationLang(langOverride)] || ROTATION_DIAG_COPY.es;
    const checks = [];
    let score = 0;

    // 1. Sinergia de reacciones y resonancias
    const rxCount = (simResult.reactions || []).length;
    const resCount = (simResult.resonances || []).length;
    if (rxCount > 0 && (simResult.teamBuffsApplied.resShredPct > 0 || resCount > 0)) {
      score += 30;
      checks.push({
        level: 'good',
        title: t.synGoodTitle,
        detail: fmtRot(t.synGoodDetail, { rx: simResult.reactions[0].label, shred: simResult.teamBuffsApplied.resShredPct })
      });
    } else if (rxCount > 0) {
      score += 22;
      checks.push({
        level: 'warn',
        title: t.synWarnTitle,
        detail: t.synWarnDetail
      });
    } else {
      score += 10;
      checks.push({
        level: 'warn',
        title: t.synBadTitle,
        detail: t.synBadDetail
      });
    }

    // 2. Composición de roles (DPS + Sustain)
    const hasMain = valid.some(function (m) { return m.roleCategory === 'main_dps'; });
    const hasSustain = valid.some(function (m) { return m.isSustain; });
    if (hasMain && hasSustain) {
      score += 25;
      checks.push({
        level: 'good',
        title: t.roleGoodTitle,
        detail: t.roleGoodDetail
      });
    } else if (hasMain) {
      score += 15;
      checks.push({
        level: 'warn',
        title: t.roleNoSustainTitle,
        detail: t.roleNoSustainDetail
      });
    } else {
      score += 12;
      checks.push({
        level: 'warn',
        title: t.roleQuickTitle,
        detail: t.roleQuickDetail
      });
    }

    // 3. Energía (ER% de los 4 personajes)
    const lowEr = (simResult.perCharacter || []).filter(function (c) { return c.erStatus === 'low'; });
    const tightEr = (simResult.perCharacter || []).filter(function (c) { return c.erStatus === 'tight'; });
    if (lowEr.length === 0 && tightEr.length === 0) {
      score += 25;
      checks.push({
        level: 'good',
        title: t.erGoodTitle,
        detail: t.erGoodDetail
      });
    } else if (lowEr.length === 0) {
      score += 18;
      checks.push({
        level: 'warn',
        title: fmtRot(t.erTightTitle, { names: tightEr.map(function (c) { return c.name; }).join(', ') }),
        detail: t.erTightDetail
      });
    } else {
      score += 8;
      checks.push({
        level: 'bad',
        title: fmtRot(t.erLowTitle, { names: lowEr.map(function (c) { return c.name; }).join(', ') }),
        detail: t.erLowDetail
      });
    }

    // 4. Duración y ping
    const durStr = simResult.totalDurationSec.toFixed(1);
    const penStr = simResult.pingPenaltyPct.toFixed(1);
    if (simResult.totalDurationSec <= 22.5 && simResult.pingPenaltyPct < 6) {
      score += 20;
      checks.push({
        level: 'good',
        title: fmtRot(t.durGoodTitle, { dur: durStr }),
        detail: fmtRot(t.durGoodDetail, { pen: penStr, ping: simResult.pingMs })
      });
    } else if (simResult.pingPenaltyPct >= 6) {
      score += 12;
      checks.push({
        level: 'warn',
        title: fmtRot(t.durPingTitle, { pen: penStr }),
        detail: fmtRot(t.durPingDetail, { ping: simResult.pingMs })
      });
    } else {
      score += 14;
      checks.push({
        level: 'warn',
        title: fmtRot(t.durLongTitle, { dur: durStr }),
        detail: t.durLongDetail
      });
    }

    let grade = 'C';
    let headline = t.gradeCHead;
    let summary = t.gradeCSum;
    if (score >= 86) {
      grade = 'S';
      headline = t.gradeSHead;
      summary = t.gradeSSum;
    } else if (score >= 70) {
      grade = 'A';
      headline = t.gradeAHead;
      summary = t.gradeASum;
    } else if (score >= 52) {
      grade = 'B';
      headline = t.gradeBHead;
      summary = t.gradeBSum;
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
    const rawPing = cfg.pingMs;
    const pingMs = (rawPing === "" || rawPing == null || !Number.isFinite(Number(rawPing)))
      ? 60
      : Math.max(0, Number(rawPing));
    const extraBuffs = cfg.extraTeamBuffs || {};

    const resonances = detectElementalResonances(members);
    const rxInfo = detectTeamReactions(members);

    const teamBuffs = {
      atkPct: Number(extraBuffs.atkPct) || 0,
      hpPct: Number(extraBuffs.hpPct) || 0,
      flatAtk: Number(extraBuffs.flatAtk) || 0,
      dmgBonusPct: Number(extraBuffs.dmgBonusPct) || 0,
      pyroDmgPct: 0,
      em: Number(extraBuffs.em) || 0,
      resShredPct: Number(extraBuffs.resShredPct) || 0,
      defShredPct: Number(extraBuffs.defShredPct) || 0,
      defIgnorePct: Number(extraBuffs.defIgnorePct) || 0,
      critRatePct: Number(extraBuffs.critRatePct) || 0,
      critDmgPct: 0,
      reactionBonusPct: 0,
      extraElectroParticles: 0,
      extraClearParticles: 0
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

    const externalTalentBoosts = cfg.talentBoostMap || null;
    const memberMods = [];

    // Evitar doble conteo de sets que no se acumulan (ej. 2x Pergamino Héroe, 2x Nobleza, 2x Sombra Verde)
    const seenArtifactBuffIds = new Set();
    for (let i = 0; i < members.length; i++) {
      const m = members[i];
      if (!m) {
        memberMods.push(null);
        continue;
      }
      const effTal = getEffectiveTalents(m, externalTalentBoosts);
      const cMod = getConstellationModifiers(m);
      const wMod = getWeaponModifiers(m.weapon, m.weaponRefinement, m);
      const artMod = getArtifactBonuses(m.artifactMode, m.artifactSet, m.artifactSet2, m.element);
      memberMods.push({ effTal: effTal, cMod: cMod, wMod: wMod, artMod: artMod });

      const profile = SUPPORT_BUFF_PROFILES[String(m.id || '').toLowerCase()] || {};
      let profileFlatAtk = Number(profile.flatAtk) || 0;
      // Escalar Q de Bennett con nivel efectivo real (10 o 13 con C5) y arma equipada
      if (String(m.id || '').toLowerCase() === 'bennett') {
        const bennettBaseAtk = 191 + (wMod.baseAtkEst || 454);
        const qRatio = 0.56 + (effTal.effective.q - 1) * 0.049; // Nv10 ~ 1.00, Nv13 ~ 1.15
        profileFlatAtk = Math.round(bennettBaseAtk * qRatio);
      }
      teamBuffs.atkPct += (Number(profile.atkPct) || 0) + cMod.team.atkPct + wMod.team.atkPct;
      teamBuffs.flatAtk += profileFlatAtk + cMod.team.flatAtk;
      teamBuffs.dmgBonusPct += (Number(profile.dmgBonusPct) || 0) + cMod.team.dmgBonusPct + wMod.team.dmgBonusPct;
      teamBuffs.pyroDmgPct += cMod.team.pyroDmgPct;
      teamBuffs.em += (Number(profile.em) || 0) + cMod.team.em + (Number(wMod.team.em) || 0);
      teamBuffs.resShredPct += (Number(profile.resShredPct) || 0) + cMod.team.resShredPct;
      teamBuffs.defShredPct += (Number(profile.defShredPct) || 0) + cMod.team.defShredPct;
      teamBuffs.critRatePct += (Number(profile.critRatePct) || 0) + cMod.team.critRatePct;
      teamBuffs.critDmgPct += cMod.team.critDmgPct;
      teamBuffs.extraClearParticles += wMod.team.extraClearParticles + cMod.team.extraParticles;

      for (let k = 0; k < artMod.teamRuleIds.length; k++) {
        const ruleId = artMod.teamRuleIds[k];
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
        teamBuffs.reactionBonusPct += Number(rb.reactionBonusPct) || 0;
      }
    }

    teamBuffs.resShredPct = Math.min(120, teamBuffs.resShredPct);
    teamBuffs.defShredPct = Math.min(90, teamBuffs.defShredPct);
    teamBuffs.dmgBonusPct = Math.min(200, teamBuffs.dmgBonusPct);

    const charAgg = members.map(function (m, idx) {
      const mods = memberMods[idx];
      return {
        memberIndex: idx,
        id: m ? m.id : `slot_${idx}`,
        name: m ? m.name : `Slot ${idx + 1}`,
        element: m ? m.element : 'Omni',
        color: m ? (ELEMENT_COLORS[m.element] || '#94a3b8') : '#64748b',
        icon: m ? (m.icon || '') : '',
        role: m ? (m.roleCategory || 'support') : 'support',
        weapon: m ? (m.weapon || '') : '',
        weaponRefinement: m ? (Number(m.weaponRefinement) || 1) : 1,
        constellation: m ? (Number(m.constellation) || 0) : 0,
        effectiveTalents: mods ? mods.effTal.effective : { na: 9, e: 9, q: 9 },
        talentBonuses: mods ? mods.effTal.bonus : { na: 0, e: 0, q: 0 },
        constellationNotes: mods ? mods.cMod.notes : [],
        artifactMode: m ? (m.artifactMode || '4p') : '4p',
        artifactSet: m ? (m.artifactSet || '') : '',
        artifactSet2: m ? (m.artifactSet2 || '') : '',
        totalDamage: 0,
        fieldTimeSec: 0,
        currentErPct: m ? (Number(m.currentErPct) || 100) + (mods ? mods.artMod.personal.erPct + mods.wMod.personal.erPct * 0.25 : 0) : 100,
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
      const mods = memberMods[mIdx];
      if (!m || !mods) continue;

      if (prevMemberIdx !== -1 && prevMemberIdx !== mIdx) swapsCount++;
      prevMemberIdx = mIdx;

      const inputDef = ACTION_INPUT_TYPES[act.inputType] || ACTION_INPUT_TYPES.e_tap;
      const talentSlot = act.talentSlot || inputDef.slot || 'e';
      const effTalLvl = mods.effTal.effective[talentSlot] || 10;
      const talScale = TALENT_LEVEL_SCALE[effTalLvl] || 1.0;

      const hits = Math.max(1, Math.round(Number(act.hits) || 1));
      const baseDurSec = Math.max(0.4, Number(act.durationSec) || 1.5);
      const hitlagFrames = Math.max(0, Number(act.hitlagFrames) || 0);
      totalHitlagFrames += hitlagFrames;

      // Aplicar buffs personales (constelación + arma R1..R5 + artefactos 4p / 2p+2p) + equipo
      let effScale = Number(m.scalingStat) || 1800;
      const totalAtkPct = teamBuffs.atkPct + mods.cMod.personal.atkPct + mods.wMod.personal.atkPct + mods.artMod.personal.atkPct;
      if (m.scalingKind === 'ATK') {
        const refBaseAtk = (Number(m.baseAtk90) || 300) + (mods.wMod.baseAtkEst || 542) + mods.cMod.personal.flatBaseAtk;
        effScale += refBaseAtk * (totalAtkPct / 100) + teamBuffs.flatAtk;
      } else if (m.scalingKind === 'HP') {
        effScale *= (1 + (teamBuffs.hpPct + mods.cMod.personal.hpPct + mods.artMod.personal.hpPct) / 100);
      } else if (m.scalingKind === 'DEF') {
        effScale *= (1 + (mods.cMod.personal.defPct + mods.artMod.personal.defPct) / 100);
      }

      const effCr = Math.min(100, Math.max(0,
        (Number(m.critRate) || 0) + teamBuffs.critRatePct + mods.cMod.personal.critRatePct + mods.wMod.personal.critRatePct + mods.artMod.personal.critRatePct
      ));
      const effCd = Math.max(50,
        (Number(m.critDmg) || 0) + teamBuffs.critDmgPct + mods.cMod.personal.critDmgPct + mods.wMod.personal.critDmgPct
      );
      const effEm = Math.max(0,
        (Number(m.em) || 0) + teamBuffs.em + mods.cMod.personal.em + mods.wMod.personal.em + mods.artMod.personal.em
      );
      const pyroExtra = m.element === 'Pyro' ? teamBuffs.pyroDmgPct : 0;
      const effDmg = Math.max(0,
        (Number(m.dmgBonusPct) || 0) + teamBuffs.dmgBonusPct + pyroExtra + mods.cMod.personal.dmgBonusPct + mods.wMod.personal.dmgBonusPct + mods.artMod.personal.dmgBonusPct
      );

      const hitRes = calcHitDamage({
        charLevel: Number(m.charLevel) || 90,
        enemyLevel: enemyLevel,
        scalingStat: effScale,
        talentPct: (Number(act.talentPct) || 0) * talScale,
        flatBaseBonus: 0,
        dmgBonusPct: effDmg,
        em: effEm,
        critRate: effCr / 100,
        critDmg: effCd / 100,
        reaction: act.reaction || 'none',
        reactionBonusPct: (Number(m.reactionBonusPct) || 0) + mods.artMod.personal.reactionBonusPct + teamBuffs.reactionBonusPct,
        isDirectTalent: Boolean(act.isDirectTalent),
        baseResPct: baseResPct,
        resShredPct: teamBuffs.resShredPct,
        defShredPct: teamBuffs.defShredPct,
        defIgnorePct: teamBuffs.defIgnorePct
      });

      const stepDmg = hitRes.avg * hits * mods.cMod.personal.dmgMult;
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
        inputType: inputDef.id,
        inputLabel: inputDef.label,
        talentSlot: talentSlot,
        effectiveTalentLevel: effTalLvl,
        actionTag: act.actionTag || inputDef.label,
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

    // Ventanas visuales de buffs: derivadas de los timestamps reales de soporte/equipo cuando existen; si son globales se etiquetan como "Aprox."
    const buffWindows = [];
    const safeTotalDur = Math.max(1, totalDurationSec);
    const supportSteps = timelineSteps.filter(function (st) {
      const m = members[st.memberIndex];
      return m && m.role !== 'main_dps' && (st.talentSlot === 'skill' || st.talentSlot === 'burst');
    });
    const toPctRange = function (startSec, endSec) {
      const startPct = Math.max(0, Math.min(92, Math.round((startSec / safeTotalDur) * 100)));
      const endPct = Math.max(startPct + 8, Math.min(100, Math.round((endSec / safeTotalDur) * 100)));
      return { startPct: startPct, widthPct: Math.max(8, endPct - startPct) };
    };
    const buildWindow = function (label, stepsMatch, fallbackStartSec, fallbackDurSec, color) {
      if (stepsMatch.length > 0) {
        const firstStep = stepsMatch[0];
        const lastStep = stepsMatch[stepsMatch.length - 1];
        const span = toPctRange(firstStep.startSec, Math.max(lastStep.endSec, firstStep.startSec + fallbackDurSec));
        buffWindows.push({ label: `${label} (Aprox.)`, startPct: span.startPct, widthPct: span.widthPct, color: color, approx: true });
      } else {
        const span = toPctRange(fallbackStartSec, fallbackStartSec + fallbackDurSec);
        buffWindows.push({ label: `${label} (Aprox.)`, startPct: span.startPct, widthPct: span.widthPct, color: color, approx: true });
      }
    };
    if (teamBuffs.resShredPct > 0) {
      const shredSteps = supportSteps.filter(function (st) {
        return /anemo|geo|res|shred|sombra|vv|xilonen|zhongli|chevreuse/i.test(`${st.element} ${st.label} ${st.buffNote || ''}`);
      });
      buildWindow(`RES -${Math.round(teamBuffs.resShredPct)}%`, shredSteps, 0, Math.min(safeTotalDur, 10), '#14b8a6');
    }
    if (teamBuffs.dmgBonusPct > 0) {
      const dmgSteps = supportSteps.filter(function (st) {
        return st.talentSlot === 'burst' || /bono|dmg|fanfare|scroll|furina|kazuha|xilonen|citlali/i.test(`${st.label} ${st.buffNote || ''}`);
      });
      buildWindow(`Bono Daño +${Math.round(teamBuffs.dmgBonusPct)}%`, dmgSteps, safeTotalDur * 0.12, Math.min(safeTotalDur, 12), '#3b82f6');
    }
    if (teamBuffs.atkPct > 0 || teamBuffs.flatAtk > 0) {
      const atkTxt = [
        teamBuffs.atkPct > 0 ? `+${Math.round(teamBuffs.atkPct)}% ATQ` : '',
        teamBuffs.flatAtk > 0 ? `+${Math.round(teamBuffs.flatAtk)} ATQ` : ''
      ].filter(Boolean).join(' ');
      const atkSteps = supportSteps.filter(function (st) {
        return /atq|atk|bennett|noblesse|sara|iansan|ttds|cazador/i.test(`${st.label} ${st.buffNote || ''} ${st.memberName}`);
      });
      buildWindow(atkTxt, atkSteps, safeTotalDur * 0.2, Math.min(safeTotalDur, 12), '#f59e0b');
    }
    if (teamBuffs.em > 0) {
      const emSteps = supportSteps.filter(function (st) {
        return /dendro|em|maestr|nahida|sucrose|instructor|c2|citlali/i.test(`${st.element} ${st.label} ${st.buffNote || ''}`);
      });
      buildWindow(`+${Math.round(teamBuffs.em)} EM`, emSteps, safeTotalDur * 0.08, Math.min(safeTotalDur, 12), '#22c55e');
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

    result.diagnosis = analyzeTeamHealth(members, result, cfg.lang);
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
    mavuika_melt_kazuha: {
      id: 'mavuika_melt_kazuha',
      name: 'Mavuika C2 + Kazuha',
      subtitle: 'Derretido Forward · Tu equipo real',
      tag: 'C2R1',
      memberIds: ['mavuika', 'citlali', 'kazuha', 'bennett'],
      overrides: [
        {
          constellation: 2,
          weapon: 'Mil Soles Abrasadores',
          weaponRefinement: 1,
          artifactMode: '4p',
          artifactSet: 'Códice de Obsidiana (4 piezas)',
          talents: { na: 10, e: 10, q: 10 },
          scalingStat: 2250,
          em: 230,
          critRate: 58,
          critDmg: 215,
          dmgBonusPct: 46.6
        },
        {
          constellation: 0,
          weapon: 'Vigía de las Estrellas',
          weaponRefinement: 1,
          artifactMode: '4p',
          artifactSet: 'Pergamino del Héroe de la Ciudad Ceniza (4 piezas)',
          talents: { na: 6, e: 9, q: 9 },
          currentErPct: 185
        },
        {
          constellation: 0,
          weapon: 'Juramento por la Libertad',
          weaponRefinement: 1,
          artifactMode: '4p',
          artifactSet: 'Sombra Verde Esmeralda (4 piezas)',
          talents: { na: 8, e: 9, q: 9 },
          em: 920,
          currentErPct: 175
        },
        {
          constellation: 6,
          weapon: 'Espada de Favonius',
          weaponRefinement: 5,
          artifactMode: '4p',
          artifactSet: 'Ritual Antiguo de la Nobleza (4 piezas)',
          talents: { na: 6, e: 9, q: 10 },
          currentErPct: 240
        }
      ],
      actions: [
        { memberIndex: 0, inputType: 'e_tap', talentSlot: 'e', actionTag: 'E (Pulsar)', label: 'Aplicar Pyro + alma nocturna', talentPct: 180, hits: 1, durationSec: 1.0, hitlagFrames: 0, reaction: 'none', isDirectTalent: false },
        { memberIndex: 3, inputType: 'e_tap', talentSlot: 'e', actionTag: 'E (Pulsar)', label: 'Partículas Pyro / Favonius', talentPct: 247, hits: 1, durationSec: 1.0, hitlagFrames: 0, reaction: 'none', isDirectTalent: false },
        { memberIndex: 2, inputType: 'e_hold_release', talentSlot: 'e', actionTag: 'E (Mantener y soltar)', label: 'Torbellino Pyro (-40% RES VV)', talentPct: 468, hits: 1, durationSec: 1.9, hitlagFrames: 4, reaction: 'swirl', isDirectTalent: false },
        { memberIndex: 3, inputType: 'q', talentSlot: 'q', actionTag: 'Q (Definitiva)', label: 'Campo de ATQ + Nobleza + C6', talentPct: 419, hits: 1, durationSec: 1.6, hitlagFrames: 0, reaction: 'none', isDirectTalent: false },
        { memberIndex: 1, inputType: 'e_tap', talentSlot: 'e', actionTag: 'E (Pulsar)', label: 'Escudo + aura Cryo + Pergamino', talentPct: 210, hits: 2, durationSec: 1.2, hitlagFrames: 0, reaction: 'melt_rev', isDirectTalent: false },
        { memberIndex: 1, inputType: 'q', talentSlot: 'q', actionTag: 'Q (Definitiva)', label: 'Explosión Cryo + aplicación', talentPct: 480, hits: 1, durationSec: 1.7, hitlagFrames: 0, reaction: 'melt_rev', isDirectTalent: false },
        { memberIndex: 0, inputType: 'q', talentSlot: 'q', actionTag: 'Q (Definitiva)', label: 'Impacto moto (Melt 2.0x)', talentPct: 1020, hits: 1, durationSec: 2.0, hitlagFrames: 6, reaction: 'melt_fwd', isDirectTalent: false },
        { memberIndex: 0, inputType: 'ca', talentSlot: 'na', actionTag: 'Cargados (CA)', label: 'Giros en moto (Derretidos)', talentPct: 275, hits: 4, durationSec: 4.0, hitlagFrames: 10, reaction: 'melt_fwd', isDirectTalent: false },
        { memberIndex: 0, inputType: 'ca', talentSlot: 'na', actionTag: 'Cargados (CA)', label: 'Golpes Pyro + cierre moto', talentPct: 245, hits: 4, durationSec: 3.1, hitlagFrames: 8, reaction: 'none', isDirectTalent: false }
      ]
    },
    anastasya_stellar: {
      id: 'anastasya_stellar',
      name: 'Anastasia Estelar',
      subtitle: 'Conducto Estelar · v7.3',
      tag: 'T0 · 7.3',
      memberIds: ['anastasya', 'danica', 'mitya', 'odette']
    },
    mitya_stellar: {
      id: 'mitya_stellar',
      name: 'Mitya Carry Estelar',
      subtitle: 'Conducto Estelar · v7.3',
      tag: 'T0 · 7.3',
      memberIds: ['mitya', 'anastasya', 'sucrose', 'valeriy']
    },
    vesna_stellar_swirl: {
      id: 'vesna_stellar_swirl',
      name: 'Vesna Torbellino',
      subtitle: 'Torbellino Estelar · v7.3',
      tag: 'T0 · 7.3',
      memberIds: ['vesna', 'anastasya', 'odette', 'vodyanitsa']
    },
    varka_nicole_hexerei: {
      id: 'varka_nicole_hexerei',
      name: 'Varka + Nicole Hexerei',
      subtitle: 'Aquelarre Anemo/Pyro · v7.3 F2',
      tag: '7.3 F2',
      memberIds: ['varka', 'nicole', 'durin', 'prune']
    },
    skirk_freeze: {
      id: 'skirk_freeze',
      name: 'Skirk Freeze',
      subtitle: 'Congelado Premium',
      tag: 'Freeze',
      memberIds: ['skirk', 'escoffier', 'furina', 'vodyanitsa']
    },
    varesa_overload: {
      id: 'varesa_overload',
      name: 'Varesa Sobrecarga',
      subtitle: 'Núcleo Sobrecarga',
      tag: 'Sobrecarga',
      memberIds: ['varesa', 'durin', 'chevreuse', 'iansan']
    },
    flins_lunar: {
      id: 'flins_lunar',
      name: 'Flins Lunar',
      subtitle: 'Cargado Lunar',
      tag: 'Lunar',
      memberIds: ['flins', 'columbina', 'ineffa', 'sucrose']
    },
    mavuika_melt: {
      id: 'mavuika_melt',
      name: 'Mavuika + Xilonen',
      subtitle: 'Derretido estándar',
      tag: 'Meta',
      memberIds: ['mavuika', 'citlali', 'xilonen', 'bennett']
    },
    neuvillette_hyper: {
      id: 'neuvillette_hyper',
      name: 'Neuvillette Hyper',
      subtitle: 'Cargados Hydro',
      tag: 'T1.5',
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
    TALENT_LEVEL_SCALE: TALENT_LEVEL_SCALE,
    ACTION_INPUT_TYPES: ACTION_INPUT_TYPES,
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

    getEffectiveTalents: getEffectiveTalents,
    getConstellationModifiers: getConstellationModifiers,
    getWeaponModifiers: getWeaponModifiers,
    getArtifactBonuses: getArtifactBonuses,
    detectElementalResonances: detectElementalResonances,
    detectTeamReactions: detectTeamReactions,
    estimateCharacterStatsFromBuild: estimateCharacterStatsFromBuild,
    buildDefaultTeamActions: buildDefaultTeamActions,
    analyzeTeamHealth: analyzeTeamHealth,
    simulateTeamRotation: simulateTeamRotation,
    compareTeamRotations: compareTeamRotations
  };
});
