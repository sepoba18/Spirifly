// =====================================================================
// BASE DE DATOS SILVER PALACE — VERSIÓN 1.0 (LANZAMIENTO 14 DIC 2026)
// Datos verificados de lanzamiento: Atributos, Identidades, Roles, Builds,
// Economía de Vitalidad y Reglas de Gacha (Repertoire / Monologue).
// =====================================================================
(function (global) {
  "use strict";

  const SP_CONSTANTS = {
    VERSION: "1.0",
    RELEASE_DATE: "2026-12-14",
    CRYSTALS_PER_PULL: 160,
    VITALITY_MAX: 240,
    FULL_ASCENSION_OUNCE: 3039640,
    BANNERS: {
      repertoire: {
        id: "repertoire",
        name: "Repertoire (Personaje Limitado)",
        nameEn: "Repertoire (Limited Character)",
        shortName: "Repertoire",
        shortNameEn: "Repertoire",
        currency: "Reactor Crystals / Pases",
        currencyEn: "Reactor Crystals / Passes",
        pity5: 80,
        hardGuarantee: 100,
        has5050: true,
        baseRate5: 0.008,
        featuredCurrent: "Cinderella (Fase 1) · Próximo: Red Rose (Fase 2)",
        featuredCurrentEn: "Cinderella (Phase 1) · Next: Red Rose (Phase 2)",
        note: "Pity 5★ a las 80 tiradas. Si pierdes el 50/50, la garantía dura salta como máximo a las 100 tiradas acumuladas. El pity y el garantizado se heredan entre banners Repertoire.",
        noteEn: "5★ pity at 80 pulls. If you lose the 50/50, the hard guarantee hits at 100 total pulls at most. Both pity and guarantee carry over between Repertoire banners."
      },
      monologue: {
        id: "monologue",
        name: "Monologue (Motive Promocional)",
        nameEn: "Monologue (Featured Motive)",
        shortName: "Monologue",
        shortNameEn: "Monologue",
        currency: "Deduction Shots / Reactor Crystals",
        currencyEn: "Deduction Shots / Reactor Crystals",
        pity5: 80,
        hardGuarantee: 80,
        has5050: false,
        baseRate5: 0.008,
        featuredCurrent: "The Burning Stone Mystery",
        featuredCurrentEn: "The Burning Stone Mystery",
        note: "Banner de Motives (armas). Garantía dura a las 80 tiradas para el Motive 5★ promocional seleccionado.",
        noteEn: "Motive (weapon) banner. Hard guarantee at 80 pulls for the selected featured 5★ Motive."
      },
      standard: {
        id: "standard",
        name: "Standard (Permanente)",
        nameEn: "Standard (Permanent)",
        shortName: "Permanente",
        shortNameEn: "Standard",
        currency: "Pases Estándar",
        currencyEn: "Standard Passes",
        pity5: 80,
        hardGuarantee: 80,
        has5050: false,
        baseRate5: 0.008,
        featuredCurrent: "Tinsley, Gratia, Cynthia II, Rex, Morgane",
        featuredCurrentEn: "Tinsley, Gratia, Cynthia II, Rex, Morgane",
        note: "Banner permanente de personajes y Motives estándar con pity a las 80 tiradas.",
        noteEn: "Permanent banner featuring standard characters and Motives with 5★ pity at 80 pulls."
      }
    }
  };

  const CDN_BASE = "https://cdn.prydwen.gg/images/silver-palace";

  const SP_ELEMENTS = {
    Ignis: {
      id: "Ignis",
      label: "Ignis",
      tagEs: "Fuego",
      tagEn: "Fire",
      color: "#f97316",
      icon: `${CDN_BASE}/icons/reactor_ignis.webp`,
      resonanceName: "Extreme Heat",
      resonanceDesc: "Explosión que inflige daño Ignis directo al objetivo principal más daño Ignis en área (AoE) a enemigos cercanos.",
      resonanceDescEn: "Triggers an explosion dealing direct Ignis DMG to the primary target plus AoE Ignis DMG to nearby enemies."
    },
    Glacies: {
      id: "Glacies",
      label: "Glacies",
      tagEs: "Hielo",
      tagEn: "Ice",
      color: "#38bdf8",
      icon: `${CDN_BASE}/icons/reactor_glacies.webp`,
      resonanceName: "Zero Degrees",
      resonanceDesc: "Aplica el estado Zero Degrees al objetivo, infligiendo 5 instancias consecutivas de daño Glacies.",
      resonanceDescEn: "Applies Zero Degrees to the target, dealing 5 consecutive instances of Glacies DMG."
    },
    Fulmen: {
      id: "Fulmen",
      label: "Fulmen",
      tagEs: "Rayo",
      tagEn: "Lightning",
      color: "#a855f7",
      icon: `${CDN_BASE}/icons/reactor_fulmen.webp`,
      resonanceName: "Superconductivity",
      resonanceDesc: "Aplica Overloaded al enemigo; cada golpe recibido activa un impacto adicional de daño Fulmen (hasta 5 activaciones).",
      resonanceDescEn: "Applies Overloaded to the enemy; each hit received triggers an extra Fulmen DMG strike (up to 5 procs)."
    },
    Gravitas: {
      id: "Gravitas",
      label: "Gravitas",
      tagEs: "Gravedad",
      tagEn: "Gravity",
      color: "#818cf8",
      icon: `${CDN_BASE}/icons/reactor_gravitas.webp`,
      resonanceName: "Dark Star",
      resonanceDesc: "Genera un campo gravitatorio bajo el objetivo que detona daño Gravitas en área seguido de daño continuo durante 1 s.",
      resonanceDescEn: "Spawns a gravity field beneath the target that detonates AoE Gravitas DMG followed by damage over time for 1s."
    },
    Radiatio: {
      id: "Radiatio",
      label: "Radiatio",
      tagEs: "Radiación",
      tagEn: "Radiation",
      color: "#84cc16",
      icon: `${CDN_BASE}/icons/reactor_radiatio.webp`,
      resonanceName: "Decay",
      resonanceDesc: "Crea una zona Decay bajo el objetivo que aplica daño continuo Radiatio en área durante 1 s.",
      resonanceDescEn: "Creates a Decay zone under the target that deals continuous AoE Radiatio DMG for 1s."
    },
    Ferrugo: {
      id: "Ferrugo",
      label: "Ferrugo",
      tagEs: "Corrosión",
      tagEn: "Corrosion",
      color: "#d97706",
      icon: `${CDN_BASE}/icons/reactor_ferrugo.webp`,
      resonanceName: "Disintegration",
      resonanceDesc: "Aplica el estado Disintegration, infligiendo daño Ferrugo continuo en el tiempo sobre el objetivo.",
      resonanceDescEn: "Applies Disintegration, inflicting continuous Ferrugo DMG over time on the target."
    },
    Alba: {
      id: "Alba",
      label: "Alba",
      tagEs: "Luz / Pureza",
      tagEn: "Light / Purity",
      color: "#fde047",
      icon: `${CDN_BASE}/icons/reactor_alba.webp`,
      resonanceName: "Purification",
      resonanceDesc: "Detona dos instancias de daño Alba en área centradas en el objetivo, separadas por 1 segundo.",
      resonanceDescEn: "Detonates two instances of AoE Alba DMG centered on the target, 1 second apart."
    }
  };

  const SP_IDENTITIES = {
    Hero: {
      id: "Hero",
      label: "Hero",
      icon: `${CDN_BASE}/icons/identity_hero.webp`,
      desc: "Arquetipo protagonista y duelistas frontales. Requieren Motives con identidad Hero para activar su pasiva.",
      descEn: "Protagonist archetype and frontline duelists. They require Hero Motives to activate their passive effect."
    },
    Guardian: {
      id: "Guardian",
      label: "Guardian",
      icon: `${CDN_BASE}/icons/identity_guardian.webp`,
      desc: "Protectores, sanadores y breakers de primera línea. Solo activan la pasiva de Motives tipo Guardian.",
      descEn: "Protectors, healers, and frontline breakers. They only trigger the passive effect of Guardian Motives."
    },
    Outlaw: {
      id: "Outlaw",
      label: "Outlaw",
      icon: `${CDN_BASE}/icons/identity_outlaw.webp`,
      desc: "Atacantes clandestinos y especialistas de alto riesgo. Compatibles con pasivas de Motives Outlaw.",
      descEn: "Clandestine strikers and high-risk specialists. Compatible with Outlaw Motive passives."
    },
    Saviour: {
      id: "Saviour",
      label: "Saviour",
      icon: `${CDN_BASE}/icons/identity_saviour.webp`,
      desc: "Soportes tácticos y catalizadores de equipo. Desbloquean pasivas de Motives tipo Saviour.",
      descEn: "Tactical supports and team catalysts. They unlock Saviour Motive passives."
    },
    Witness: {
      id: "Witness",
      label: "Witness",
      icon: `${CDN_BASE}/icons/identity_witness.webp`,
      desc: "Observadores y amplificadores de daño en rotación rápida. Compatibles con Motives Witness.",
      descEn: "Observers and quick-swap damage amplifiers. Compatible with Witness Motives."
    },
    Victim: {
      id: "Victim",
      label: "Victim",
      icon: `${CDN_BASE}/icons/identity_victim.webp`,
      desc: "Especialistas en Resonancia y desgaste continuo. Activan pasivas de Motives tipo Victim.",
      descEn: "Resonance specialists and sustained damage enablers. They activate Victim Motive passives."
    }
  };

  const SP_ROLES = {
    Striker: {
      id: "Striker",
      label: "Striker (DPS)",
      labelEs: "Striker (DPS)",
      labelEn: "Striker (DPS)",
      color: "#ef4444",
      icon: `${CDN_BASE}/icons/role_skill-striker.webp`
    },
    Breaker: {
      id: "Breaker",
      label: "Breaker (Ruptura)",
      labelEs: "Breaker (Ruptura)",
      labelEn: "Breaker (Stunner)",
      color: "#f59e0b",
      icon: `${CDN_BASE}/icons/role_skill-breaker.webp`
    },
    Support: {
      id: "Support",
      label: "Support (Soporte)",
      labelEs: "Support (Soporte)",
      labelEn: "Support (Amplifier)",
      color: "#3b82f6",
      icon: `${CDN_BASE}/icons/role_universal-support.webp`
    },
    Sustain: {
      id: "Sustain",
      label: "Sustain (Curación/Escudo)",
      labelEs: "Sustain (Curación/Escudo)",
      labelEn: "Sustain (Healer/Shield)",
      color: "#22c55e",
      icon: `${CDN_BASE}/icons/role_sustain-healer.webp`
    }
  };

  const SP_GEAR_PILLARS = [
    {
      name: "1. Motive (Arma)",
      nameEn: "1. Motive (Weapon)",
      slots: "1 ranura",
      slotsEn: "1 slot",
      rule: "Regla de Identidad",
      ruleEn: "Identity Match Rule",
      icon: `${CDN_BASE}/motives/12053001_icon.webp`,
      summary: "Cualquier personaje puede equipar cualquier Motive para recibir HP y ATK base, pero su efecto pasivo SOLO se activa si la Identidad del personaje coincide con la del Motive.",
      summaryEn: "Any character can equip any Motive for base HP and ATK, but its passive effect ONLY activates if the character's Identity matches the Motive's Identity."
    },
    {
      name: "2. Implements (Sets de 4 piezas)",
      nameEn: "2. Implements (4-Piece Sets)",
      slots: "4 ranuras: Head, Neck, Secondary Weapon, Accessory",
      slotsEn: "4 slots: Head, Neck, Secondary Weapon, Accessory",
      rule: "Bonificación de set (4/4)",
      ruleEn: "4-Piece Set Bonus",
      icon: `${CDN_BASE}/categories/category_implements.webp`,
      summary: "Cada set ocupa 4 ranuras (Head, Neck, Secondary Weapon y Accessory) y se obtiene en etapas de Implement Overhaul para activar su efecto principal.",
      summaryEn: "Each set fills 4 slots (Head, Neck, Secondary Weapon, and Accessory) farmed in Implement Overhaul stages to trigger its main set bonus."
    },
    {
      name: "3. Epiphany",
      nameEn: "3. Epiphany",
      slots: "1 ranura individual",
      slotsEn: "1 individual slot",
      rule: "Pieza clave de kit",
      ruleEn: "Core Kit Piece",
      icon: `${CDN_BASE}/categories/category_epiphanies.webp`,
      summary: "Se obtiene de jefes del mapa, eventos y endgame. Define pasivas únicas y escalado crítico o de ruptura según el personaje.",
      summaryEn: "Obtained from world bosses, events, and endgame modes. Defines unique passives and CRIT, Break, or Resonance scaling."
    },
    {
      name: "4. Catalysts (Reactor)",
      nameEn: "4. Catalysts (Reactor)",
      slots: "3 ranuras en Reactor",
      slotsEn: "3 Reactor slots",
      rule: "Presupuesto compartido",
      ruleEn: "Shared Loadout",
      icon: `${CDN_BASE}/categories/category_catalysts.webp`,
      summary: "Se desbloquean en Mental Breakthrough y misiones. Pueden intercambiarse libremente y activan bonos al entrar con Tactical Assault.",
      summaryEn: "Unlocked via Mental Breakthrough and missions. Freely swappable and trigger bonuses upon entering with a Tactical Assault."
    }
  ];

  const SP_CHARACTERS = [
    {
      id: "cinderella",
      name: "Cinderella (Ashley)",
      image: `${CDN_BASE}/characters/ashley_card.webp`,
      fullImage: `${CDN_BASE}/characters/ashley_full.webp`,
      rarity: 5,
      element: "Ignis",
      identity: "Outlaw",
      role: "Striker",
      tier: "SS",
      bannerType: "Limitado (v1.0 Fase 1)",
      bannerTypeEn: "Limited (v1.0 Phase 1)",
      summary: "El DPS principal de lanzamiento. Brilla en ventanas explosivas 'Quenched' con altísimo daño AoE Ignis y gran flexibilidad de equipo.",
      summaryEn: "The premier launch DPS. Excels during 'Quenched' burst windows with massive AoE Ignis damage and strong team flexibility.",
      build: {
        motiveBis: "The Burning Stone Mystery (5★ Signature)",
        motiveAlt: "The Little Red Riding Hood Mystery (5★) · The Buried Coffin Mystery (4★)",
        implements: "Embers and Flame (4 pzs) · Alt: Queen's Divine Right",
        epiphany: "Cinderella (Signature) · Alt: Until Death Do Us Part",
        catalysts: "Blaze Salts & Galmei",
        statPriority: ["CRIT Rate", "CRIT DMG", "ATK%", "Ignis DMG%"],
        skillPriority: ["Basic Attack", "Skill", "Ultimate", "Tactical Assault"],
        teams: [
          { label: "Meta 1.0 (Mobalytics)", labelEn: "Meta 1.0 (Mobalytics)", members: ["cinderella", "cynthia_ii", "tinsley", "gratia"] },
          { label: "Doble Ignis (Fase 2)", labelEn: "Double Ignis (Phase 2)", members: ["cinderella", "tinsley", "red_rose", "gratia"] },
          { label: "Alternativa F2P Ignis", labelEn: "F2P Ignis Alternative", members: ["cinderella", "cordelia", "argos", "firtho"] }
        ]
      }
    },
    {
      id: "tinsley",
      name: "Tinsley",
      image: `${CDN_BASE}/characters/tinsley_card.webp`,
      fullImage: `${CDN_BASE}/characters/tinsley_full.webp`,
      rarity: 5,
      element: "Alba",
      identity: "Guardian",
      role: "Breaker",
      tier: "SS",
      tierTag: "Sub-DPS (Expert)",
      bannerType: "Permanente (v1.0)",
      bannerTypeEn: "Standard (v1.0)",
      summary: "Mejor Breaker / Stunner de la 1.0. Sus ataques cargados rompen postura rápidamente y facilitan rotaciones quick-swap para activar Tactical Assaults.",
      summaryEn: "Best Breaker / Stunner in v1.0. Her charged attacks shred posture quickly and enable smooth quick-swap Tactical Assault rotations.",
      build: {
        motiveBis: "The Unrecognised Gear Mystery (5★ Signature)",
        motiveAlt: "The Cinderella Mystery (5★ alternativa de daño)",
        implements: "Centuries of Wisdom (4 pzs) · Alt: Elitism",
        epiphany: "Song of the Paladin",
        catalysts: "Asphaltnium & Galena",
        statPriority: ["Stun / Break", "CRIT Rate", "CRIT DMG", "ATK%"],
        skillPriority: ["Charged / Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Sub-DPS con Cinderella", labelEn: "Sub-DPS with Cinderella", members: ["cinderella", "tinsley", "cynthia_ii", "gratia"] },
          { label: "Resonancia Alba", labelEn: "Alba Resonance", members: ["tinsley", "cynthia_ii", "gucia", "gratia"] },
          { label: "Con Detective Gravitas", labelEn: "With Gravitas Detective", members: ["detective", "tinsley", "susan", "firtho"] }
        ]
      }
    },
    {
      id: "detective",
      name: "Detective (Hugin / Munin)",
      image: `${CDN_BASE}/characters/detective_card.webp`,
      fullImage: `${CDN_BASE}/characters/detective_full.webp`,
      rarity: 5,
      element: "Gravitas",
      identity: "Hero",
      role: "Striker",
      tier: "S+",
      bannerType: "Protagonista Gratis (v1.0)",
      bannerTypeEn: "Free Protagonist (v1.0)",
      summary: "Protagonista gratuito (Hugin o Munin comparten kit y build). Alterna bastón, espada doble y revólver para encadenar combos de habilidad Gravitas.",
      summaryEn: "Free protagonist (Hugin and Munin share identical kit and build). Switches between cane, dual blades, and revolver for Gravitas skill combos.",
      build: {
        motiveBis: "The Doppelganger Mystery (5★ Signature)",
        motiveAlt: "The Ordinance Mystery (5★) · The Stolen Silver Mystery (4★) · The Fledgling Hatches Enigma (4★)",
        implements: "Embers and Flame (4 pzs) · Alt: The Hunter and the Hunted",
        epiphany: "The Morgue Street Murder · Alt: The Last Leaf",
        catalysts: "Golden Topaz & Titanite",
        statPriority: ["CRIT Rate (50%+)", "CRIT DMG", "ATK%", "Skill DMG%"],
        skillPriority: ["Skill (Raven Slayer)", "Ultimate", "Basic Attack", "Tactical Assault"],
        teams: [
          { label: "Meta Estándar", labelEn: "Standard Meta", members: ["detective", "tinsley", "susan", "gratia"] },
          { label: "Quick-Swap F2P", labelEn: "F2P Quick-Swap", members: ["detective", "captain_kaboom", "susan", "firtho"] },
          { label: "Resonancia Gravitas", labelEn: "Gravitas Resonance", members: ["detective", "tinsley", "susan", "feys"] }
        ]
      }
    },
    {
      id: "gratia",
      name: "Gratia",
      image: `${CDN_BASE}/characters/gratia_card.webp`,
      fullImage: `${CDN_BASE}/characters/gratia_full.webp`,
      rarity: 5,
      element: "Alba",
      identity: "Guardian",
      role: "Sustain",
      tier: "SS",
      bannerType: "Permanente (v1.0)",
      bannerTypeEn: "Standard (v1.0)",
      summary: "Sustain defensivo estrella con escudos escalados en HP máximo, curación y buff de ATK + carga de Ultimate para el equipo con poquísimo tiempo en campo.",
      summaryEn: "Top-tier defensive sustain offering Max HP shields, healing, teamwide ATK buffs, and Ultimate energy with minimal field time.",
      build: {
        motiveBis: "The Chivalry Mystery (5★ Signature)",
        motiveAlt: "The Wild Trio Mystery (4★) · The Clever Tricks Mystery (4★)",
        implements: "Retainer's Code (4 pzs) · Alt: Born With a Silver Spoon",
        epiphany: "Farewell, Chivalrous Age",
        catalysts: "Asphaltnium & Fluorescent Uranium",
        statPriority: ["HP%", "Ultimate Charge Efficiency", "Healing / Shield%"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Meta Cinderella", labelEn: "Cinderella Meta", members: ["cinderella", "cynthia_ii", "tinsley", "gratia"] },
          { label: "Meta Fulmen (Rex)", labelEn: "Fulmen Meta (Rex)", members: ["rex", "grimm", "tinsley", "gratia"] }
        ]
      }
    },
    {
      id: "cynthia_ii",
      name: "Cynthia II",
      image: `${CDN_BASE}/characters/cynthia-ii_card.webp`,
      fullImage: `${CDN_BASE}/characters/cynthia-ii_full.webp`,
      rarity: 5,
      element: "Glacies",
      identity: "Witness",
      role: "Support",
      tier: "S+",
      bannerType: "Permanente / Gratis (v1.0)",
      bannerTypeEn: "Standard / Free (v1.0)",
      summary: "Soporte gratuita muy valiosa: agrupa enemigos, amplifica el daño del equipo tras lanzar su Ultimate y acelera composiciones Glacies o mixtas.",
      summaryEn: "High-value free support who groups enemies, amplifies team DMG after casting her Ultimate, and fits seamlessly in Glacies or mixed teams.",
      build: {
        motiveBis: "The Daydream Mystery (5★ Signature gratuita)",
        motiveAlt: "The Duplicity Mystery (4★ Witness)",
        implements: "Born With a Silver Spoon (4 pzs)",
        epiphany: "The Barber of Meadow · Alt: White Beast of the Deep",
        catalysts: "Asphaltnium & Fluorescent Uranium",
        statPriority: ["Ultimate Charge", "ATK%", "Glacies DMG%"],
        skillPriority: ["Ultimate", "Skill", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Meta Cinderella", labelEn: "Cinderella Meta", members: ["cinderella", "cynthia_ii", "tinsley", "gratia"] },
          { label: "Resonancia Alba", labelEn: "Alba Resonance", members: ["tinsley", "cynthia_ii", "gucia", "gratia"] },
          { label: "Composición Glacies", labelEn: "Glacies Lineup", members: ["bentham", "cynthia_ii", "argos", "firtho"] }
        ]
      }
    },
    {
      id: "rex",
      name: "Rex",
      image: `${CDN_BASE}/characters/rex_card.webp`,
      fullImage: `${CDN_BASE}/characters/rex_full.webp`,
      rarity: 5,
      element: "Fulmen",
      identity: "Hero",
      role: "Striker",
      tier: "S+",
      bannerType: "Permanente (v1.0)",
      bannerTypeEn: "Standard (v1.0)",
      summary: "DPS Fulmen especializado en Resonancia y Amplitude Coefficient. Su techo de daño escala muchísimo en equipos enfocados en Superconductivity.",
      summaryEn: "Fulmen DPS specialized in Resonance and Amplitude Coefficient. His ceiling skyrockets inside Superconductivity-focused squads.",
      build: {
        motiveBis: "The Ordinance Mystery (5★) · The Doppelganger Mystery (5★)",
        motiveAlt: "The Stolen Silver Mystery (4★ Hero)",
        implements: "To Serve and Protect (4 pzs)",
        epiphany: "The Cursed Hound",
        catalysts: "Tourmaline & Refined Tourmaline",
        statPriority: ["CRIT Rate", "Amplitude Coefficient", "CRIT DMG", "ATK%"],
        skillPriority: ["Ultimate", "Skill", "Basic Attack", "Tactical Assault"],
        teams: [
          { label: "Meta Fulmen 1.0", labelEn: "Fulmen Meta 1.0", members: ["rex", "grimm", "tinsley", "gratia"] },
          { label: "Alternativa Accesible", labelEn: "Accessible Alternative", members: ["rex", "grimm", "lorin", "firtho"] }
        ]
      }
    },
    {
      id: "red_rose",
      name: "Red Rose",
      image: `${CDN_BASE}/characters/red-rose_card.webp`,
      fullImage: `${CDN_BASE}/characters/red-rose_full.webp`,
      rarity: 5,
      element: "Ignis",
      identity: "Saviour",
      role: "Support",
      tier: "S",
      bannerType: "Limitado (v1.0 Fase 2)",
      bannerTypeEn: "Limited (v1.0 Phase 2)",
      summary: "Bailarina y soporte de Habilidad/Ignis. Otorga buffs masivos de CRIT DMG al equipo cuando supera su umbral de CRIT DMG personal y detona Rose Blooms.",
      summaryEn: "Ignis/Skill support dancer. Grants huge teamwide CRIT DMG buffs once past her personal CRIT DMG threshold and detonates Rose Blooms.",
      build: {
        motiveBis: "The Bloodbath Mystery (5★ Signature)",
        motiveAlt: "The Snow White Mystery (5★) · The Would-Be Adult Mystery (4★)",
        implements: "Flora and Fate (4 pzs) · Alt: Born With a Silver Spoon",
        epiphany: "The Red Shoes",
        catalysts: "Rhodonite & Blaze Salts",
        statPriority: ["CRIT DMG (150%+)", "Ultimate Charge", "ATK%"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Carry Ignis (Fase 2)", labelEn: "Ignis Carry (Phase 2)", members: ["cinderella", "tinsley", "red_rose", "gratia"] },
          { label: "Ignis Económico", labelEn: "Budget Ignis", members: ["alf", "cordelia", "red_rose", "firtho"] }
        ]
      }
    },
    {
      id: "morgane",
      name: "Morgane",
      image: `${CDN_BASE}/characters/morgane_card.webp`,
      fullImage: `${CDN_BASE}/characters/morgane_full.webp`,
      rarity: 5,
      element: "Ferrugo",
      identity: "Victim",
      role: "Support",
      tier: "A",
      bannerType: "Permanente (v1.0)",
      bannerTypeEn: "Standard (v1.0)",
      summary: "Soporte de Resonancia Ferrugo. Acumula Agony/Torment para potenciar el daño de Resonancia y CRIT de Resonancia de todo el equipo.",
      summaryEn: "Ferrugo Resonance support. Stacks Agony/Torment to boost teamwide Resonance DMG and Resonance CRIT stats.",
      build: {
        motiveBis: "The Love and Death Mystery (5★) · The Little Mermaid Mystery (5★)",
        motiveAlt: "The Prosperity Mystery (4★ Victim) · The Rite of Awakening Mystery (4★ Victim)",
        implements: "Séance Whispers (4 pzs)",
        epiphany: "The Fall of the House of Rot",
        catalysts: "Asphaltnium & Galena",
        statPriority: ["Ultimate Charge", "Resonance / Amplitude", "ATK%"],
        skillPriority: ["Ultimate", "Skill", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Resonancia Ferrugo", labelEn: "Ferrugo Resonance", members: ["morgane", "alf", "cordelia", "firtho"] },
          { label: "Resonancia Mixta", labelEn: "Mixed Resonance", members: ["morgane", "bentham", "cynthia_ii", "gratia"] }
        ]
      }
    },
    {
      id: "firtho",
      name: "Firtho",
      image: `${CDN_BASE}/characters/firtho_card.webp`,
      fullImage: `${CDN_BASE}/characters/firtho_full.webp`,
      rarity: 4,
      element: "Radiatio",
      identity: "Guardian",
      role: "Sustain",
      tier: "S+",
      bannerType: "4★ Lanzamiento (v1.0)",
      bannerTypeEn: "4★ Launch (v1.0)",
      summary: "Mejor sanador 4★ universal. Reduce el daño recibido del equipo en 20% y necesita poquísimo tiempo en campo, encajando en casi cualquier composición.",
      summaryEn: "Best universal 4★ healer. Reduces incoming team DMG by 20% with very low field time, fitting nearly any team archetype.",
      build: {
        motiveBis: "The Wild Trio Mystery (4★) · The Heart Rate Mystery (4★)",
        motiveAlt: "The Clever Tricks Mystery (4★ Guardian)",
        implements: "Hippocratic Oath (4 pzs)",
        epiphany: "Return From the Underworld · Alt: The Price of Safe Passage",
        catalysts: "Asphaltnium & Green Vitriol",
        statPriority: ["HP%", "Healing Bonus", "Ultimate Charge"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Sustain F2P con Detective", labelEn: "F2P Sustain with Detective", members: ["detective", "captain_kaboom", "susan", "firtho"] },
          { label: "Sustain F2P con Cinderella", labelEn: "F2P Sustain with Cinderella", members: ["cinderella", "cordelia", "argos", "firtho"] }
        ]
      }
    },
    {
      id: "argos",
      name: "Argos",
      image: `${CDN_BASE}/characters/argos_card.webp`,
      fullImage: `${CDN_BASE}/characters/argos_full.webp`,
      rarity: 4,
      element: "Glacies",
      identity: "Witness",
      role: "Support",
      tier: "B",
      bannerType: "4★ Lanzamiento (v1.0)",
      bannerTypeEn: "4★ Launch (v1.0)",
      summary: "Soporte universal 4★ muy eficiente: otorga buffs estables de ATK a todo el equipo sin depender de un solo elemento.",
      summaryEn: "Efficient universal 4★ support providing reliable teamwide ATK buffs regardless of Reactor Attribute.",
      build: {
        motiveBis: "The Duplicity Mystery (4★ Witness)",
        motiveAlt: "The Festival Drinks Mystery (4★) · The Soulless Mystery (4★)",
        implements: "Born With a Silver Spoon (4 pzs)",
        epiphany: "The Barber of Meadow · Alt: The Price of Safe Passage",
        catalysts: "Asphaltnium & Fluorescent Uranium",
        statPriority: ["Ultimate Charge", "ATK%", "HP%"],
        skillPriority: ["Ultimate", "Skill", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Soporte F2P Ignis", labelEn: "F2P Ignis Support", members: ["cinderella", "cordelia", "argos", "firtho"] },
          { label: "Soporte con Detective", labelEn: "Support with Detective", members: ["detective", "tinsley", "argos", "gratia"] }
        ]
      }
    },
    {
      id: "captain_kaboom",
      name: "Captain Kaboom",
      image: `${CDN_BASE}/characters/captain-kaboom_card.webp`,
      fullImage: `${CDN_BASE}/characters/captain-kaboom_full.webp`,
      rarity: 4,
      element: "Radiatio",
      identity: "Saviour",
      role: "Breaker",
      tier: "S+",
      tierTag: "Expert -1",
      bannerType: "4★ Lanzamiento (v1.0)",
      bannerTypeEn: "4★ Launch (v1.0)",
      summary: "Alternativa 4★ directa a Tinsley. Aporta fuerte presión de aturdimiento AoE y rotaciones rápidas para abrir ventanas de Tactical Assault.",
      summaryEn: "Direct 4★ alternative to Tinsley. Delivers strong AoE stun pressure and crisp rotations to trigger Tactical Assaults.",
      build: {
        motiveBis: "The Empty Armour Mystery (4★ Saviour)",
        motiveAlt: "The Would-Be Adult Mystery (4★ Saviour)",
        implements: "Cogs of the City (4 pzs)",
        epiphany: "The Castaway's Tale · Alt: Resurrected Monstrosity",
        catalysts: "Asphaltnium & Fluorescent Uranium",
        statPriority: ["Stun / Break", "CRIT Rate", "ATK%"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Breaker F2P con Detective", labelEn: "F2P Breaker with Detective", members: ["detective", "captain_kaboom", "susan", "firtho"] },
          { label: "Breaker F2P con Cinderella", labelEn: "F2P Breaker with Cinderella", members: ["cinderella", "captain_kaboom", "argos", "firtho"] }
        ]
      }
    },
    {
      id: "cordelia",
      name: "Cordelia",
      image: `${CDN_BASE}/characters/cordelia_card.webp`,
      fullImage: `${CDN_BASE}/characters/cordelia_full.webp`,
      rarity: 4,
      element: "Ignis",
      identity: "Victim",
      role: "Breaker",
      tier: "A",
      bannerType: "4★ Pre-registro Gratis (v1.0)",
      bannerTypeEn: "4★ Free Pre-Reg (v1.0)",
      summary: "Recompensa gratuita de pre-registro. Breaker quick-swap con motosierra ideal para acelerar el medidor Reactor Ignis junto a Cinderella o Alf.",
      summaryEn: "Free pre-registration reward. Quick-swap chainsaw breaker ideal for rapidly filling the Ignis Reactor gauge alongside Cinderella or Alf.",
      build: {
        motiveBis: "The Adolescence Mystery (4★ Victim)",
        motiveAlt: "The Prosperity Mystery (4★ Victim)",
        implements: "Hey, Jack (4 pzs) · Alt: Embers and Flame",
        epiphany: "Flattery and Honesty",
        catalysts: "Blaze Salts & Galmei",
        statPriority: ["Stun / Break", "Skill DMG%", "ATK%"],
        skillPriority: ["Skill", "Tactical Assault", "Ultimate", "Basic Attack"],
        teams: [
          { label: "Quick-Swap Ignis", labelEn: "Ignis Quick-Swap", members: ["cinderella", "cordelia", "red_rose", "firtho"] },
          { label: "Ignis Inicial Gratis", labelEn: "Free Starter Ignis", members: ["alf", "cordelia", "argos", "firtho"] }
        ]
      }
    },
    {
      id: "alf",
      name: "Alf",
      image: `${CDN_BASE}/characters/alf_card.webp`,
      fullImage: `${CDN_BASE}/characters/alf_full.webp`,
      rarity: 4,
      element: "Ignis",
      identity: "Hero",
      role: "Striker",
      tier: "A",
      bannerType: "4★ Garantizado Principiante (v1.0)",
      bannerTypeEn: "4★ Guaranteed Beginner (v1.0)",
      summary: "DPS Ignis F2P muy sólido (con lanzallamas/escopeta). Aporta buen daño de Resonancia y presión de Break si no sacaste a Cinderella.",
      summaryEn: "Very solid F2P Ignis DPS. Offers strong Resonance damage and Break pressure if you did not pull Cinderella.",
      build: {
        motiveBis: "The Stolen Silver Mystery (4★ Hero)",
        motiveAlt: "The Curiosity Mystery (4★) · The Doppelganger Mystery (5★)",
        implements: "Embers and Flame (4 pzs)",
        epiphany: "Until Death Do Us Part · Alt: Flattery and Honesty",
        catalysts: "Blaze Salts & Galmei",
        statPriority: ["CRIT Rate", "ATK%", "Amplitude / Ignis DMG%"],
        skillPriority: ["Skill", "Ultimate", "Basic Attack", "Tactical Assault"],
        teams: [
          { label: "Carry F2P Ignis", labelEn: "F2P Ignis Carry", members: ["alf", "cordelia", "argos", "firtho"] },
          { label: "Con Red Rose", labelEn: "With Red Rose", members: ["alf", "tinsley", "red_rose", "gratia"] }
        ]
      }
    },
    {
      id: "susan",
      name: "Susan",
      image: `${CDN_BASE}/characters/susan_card.webp`,
      fullImage: `${CDN_BASE}/characters/susan_full.webp`,
      rarity: 4,
      element: "Gravitas",
      identity: "Guardian",
      role: "Support",
      tier: "S",
      bannerType: "4★ Lanzamiento (v1.0)",
      bannerTypeEn: "4★ Launch (v1.0)",
      summary: "Amplificadora de daño universal 4★ con afinidad Gravitas, gran compañera económica para el Detective (Hugin/Munin).",
      summaryEn: "Universal 4★ Gravitas damage amplifier and a premier budget teammate for the free Detective (Hugin/Munin).",
      build: {
        motiveBis: "The Wild Trio Mystery (4★ Guardian)",
        motiveAlt: "The Conjuring Mystery (4★) · The Silent Rain Mystery (4★)",
        implements: "Born With a Silver Spoon (4 pzs)",
        epiphany: "Sorrows of Youth · Alt: The Last Leaf",
        catalysts: "Asphaltnium & Heavy Black Lead",
        statPriority: ["Ultimate Charge", "CRIT DMG / Support", "HP%"],
        skillPriority: ["Ultimate", "Skill", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Meta Detective", labelEn: "Detective Meta", members: ["detective", "tinsley", "susan", "gratia"] },
          { label: "F2P Gravitas", labelEn: "F2P Gravitas", members: ["detective", "captain_kaboom", "susan", "feys"] }
        ]
      }
    },
    {
      id: "grimm",
      name: "Grimm",
      image: `${CDN_BASE}/characters/grimm_card.webp`,
      fullImage: `${CDN_BASE}/characters/grimm_full.webp`,
      rarity: 4,
      element: "Fulmen",
      identity: "Witness",
      role: "Support",
      tier: "S",
      bannerType: "4★ Lanzamiento (v1.0)",
      bannerTypeEn: "4★ Launch (v1.0)",
      summary: "Soporte de combate versátil orientado a equipos Fulmen (especialmente con Rex) para activar Resonancia Superconductivity.",
      summaryEn: "Versatile support geared toward Fulmen teams (especially Rex) to trigger Superconductivity Resonance consistently.",
      build: {
        motiveBis: "The Flashbulb Mystery (4★ Witness)",
        motiveAlt: "The Duplicity Mystery (4★ Witness)",
        implements: "To Serve and Protect (4 pzs)",
        epiphany: "Death of a Clerk · Alt: The Tragedy of Man",
        catalysts: "Aurum Sand & Tourmaline",
        statPriority: ["Ultimate Charge", "ATK%", "Fulmen DMG%"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Meta Fulmen (Rex)", labelEn: "Fulmen Meta (Rex)", members: ["rex", "grimm", "tinsley", "gratia"] },
          { label: "Fulmen Accesible", labelEn: "Budget Fulmen", members: ["rex", "grimm", "lorin", "firtho"] }
        ]
      }
    },
    {
      id: "lorin",
      name: "Lorin",
      image: `${CDN_BASE}/characters/lorin_card.webp`,
      fullImage: `${CDN_BASE}/characters/lorin_full.webp`,
      rarity: 4,
      element: "Fulmen",
      identity: "Guardian",
      role: "Breaker",
      tier: "A",
      bannerType: "4★ Lanzamiento (v1.0)",
      bannerTypeEn: "4★ Launch (v1.0)",
      summary: "Breaker Fulmen 4★ enfocado en Resonancia. Permite acelerar la barra de Aturdimiento y de Reactor en composiciones eléctricas.",
      summaryEn: "Resonance-focused 4★ Fulmen Breaker. Accelerates both stun and Reactor gauges in electric squads.",
      build: {
        motiveBis: "The Resurrection Mystery (4★ Guardian)",
        motiveAlt: "The Formalism Mystery (4★ Guardian)",
        implements: "Centuries of Wisdom (4 pzs) · Alt: Elitism",
        epiphany: "Thunderous Strike",
        catalysts: "Tourmaline & Aurum Sand",
        statPriority: ["Stun / Break", "Ultimate Charge", "ATK%"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Fulmen Accesible", labelEn: "Budget Fulmen", members: ["rex", "grimm", "lorin", "firtho"] }
        ]
      }
    },
    {
      id: "feys",
      name: "Feys",
      image: `${CDN_BASE}/characters/feys_card.webp`,
      fullImage: `${CDN_BASE}/characters/feys_full.webp`,
      rarity: 4,
      element: "Gravitas",
      identity: "Guardian",
      role: "Sustain",
      tier: "A",
      bannerType: "4★ Lanzamiento (v1.0)",
      bannerTypeEn: "4★ Launch (v1.0)",
      summary: "Opción de Sustain Gravitas 4★ que ayuda a activar doble o triple resonancia Gravitas junto al Detective y Susan.",
      summaryEn: "4★ Gravitas Sustain option that unlocks double or triple Gravitas Resonance alongside Detective and Susan.",
      build: {
        motiveBis: "The Clever Tricks Mystery (4★ Guardian)",
        motiveAlt: "The Heart Rate Mystery (4★) · The Wild Trio Mystery (4★)",
        implements: "Hippocratic Oath (4 pzs) · Alt: Retainer's Code",
        epiphany: "Diamond Necklace",
        catalysts: "Asphaltnium & Fluorescent Uranium",
        statPriority: ["HP%", "Healing / Shield%", "Ultimate Charge"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Triple Gravitas", labelEn: "Triple Gravitas", members: ["detective", "tinsley", "susan", "feys"] }
        ]
      }
    },
    {
      id: "gucia",
      name: "Gucia",
      image: `${CDN_BASE}/characters/gucia_card.webp`,
      fullImage: `${CDN_BASE}/characters/gucia_full.webp`,
      rarity: 4,
      element: "Alba",
      identity: "Saviour",
      role: "Support",
      tier: "A",
      bannerType: "4★ Lanzamiento (v1.0)",
      bannerTypeEn: "4★ Launch (v1.0)",
      summary: "Soporte de Resonancia Alba que complementa a Tinsley y Gratia para llenar más rápido el medidor Purification.",
      summaryEn: "Alba Resonance support who complements Tinsley and Gratia to fill the Purification gauge faster.",
      build: {
        motiveBis: "The Ivory Tower Mystery (4★ Saviour)",
        motiveAlt: "The Would-Be Adult Mystery (4★ Saviour)",
        implements: "The Pre-Argent Light (4 pzs)",
        epiphany: "The Metamorphosis · Alt: The Sword in Silvernia",
        catalysts: "Asphaltnium & Galena",
        statPriority: ["Ultimate Charge", "Amplitude", "ATK%"],
        skillPriority: ["Ultimate", "Skill", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Resonancia Alba", labelEn: "Alba Resonance", members: ["tinsley", "cynthia_ii", "gucia", "gratia"] }
        ]
      }
    },
    {
      id: "bentham",
      name: "Bentham",
      image: `${CDN_BASE}/characters/bentham_card.webp`,
      fullImage: `${CDN_BASE}/characters/bentham_full.webp`,
      rarity: 4,
      element: "Glacies",
      identity: "Outlaw",
      role: "Striker",
      tier: "B",
      bannerType: "4★ Lanzamiento (v1.0)",
      bannerTypeEn: "4★ Launch (v1.0)",
      summary: "DPS Glacies de Resonancia que aprovecha Amplitude Multipliers e impactos extra de resonancia, aunque exige inversión alta frente a los 5★.",
      summaryEn: "Glacies Resonance DPS that leverages Amplitude Multipliers and extra Resonance procs, though heavily investment-hungry compared to 5★ units.",
      build: {
        motiveBis: "The Office Mystery (4★ Outlaw)",
        motiveAlt: "The Mechanical Creations Mystery (4★ Outlaw)",
        implements: "Flora and Fate (4 pzs)",
        epiphany: "Killing That Which You Love",
        catalysts: "Concentrated Nitric Acid & Nightshine Pearl",
        statPriority: ["Amplitude Coefficient", "CRIT Rate", "ATK%"],
        skillPriority: ["Skill", "Ultimate", "Basic Attack", "Tactical Assault"],
        teams: [
          { label: "Carry Glacies", labelEn: "Glacies Carry", members: ["bentham", "cynthia_ii", "argos", "firtho"] }
        ]
      }
    },
    {
      id: "skink",
      name: "Skink",
      image: `${CDN_BASE}/characters/skink_card.webp`,
      fullImage: `${CDN_BASE}/characters/skink_full.webp`,
      rarity: 4,
      element: "Radiatio",
      identity: "Outlaw",
      role: "Support",
      tier: "C",
      bannerType: "4★ Lanzamiento (v1.0)",
      bannerTypeEn: "4★ Launch (v1.0)",
      summary: "Soporte especializado en composiciones Radiatio (Decay). Su valor crecerá cuando lleguen carries limitados de este atributo.",
      summaryEn: "Specialized support for Radiatio (Decay) squads. His value will rise once limited Radiatio carries arrive.",
      build: {
        motiveBis: "The Scaled Sojourner Mystery (4★ Outlaw)",
        motiveAlt: "The Undying Flesh Mystery (4★ Outlaw)",
        implements: "Illusion of Life (4 pzs)",
        epiphany: "Villainous Crown",
        catalysts: "Fluorescent Uranium & Asphaltnium",
        statPriority: ["Ultimate Charge", "Radiatio DMG%", "ATK%"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Equipo Radiatio", labelEn: "Radiatio Team", members: ["detective", "captain_kaboom", "skink", "firtho"] }
        ]
      }
    },
    {
      id: "bunsen",
      name: "Bunsen (Próximo v1.1)",
      nameEn: "Bunsen (Upcoming v1.1)",
      image: `${CDN_BASE}/icons/identity_guardian.webp`,
      fullImage: "",
      isIconFallback: true,
      isPreview: true,
      previewBadge: "Preview v1.1",
      previewBadgeEn: "Preview v1.1",
      rarity: 5,
      element: "Gravitas",
      identity: "Guardian",
      role: "Breaker",
      tier: "Próximo",
      bannerType: "Anticipado v1.1 (No disponible en 1.0)",
      bannerTypeEn: "Upcoming v1.1 (Not in v1.0)",
      summary: "Personaje Gravitas / Guardian anunciado para la Versión 1.1. Incluido solo como referencia para quienes quieran ahorrar tiradas desde el lanzamiento.",
      summaryEn: "Gravitas / Guardian character teased for Version 1.1. Included for planning purposes if you want to save pulls from launch.",
      build: {
        motiveBis: "Por confirmar en v1.1",
        motiveAlt: "Motives Guardian 5★/4★",
        implements: "Por confirmar en v1.1",
        epiphany: "Por confirmar en v1.1",
        catalysts: "Por confirmar en v1.1",
        statPriority: ["Por confirmar en v1.1"],
        skillPriority: ["Por confirmar en v1.1"],
        teams: [
          { label: "Sinergia Gravitas (Preliminar)", labelEn: "Gravitas Synergy (Preliminary)", members: ["detective", "bunsen", "susan", "gratia"] }
        ]
      }
    }
  ];

  const SP_META_TEAMS = [
    {
      id: "cinderella_meta",
      nameEs: "Meta Top · Cinderella Hypercarry",
      nameEn: "Top Meta · Cinderella Hypercarry",
      badge: "Meta Top v1.0",
      badgeEn: "Top Meta v1.0",
      synergy: "Extreme Heat + Doble Alba",
      synergyEn: "Extreme Heat + Double Alba",
      members: ["cinderella", "cynthia_ii", "tinsley", "gratia"],
      descEs: "El equipo más fuerte de lanzamiento. Tinsley rompe postura rápidamente, Cynthia II amplifica el daño tras su Ultimate, Gratia protege y carga energía y Cinderella detona ventanas Quenched.",
      descEn: "Strongest launch lineup. Tinsley breaks poise rapidly, Cynthia II amplifies team damage post-Ultimate, Gratia shields & fuels energy, and Cinderella bursts during Quenched windows.",
      alts: "Gratia ↔ Firtho · Cynthia II ↔ Red Rose (Fase 2)",
      altsEn: "Gratia ↔ Firtho · Cynthia II ↔ Red Rose (Phase 2)"
    },
    {
      id: "rex_fulmen",
      nameEs: "Meta Fulmen · Rex Resonancia",
      nameEn: "Fulmen Meta · Rex Resonance",
      badge: "Meta Fulmen",
      badgeEn: "Fulmen Meta",
      synergy: "Superconductivity (Fulmen)",
      synergyEn: "Superconductivity (Fulmen)",
      members: ["rex", "grimm", "tinsley", "gratia"],
      descEs: "Maximiza el techo de daño de Resonancia Fulmen de Rex. Grimm amplifica el atributo eléctrico, Tinsley genera ventanas rápidas de aturdimiento y Gratia sostiene al equipo.",
      descEn: "Maximizes Rex's Fulmen Resonance ceiling. Grimm boosts electric damage, Tinsley opens rapid stun windows, and Gratia sustains and fuels Ultimates.",
      alts: "Tinsley ↔ Lorin · Gratia ↔ Firtho",
      altsEn: "Tinsley ↔ Lorin · Gratia ↔ Firtho"
    },
    {
      id: "detective_meta",
      nameEs: "Meta Detective · Gravitas Estándar",
      nameEn: "Detective Meta · Standard Gravitas",
      badge: "Protagonista S+",
      badgeEn: "Protagonist S+",
      synergy: "Dark Star (Doble Gravitas)",
      synergyEn: "Dark Star (Double Gravitas)",
      members: ["detective", "tinsley", "susan", "gratia"],
      descEs: "Equipo estelar alrededor del Detective gratuito. Susan potencia daño y habilidad con mínimo tiempo en campo mientras Tinsley acelera Tactical Assaults.",
      descEn: "Premier lineup built around the free Detective. Susan provides low-field-time amplification while Tinsley enables frequent Tactical Assaults.",
      alts: "Tinsley ↔ Captain Kaboom · Gratia ↔ Firtho / Feys",
      altsEn: "Tinsley ↔ Captain Kaboom · Gratia ↔ Firtho / Feys"
    },
    {
      id: "f2p_starter",
      nameEs: "100% F2P · Quick-Swap Inicial",
      nameEn: "100% F2P · Starter Quick-Swap",
      badge: "F2P / Accesible",
      badgeEn: "F2P / Accessible",
      synergy: "Doble Gravitas + Doble Radiatio",
      synergyEn: "Double Gravitas + Double Radiatio",
      members: ["detective", "captain_kaboom", "susan", "firtho"],
      descEs: "Sin 5★ promocionales de gacha. Captain Kaboom cubre la ruptura rápida, Susan amplifica al Detective y Firtho aporta curación universal con 20% de reducción de daño.",
      descEn: "Zero gacha 5★ required. Captain Kaboom handles fast breaking, Susan buffs Detective, and Firtho provides universal healing with 20% incoming DMG reduction.",
      alts: "Detective ↔ Alf · Susan ↔ Argos",
      altsEn: "Detective ↔ Alf · Susan ↔ Argos"
    },
    {
      id: "alba_resonance",
      nameEs: "Resonancia Alba · Triple Pureza",
      nameEn: "Alba Resonance · Triple Purity",
      badge: "Resonancia Alba",
      badgeEn: "Alba Resonance",
      synergy: "Purification (Triple Alba)",
      synergyEn: "Purification (Triple Alba)",
      members: ["tinsley", "cynthia_ii", "gucia", "gratia"],
      descEs: "Tres personajes Alba cargan Purification a toda velocidad. Gucia potencia la Resonancia Alba de Tinsley y Gratia mientras Cynthia II sube el daño general.",
      descEn: "Three Alba units charge Purification at top speed. Gucia amplifies Alba Resonance for Tinsley and Gratia while Cynthia II boosts teamwide damage.",
      alts: "Gratia ↔ Firtho",
      altsEn: "Gratia ↔ Firtho"
    },
    {
      id: "ignis_phase2",
      nameEs: "Doble / Triple Ignis (Fase 2)",
      nameEn: "Double / Triple Ignis (Phase 2)",
      badge: "Ignis Fase 2",
      badgeEn: "Ignis Phase 2",
      synergy: "Extreme Heat (Ignis)",
      synergyEn: "Extreme Heat (Ignis)",
      members: ["cinderella", "cordelia", "red_rose", "firtho"],
      descEs: "Llena el medidor Reactor Ignis casi al instante combinando a Cinderella (o Alf) con Cordelia en quick-swap y los buffs masivos de CRIT DMG de Red Rose.",
      descEn: "Fills the Ignis Reactor gauge near-instantly by pairing Cinderella (or Alf) with Cordelia quick-swap breaking and Red Rose's CRIT DMG buffs.",
      alts: "Cinderella ↔ Alf · Firtho ↔ Gratia",
      altsEn: "Cinderella ↔ Alf · Firtho ↔ Gratia"
    }
  ];

  const DEFAULT_DAILIES = [
    { id: "d_vitality", label: "Gastar Vitalidad diaria (máx. 240) en Implement Overhaul / Jefes", done: false },
    { id: "d_commissions", label: "Completar encargos diarios de detective (Reactor Crystals)", done: false },
    { id: "d_freetime", label: "Revisar actividades de Free Time / eventos activos", done: false },
    { id: "w_breakthrough", label: "Mental Breakthrough / Jefes semanales de Epiphany", done: false }
  ];

  const SP_REDEEM_CODES = [
    {
      code: "Shibuya",
      status: "active",
      isNew: true,
      verifiedAt: "2026-12-30",
      rewardsEs: "2× La Ciencia de Todas las Cosas Vol. III, 2× Marcador Dorado de Simulación, 20.000 Onzas",
      rewardsEn: "2x The Science of All Things: Vol. III, 2x Gold Bookmark of Simulation, 20,000 Ounces"
    },
    {
      code: "SP777",
      status: "active",
      isNew: false,
      verifiedAt: "2026-12-30",
      rewardsEs: "2× La Ciencia de Todas las Cosas Vol. III, 2× Marcador Dorado de Simulación, 20.000 Onzas",
      rewardsEn: "2x The Science of All Things: Vol. III, 2x Gold Bookmark of Simulation, 20,000 Ounces"
    },
    {
      code: "SP888",
      status: "active",
      isNew: false,
      verifiedAt: "2026-12-30",
      rewardsEs: "2× La Ciencia de Todas las Cosas Vol. III, 2× Marcador Dorado de Simulación, 20.000 Onzas",
      rewardsEn: "2x The Science of All Things: Vol. III, 2x Gold Bookmark of Simulation, 20,000 Ounces"
    },
    {
      code: "SP1214",
      status: "active",
      isNew: false,
      verifiedAt: "2026-12-30",
      rewardsEs: "2× La Ciencia de Todas las Cosas Vol. III, 2× Marcador Dorado de Simulación, 20.000 Onzas",
      rewardsEn: "2x The Science of All Things: Vol. III, 2x Gold Bookmark of Simulation, 20,000 Ounces"
    },
    {
      code: "SILVERGIFT",
      status: "active",
      isNew: false,
      verifiedAt: "2026-12-30",
      rewardsEs: "2× La Ciencia de Todas las Cosas Vol. III, 2× Marcador Dorado de Simulación, 20.000 Onzas",
      rewardsEn: "2x The Science of All Things: Vol. III, 2x Gold Bookmark of Simulation, 20,000 Ounces"
    },
    {
      code: "SILVERPALACESPB",
      status: "active",
      isNew: false,
      verifiedAt: "2026-12-30",
      rewardsEs: "3× La Ciencia de Todas las Cosas Vol. III, 3× Marcador Dorado de Simulación, 20.000 Onzas",
      rewardsEn: "3x The Science of All Things: Vol. III, 3x Gold Bookmark of Simulation, 20,000 Ounces"
    },
    {
      code: "SILVERPALACE1214",
      status: "expired",
      isNew: false,
      verifiedAt: "2026-12-30",
      rewardsEs: "Recompensa de lanzamiento (expirado)",
      rewardsEn: "Launch milestone reward (expired)"
    }
  ];

  const SP_REDEEM_STEPS = {
    es: [
      "Abre Silver Palace y entra al menú de Pausa (Esc en PC o ícono superior en móvil).",
      "Toca el ícono de Ajustes (engranaje) y entra en Configuración de Cuenta.",
      "Selecciona Código de Canje, pega uno de los códigos activos y confirma.",
      "Abre tu Buzón dentro del juego para reclamar las recompensas."
    ],
    en: [
      "Launch Silver Palace and open the Pause Menu (Esc on PC or top menu icon on mobile).",
      "Tap the Settings gear icon and go to Account Settings.",
      "Select Redemption Code, paste an active code, and confirm.",
      "Open your in-game Mailbox to claim your rewards."
    ]
  };

  const api = {
    SP_CONSTANTS,
    SP_ELEMENTS,
    SP_IDENTITIES,
    SP_ROLES,
    SP_GEAR_PILLARS,
    SP_CHARACTERS,
    SP_META_TEAMS,
    DEFAULT_DAILIES,
    SP_REDEEM_CODES,
    SP_REDEEM_STEPS
  };

  global.SP_DATA = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
