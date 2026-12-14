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
        shortName: "Repertoire",
        currency: "Reactor Crystals / Pases",
        pity5: 80,
        hardGuarantee: 100,
        has5050: true,
        baseRate5: 0.008,
        featuredCurrent: "Cinderella (Fase 1) · Próximo: Red Rose (Fase 2)",
        note: "Pity 5★ a las 80 tiradas. Si pierdes el 50/50, la garantía dura salta como máximo a las 100 tiradas acumuladas. El pity y el garantizado se heredan entre banners Repertoire."
      },
      monologue: {
        id: "monologue",
        name: "Monologue (Motive Promocional)",
        shortName: "Monologue",
        currency: "Deduction Shots / Reactor Crystals",
        pity5: 80,
        hardGuarantee: 80,
        has5050: false,
        baseRate5: 0.008,
        featuredCurrent: "The Burning Stone Mystery",
        note: "Banner de Motives (armas). Garantía dura a las 80 tiradas para el Motive 5★ promocional seleccionado."
      },
      standard: {
        id: "standard",
        name: "Standard (Permanente)",
        shortName: "Permanente",
        currency: "Pases Estándar",
        pity5: 80,
        hardGuarantee: 80,
        has5050: false,
        baseRate5: 0.008,
        featuredCurrent: "Tinsley, Gratia, Cynthia II, Rex, Morgane",
        note: "Banner permanente de personajes y Motives estándar con pity a las 80 tiradas."
      }
    }
  };

  const CDN_BASE = "https://cdn.prydwen.gg/images/silver-palace";

  const SP_ELEMENTS = {
    Ignis: {
      id: "Ignis",
      label: "Ignis",
      tagEs: "Fuego",
      color: "#f97316",
      icon: `${CDN_BASE}/icons/reactor_ignis.webp`,
      resonanceName: "Extreme Heat",
      resonanceDesc: "Explosión que inflige daño Ignis directo al objetivo principal más daño Ignis en área (AoE) a enemigos cercanos."
    },
    Glacies: {
      id: "Glacies",
      label: "Glacies",
      tagEs: "Hielo",
      color: "#38bdf8",
      icon: `${CDN_BASE}/icons/reactor_glacies.webp`,
      resonanceName: "Zero Degrees",
      resonanceDesc: "Aplica el estado Zero Degrees al objetivo, infligiendo 5 instancias consecutivas de daño Glacies."
    },
    Fulmen: {
      id: "Fulmen",
      label: "Fulmen",
      tagEs: "Rayo",
      color: "#a855f7",
      icon: `${CDN_BASE}/icons/reactor_fulmen.webp`,
      resonanceName: "Superconductivity",
      resonanceDesc: "Aplica Overloaded al enemigo; cada golpe recibido activa un impacto adicional de daño Fulmen (hasta 5 activaciones)."
    },
    Gravitas: {
      id: "Gravitas",
      label: "Gravitas",
      tagEs: "Gravedad",
      color: "#818cf8",
      icon: `${CDN_BASE}/icons/reactor_gravitas.webp`,
      resonanceName: "Dark Star",
      resonanceDesc: "Genera un campo gravitatorio bajo el objetivo que detona daño Gravitas en área seguido de daño continuo durante 1 s."
    },
    Radiatio: {
      id: "Radiatio",
      label: "Radiatio",
      tagEs: "Radiación",
      color: "#84cc16",
      icon: `${CDN_BASE}/icons/reactor_radiatio.webp`,
      resonanceName: "Decay",
      resonanceDesc: "Crea una zona Decay bajo el objetivo que aplica ticks continuos de daño Radiatio en área durante 1 s."
    },
    Ferrugo: {
      id: "Ferrugo",
      label: "Ferrugo",
      tagEs: "Corrosión",
      color: "#d97706",
      icon: `${CDN_BASE}/icons/reactor_ferrugo.webp`,
      resonanceName: "Disintegration",
      resonanceDesc: "Aplica el estado Disintegration, infligiendo daño Ferrugo continuo en el tiempo sobre el objetivo."
    },
    Alba: {
      id: "Alba",
      label: "Alba",
      tagEs: "Luz / Pureza",
      color: "#fde047",
      icon: `${CDN_BASE}/icons/reactor_alba.webp`,
      resonanceName: "Purification",
      resonanceDesc: "Detona dos instancias de daño Alba en área centradas en el objetivo, separadas por 1 segundo."
    }
  };

  const SP_IDENTITIES = {
    Hero: {
      id: "Hero",
      label: "Hero",
      icon: `${CDN_BASE}/icons/identity_hero.webp`,
      desc: "Arquetipo protagonista y duelistas frontales. Requieren Motives con identidad Hero para activar su pasiva."
    },
    Guardian: {
      id: "Guardian",
      label: "Guardian",
      icon: `${CDN_BASE}/icons/identity_guardian.webp`,
      desc: "Protectores, sanadores y breakers de primera línea. Solo activan la pasiva de Motives tipo Guardian."
    },
    Outlaw: {
      id: "Outlaw",
      label: "Outlaw",
      icon: `${CDN_BASE}/icons/identity_outlaw.webp`,
      desc: "Atacantes clandestinos y especialistas de alto riesgo. Compatibles con pasivas de Motives Outlaw."
    },
    Saviour: {
      id: "Saviour",
      label: "Saviour",
      icon: `${CDN_BASE}/icons/identity_saviour.webp`,
      desc: "Soportes tácticos y catalizadores de equipo. Desbloquean pasivas de Motives tipo Saviour."
    },
    Witness: {
      id: "Witness",
      label: "Witness",
      icon: `${CDN_BASE}/icons/identity_witness.webp`,
      desc: "Observadores y amplificadores de daño en rotación rápida. Compatibles con Motives Witness."
    },
    Victim: {
      id: "Victim",
      label: "Victim",
      icon: `${CDN_BASE}/icons/identity_victim.webp`,
      desc: "Especialistas en Resonancia y desgaste continuo. Activan pasivas de Motives tipo Victim."
    }
  };

  const SP_ROLES = {
    Striker: { id: "Striker", label: "Striker (DPS)", color: "#ef4444", icon: `${CDN_BASE}/icons/role_skill-striker.webp` },
    Breaker: { id: "Breaker", label: "Breaker (Stun)", color: "#f59e0b", icon: `${CDN_BASE}/icons/role_skill-breaker.webp` },
    Support: { id: "Support", label: "Support (Buffer)", color: "#3b82f6", icon: `${CDN_BASE}/icons/role_universal-support.webp` },
    Sustain: { id: "Sustain", label: "Sustain (Healer/Shield)", color: "#22c55e", icon: `${CDN_BASE}/icons/role_sustain-healer.webp` }
  };

  const SP_GEAR_PILLARS = [
    {
      name: "1. Motive (Arma)",
      slots: "1 ranura",
      rule: "Regla de Identidad",
      icon: `${CDN_BASE}/motives/12053001_icon.webp`,
      summary: "Cualquier personaje puede equipar cualquier Motive para recibir HP y ATK base, pero su efecto pasivo SOLO se activa si la Identidad del personaje coincide con la del Motive."
    },
    {
      name: "2. Implements (Sets de 4 piezas)",
      slots: "4 ranuras: Head, Neck, Secondary Weapon, Accessory",
      rule: "Bonificación de set (4/4)",
      icon: `${CDN_BASE}/categories/category_implements.webp`,
      summary: "Cada set ocupa 4 ranuras (Head, Neck, Secondary Weapon y Accessory) y se obtiene en etapas de Implement Overhaul para activar su efecto principal."
    },
    {
      name: "3. Epiphany",
      slots: "1 ranura individual",
      rule: "Pieza clave de kit",
      icon: `${CDN_BASE}/categories/category_epiphanies.webp`,
      summary: "Se obtiene de jefes del mapa, eventos y endgame. Define pasivas únicas y escalado crítico o de ruptura según el personaje."
    },
    {
      name: "4. Catalysts (Reactor)",
      slots: "3 ranuras en Reactor",
      rule: "Presupuesto compartido",
      icon: `${CDN_BASE}/categories/category_catalysts.webp`,
      summary: "Se desbloquean en Mental Breakthrough y misiones. Pueden intercambiarse libremente y activan bonos al entrar con Tactical Assault."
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
      summary: "El DPS principal de lanzamiento. Brilla en ventanas explosivas 'Quenched' con altísimo daño AoE Ignis y gran flexibilidad de equipo.",
      build: {
        motiveBis: "The Burning Stone Mystery (5★ Signature)",
        motiveAlt: "Motives Outlaw con CRIT Rate / ATK%",
        implements: "Set 4 pzs de Striker DMG / Ignis Attribute DMG",
        epiphany: "Cinderella (Signature) / CRIT Rate & CRIT DMG",
        catalysts: "Blaze Salts & Galmei",
        statPriority: ["CRIT Rate", "CRIT DMG", "ATK%", "Ignis DMG%"],
        skillPriority: ["Basic Attack", "Skill", "Ultimate", "Tactical Assault"],
        teams: [
          { label: "Meta 1.0 (Mobalytics)", members: ["cinderella", "cynthia_ii", "tinsley", "gratia"] },
          { label: "Doble Ignis (Fase 2)", members: ["cinderella", "tinsley", "red_rose", "gratia"] },
          { label: "Alternativa F2P Ignis", members: ["cinderella", "cordelia", "argos", "firtho"] }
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
      summary: "Mejor Breaker / Stunner de la 1.0. Sus ataques cargados rompen postura rápidamente y facilitan rotaciones quick-swap para activar Tactical Assaults.",
      build: {
        motiveBis: "The Unrecognised Gear Mystery (5★ Signature)",
        motiveAlt: "The Cinderella Mystery (alternativa de daño)",
        implements: "Centuries of Wisdom (4 pzs) · Alt: Elitism",
        epiphany: "Song of the Paladin",
        catalysts: "Eficiencia de Ruptura (Stun) y carga en Tactical Assault",
        statPriority: ["Stun / Break", "CRIT Rate", "CRIT DMG", "ATK%"],
        skillPriority: ["Charged / Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Sub-DPS con Cinderella", members: ["cinderella", "tinsley", "cynthia_ii", "gratia"] },
          { label: "Resonancia Alba", members: ["tinsley", "cynthia_ii", "gucia", "gratia"] },
          { label: "Con Detective Gravitas", members: ["detective", "tinsley", "susan", "firtho"] }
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
      summary: "Protagonista gratuito (Hugin o Munin comparten kit y build). Alterna bastón, espada doble y revólver para encadenar combos de habilidad Gravitas.",
      build: {
        motiveBis: "The Doppelganger Mystery (5★ Signature)",
        motiveAlt: "The Ordinance Mystery (5★) · 4★: The Stolen Silver Mystery / The Fledgling Hatches Enigma",
        implements: "Embers and Flame (4 pzs) · Alt: The Hunter and the Hunted",
        epiphany: "The Morgue Street Murder · Alt: The Last Leaf",
        catalysts: "Reducción de DEF en ejecución y bono de Skill en Tactical Assault",
        statPriority: ["CRIT Rate (50%+)", "CRIT DMG", "ATK%", "Skill DMG%"],
        skillPriority: ["Skill (Raven Slayer)", "Ultimate", "Basic Attack", "Tactical Assault"],
        teams: [
          { label: "Meta Estándar", members: ["detective", "tinsley", "susan", "gratia"] },
          { label: "Quick-Swap F2P", members: ["detective", "captain_kaboom", "susan", "firtho"] },
          { label: "Resonancia Gravitas", members: ["detective", "tinsley", "susan", "feys"] }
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
      summary: "Sustain defensivo estrella con escudos escalados en HP máximo, curación y buff de ATK + carga de Ultimate para el equipo con poquísimo tiempo en campo.",
      build: {
        motiveBis: "The Chivalry Mystery (5★ Signature)",
        motiveAlt: "The Wild Trio Mystery (opción accesible de ATK grupal)",
        implements: "City Grime Alliance (4 pzs)",
        epiphany: "Farewell, Chivalrous Age",
        catalysts: "Generación de escudo y recarga de energía al entrar",
        statPriority: ["HP%", "Ultimate Charge Efficiency", "Healing / Shield%"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Meta Cinderella", members: ["cinderella", "cynthia_ii", "tinsley", "gratia"] },
          { label: "Meta Fulmen (Rex)", members: ["rex", "grimm", "tinsley", "gratia"] }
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
      summary: "Soporte gratuita muy valiosa: agrupa enemigos, amplifica el daño del equipo tras lanzar su Ultimate y acelera composiciones Glacies o mixtas.",
      build: {
        motiveBis: "The Daydream Mystery (5★ Signature gratuita)",
        motiveAlt: "The Duplicity Mystery (alta disponibilidad con Ultimates repetidas)",
        implements: "Born With a Silver Spoon (4 pzs)",
        epiphany: "Piezas enfocadas en Carga de Ultimate y ATK grupal",
        catalysts: "Amplificación de daño al equipo tras Tactical Assault",
        statPriority: ["Ultimate Charge", "ATK%", "Glacies DMG%"],
        skillPriority: ["Ultimate", "Skill", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Meta Cinderella", members: ["cinderella", "cynthia_ii", "tinsley", "gratia"] },
          { label: "Resonancia Alba", members: ["tinsley", "cynthia_ii", "gucia", "gratia"] },
          { label: "Composición Glacies", members: ["bentham", "cynthia_ii", "argos", "firtho"] }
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
      summary: "DPS Fulmen especializado en Resonancia y Amplitude Coefficient. Su techo de daño escala muchísimo en equipos enfocados en Superconductivity.",
      build: {
        motiveBis: "The Doppelganger Mystery / The Ordinance Mystery",
        motiveAlt: "Motives Hero con CRIT Rate y coeficiente de Amplitud",
        implements: "To Serve and Protect (4 pzs)",
        epiphany: "The Cursed Hound",
        catalysts: "Amplificación de Resonancia Fulmen y penetración eléctrica",
        statPriority: ["CRIT Rate", "Amplitude Coefficient", "CRIT DMG", "ATK%"],
        skillPriority: ["Ultimate", "Skill", "Basic Attack", "Tactical Assault"],
        teams: [
          { label: "Meta Fulmen 1.0", members: ["rex", "grimm", "tinsley", "gratia"] },
          { label: "Alternativa Accesible", members: ["rex", "grimm", "lorin", "firtho"] }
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
      summary: "Bailarina y soporte de Skill/Ignis. Otorga buffs masivos de CRIT DMG al equipo cuando supera su umbral de CRIT DMG personal y detona Rose Blooms.",
      build: {
        motiveBis: "The Bloodbath Mystery (5★ Signature)",
        motiveAlt: "The Would-Be Adult Mystery (4★ accesible con CRIT DMG)",
        implements: "Sets de Support grupal / Ignis Resonance",
        epiphany: "The Red Shoes (clave para alcanzar >150% CRIT DMG)",
        catalysts: "Bonos de daño crítico y carga de Ultimate",
        statPriority: ["CRIT DMG (150%+)", "Ultimate Charge", "ATK%"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Carry Ignis (Fase 2)", members: ["cinderella", "tinsley", "red_rose", "gratia"] },
          { label: "Ignis Económico", members: ["alf", "cordelia", "red_rose", "firtho"] }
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
      summary: "Soporte de Resonancia Ferrugo. Acumula Agony/Torment para potenciar el daño de Resonancia y CRIT de Resonancia de todo el equipo.",
      build: {
        motiveBis: "The Little Mermaid Mystery / Motive Victim de Resonancia",
        motiveAlt: "The Ivory Tower Mystery / Motives Victim con recarga",
        implements: "Séance Whispers / Sets de soporte de Resonancia",
        epiphany: "Eficiencia de soporte y multiplicadores de Resonancia",
        catalysts: "Carga de Ultimate y reducción de resistencias en Tactical Assault",
        statPriority: ["Ultimate Charge", "Resonance / Amplitude", "ATK%"],
        skillPriority: ["Ultimate", "Skill", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Resonancia Ferrugo", members: ["morgane", "alf", "cordelia", "firtho"] },
          { label: "Resonancia Mixta", members: ["morgane", "bentham", "cynthia_ii", "gratia"] }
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
      summary: "Mejor sanador 4★ universal. Reduce el daño recibido del equipo en 20% y necesita poquísimo tiempo en campo, encajando en casi cualquier composición.",
      build: {
        motiveBis: "The Wild Trio Mystery / Motive Guardian con HP%",
        motiveAlt: "The Heart Rate Mystery / The Silent Rain Mystery",
        implements: "Hippocratic Oath / Sets de curación grupal",
        epiphany: "Epiphany de HP% y Bono de Curación",
        catalysts: "Green Vitriol / recuperación de energía en Tactical Assault",
        statPriority: ["HP%", "Healing Bonus", "Ultimate Charge"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Sustain F2P con Detective", members: ["detective", "captain_kaboom", "susan", "firtho"] },
          { label: "Sustain F2P con Cinderella", members: ["cinderella", "cordelia", "argos", "firtho"] }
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
      summary: "Soporte universal 4★ muy eficiente: otorga buffs estables de ATK a todo el equipo sin depender de un solo elemento.",
      build: {
        motiveBis: "The Duplicity Mystery / Motive Witness de soporte",
        motiveAlt: "The Clever Tricks Mystery / opciones 4★ Witness",
        implements: "Born With a Silver Spoon / Sets de ATK grupal",
        epiphany: "Carga de Ultimate y soporte",
        catalysts: "Buff de ATK en entrada Tactical Assault",
        statPriority: ["Ultimate Charge", "ATK%", "HP%"],
        skillPriority: ["Ultimate", "Skill", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Soporte F2P Ignis", members: ["cinderella", "cordelia", "argos", "firtho"] },
          { label: "Soporte con Detective", members: ["detective", "tinsley", "argos", "gratia"] }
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
      summary: "Alternativa 4★ directa a Tinsley. Aporta fuerte presión de aturdimiento AoE y rotaciones rápidas para abrir ventanas de Tactical Assault.",
      build: {
        motiveBis: "The Empty Armour Mystery / Motive Saviour de Ruptura",
        motiveAlt: "The Fine Stitches Mystery / opciones 4★ Saviour",
        implements: "Cogs of the City / Sets de Break / Stun Efficiency",
        epiphany: "Impacto / aceleración de Stun",
        catalysts: "Bono de Stun al entrar con Tactical Assault",
        statPriority: ["Stun / Break", "CRIT Rate", "ATK%"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Breaker F2P con Detective", members: ["detective", "captain_kaboom", "susan", "firtho"] },
          { label: "Breaker F2P con Cinderella", members: ["cinderella", "captain_kaboom", "argos", "firtho"] }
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
      summary: "Recompensa gratuita de pre-registro. Breaker quick-swap con motosierra ideal para acelerar el medidor Reactor Ignis junto a Cinderella o Alf.",
      build: {
        motiveBis: "The Adolescence Mystery / Motive Victim de Skill DMG",
        motiveAlt: "The Prosperity Mystery / opciones 4★ Victim",
        implements: "Embers and Flame / Sets de Break Ignis",
        epiphany: "Aceleración de Stun y daño de Skill",
        catalysts: "Blaze Salts / ruptura en entrada",
        statPriority: ["Stun / Break", "Skill DMG%", "ATK%"],
        skillPriority: ["Skill", "Tactical Assault", "Ultimate", "Basic Attack"],
        teams: [
          { label: "Quick-Swap Ignis", members: ["cinderella", "cordelia", "red_rose", "firtho"] },
          { label: "Ignis Inicial Gratis", members: ["alf", "cordelia", "argos", "firtho"] }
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
      summary: "DPS Ignis F2P muy sólido (con lanzallamas/escopeta). Aporta buen daño de Resonancia y presión de Break si no sacaste a Cinderella.",
      build: {
        motiveBis: "The Stolen Silver Mystery (4★ Hero) o Motives Hero",
        motiveAlt: "The Doppelganger Mystery (si lo compartes)",
        implements: "Embers and Flame / Sets de Striker Ignis",
        epiphany: "CRIT Rate / Resonancia Ignis",
        catalysts: "Blaze Salts / penetración Ignis",
        statPriority: ["CRIT Rate", "ATK%", "Amplitude / Ignis DMG%"],
        skillPriority: ["Skill", "Ultimate", "Basic Attack", "Tactical Assault"],
        teams: [
          { label: "Carry F2P Ignis", members: ["alf", "cordelia", "argos", "firtho"] },
          { label: "Con Red Rose", members: ["alf", "tinsley", "red_rose", "gratia"] }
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
      summary: "Amplificadora de daño universal 4★ con afinidad Gravitas, gran compañera económica para el Detective (Hugin/Munin).",
      build: {
        motiveBis: "The Wild Trio Mystery / Motive Guardian de soporte",
        motiveAlt: "The Formalism Mystery / The Conjuring Mystery",
        implements: "Born With a Silver Spoon / Sets de soporte",
        epiphany: "The Last Leaf (si no la usa el Detective) o soporte",
        catalysts: "Buff de daño de habilidad en Tactical Assault",
        statPriority: ["Ultimate Charge", "CRIT DMG / Support", "HP%"],
        skillPriority: ["Ultimate", "Skill", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Meta Detective", members: ["detective", "tinsley", "susan", "gratia"] },
          { label: "F2P Gravitas", members: ["detective", "captain_kaboom", "susan", "feys"] }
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
      summary: "Soporte de combate versátil orientado a equipos Fulmen (especialmente con Rex) para activar Resonancia Superconductivity.",
      build: {
        motiveBis: "The Duplicity Mystery / Motive Witness de soporte",
        motiveAlt: "The Flashbulb Mystery",
        implements: "To Serve and Protect / Sets de soporte Fulmen",
        epiphany: "Soporte de carga y amplificación",
        catalysts: "Bono de daño elemental en entrada",
        statPriority: ["Ultimate Charge", "ATK%", "Fulmen DMG%"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Meta Fulmen (Rex)", members: ["rex", "grimm", "tinsley", "gratia"] },
          { label: "Fulmen Accesible", members: ["rex", "grimm", "lorin", "firtho"] }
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
      summary: "Breaker Fulmen 4★ enfocado en Resonancia. Permite acelerar la barra de Aturdimiento y de Reactor en composiciones eléctricas.",
      build: {
        motiveBis: "The Resurrection Mystery / Motive Guardian de Stun",
        motiveAlt: "Opciones 4★ Guardian de soporte/ruptura",
        implements: "Centuries of Wisdom / Sets de Break Fulmen",
        epiphany: "Thunderous Strike / Eficiencia de Ruptura",
        catalysts: "Stun adicional en Tactical Assault",
        statPriority: ["Stun / Break", "Ultimate Charge", "ATK%"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Fulmen Accesible", members: ["rex", "grimm", "lorin", "firtho"] }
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
      summary: "Opción de Sustain Gravitas 4★ que ayuda a activar doble o triple resonancia Gravitas junto al Detective y Susan.",
      build: {
        motiveBis: "The Heart Rate Mystery / Motive Guardian defensivo",
        motiveAlt: "The Wild Trio Mystery",
        implements: "Hippocratic Oath / Sets defensivos",
        epiphany: "HP% y supervivencia",
        catalysts: "Escudo o curación en Tactical Assault",
        statPriority: ["HP%", "Healing / Shield%", "Ultimate Charge"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Triple Gravitas", members: ["detective", "tinsley", "susan", "feys"] }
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
      summary: "Soporte de Resonancia Alba que complementa a Tinsley y Gratia para llenar más rápido el medidor Purification.",
      build: {
        motiveBis: "The Ivory Tower Mystery / Motive Saviour de soporte",
        motiveAlt: "The Would-Be Adult Mystery",
        implements: "The Pre-Argent Light / Sets de Resonancia",
        epiphany: "Carga de Ultimate y soporte Alba",
        catalysts: "Amplificación de Resonancia en entrada",
        statPriority: ["Ultimate Charge", "Amplitude", "ATK%"],
        skillPriority: ["Ultimate", "Skill", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Resonancia Alba", members: ["tinsley", "cynthia_ii", "gucia", "gratia"] }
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
      summary: "DPS Glacies de Resonancia que aprovecha Amplitude Multipliers e impactos extra de resonancia, aunque exige inversión alta frente a los 5★.",
      build: {
        motiveBis: "The Office Mystery / Motive Outlaw con Amplitude",
        motiveAlt: "The Mechanical Creations Mystery",
        implements: "Flora and Fate / Sets de Resonancia Glacies",
        epiphany: "Death of a Clerk / Amplitude y CRIT Rate",
        catalysts: "Penetración Glacies y Resonancia",
        statPriority: ["Amplitude Coefficient", "CRIT Rate", "ATK%"],
        skillPriority: ["Skill", "Ultimate", "Basic Attack", "Tactical Assault"],
        teams: [
          { label: "Carry Glacies", members: ["bentham", "cynthia_ii", "argos", "firtho"] }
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
      summary: "Soporte especializado en composiciones Radiatio (Decay). Su valor crecerá cuando lleguen carries limitados de este atributo.",
      build: {
        motiveBis: "The Scaled Sojourner Mystery / Motive Outlaw de energía",
        motiveAlt: "The Undying Flesh Mystery",
        implements: "Illusion of Life / Sets de soporte Radiatio",
        epiphany: "Carga de Ultimate y Resonancia",
        catalysts: "Fluorescent Uranium / reducción Radiatio",
        statPriority: ["Ultimate Charge", "Radiatio DMG%", "ATK%"],
        skillPriority: ["Skill", "Ultimate", "Tactical Assault", "Basic Attack"],
        teams: [
          { label: "Equipo Radiatio", members: ["detective", "captain_kaboom", "skink", "firtho"] }
        ]
      }
    },
    {
      id: "bunsen",
      name: "Bunsen (Próximo v1.1)",
      image: `${CDN_BASE}/icons/identity_guardian.webp`,
      fullImage: "",
      rarity: 5,
      element: "Gravitas",
      identity: "Guardian",
      role: "Breaker",
      tier: "Próximo",
      bannerType: "Anticipado v1.1 (No disponible en 1.0)",
      summary: "Personaje Gravitas / Guardian anunciado para la Versión 1.1. Incluido solo como referencia para quienes quieran ahorrar tiradas desde el lanzamiento.",
      build: {
        motiveBis: "Por confirmar en v1.1",
        motiveAlt: "Motives Guardian 5★/4★",
        implements: "Por confirmar en v1.1",
        epiphany: "Por confirmar en v1.1",
        catalysts: "Por confirmar en v1.1",
        statPriority: ["Por confirmar en v1.1"],
        skillPriority: ["Por confirmar en v1.1"],
        teams: [
          { label: "Sinergia Gravitas (Preliminar)", members: ["detective", "bunsen", "susan", "gratia"] }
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
      synergy: "Extreme Heat + Doble Alba",
      members: ["cinderella", "cynthia_ii", "tinsley", "gratia"],
      descEs: "El equipo más fuerte de lanzamiento. Tinsley rompe postura rápidamente, Cynthia II amplifica el daño tras su Ultimate, Gratia protege y carga energía y Cinderella detona ventanas Quenched.",
      descEn: "Strongest launch lineup. Tinsley breaks poise rapidly, Cynthia II amplifies team damage post-Ultimate, Gratia shields & fuels energy, and Cinderella bursts during Quenched windows.",
      alts: "Gratia ↔ Firtho · Cynthia II ↔ Red Rose (Fase 2)"
    },
    {
      id: "rex_fulmen",
      nameEs: "Meta Fulmen · Rex Resonancia",
      nameEn: "Fulmen Meta · Rex Resonance",
      badge: "Meta Fulmen",
      synergy: "Superconductivity (Fulmen)",
      members: ["rex", "grimm", "tinsley", "gratia"],
      descEs: "Maximiza el techo de daño de Resonancia Fulmen de Rex. Grimm amplifica el atributo eléctrico, Tinsley genera ventanas rápidas de aturdimiento y Gratia sostiene al equipo.",
      descEn: "Maximizes Rex's Fulmen Resonance ceiling. Grimm boosts electric damage, Tinsley opens rapid stun windows, and Gratia sustains and fuels Ultimates.",
      alts: "Tinsley ↔ Lorin · Gratia ↔ Firtho"
    },
    {
      id: "detective_meta",
      nameEs: "Meta Detective · Gravitas Estándar",
      nameEn: "Detective Meta · Standard Gravitas",
      badge: "Protagonista S+",
      synergy: "Dark Star (Doble Gravitas)",
      members: ["detective", "tinsley", "susan", "gratia"],
      descEs: "Equipo estelar alrededor del Detective gratuito. Susan potencia daño y habilidad con mínimo tiempo en campo mientras Tinsley acelera Tactical Assaults.",
      descEn: "Premier lineup built around the free Detective. Susan provides low-field-time amplification while Tinsley enables frequent Tactical Assaults.",
      alts: "Tinsley ↔ Captain Kaboom · Gratia ↔ Firtho / Feys"
    },
    {
      id: "f2p_starter",
      nameEs: "100% F2P · Quick-Swap Inicial",
      nameEn: "100% F2P · Starter Quick-Swap",
      badge: "F2P / Accesible",
      synergy: "Doble Gravitas + Doble Radiatio",
      members: ["detective", "captain_kaboom", "susan", "firtho"],
      descEs: "Sin 5★ promocionales de gacha. Captain Kaboom cubre la ruptura rápida, Susan amplifica al Detective y Firtho aporta curación universal con 20% de reducción de daño.",
      descEn: "Zero gacha 5★ required. Captain Kaboom handles fast breaking, Susan buffs Detective, and Firtho provides universal healing with 20% incoming DMG reduction.",
      alts: "Detective ↔ Alf · Susan ↔ Argos"
    },
    {
      id: "alba_resonance",
      nameEs: "Resonancia Alba · Triple Pureza",
      nameEn: "Alba Resonance · Triple Purity",
      badge: "Resonancia Alba",
      synergy: "Purification (Triple Alba)",
      members: ["tinsley", "cynthia_ii", "gucia", "gratia"],
      descEs: "Tres personajes Alba cargan Purification a toda velocidad. Gucia potencia la Resonancia Alba de Tinsley y Gratia mientras Cynthia II sube el daño general.",
      descEn: "Three Alba units charge Purification at top speed. Gucia amplifies Alba Resonance for Tinsley and Gratia while Cynthia II boosts teamwide damage.",
      alts: "Gratia ↔ Firtho"
    },
    {
      id: "ignis_phase2",
      nameEs: "Doble / Triple Ignis (Fase 2)",
      nameEn: "Double / Triple Ignis (Phase 2)",
      badge: "Ignis Fase 2",
      synergy: "Extreme Heat (Ignis)",
      members: ["cinderella", "cordelia", "red_rose", "firtho"],
      descEs: "Llena el medidor Reactor Ignis casi al instante combinando a Cinderella (o Alf) con Cordelia en quick-swap y los buffs masivos de CRIT DMG de Red Rose.",
      descEn: "Fills the Ignis Reactor gauge near-instantly by pairing Cinderella (or Alf) with Cordelia quick-swap breaking and Red Rose's CRIT DMG buffs.",
      alts: "Cinderella ↔ Alf · Firtho ↔ Gratia"
    }
  ];

  const DEFAULT_DAILIES = [
    { id: "d_vitality", label: "Gastar Vitalidad diaria (máx. 240) en Implement Overhaul / Jefes", done: false },
    { id: "d_commissions", label: "Completar encargos diarios de detective (Reactor Crystals)", done: false },
    { id: "d_freetime", label: "Revisar actividades de Free Time / eventos activos", done: false },
    { id: "w_breakthrough", label: "Mental Breakthrough / Jefes semanales de Epiphany", done: false }
  ];

  const api = {
    SP_CONSTANTS,
    SP_ELEMENTS,
    SP_IDENTITIES,
    SP_ROLES,
    SP_GEAR_PILLARS,
    SP_CHARACTERS,
    SP_META_TEAMS,
    DEFAULT_DAILIES
  };

  global.SP_DATA = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
