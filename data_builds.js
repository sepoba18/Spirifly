// =========================================================================
// SPIRIFLY - BASE DE DATOS DE BUILDS Y THEORYCRAFTING (GENSHIN 7.3)
// Auditoría 7.3 verificada con fuentes reales y spirifly_builds MCP (2026-12-30)
// =========================================================================
const CHARACTER_BUILDS_DB = [
  {
    "id": "albedo",
    "name": {
      "es": "Albedo",
      "en": "Albedo"
    },
    "element": "Geo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Albedo.png",
    "tier": "T0.5 (S) Sub-DPS",
    "role": "Sub-DPS Geo Off-Field & Buffer de Daño Hexerei (Escala con DEF)",
    "roleCategory": "sub_dps",
    "scalingType": "DEF",
    "scalingLabel": "Habilidad E escala 100% con Defensa (DEF%); en Aquelarre aporta buff grupal de daño.",
    "bestWeapons": [
      {
        "name": "Cortatelones de Urakusai",
        "rarity": 5,
        "type": "BiS 5★",
        "note": "542 ATQ base, 88.2% Daño Crítico; +20% DEF y +24%–48% Daño de Habilidad Elemental.",
        "weaponId": "11514",
        "reviewedNote": true
      },
      {
        "name": "Huso de Cinabrio",
        "rarity": 4,
        "type": "BiS F2P (Evento)",
        "note": "454 ATQ base, 69% DEF%; aumenta directamente el daño de su Flor Solar según su DEF total.",
        "weaponId": "11415",
        "reviewedNote": true
      },
      {
        "name": "Cortador de Jade Primordial",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "44.1% Prob. Crítica; facilita balances críticos altos cuando se usa en rotaciones con Q.",
        "weaponId": "11505",
        "reviewedNote": true
      },
      {
        "name": "Espada del Alba",
        "rarity": 3,
        "type": "Mejor F2P Accesible",
        "note": "+28% Prob. Crítica y +46.9% Daño Crítico gratis si se mantiene off-field por encima de 90% HP.",
        "weaponId": "11301",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Husk of Opulent Dreams (4 piezas)",
        "type": "BiS Absoluto (DEF)",
        "bonus": "+30% DEF (2p); hasta +24% DEF y +24% Bono Geo off-field (clave porque Albedo escala con DEF, no ATQ).",
        "reviewedBonus": true
      },
      {
        "set": "Golden Troupe (4 piezas)",
        "type": "Alternativa Sub-DPS",
        "bonus": "+70% Daño de Habilidad Elemental off-field; excelente opción eficiente en resina.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "DEF%",
      "goblet": "DEF% / Bono Geo",
      "circlet": "Prob. Crítica / Daño Crítico"
    },
    "substatsPriority": [
      "Prob. Crítica / Daño Crítico > DEF% > Recarga (solo si lanza Q)."
    ],
    "talentPriority": "Habilidad Elemental (E - Flor Solar) >>> Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "16,000",
      "atk": "1,200",
      "def": "2,400 – 2,800 DEF",
      "em": "0 – 125",
      "er": "110% ER",
      "crit": "70%+ CR / 150%+ CD"
    },
    "metaTeams": [
      {
        "name": "Aquelarre Anemo Carry",
        "comp": "Venti • Durin • Albedo • Mona",
        "members": [
          "Venti",
          "Durin",
          "Albedo",
          "Mona"
        ],
        "note": "Equipo insignia del Aquelarre en 7.2: Albedo habilita el Rito Secreto y aporta daño Geo constante + buff de daño sin robar campo."
      },
      {
        "name": "Klee Aquelarre Pyro-Geo",
        "comp": "Klee • Durin • Albedo • Bennett",
        "members": [
          "Klee",
          "Durin",
          "Albedo",
          "Bennett"
        ],
        "note": "Doble Pyro + Aquelarre con Albedo aportando cristalizaciones protectoras y daño sostenido."
      },
      {
        "name": "Itto Mono Geo",
        "comp": "Arataki Itto • Gorou • Albedo • Zhongli",
        "members": [
          "Arataki Itto",
          "Gorou",
          "Albedo",
          "Zhongli"
        ],
        "note": "Clásico Mono Geo aprovechando los bufos de DEF de Gorou."
      }
    ],
    "recommendedPanel": {
      "hp": "16,000",
      "atk": "1,200",
      "def": "2,400 – 2,800 DEF",
      "em": "0 – 125",
      "er": "110% ER",
      "crit": "70%+ CR / 150%+ CD"
    },
    "baseStats": {
      "hp90": 13226,
      "atk90": 251,
      "def90": 876,
      "ascStat": "Bono Geo",
      "ascVal": "28.8%"
    },
    "talentsData": {
      "normal": {
        "name": "Esgrima Favonius",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          36.7,
          40.8,
          44.9,
          48.9,
          53,
          57.1,
          61.2,
          65.2,
          69.3,
          73.4,
          77.8,
          82.2,
          86.6
        ]
      },
      "skill": {
        "name": "Génesis: Flor Solar E (Daño Flor Efímera)",
        "scaleStat": "DEF",
        "unit": "% DEF",
        "mvByLevel": [
          134,
          145.8,
          157.7,
          169.5,
          181.3,
          193.2,
          205,
          216.8,
          228.7,
          240.5,
          254.9,
          269.4,
          283.8
        ]
      },
      "burst": {
        "name": "Evolución Divina Q",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          367,
          399.7,
          432.3,
          465,
          497.7,
          530.3,
          563,
          595.7,
          628.3,
          661,
          700.7,
          740.3,
          780
        ]
      }
    },
    "statPriority": {
      "sands": "DEF%",
      "goblet": "DEF% / Bono Geo",
      "circlet": "Prob. Crítica / Daño Crítico",
      "substats": "Crítico > DEF%. Recarga solo si usa la definitiva."
    },
    "review": {
      "date": "2026-12-07",
      "targetVersion": "7.2",
      "status": "verified",
      "sourceUrl": "https://keqingmains.com/q/albedo-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://www.prydwen.gg/genshin-impact/characters/albedo",
        "spirifly_builds MCP"
      ],
      "sourceConsulted": true,
      "changes": [
        "Actualizado a su rol Hexerei / Aquelarre manteniendo Husk of Opulent Dreams (DEF%) y añadiendo sinergias con Venti, Durin y Klee."
      ],
      "pending": [],
      "hideUnverifiedBenchmarks": false,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-12-07"
    }
  },
  {
    "id": "alhaitham",
    "name": {
      "es": "Alhacén (Alhaitham)",
      "en": "Alhaitham"
    },
    "element": "Dendro",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Alhatham.png",
    "tier": "T2 (B) Main DPS",
    "role": "Hypercarry Dendro en Campo (Lluvia de Espadas de Espejos Chisel-Light)",
    "roleCategory": "main_dps",
    "scalingType": "EM_ATK",
    "scalingLabel": "Escalado Dual: Maestría Elemental (Mayor peso pasiva A4) + ATQ%",
    "bestWeapons": [
      {
        "name": "Clorofilo Refulgente",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+88.2% Daño Crítico, +4% CR y convierte Maestría Elemental en enorme daño plano para normales y E.",
        "weaponId": "11512",
        "reviewedNote": false
      },
      {
        "name": "Cortador de Jade Primordial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks de Crítico y ATQ masivos.",
        "weaponId": "11505",
        "reviewedNote": false
      },
      {
        "name": "Reflejo de las Tinieblas",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+44.1% Daño Crítico y hasta +40% Bono Daño Elemental en ataques normales.",
        "weaponId": "11509",
        "reviewedNote": false
      },
      {
        "name": "Espina de Hierro",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja y evento gratuitos con +165 de Maestría Elemental y daño elemental.",
        "weaponId": "11407",
        "reviewedNote": false
      },
      {
        "name": "Diluvio Florífero",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Arma de evento gratuita con +165 ME y +32% daño sobre el objetivo marcado.",
        "weaponId": "11422",
        "reviewedNote": false
      },
      {
        "name": "Espada del Alba",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+28% CR y +46.9% CD si se mantiene >90% HP con escudos o curación de Kuki/Baizhu.",
        "weaponId": "11301",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sueños Áureos (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+Hasta 230 de Maestría Elemental y +14% ATQ continuo en combate.",
        "reviewedBonus": false
      },
      {
        "set": "Recuerdos del Bosque (4 piezas)",
        "type": "Solo si va Solo Dendro",
        "bonus": "-30% RES Dendro si ningún compañero del equipo puede llevar este set.",
        "reviewedBonus": false
      },
      {
        "set": "2p EM+80 + 2p Dendro+15%",
        "type": "Alternativa 2p+2p",
        "bonus": "Excelente alternativa con buenos substats de crítico.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Maestría Elemental",
      "goblet": "Bono Daño Dendro%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. Maestría Elemental (250 – 400 EM)",
      "3. Recarga de Energía% (120% – 135% ER)",
      "4. ATQ%"
    ],
    "talentPriority": "Habilidad Elemental (E - Espejos) = Ataque Normal > Definitiva (Q)",
    "benchmarks": {
      "hp": "18,000",
      "atk": "1,300 – 1,500 ATQ",
      "def": "800",
      "em": "350 – 450 EM",
      "er": "125% – 135% ER",
      "crit": "75%+ CR / 170%+ CD"
    },
    "metaTeams": [
      {
        "name": "Alhaitham Quickbloom (Top Meta)",
        "comp": "Alhaitham • Nahida • Xingqiu • Kuki Shinobu",
        "members": [
          "Alhaitham",
          "Nahida",
          "Xingqiu",
          "Kuki Shinobu"
        ]
      },
      {
        "name": "Alhaitham Pure Spread",
        "comp": "Alhaitham • Yae Miko • Nahida • Zhongli",
        "members": [
          "Alhaitham",
          "Yae Miko",
          "Nahida",
          "Zhongli"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "1,300 – 1,500 ATQ",
      "def": "800",
      "em": "350 – 450 EM",
      "er": "125% – 135% ER",
      "crit": "75%+ CR / 170%+ CD"
    },
    "baseStats": {
      "hp90": 13348,
      "atk90": 313,
      "def90": 782,
      "ascStat": "Bono Dendro",
      "ascVal": "28.8%"
    },
    "talentsData": {
      "normal": {
        "name": "Razonamiento Abductivo",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          58.3,
          64.8,
          71.3,
          77.7,
          84.2,
          90.7,
          97.2,
          103.6,
          110.1,
          116.6,
          123.6,
          130.6,
          137.6
        ]
      },
      "skill": {
        "name": "Universalidad: Proyección de 3 Espejos E",
        "scaleStat": "EM",
        "unit": "% ATQ + % EM",
        "mvByLevel": [
          217,
          241.1,
          265.2,
          289.3,
          313.4,
          337.6,
          361.7,
          385.8,
          409.9,
          434,
          460,
          486.1,
          512.1
        ]
      },
      "burst": {
        "name": "Atadura Particular Q (Por Golpe de Espejo)",
        "scaleStat": "EM",
        "unit": "% ATQ + % EM",
        "mvByLevel": [
          121,
          134.4,
          147.9,
          161.3,
          174.8,
          188.2,
          201.7,
          215.1,
          228.6,
          242,
          256.5,
          271,
          285.6
        ]
      }
    },
    "statPriority": {
      "sands": "Maestría Elemental",
      "goblet": "Bono Daño Dendro%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. Maestría Elemental (250 – 400 EM) > 3. Recarga de Energía% (120% – 135% ER) > 4. ATQ%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/alhaitham-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Añadido el detonador Electro ausente en Quickbloom."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "itto",
    "name": {
      "es": "Arataki Itto",
      "en": "Arataki Itto"
    },
    "element": "Geo",
    "rarity": 5,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Itto.png",
    "tier": "T3 (C) Main DPS",
    "role": "Hypercarry Geo en Campo (Ataques Cargados Kesagiri Devastadores)",
    "roleCategory": "main_dps",
    "scalingType": "DEF",
    "scalingLabel": "Definitiva Q convierte toda su DEF en ATQ gigantesco (4,000+ ATQ en combate)",
    "bestWeapons": [
      {
        "name": "Espadón Cornirrojo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+88.2% Daño Crítico, +28% DEF y enorme aumento de daño plano en normales y cargados.",
        "weaponId": "12510",
        "reviewedNote": false
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y hasta +50% daño directo en sus golpes Kesagiri.",
        "weaponId": "12409",
        "reviewedNote": false
      },
      {
        "name": "Sombra Blanca",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja accesible que aporta hasta +99.7% DEF total con acumulaciones.",
        "weaponId": "12407",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Cáscara de Sueños Opulentos (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+54% DEF y +24% Bono Daño Geo continuo.",
        "reviewedBonus": false
      },
      {
        "set": "Cazador Fantasmal (4 piezas)",
        "type": "BiS con Furina",
        "bonus": "+36% Prob. Crítica si juega en equipo con Furina.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "DEF%",
      "goblet": "Bono Daño Geo%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. DEF%",
      "3. Recarga de Energía% (125% – 140% ER)",
      "4. ATQ%"
    ],
    "talentPriority": "Ataque Normal (Cargados Kesagiri) = Definitiva (Q) > Habilidad Elemental (E - Ushi)",
    "benchmarks": {
      "hp": "18,000",
      "atk": "Panel Base: 1,200 (Buff Q: 4,000+)",
      "def": "2,300 – 2,700 DEF",
      "em": "0",
      "er": "130% – 140% ER",
      "crit": "75%+ CR / 160%+ CD"
    },
    "metaTeams": [
      {
        "name": "Mono Geo Clásico",
        "comp": "Arataki Itto • Gorou • Albedo • Chiori",
        "members": [
          "Arataki Itto",
          "Gorou",
          "Albedo",
          "Chiori"
        ]
      },
      {
        "name": "Itto-Furina Core",
        "comp": "Arataki Itto • Gorou • Furina • Chiori",
        "members": [
          "Arataki Itto",
          "Gorou",
          "Furina",
          "Chiori"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "Panel Base: 1,200 (Buff Q: 4,000+)",
      "def": "2,300 – 2,700 DEF",
      "em": "0",
      "er": "130% – 140% ER",
      "crit": "75%+ CR / 160%+ CD"
    },
    "baseStats": {
      "hp90": 12858,
      "atk90": 227,
      "def90": 959,
      "ascStat": "Prob. Crítica",
      "ascVal": "19.2%"
    },
    "talentsData": {
      "normal": {
        "name": "Golpe Kesagiri (Cargado Continuo)",
        "scaleStat": "DEF",
        "unit": "% ATQ + Bono DEF",
        "mvByLevel": [
          91.2,
          101.1,
          111,
          120.9,
          130.8,
          140.6,
          150.5,
          160.4,
          170.3,
          180.2,
          191,
          201.8,
          212.6
        ]
      },
      "skill": {
        "name": "Ushi el Toro Dorado E (Nuke)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          305,
          332.4,
          359.9,
          387.3,
          414.8,
          442.2,
          469.7,
          497.1,
          524.6,
          552,
          585.1,
          618.2,
          651.4
        ]
      },
      "burst": {
        "name": "Rey Demonio Q: Conversión DEF en ATQ (% DEF)",
        "scaleStat": "DEF",
        "unit": "% Conversión",
        "mvByLevel": [
          57,
          62.2,
          67.4,
          72.6,
          77.8,
          82.9,
          88.1,
          93.3,
          98.5,
          103.7,
          109.9,
          116.1,
          122.4
        ]
      }
    },
    "statPriority": {
      "sands": "DEF%",
      "goblet": "Bono Daño Geo%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. DEF% > 3. Recarga de Energía% (125% – 140% ER) > 4. ATQ%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/itto-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "arlecchino",
    "name": {
      "es": "Arlecchino",
      "en": "Arlecchino"
    },
    "element": "Pyro",
    "rarity": 5,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Arlecchino.png",
    "tier": "T1.5 (A) Main DPS",
    "role": "Main DPS Pyro On-Field de Pacto Vital (Tier A en 7.2)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escala con ATQ% y Pacto Vital (solo se cura con su propia Q); viable en Hexerei y Lunar 7.2",
    "bestWeapons": [
      {
        "name": "Semblante de la Luna Carmesí",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "674 ATQ base, 22.1% Prob. Crítica; otorga Pacto Vital adicional y +36% Daño total.",
        "weaponId": "13512",
        "reviewedNote": true
      },
      {
        "name": "Báculo de Homa",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "608 ATQ base, 66.2% Daño Crítico; excelente stat-stick de Crítico y ATQ.",
        "weaponId": "13501",
        "reviewedNote": true
      },
      {
        "name": "Halcón de Jade",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base, 22.1% Prob. Crítica; acumula cargas de ATQ y +12% Daño con Normales rápidos.",
        "weaponId": "13505",
        "reviewedNote": true
      },
      {
        "name": "Lanza del Duelo",
        "rarity": 4,
        "type": "Mejor 4★ PB",
        "note": "454 ATQ base, 36.8% Prob. Crítica; sólida consistencia crítica y bufo de ATQ.",
        "weaponId": "13405",
        "reviewedNote": true
      },
      {
        "name": "Borla Blanca",
        "rarity": 3,
        "type": "Mejor F2P (3★)",
        "note": "401 ATQ base, 23.4% Prob. Crítica; +48% Daño de Ataques Normales R5.",
        "weaponId": "11312",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Fragment of Harmonic Whimsy (4 piezas)",
        "type": "BiS Universal",
        "bonus": "+18% ATQ (2p) y +54% Daño total constante por fluctuaciones de Pacto Vital.",
        "reviewedBonus": true
      },
      {
        "set": "Night of the Sky's Unveiling (4 piezas)",
        "type": "Alternativa Lunar 7.2",
        "bonus": "Para variantes con Columbina e Ineffa: otorga Crítico y Bono Lunar en campo.",
        "reviewedBonus": true
      },
      {
        "set": "Gladiator's Finale (4 piezas)",
        "type": "Alternativa Clásica",
        "bonus": "+18% ATQ y +35% Daño de Ataques Normales muy cerca de Armonía.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ% (o ME en Vaporizado/Derretido)",
      "goblet": "Bono Daño Pyro",
      "circlet": "Prob. Crítica / Daño Crítico"
    },
    "substatsPriority": [
      "Prob. Crítica > Daño Crítico > ATQ% > Maestría Elemental (Vaporizado)."
    ],
    "talentPriority": "Ataques Normales >>> Habilidad Elemental (E) >= Definitiva (Q)",
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,000+ ATQ",
      "def": "800",
      "em": "0 – 120 ME (Reacción)",
      "er": "100% – 120% ER",
      "crit": "70% – 80% CR / 160%+ CD"
    },
    "metaTeams": [
      {
        "name": "Sobrecarga Hexerei",
        "members": [
          "Arlecchino",
          "Nicole",
          "Fischl",
          "Chevreuse"
        ],
        "comp": "Arlecchino • Nicole • Fischl • Chevreuse",
        "note": "Aprovecha sinergia Hexerei y reducción de RES de Chevreuse sin necesidad de Bennett."
      },
      {
        "name": "Vaporizado Clásico / Citlali",
        "members": [
          "Arlecchino",
          "Yelan",
          "Citlali",
          "Bennett"
        ],
        "comp": "Arlecchino • Yelan • Citlali • Bennett",
        "note": "Combina Derretidos y Vaporizados con escudo y Pergamino de Citlali."
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,000+ ATQ",
      "def": "800",
      "em": "0 – 120 ME (Reacción)",
      "er": "100% – 120% ER",
      "crit": "70% – 80% CR / 160%+ CD"
    },
    "baseStats": {
      "hp90": 13103,
      "atk90": 342,
      "def90": 765,
      "ascStat": "Daño Crítico",
      "ascVal": "38.4%"
    },
    "talentsData": {
      "normal": {
        "name": "Invitación a la Masacre (Normal con BoL)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          93.2,
          103.6,
          113.9,
          124.3,
          134.6,
          145,
          155.3,
          165.7,
          176,
          186.4,
          197.6,
          208.8,
          220
        ]
      },
      "skill": {
        "name": "Cenizas de la Deuda E (Golpe + Cobro)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          88,
          97.8,
          107.6,
          117.3,
          127.1,
          136.9,
          146.7,
          156.4,
          166.2,
          176,
          186.6,
          197.1,
          207.7
        ]
      },
      "burst": {
        "name": "Ascenso Fatídico Q (Curación + Nuke)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          370,
          403,
          436,
          469,
          502,
          535,
          568,
          601,
          634,
          667,
          707,
          747,
          787.1
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ% (o ME en Vaporizado/Derretido)",
      "goblet": "Bono Daño Pyro",
      "circlet": "Prob. Crítica / Daño Crítico",
      "substats": "Prob. Crítica > Daño Crítico > ATQ% > Maestría Elemental (Vaporizado)."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/arlecchino-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/382103",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "baizhu",
    "name": {
      "es": "Baizhu",
      "en": "Baizhu"
    },
    "element": "Dendro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Baizhuer.png",
    "tier": "T1.5 (A) Support",
    "role": "Healer de Equipo Instantáneo, Escudo Anti-Interrupción & Buffer de Reacciones",
    "roleCategory": "healer_shielder",
    "scalingType": "HP",
    "scalingLabel": "Escalado 100% Vida Máxima (Tope Pasiva A4 en 50,000 HP: +100% Bloom, +40% Spread)",
    "bestWeapons": [
      {
        "name": "Centelleo Jadecaído",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "49.6% Vida, restaura energía tras cada Definitiva y da Bono Elemental al equipo.",
        "weaponId": "14505",
        "reviewedNote": false
      },
      {
        "name": "Prototipo Ámbar",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "41.3% Vida + 18 de Energía devuelta + curación adicional grupal.",
        "weaponId": "14406",
        "reviewedNote": false
      },
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "35.2% Vida y +48% ATQ al DPS principal.",
        "weaponId": "11316",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Recuerdos del Bosque (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "-30% Resistencia Dendro a los enemigos para potenciar al carry Dendro o semillas.",
        "reviewedBonus": false
      },
      {
        "set": "Perla Oceánica (4 piezas)",
        "type": "Alternativa Daño",
        "bonus": "Convierte su gigantesca curación en daño físico de burbuja.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Vida% o Recarga ER%",
      "goblet": "Vida%",
      "circlet": "Vida% o Bono de Curación%"
    },
    "substatsPriority": [
      "1. Vida% y Vida Plana (Meta estricto: 50,000 HP para tope pasiva A4)",
      "2. Recarga de Energía% (160% - 190% ER)",
      "3. Prob. Crítica (con Favonius)"
    ],
    "talentPriority": "Habilidad Elemental (E) = Definitiva (Q) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "48,000 – 52,000 HP",
      "atk": "1,100",
      "def": "700",
      "em": "0",
      "er": "165% – 190% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "metaTeams": [
      {
        "name": "Neuvillette Hypercarry",
        "comp": "Neuvillette • Furina • Kazuha • Baizhu",
        "members": [
          "Neuvillette",
          "Furina",
          "Kazuha",
          "Baizhu"
        ]
      },
      {
        "name": "Alhaitham Spread",
        "comp": "Alhaitham • Yae Miko • Nahida • Baizhu",
        "members": [
          "Alhaitham",
          "Yae Miko",
          "Nahida",
          "Baizhu"
        ]
      },
      {
        "name": "Cyno Quickbloom",
        "comp": "Cyno • Furina • Nahida • Baizhu",
        "members": [
          "Cyno",
          "Furina",
          "Nahida",
          "Baizhu"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "48,000 – 52,000 HP",
      "atk": "1,100",
      "def": "700",
      "em": "0",
      "er": "165% – 190% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "baseStats": {
      "hp90": 13348,
      "atk90": 193,
      "def90": 500,
      "ascStat": "Vida%",
      "ascVal": "28.8%"
    },
    "talentsData": {
      "normal": {
        "name": "Acupuntura Dorada",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          37.4,
          41.6,
          45.7,
          49.9,
          54,
          58.2,
          62.3,
          66.5,
          70.6,
          74.8,
          79.3,
          83.8,
          88.3
        ]
      },
      "skill": {
        "name": "Diagnóstico Universal E: Curación de Equipo",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          8,
          8.7,
          9.4,
          10.1,
          10.8,
          11.6,
          12.3,
          13,
          13.7,
          14.4,
          15.3,
          16.1,
          17
        ]
      },
      "burst": {
        "name": "Sanación Holística Q: Escudo de Bambú y Cura por Tick",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          5.5,
          6,
          6.5,
          7,
          7.5,
          7.9,
          8.4,
          8.9,
          9.4,
          9.9,
          10.5,
          11.1,
          11.7
        ]
      }
    },
    "statPriority": {
      "sands": "Vida% o Recarga ER%",
      "goblet": "Vida%",
      "circlet": "Vida% o Bono de Curación%",
      "substats": "1. Vida% y Vida Plana (Meta estricto: 50,000 HP para tope pasiva A4) > 2. Recarga de Energía% (160% - 190% ER) > 3. Prob. Crítica (con Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/baizhu-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "beidou",
    "name": {
      "es": "Beidou",
      "en": "Beidou"
    },
    "element": "Electro",
    "rarity": 4,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Beidou.png",
    "tier": "T1 (A+) Sub-DPS",
    "role": "Sub-DPS Electro Off-Field & Escudo Defensivo (Conducto Estelar / Taser)",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Multiplicadores masivos de rebotes en Definitiva + reducción de daño y aporte clave en Conducto Estelar.",
    "bestWeapons": [
      {
        "name": "Lápida del Lobo",
        "rarity": 5,
        "type": "BiS 5★ Estándar",
        "note": "608 ATQ base; +ATQ% masivo para sus descargas y buff de ATQ para todo el equipo de Conducto Estelar.",
        "weaponId": "12502",
        "reviewedNote": true
      },
      {
        "name": "Emblema del Mar de Juncos",
        "rarity": 5,
        "type": "BiS 5★ Crítico",
        "note": "33.1% Prob. Crítica y alto bono de ATQ% cuando absorbe golpes con su Contraataque.",
        "weaponId": "12511",
        "reviewedNote": true
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Mejor 4★ PB",
        "note": "27.6% Prob. Crítica y hasta +50% Daño universal que hace snapshot al lanzar su Definitiva.",
        "weaponId": "12409",
        "reviewedNote": true
      },
      {
        "name": "Gran Espada de Favonius",
        "rarity": 4,
        "type": "Mejor 4★ Energía",
        "note": "Soluciona su alto costo de 80 de energía y genera partículas blancas para Sandrone o Mitya.",
        "weaponId": "12401",
        "reviewedNote": true
      },
      {
        "name": "Rey del Mal",
        "rarity": 4,
        "type": "Alternativa 4★",
        "note": "Potencia el daño de su Definitiva según la suma total de energía del equipo.",
        "weaponId": "12416",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Emblem of Severed Fate (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+20% Recarga y convierte su ER% en hasta +75% de daño en cada rebote de su Definitiva.",
        "reviewedBonus": true
      },
      {
        "set": "Noblesse Oblige (4 piezas)",
        "type": "Alternativa Soporte",
        "bonus": "+20% Daño de Definitiva y +20% ATQ grupal si ningún otro aliado porta el set.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía% o ATQ%",
      "goblet": "Bono Daño Electro% (o ATQ% en Conducto Estelar)",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (170% - 200% ER según equipo)",
      "2. Prob. Crítica / Daño Crítico (1:2)",
      "3. ATQ%",
      "4. Maestría Elemental"
    ],
    "talentPriority": "Definitiva (Q - Rayos) >>> Habilidad Elemental (E - Contraataque) >>> Ataques Normales",
    "benchmarks": {
      "hp": "18,000",
      "atk": "1,700 – 2,000 ATQ",
      "def": "750",
      "em": "50 – 100 EM",
      "er": "170% – 200% ER",
      "crit": "65%+ CR / 145%+ CD"
    },
    "metaTeams": [
      {
        "name": "Conducto Estelar Sandrone",
        "comp": "Sandrone • Beidou • Sucrose • Qiqi",
        "members": [
          "Sandrone",
          "Beidou",
          "Sucrose",
          "Qiqi"
        ],
        "note": "Combina el bufo de Conducto Estelar (Revelación de la Bruja) de Beidou y Qiqi con VV/ME de Sucrose para potenciar a Sandrone."
      },
      {
        "name": "Conducto Estelar Mitya",
        "comp": "Mitya • Beidou • Odette • Diona",
        "members": [
          "Mitya",
          "Beidou",
          "Odette",
          "Diona"
        ],
        "note": "Doble Electro / doble Cryo defensivo y explosivo centrado en Conducto Estelar de Mitya."
      },
      {
        "name": "Taser Clásico",
        "comp": "Sucrose • Xingqiu • Beidou • Fischl",
        "members": [
          "Sucrose",
          "Xingqiu",
          "Beidou",
          "Fischl"
        ],
        "note": "Clásico núcleo Taser en área con gran mitigación de daño y doble batería Electro."
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "1,700 – 2,000 ATQ",
      "def": "750",
      "em": "50 – 100 EM",
      "er": "170% – 200% ER",
      "crit": "65%+ CR / 145%+ CD"
    },
    "baseStats": {
      "hp90": 13050,
      "atk90": 225,
      "def90": 648,
      "ascStat": "Bono Electro",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Conquistadora de Olas",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          71.1,
          79,
          86.9,
          94.8,
          102.7,
          110.6,
          118.5,
          126.4,
          134.3,
          142.2,
          150.7,
          159.3,
          167.8
        ]
      },
      "skill": {
        "name": "Invocadora de Mareas E (Contraataque Máximo)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          288,
          313.6,
          339.2,
          364.8,
          390.4,
          416,
          441.6,
          467.2,
          492.8,
          518.4,
          549.5,
          580.6,
          611.7
        ]
      },
      "burst": {
        "name": "Quebrantatormentas Q: Daño por Rayo Relámpago",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          96,
          104.5,
          113.1,
          121.6,
          130.1,
          138.7,
          147.2,
          155.7,
          164.3,
          172.8,
          183.2,
          193.5,
          203.9
        ]
      }
    },
    "statPriority": {
      "sands": "Recarga de Energía% o ATQ%",
      "goblet": "Bono Daño Electro% (o ATQ% en Conducto Estelar)",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Recarga de Energía% (170% - 200% ER) > 2. Prob. Crítica / Daño Crítico (1:2) > 3. ATQ% > 4. Maestría Elemental"
    },
    "review": {
      "date": "2026-12-07",
      "targetVersion": "7.2",
      "status": "verified",
      "sourceUrl": "https://keqingmains.com/q/beidou-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://www.prydwen.gg/genshin-impact/characters/beidou",
        "spirifly_builds MCP"
      ],
      "sourceConsulted": true,
      "changes": [
        "Actualizada a T1 (A+) con rol en Conducto Estelar (Sandrone/Mitya/Qiqi/Diona), Emblema/Nobleza y Emblema del Mar de Juncos."
      ],
      "pending": [],
      "hideUnverifiedBenchmarks": false,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-12-07"
    }
  },
  {
    "id": "bennett",
    "name": {
      "es": "Bennett",
      "en": "Bennett"
    },
    "element": "Pyro",
    "rarity": 4,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Bennett.png",
    "tier": "T0 (SS) Support",
    "role": "Soporte / Healer / Buffer Universal Pyro (Solo escala con ATQ Base)",
    "roleCategory": "support",
    "scalingType": "ER",
    "scalingLabel": "Su bono de ATQ depende exclusivamente de su ATQ Base + arma; prioriza Recarga de Energía primero",
    "bestWeapons": [
      {
        "name": "Reflejo de las Tinieblas",
        "rarity": 5,
        "type": "BiS ATQ Base 674",
        "note": "674 ATQ base, 44.1% Daño Crítico; maximiza el bufo de ATQ y su propio daño.",
        "weaponId": "11509",
        "reviewedNote": true
      },
      {
        "name": "Aquila Favonia",
        "rarity": 5,
        "type": "BiS F2P Estándar 674",
        "note": "674 ATQ base, 41.3% Físico; la espada más accesible con el ATQ base máximo posible.",
        "weaponId": "11501",
        "reviewedNote": true
      },
      {
        "name": "Hoja Afilada Celestial",
        "rarity": 5,
        "type": "Alternativa 5★ RE",
        "note": "608 ATQ base, 55.1% RE; equilibra alto ATQ base con recarga comodísima.",
        "weaponId": "11502",
        "reviewedNote": true
      },
      {
        "name": "Espada de Madera",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "565 ATQ base, 30.6% RE; mejor espada crafteable de Sumeru para maximizar bufo + recarga.",
        "weaponId": "11417",
        "reviewedNote": true
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Alternativa Batería",
        "note": "454 ATQ base, 61.3% RE; genera partículas blancas para equipos hambrientos de energía.",
        "weaponId": "11401",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Noblesse Oblige (4 piezas)",
        "type": "BiS Universal",
        "bonus": "+20% Daño Definitiva (2p); +20% ATQ adicional a todo el equipo durante 12s tras usar Q.",
        "reviewedBonus": true
      },
      {
        "set": "Emblem of Severed Fate (4 piezas)",
        "type": "Alternativa RE",
        "bonus": "+20% RE (2p); opción temporal si otro aliado ya usa Ritual Antiguo de la Nobleza.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía",
      "goblet": "Vida% / Bono Daño Pyro",
      "circlet": "Bono de Curación / Prob. Crítica (Favonius)"
    },
    "substatsPriority": [
      "Recarga de Energía (hasta cumplir meta) > Vida% > Prob. Crítica / Daño Crítico."
    ],
    "talentPriority": "Definitiva (Q) >>> Habilidad Elemental (E) >>> Ataques Normales",
    "benchmarks": {
      "hp": "22,000 – 26,000 HP",
      "atk": "Solo ATQ Base (Arma 565–674)",
      "def": "800",
      "em": "0",
      "er": "200% – 250% ER (180%+ con Favonius)",
      "crit": "50% – 60% CR / 150%+ CD (Sub-DPS)"
    },
    "metaTeams": [
      {
        "name": "Mavuika Derretidos SS 7.2",
        "members": [
          "Mavuika",
          "Citlali",
          "Xilonen",
          "Bennett"
        ],
        "comp": "Mavuika • Citlali • Xilonen • Bennett",
        "note": "Techo de daño Pyro en Derretidos combinando Ritual de Nobleza + Pergamino Natlan."
      },
      {
        "name": "Varka Hexerei",
        "members": [
          "Varka",
          "Venti",
          "Durin",
          "Bennett"
        ],
        "comp": "Varka • Venti • Durin • Bennett",
        "note": "Buffer de ATQ y consonancia Pyro para el equipo Hexerei de Varka."
      }
    ],
    "recommendedPanel": {
      "hp": "22,000 – 26,000 HP",
      "atk": "Solo ATQ Base (Arma 565–674)",
      "def": "800",
      "em": "0",
      "er": "200% – 250% ER (180%+ con Favonius)",
      "crit": "50% – 60% CR / 150%+ CD (Sub-DPS)"
    },
    "baseStats": {
      "hp90": 12397,
      "atk90": 191,
      "def90": 771,
      "ascStat": "Recarga Energía",
      "ascVal": "26.7%"
    },
    "talentsData": {
      "normal": {
        "name": "Espada de la Buena Suerte",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          44.5,
          49.4,
          54.4,
          59.3,
          64.3,
          69.2,
          74.2,
          79.1,
          84.1,
          89,
          94.3,
          99.7,
          105
        ]
      },
      "skill": {
        "name": "Sobrecarga de Pasión E",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          138,
          153.3,
          168.7,
          184,
          199.3,
          214.7,
          230,
          245.3,
          260.7,
          276,
          292.6,
          309.1,
          325.7
        ]
      },
      "burst": {
        "name": "Viaje Fantástico: Buff ATQ Base Q (% del ATQ Base)",
        "scaleStat": "ATK",
        "unit": "% ATQ Base",
        "mvByLevel": [
          56,
          63,
          70,
          77,
          84,
          91,
          98,
          105,
          112,
          119,
          126.1,
          133.3,
          140.4
        ]
      }
    },
    "statPriority": {
      "sands": "Recarga de Energía",
      "goblet": "Vida% / Bono Daño Pyro",
      "circlet": "Bono de Curación / Prob. Crítica (Favonius)",
      "substats": "Recarga de Energía (hasta cumplir meta) > Vida% > Prob. Crítica / Daño Crítico."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/bennett-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/Bennett-Best-Builds",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "barbara",
    "name": {
      "es": "Bárbara",
      "en": "Barbara"
    },
    "element": "Hydro",
    "rarity": 4,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Barbara.png",
    "tier": "T3 (C) Support",
    "role": "Healer Básica F2P & Aplicadora Hydro Cercana",
    "roleCategory": "healer_shielder",
    "scalingType": "HP",
    "scalingLabel": "Escalado 100% por Vida Máxima",
    "bestWeapons": [
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+48% ATQ para el carry y +35.2% Vida Máxima.",
        "weaponId": "11316",
        "reviewedNote": false
      },
      {
        "name": "Prototipo Ámbar",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Cura adicional y recarga automática.",
        "weaponId": "14406",
        "reviewedNote": false
      },
      {
        "name": "Memorias de Sacrificios",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Reinicia su aro de agua E.",
        "weaponId": "14403",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Doncella Amada (4 piezas)",
        "type": "Máxima Curación",
        "bonus": "Multiplica toda la curación recibida por el equipo.",
        "reviewedBonus": false
      },
      {
        "set": "Perla Oceánica (4 piezas)",
        "type": "Daño Pasivo",
        "bonus": "Convierte su curación continua en burbujas de daño físico de hasta 30k.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Vida%",
      "goblet": "Vida%",
      "circlet": "Bono de Curación% o Vida%"
    },
    "substatsPriority": [
      "1. Vida%",
      "2. Recarga de Energía%",
      "3. Maestría Elemental (en Bloom)"
    ],
    "talentPriority": "Habilidad Elemental (E) = Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "30,000 – 35,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0 – 100 EM",
      "er": "140% – 160% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "metaTeams": [
      {
        "name": "Nilou Bloom F2P",
        "comp": "Nilou • Viajero Dendro • Collei • Bárbara",
        "members": [
          "Nilou",
          "Viajero Dendro",
          "Collei",
          "Bárbara"
        ]
      },
      {
        "name": "Freeze Principiante",
        "comp": "Kaeya • Rosaria • Bárbara • Sucrose",
        "members": [
          "Kaeya",
          "Rosaria",
          "Bárbara",
          "Sucrose"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "30,000 – 35,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0 – 100 EM",
      "er": "140% – 160% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "baseStats": {
      "hp90": 9787,
      "atk90": 159,
      "def90": 669,
      "ascStat": "Vida%",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Murmullo del Agua",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          37.8,
          42,
          46.2,
          50.4,
          54.6,
          58.8,
          63,
          67.2,
          71.4,
          75.6,
          80.1,
          84.7,
          89.2
        ]
      },
      "skill": {
        "name": "Que Empiece el Concierto: Aro Curativo E",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          4,
          4.4,
          4.7,
          5.1,
          5.4,
          5.8,
          6.1,
          6.5,
          6.8,
          7.2,
          7.6,
          8.1,
          8.5
        ]
      },
      "burst": {
        "name": "Milagro Brillante: Curación Instantánea Q",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          17.6,
          19.2,
          20.7,
          22.3,
          23.9,
          25.4,
          27,
          28.6,
          30.1,
          31.7,
          33.6,
          35.5,
          37.4
        ]
      }
    },
    "statPriority": {
      "sands": "Vida%",
      "goblet": "Vida%",
      "circlet": "Bono de Curación% o Vida%",
      "substats": "1. Vida% > 2. Recarga de Energía% > 3. Maestría Elemental (en Bloom)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/barbara-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "candace",
    "name": {
      "es": "Candace",
      "en": "Candace"
    },
    "element": "Hydro",
    "rarity": 4,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Candace.png",
    "tier": "T3 (C) Support",
    "role": "Infusora Hydro & Buffer de Daño Elemental en Normales",
    "roleCategory": "support",
    "scalingType": "HP",
    "scalingLabel": "Escalado por Vida Máxima (Pasiva A4: +0.5% daño por cada 1,000 HP)",
    "bestWeapons": [
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Garantiza recarga constante para activar su Definitiva cada rotación.",
        "weaponId": "13407",
        "reviewedNote": false
      },
      {
        "name": "La Captura",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Recarga de energía y daño en su golpe de Definitiva.",
        "weaponId": "13415",
        "reviewedNote": false
      },
      {
        "name": "Borla Negra",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+46.9% Vida Máxima para maximizar el buff de su pasiva A4.",
        "weaponId": "11313",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Nobleza Obligada (4 piezas)",
        "type": "BiS Soporte",
        "bonus": "+20% ATQ para todo el equipo tras activar su Definitiva.",
        "reviewedBonus": false
      },
      {
        "set": "2p Vida+20% + 2p Vida+20%",
        "type": "Máximo Buff",
        "bonus": "Maximiza su Vida Máxima para llevar el buff de normales al tope.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Vida% o Recarga de Energía%",
      "goblet": "Vida%",
      "circlet": "Vida% o Prob. Crítica (con Favonius)"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (180% - 210%)",
      "2. Vida%",
      "3. Prob. Crítica (para Favonius)"
    ],
    "talentPriority": "Definitiva (Q) > Habilidad Elemental (E) >>> Ataques Normales",
    "benchmarks": {
      "hp": "35,000 – 40,000 HP",
      "atk": "1,200",
      "def": "700",
      "em": "0",
      "er": "190% – 210% ER",
      "crit": "40%+ CR"
    },
    "metaTeams": [
      {
        "name": "Nilou Bloom con Yaoyao",
        "comp": "Nilou • Nahida • Candace • Yaoyao",
        "members": [
          "Nilou",
          "Nahida",
          "Candace",
          "Yaoyao"
        ]
      },
      {
        "name": "Arlecchino Hydro Infusion",
        "comp": "Arlecchino • Candace • Kazuha • Bennett",
        "members": [
          "Arlecchino",
          "Candace",
          "Kazuha",
          "Bennett"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "35,000 – 40,000 HP",
      "atk": "1,200",
      "def": "700",
      "em": "0",
      "er": "190% – 210% ER",
      "crit": "40%+ CR"
    },
    "baseStats": {
      "hp90": 10875,
      "atk90": 212,
      "def90": 683,
      "ascStat": "Vida%",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Lanza Radiante",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          54.4,
          60.4,
          66.5,
          72.5,
          78.6,
          84.6,
          90.7,
          96.7,
          102.8,
          108.8,
          115.3,
          121.9,
          128.4
        ]
      },
      "skill": {
        "name": "Rito Sagrado: Garzaletazo E (Golpe Cargado)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          12,
          13.3,
          14.7,
          16,
          17.3,
          18.7,
          20,
          21.3,
          22.7,
          24,
          25.4,
          26.9,
          28.3
        ]
      },
      "burst": {
        "name": "Rito Sagrado: Marea de las Agaveñas Q (Daño Inicial)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          6.6,
          7.3,
          8.1,
          8.8,
          9.5,
          10.3,
          11,
          11.7,
          12.5,
          13.2,
          14,
          14.8,
          15.6
        ]
      }
    },
    "statPriority": {
      "sands": "Vida% o Recarga de Energía%",
      "goblet": "Vida%",
      "circlet": "Vida% o Prob. Crítica (con Favonius)",
      "substats": "1. Recarga de Energía% (180% - 210%) > 2. Vida% > 3. Prob. Crítica (para Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/candace-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "chevreuse",
    "name": {
      "es": "Chevreuse",
      "en": "Chevreuse"
    },
    "element": "Pyro",
    "rarity": 4,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Chevreuse.png",
    "tier": "T0.5 (S) Support",
    "role": "Buffer de Sobrecarga (-40% RES Pyro/Electro, +40% ATQ) & Healer",
    "roleCategory": "support",
    "scalingType": "HP",
    "scalingLabel": "Escalado por Vida Máxima (Meta: 40,000 HP para activar el +40% ATQ)",
    "bestWeapons": [
      {
        "name": "Sinfonista de Aromas",
        "rarity": 5,
        "type": "BiS Soporte 5★",
        "note": "608 ATQ base; tras curar con su Elemental otorga un bono adicional de ATQ al carry activo (+32% en R1) además de sus bufos base.",
        "weaponId": "13514",
        "reviewedNote": true
      },
      {
        "name": "Borla Negra",
        "rarity": 3,
        "type": "Mejor F2P (3★)",
        "note": "+46.9% Vida Máxima para alcanzar fácilmente los 40,000 HP requeridos por su pasiva A4 (+40% ATQ).",
        "weaponId": "11313",
        "reviewedNote": true
      },
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Mejor 4★ Gacha",
        "note": "Si ya alcanza 40,000 HP con artefactos, aporta partículas blancas vitales para equipos de Varesa o Arlecchino.",
        "weaponId": "13407",
        "reviewedNote": true
      },
      {
        "name": "Retribución de la Justicia",
        "rarity": 4,
        "type": "Alternativa 4★ Forja",
        "note": "+Vida Máxima y regenera energía al recibir curación.",
        "weaponId": "13425",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Noblesse Oblige (4 piezas)",
        "type": "BiS Soporte",
        "note": "+20% ATQ al equipo tras activar su Definitiva; ideal si ningún otro aliado lo porta.",
        "bonus": "+20% ATQ al equipo tras activar su Definitiva; ideal si ningún otro aliado lo porta.",
        "reviewedBonus": true
      },
      {
        "set": "Song of Days Past (4 piezas)",
        "type": "BiS Curación / Daño",
        "note": "Convierte su curación continua de la Elemental en daño plano adicional para Varesa o el carry en campo.",
        "bonus": "Convierte su curación continua de la Elemental en daño plano adicional para Varesa o el carry en campo.",
        "reviewedBonus": true
      },
      {
        "set": "Scroll of the Hero of Cinder City (4 piezas)",
        "type": "Alternativa Equipo",
        "note": "Útil en equipos sin Iansan ni otro usuario de Natlan para otorgar +12% Bono Elemental Pyro/Electro.",
        "bonus": "Útil en equipos sin Iansan ni otro usuario de Natlan para otorgar +12% Bono Elemental Pyro/Electro.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Vida% o Recarga ER%",
      "goblet": "Vida%",
      "circlet": "Vida% o Bono de Curación%"
    },
    "substatsPriority": [
      "1. Vida% y Vida Plana (Meta estricto: 40,000 HP)",
      "2. Recarga de Energía% (140% - 160%)",
      "3. Prob. Crítica (con Favonius)"
    ],
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "40,000 HP (Exacto o más)",
      "atk": "1,100",
      "def": "700",
      "em": "0",
      "er": "150% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "metaTeams": [
      {
        "name": "Varesa Sobrecarga Durin (Meta 7.2)",
        "comp": "Varesa • Durin • Chevreuse • Iansan",
        "members": [
          "Varesa",
          "Durin",
          "Chevreuse",
          "Iansan"
        ],
        "note": "El mejor equipo de Sobrecarga en 7.2: sinergia total con el núcleo Pyro/Electro de Varesa e Iansan."
      },
      {
        "name": "Arlecchino Sobrecarga Hexerei",
        "comp": "Arlecchino • Durin • Fischl • Chevreuse",
        "members": [
          "Arlecchino",
          "Durin",
          "Fischl",
          "Chevreuse"
        ],
        "note": "Combina la reducción de RES de Chevreuse con el bufo de Aquelarre entre Durin y Fischl."
      },
      {
        "name": "Varesa Sobrecarga Mavuika",
        "comp": "Varesa • Mavuika • Chevreuse • Iansan",
        "members": [
          "Varesa",
          "Mavuika",
          "Chevreuse",
          "Iansan"
        ],
        "note": "Variante explosiva con Mavuika como sub-DPS y aplicadora Pyro."
      },
      {
        "name": "Clorinde Sobrecarga",
        "comp": "Clorinde • Durin • Fischl • Chevreuse",
        "members": [
          "Clorinde",
          "Durin",
          "Fischl",
          "Chevreuse"
        ],
        "note": "Rotación ágil de Sobrecarga potenciando los disparos de Clorinde."
      }
    ],
    "recommendedPanel": {
      "hp": "40,000 HP (Exacto o más)",
      "atk": "1,100",
      "def": "700",
      "em": "0",
      "er": "150% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "baseStats": {
      "hp90": 11956,
      "atk90": 193,
      "def90": 605,
      "ascStat": "Vida%",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Línea de Fuego Frontal",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          53.2,
          59.1,
          65,
          70.9,
          76.8,
          82.8,
          88.7,
          94.6,
          100.5,
          106.4,
          112.8,
          119.2,
          125.6
        ]
      },
      "skill": {
        "name": "Disparo E (Curación continua por tick)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          2.7,
          2.9,
          3.1,
          3.4,
          3.6,
          3.8,
          4.1,
          4.3,
          4.6,
          4.8,
          5.1,
          5.4,
          5.7
        ]
      },
      "burst": {
        "name": "Granada de Detonación Q",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          223,
          247.8,
          272.6,
          297.3,
          322.1,
          346.9,
          371.7,
          396.4,
          421.2,
          446,
          472.8,
          499.5,
          526.3
        ]
      }
    },
    "statPriority": {
      "sands": "Vida% o Recarga ER%",
      "goblet": "Vida%",
      "circlet": "Vida% o Bono de Curación%",
      "substats": "1. Vida% y Vida Plana (Meta estricto: 40,000 HP) > 2. Recarga de Energía% (140% - 160%) > 3. Prob. Crítica (con Favonius)"
    },
    "review": {
      "date": "2026-12-07",
      "targetVersion": "7.2",
      "status": "verified",
      "sourceUrl": "https://keqingmains.com/q/chevreuse-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/436835",
        "https://www.prydwen.gg/genshin-impact/characters/chevreuse",
        "spirifly_builds MCP"
      ],
      "sourceConsulted": true,
      "changes": [
        "Añadida Sinfonista de Aromas, Song of Days Past (4p) y equipos de Varesa Sobrecarga con Durin/Mavuika e Iansan."
      ],
      "pending": [],
      "hideUnverifiedBenchmarks": false,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-12-07"
    }
  },
  {
    "id": "chiori",
    "name": {
      "es": "Chiori",
      "en": "Chiori"
    },
    "element": "Geo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Chiori.png",
    "tier": "T1.5 (A) Sub-DPS",
    "role": "Sub-DPS Geo Off-Field (Muñecas Sode Sincronizadas)",
    "roleCategory": "sub_dps",
    "scalingType": "DEF_ATK",
    "scalingLabel": "Escalado Dual: DEF% (Mayor peso) + ATQ%",
    "bestWeapons": [
      {
        "name": "Cortatelones de Urakusai",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+88.2% Daño Crítico, +DEF% y +48% Daño de Habilidad Elemental al hacer daño Geo.",
        "weaponId": "11514",
        "reviewedNote": false
      },
      {
        "name": "Huso de Cinabrio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Aumenta el daño de Habilidad Elemental según su DEF.",
        "weaponId": "11415",
        "reviewedNote": false
      },
      {
        "name": "Colmillo Lupino",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y daño en Habilidad Elemental.",
        "weaponId": "11424",
        "reviewedNote": false
      },
      {
        "name": "Flauta de Ezpitzal",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Espada del Alba 3★ da +28% CR y +46.9% CD si se mantiene >90% HP.",
        "weaponId": "11431",
        "reviewedNote": false
      },
      {
        "name": "Espada del Alba",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "Espada del Alba 3★ da +28% CR y +46.9% CD si se mantiene >90% HP.",
        "weaponId": "11301",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Compañía Dorada (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+70% Daño de Habilidad Elemental permanente para las muñecas Sode.",
        "reviewedBonus": false
      },
      {
        "set": "Cáscara de Sueños Opulentos (4 piezas)",
        "type": "Alternativa Equilibrada",
        "bonus": "+54% DEF y +24% Bono Daño Geo.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "DEF%",
      "goblet": "Bono Daño Geo%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. DEF%",
      "3. ATQ%",
      "4. Recarga de Energía (110% - 120%)"
    ],
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "16,000",
      "atk": "1,300",
      "def": "2,200 – 2,600+ DEF",
      "em": "0",
      "er": "110% – 120% ER",
      "crit": "75%+ CR / 160%+ CD"
    },
    "metaTeams": [
      {
        "name": "Navia + Chiori Geo Core",
        "comp": "Navia • Chiori • Furina • Bennett",
        "members": [
          "Navia",
          "Chiori",
          "Furina",
          "Bennett"
        ]
      },
      {
        "name": "Itto Mono Geo",
        "comp": "Arataki Itto • Gorou • Chiori • Zhongli",
        "members": [
          "Arataki Itto",
          "Gorou",
          "Chiori",
          "Zhongli"
        ]
      },
      {
        "name": "Noelle Hypercarry",
        "comp": "Noelle • Furina • Chiori • Gorou",
        "members": [
          "Noelle",
          "Furina",
          "Chiori",
          "Gorou"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "16,000",
      "atk": "1,300",
      "def": "2,200 – 2,600+ DEF",
      "em": "0",
      "er": "110% – 120% ER",
      "crit": "75%+ CR / 160%+ CD"
    },
    "baseStats": {
      "hp90": 11438,
      "atk90": 323,
      "def90": 953,
      "ascStat": "Prob. Crítica",
      "ascVal": "19.2%"
    },
    "talentsData": {
      "normal": {
        "name": "Tejedora de Espadas",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          54.1,
          60.1,
          66.1,
          72.1,
          78.1,
          84.2,
          90.2,
          96.2,
          102.2,
          108.2,
          114.7,
          121.2,
          127.7
        ]
      },
      "skill": {
        "name": "Caricia de Mangas E: Daño Muñeca Sode",
        "scaleStat": "DEF",
        "unit": "% DEF + % ATQ",
        "mvByLevel": [
          148,
          161.1,
          174.2,
          187.3,
          200.4,
          213.6,
          226.7,
          239.8,
          252.9,
          266,
          282,
          297.9,
          313.9
        ]
      },
      "burst": {
        "name": "Kiyoku: Doble Filo Q",
        "scaleStat": "DEF",
        "unit": "% DEF + % ATQ",
        "mvByLevel": [
          446,
          485.6,
          525.1,
          564.7,
          604.2,
          643.8,
          683.3,
          722.9,
          762.4,
          802,
          850.1,
          898.2,
          946.4
        ]
      }
    },
    "statPriority": {
      "sands": "DEF%",
      "goblet": "Bono Daño Geo%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. DEF% > 3. ATQ% > 4. Recarga de Energía (110% - 120%)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/chiori-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "citlali",
    "name": {
      "es": "Citlali",
      "en": "Citlali"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Citlali.png",
    "tier": "T0 (SS) Support",
    "role": "Soporte / Escudo Cryo para Derretidos & Congelados (Escala con ME)",
    "roleCategory": "support",
    "scalingType": "EM",
    "scalingLabel": "Reduce RES Pyro e Hydro y escala su escudo e Itzpapa con Maestría Elemental (800+ ME)",
    "bestWeapons": [
      {
        "name": "Vigía de las Estrellas",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "542 ATQ base, 265 ME; +100 ME extra y aumenta el daño del personaje activo tras crear escudo.",
        "weaponId": "14517",
        "reviewedNote": true
      },
      {
        "name": "Sueños de las Mil Noches",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "542 ATQ base, 265 ME; máximo stat de Maestría Elemental más +40 ME al equipo.",
        "weaponId": "14511",
        "reviewedNote": true
      },
      {
        "name": "Memorias de Sacrificios",
        "rarity": 4,
        "type": "Mejor 4★ Gacha",
        "note": "454 ATQ base, 221 ME; gran cantidad de ME para fortalecer escudo y pasiva.",
        "weaponId": "14403",
        "reviewedNote": true
      },
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "Opción Buffer F2P",
        "note": "3★ con Vida%; otorga +48% ATQ R5 al carry Pyro al entrar al campo.",
        "weaponId": "11316",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Scroll of the Hero of Cinder City (4 piezas)",
        "type": "BiS Absoluto",
        "bonus": "Regenera energía noctámbula y otorga +40% Bono Pyro/Hydro/Cryo tras Derretido o Congelado.",
        "reviewedBonus": true
      },
      {
        "set": "Tenacity of the Millelith (4 piezas)",
        "type": "Alternativa Escudo",
        "bonus": "+20% ATQ y +30% Fuerza de Escudo si otro Natlan ya usa Pergamino.",
        "reviewedBonus": true
      },
      {
        "set": "Gilded Dreams (4 piezas)",
        "type": "Alternativa ME",
        "bonus": "Hasta +230 ME para maximizar absorción del escudo y daño personal.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Maestría Elemental / Recarga de Energía",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental"
    },
    "substatsPriority": [
      "Recarga de Energía (170%–180%+) > Maestría Elemental > Prob./Daño Crítico."
    ],
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "18,000",
      "atk": "1,100",
      "def": "800",
      "em": "800+ ME",
      "er": "170% – 180%+ ER",
      "crit": "Opcional"
    },
    "metaTeams": [
      {
        "name": "Mavuika Derretidos BiS",
        "members": [
          "Mavuika",
          "Citlali",
          "Xilonen",
          "Bennett"
        ],
        "comp": "Mavuika • Citlali • Xilonen • Bennett",
        "note": "Aplica Cryo continuo off-field, activa Pergamino Natlan y reduce RES Pyro."
      },
      {
        "name": "Arlecchino Derretidos",
        "members": [
          "Arlecchino",
          "Citlali",
          "Yelan",
          "Bennett"
        ],
        "comp": "Arlecchino • Citlali • Yelan • Bennett",
        "note": "Combina escudo, reducción de RES Pyro/Hydro y aplicación Cryo estable."
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "1,100",
      "def": "800",
      "em": "800+ ME",
      "er": "170% – 180%+ ER",
      "crit": "Opcional"
    },
    "baseStats": {
      "hp90": 11200,
      "atk90": 260,
      "def90": 680,
      "ascStat": "Maestría Elemental",
      "ascVal": "115.2"
    },
    "talentsData": {
      "normal": {
        "name": "Orbe Estelar",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          42,
          46.7,
          51.3,
          56,
          60.7,
          65.3,
          70,
          74.7,
          79.3,
          84,
          89,
          94.1,
          99.1
        ]
      },
      "skill": {
        "name": "Llamada de Itzpapa E: Absorción de Escudo",
        "scaleStat": "EM",
        "unit": "% EM Escudo",
        "mvByLevel": [
          250,
          272.2,
          294.4,
          316.7,
          338.9,
          361.1,
          383.3,
          405.6,
          427.8,
          450,
          477,
          504,
          531
        ]
      },
      "burst": {
        "name": "Lluvia de Obsidiana Q",
        "scaleStat": "EM",
        "unit": "% EM Daño",
        "mvByLevel": [
          180,
          200,
          220,
          240,
          260,
          280,
          300,
          320,
          340,
          360,
          381.6,
          403.2,
          424.8
        ]
      }
    },
    "statPriority": {
      "sands": "Maestría Elemental / Recarga de Energía",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental",
      "substats": "Recarga de Energía (170%–180%+) > Maestría Elemental > Prob./Daño Crítico."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/citlali-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/461989",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "clorinde",
    "name": {
      "es": "Clorinde",
      "en": "Clorinde"
    },
    "element": "Electro",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Clorinde.png",
    "tier": "T2 (B) Main DPS",
    "role": "Hypercarry Electro en Campo (Disparos de Pistola y Estocadas de Espada)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Mecánica de Pacto Perpetuo (Bond of Life)",
    "bestWeapons": [
      {
        "name": "Expiadora",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+44.1% Daño Crítico, +20% ATQ y hasta +48% Daño con fluctuaciones de Pacto Perpetuo.",
        "weaponId": "11515",
        "reviewedNote": false
      },
      {
        "name": "Reflejo de las Tinieblas",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks excepcionales de Crítico.",
        "weaponId": "11509",
        "reviewedNote": false
      },
      {
        "name": "Cortador de Jade Primordial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+44.1% Prob. Crítica pura que facilita balancear alto Daño Crítico en artefactos.",
        "weaponId": "11505",
        "reviewedNote": false
      },
      {
        "name": "Espada Negra",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y aumento directo a sus disparos y estocadas normales.",
        "weaponId": "11409",
        "reviewedNote": false
      },
      {
        "name": "Vado del Río Ceniciento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Opciones F2P funcionales.",
        "weaponId": "11426",
        "reviewedNote": false
      },
      {
        "name": "Espada de Madera",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja de Sumeru con Recarga de Energía y hoja de Maestría Elemental.",
        "weaponId": "11417",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Fragmento de la Armonía Fantasmal (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+54% Daño constante al aumentar o consumir Pacto Perpetuo en cada disparo.",
        "reviewedBonus": false
      },
      {
        "set": "Furia del Trueno (4 piezas)",
        "type": "Alternativa Aggravate",
        "bonus": "+15% Bono Electro y reduce el enfriamiento de su habilidad E para rotaciones continuas.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Electro%",
      "circlet": "Daño Crítico% (o Prob. CR)"
    },
    "substatsPriority": [
      "1. Daño Crítico / Prob. Crítica (tope 80% con pasiva de ascensión)",
      "2. ATQ%",
      "3. Maestría Elemental (80 – 160 EM en Aggravate)",
      "4. Recarga de Energía%"
    ],
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,000 – 2,300 ATQ",
      "def": "800",
      "em": "80 – 150 EM",
      "er": "115% – 125% ER",
      "crit": "75%+ CR / 190%+ CD"
    },
    "metaTeams": [
      {
        "name": "Clorinde Aggravate",
        "comp": "Clorinde • Nahida • Fischl • Zhongli",
        "members": [
          "Clorinde",
          "Nahida",
          "Fischl",
          "Zhongli"
        ]
      },
      {
        "name": "Clorinde Overload con Chevreuse",
        "comp": "Clorinde • Chevreuse • Fischl • Thoma",
        "members": [
          "Clorinde",
          "Chevreuse",
          "Fischl",
          "Thoma"
        ]
      },
      {
        "name": "Clorinde Quickbloom",
        "comp": "Clorinde • Furina • Nahida • Baizhu",
        "members": [
          "Clorinde",
          "Furina",
          "Nahida",
          "Baizhu"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,000 – 2,300 ATQ",
      "def": "800",
      "em": "80 – 150 EM",
      "er": "115% – 125% ER",
      "crit": "75%+ CR / 190%+ CD"
    },
    "baseStats": {
      "hp90": 12956,
      "atk90": 337,
      "def90": 784,
      "ascStat": "Prob. Crítica",
      "ascVal": "19.2%"
    },
    "talentsData": {
      "normal": {
        "name": "Esgrima de la Justa",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          52.5,
          58.3,
          64.2,
          70,
          75.8,
          81.7,
          87.5,
          93.3,
          99.2,
          105,
          111.3,
          117.6,
          123.9
        ]
      },
      "skill": {
        "name": "Disparo Caza de Sombras E (Por Disparo)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          37.4,
          40.7,
          44,
          47.4,
          50.7,
          54,
          57.3,
          60.7,
          64,
          67.3,
          71.3,
          75.4,
          79.4
        ]
      },
      "burst": {
        "name": "Luz Resplandeciente Q (5 Golpes de Nuke)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          136,
          148.1,
          160.2,
          172.3,
          184.4,
          196.4,
          208.5,
          220.6,
          232.7,
          244.8,
          259.5,
          274.2,
          288.9
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Electro%",
      "circlet": "Daño Crítico% (o Prob. CR)",
      "substats": "1. Daño Crítico / Prob. Crítica (tope 80% con pasiva de ascensión) > 2. ATQ% > 3. Maestría Elemental (80 – 160 EM en Aggravate) > 4. Recarga de Energía%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/clorinde-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "diluc",
    "name": {
      "es": "Diluc",
      "en": "Diluc"
    },
    "element": "Pyro",
    "rarity": 5,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Diluc.png",
    "tier": "T3 (C) Main DPS",
    "role": "Carry Pyro Tradicional & Plunge Hypercarry con Xianyun",
    "roleCategory": "main_dps",
    "scalingType": "ATK_EM",
    "scalingLabel": "Escalado por ATQ% y Maestría Elemental (Multiplicador de Plunge altísimo)",
    "bestWeapons": [
      {
        "name": "Lápida del Lobo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+ATQ% masivo para él y todo el equipo.",
        "weaponId": "12502",
        "reviewedNote": false
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y hasta +50% daño directo.",
        "weaponId": "12409",
        "reviewedNote": false
      },
      {
        "name": "Prototipo Arcaico",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Opciones accesibles de forja y evento con buen ATQ y EM.",
        "weaponId": "12406",
        "reviewedNote": false
      },
      {
        "name": "Espada Real del Bosque",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Opciones accesibles de forja y evento con buen ATQ y EM.",
        "weaponId": "12417",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Bruja Carmesí en Llamas (4 piezas)",
        "type": "BiS Clásico",
        "bonus": "+15% Bono Pyro y +15% Daño en Vaporizados continuos.",
        "reviewedBonus": false
      },
      {
        "set": "Cazador Fantasmal (4 piezas)",
        "type": "BiS con Furina",
        "bonus": "+36% Prob. Crítica si se juega junto a Furina.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ% o Maestría Elemental",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. Maestría Elemental (120 – 180 EM)",
      "3. ATQ%",
      "4. Recarga de Energía%"
    ],
    "talentPriority": "Habilidad Elemental (E) = Ataque Normal > Definitiva (Q)",
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,000 – 2,400 ATQ",
      "def": "800",
      "em": "120 – 180 EM",
      "er": "115% – 125% ER",
      "crit": "75%+ CR / 160%+ CD"
    },
    "metaTeams": [
      {
        "name": "Diluc Plunge Vape",
        "comp": "Diluc • Xianyun • Furina • Bennett",
        "members": [
          "Diluc",
          "Xianyun",
          "Furina",
          "Bennett"
        ]
      },
      {
        "name": "Diluc Vape Clásico",
        "comp": "Diluc • Xingqiu • Yelan • Bennett",
        "members": [
          "Diluc",
          "Xingqiu",
          "Yelan",
          "Bennett"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,000 – 2,400 ATQ",
      "def": "800",
      "em": "120 – 180 EM",
      "er": "115% – 125% ER",
      "crit": "75%+ CR / 160%+ CD"
    },
    "baseStats": {
      "hp90": 12981,
      "atk90": 335,
      "def90": 784,
      "ascStat": "Prob. Crítica",
      "ascVal": "19.2%"
    },
    "talentsData": {
      "normal": {
        "name": "Espada Templada",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          89.7,
          99.7,
          109.6,
          119.6,
          129.6,
          139.5,
          149.5,
          159.5,
          169.4,
          179.4,
          190.2,
          200.9,
          211.7
        ]
      },
      "skill": {
        "name": "Filo Ardiente E (Combo 3 Golpes)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          94.4,
          104.9,
          115.4,
          125.9,
          136.4,
          146.8,
          157.3,
          167.8,
          178.3,
          188.8,
          200.1,
          211.5,
          222.8
        ]
      },
      "burst": {
        "name": "Amanecer Q (Fénix de Fuego Nuke)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          204,
          222.1,
          240.3,
          258.4,
          276.5,
          294.7,
          312.8,
          330.9,
          349.1,
          367.2,
          389.2,
          411.3,
          433.3
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ% o Maestría Elemental",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. Maestría Elemental (120 – 180 EM) > 3. ATQ% > 4. Recarga de Energía%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/diluc-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "eula",
    "name": {
      "es": "Eula",
      "en": "Eula"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Eula.png",
    "tier": "T3 (C) Main DPS",
    "role": "Hypercarry de Daño Físico Brutal (Espada de Fulgor Luminoso Millonaria)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Daño Físico (Acumula hasta 30 cargas con ataques normales)",
    "bestWeapons": [
      {
        "name": "Oda de los Pinos",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "741 ATQ Base descomunal, +Daño Físico, +ATQ% y +12% Velocidad de Ataque para sacar más cargas en Q.",
        "weaponId": "12503",
        "reviewedNote": false
      },
      {
        "name": "Lápida del Lobo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks de ATQ y Daño Crítico.",
        "weaponId": "12502",
        "reviewedNote": false
      },
      {
        "name": "Espadón Cornirrojo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks de ATQ y Daño Crítico.",
        "weaponId": "12510",
        "reviewedNote": false
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y aumento universal de daño.",
        "weaponId": "12409",
        "reviewedNote": false
      },
      {
        "name": "Argento Estelar de las Nieves",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja accesible con Bono de Daño Físico.",
        "weaponId": "12411",
        "reviewedNote": false
      },
      {
        "name": "Prototipo Arcaico",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja accesible con Bono de Daño Físico.",
        "weaponId": "12406",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Llamas Albinas (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+50% Daño Físico y +18% ATQ permanente con 2 cargas de su habilidad E.",
        "reviewedBonus": false
      },
      {
        "set": "2p Llamas Albinas + 2p Caballería Sanguinaria",
        "type": "Alternativa 2p+2p",
        "bonus": "+50% Bono de Daño Físico incondicional.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Físico%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ%",
      "3. Recarga de Energía% (130% – 145% ER)",
      "4. DEF%"
    ],
    "talentPriority": "Definitiva (Q - Espada de Fulgor) >>> Ataque Normal = Habilidad Elemental (E)",
    "benchmarks": {
      "hp": "19,000",
      "atk": "2,200 – 2,600 ATQ",
      "def": "800",
      "em": "0",
      "er": "130% – 145% ER",
      "crit": "70%+ CR / 160%+ CD"
    },
    "metaTeams": [
      {
        "name": "Eula Superconduct Premium",
        "comp": "Eula • Raiden Shogun • Rosaria • Bennett",
        "members": [
          "Eula",
          "Raiden Shogun",
          "Rosaria",
          "Bennett"
        ]
      },
      {
        "name": "Eula-Furina Core",
        "comp": "Eula • Furina • Raiden Shogun • Mika",
        "members": [
          "Eula",
          "Furina",
          "Raiden Shogun",
          "Mika"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "19,000",
      "atk": "2,200 – 2,600 ATQ",
      "def": "800",
      "em": "0",
      "er": "130% – 145% ER",
      "crit": "70%+ CR / 160%+ CD"
    },
    "baseStats": {
      "hp90": 13226,
      "atk90": 342,
      "def90": 751,
      "ascStat": "Daño Crítico",
      "ascVal": "38.4%"
    },
    "talentsData": {
      "normal": {
        "name": "Esgrima Favonius: Nobleza",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          89.7,
          99.7,
          109.6,
          119.6,
          129.6,
          139.5,
          149.5,
          159.5,
          169.4,
          179.4,
          190.2,
          200.9,
          211.7
        ]
      },
      "skill": {
        "name": "Vórtice Frío E (Mantener - Marca de Hielo)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          245,
          266.8,
          288.6,
          310.3,
          332.1,
          353.9,
          375.7,
          397.4,
          419.2,
          441,
          467.5,
          493.9,
          520.4
        ]
      },
      "burst": {
        "name": "Espada de Fulgor Luminoso Q (Daño Base + Por Cada Carga)",
        "scaleStat": "ATK",
        "unit": "% ATQ Físico",
        "mvByLevel": [
          442,
          473.4,
          504.9,
          536.3,
          567.8,
          599.2,
          630.7,
          662.1,
          693.6,
          725,
          768.5,
          812,
          855.5
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Físico%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% > 3. Recarga de Energía% (130% – 145% ER) > 4. DEF%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/eula-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "faruzan",
    "name": {
      "es": "Faruzan",
      "en": "Faruzan"
    },
    "element": "Anemo",
    "rarity": 4,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Faruzan.png",
    "tier": "T0.5 (S) Support",
    "role": "Buffer de Daño Anemo (+Daño Crítico Anemo en C6, -30% RES Anemo)",
    "roleCategory": "support",
    "scalingType": "ATK_ER",
    "scalingLabel": "Buff A4 escala según su ATQ Base • Requiere alta ER en C0-C5 (250%+)",
    "bestWeapons": [
      {
        "name": "Elegía del Fin",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Batería y buff al equipo.",
        "weaponId": "15503",
        "reviewedNote": false
      },
      {
        "name": "Arco de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Indispensable antes de C6.",
        "weaponId": "15401",
        "reviewedNote": false
      },
      {
        "name": "Arco del Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Doble uso de E para partículas.",
        "weaponId": "15403",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Tenacidad de la Geoarmada (4 piezas)",
        "type": "BiS en C6",
        "bonus": "En C6 sus flechas de derrumbe activan Tenacidad de forma constante (+20% ATQ).",
        "reviewedBonus": false
      },
      {
        "set": "Emblema del Destino (2p) + Recarga (2p)",
        "type": "BiS en C0-C5",
        "bonus": "Prioriza alcanzar los 250%+ de Recarga de Energía antes de C6.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía%",
      "goblet": "Bono Daño Anemo% o ATQ%",
      "circlet": "Prob. Crítica% (para Favonius) o Daño Crítico"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (250%+ en C0-C5 / 200%+ en C6)",
      "2. Prob. Crítica (para Favonius)",
      "3. ATQ% y Crítico"
    ],
    "talentPriority": "Definitiva (Q) >>> Habilidad Elemental (E) >>> Ataques Normales",
    "benchmarks": {
      "hp": "16,000",
      "atk": "1,400",
      "def": "700",
      "em": "0",
      "er": "230% – 270% ER",
      "crit": "50%+ CR"
    },
    "metaTeams": [
      {
        "name": "Xiao Hypercarry (FFXX)",
        "comp": "Xiao • Faruzan • Xianyun • Furina",
        "members": [
          "Xiao",
          "Faruzan",
          "Xianyun",
          "Furina"
        ]
      },
      {
        "name": "Wanderer Hypercarry",
        "comp": "Wanderer • Faruzan • Bennett • Zhongli",
        "members": [
          "Wanderer",
          "Faruzan",
          "Bennett",
          "Zhongli"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "16,000",
      "atk": "1,400",
      "def": "700",
      "em": "0",
      "er": "230% – 270% ER",
      "crit": "50%+ CR"
    },
    "baseStats": {
      "hp90": 9570,
      "atk90": 196,
      "def90": 628,
      "ascStat": "ATQ%",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Disparo Parto",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          44.8,
          49.8,
          54.8,
          59.7,
          64.7,
          69.7,
          74.7,
          79.6,
          84.6,
          89.6,
          95,
          100.4,
          105.7
        ]
      },
      "skill": {
        "name": "Maniobra Aerodinámica E",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          149,
          162.2,
          175.4,
          188.7,
          201.9,
          215.1,
          228.3,
          241.6,
          254.8,
          268,
          284.1,
          300.2,
          316.2
        ]
      },
      "burst": {
        "name": "Dodecaedro Polifacético Q: Reducción RES Anemo (-30%)",
        "scaleStat": "ATK",
        "unit": "% RES Shred",
        "mvByLevel": [
          377,
          410.4,
          443.9,
          477.3,
          510.8,
          544.2,
          577.7,
          611.1,
          644.6,
          678,
          718.7,
          759.4,
          800
        ]
      }
    },
    "statPriority": {
      "sands": "Recarga de Energía%",
      "goblet": "Bono Daño Anemo% o ATQ%",
      "circlet": "Prob. Crítica% (para Favonius) o Daño Crítico",
      "substats": "1. Recarga de Energía% (250%+ en C0-C5 / 200%+ en C6) > 2. Prob. Crítica (para Favonius) > 3. ATQ% y Crítico"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/faruzan-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "fischl",
    "name": {
      "es": "Fischl",
      "en": "Fischl"
    },
    "element": "Electro",
    "rarity": 4,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Fischl.png",
    "tier": "T0.5 (S) Sub-DPS",
    "role": "Sub-DPS Electro Off-Field & Buffer Hexerei (+ATQ en Sobrecarga / +ME en Electrocargado Lunar)",
    "roleCategory": "sub_dps",
    "scalingType": "ATK_EM",
    "scalingLabel": "Oz + pasiva A4 sin ICD; en Aquelarre otorga +ATQ en Sobrecarga y +ME en Electrocargado / Lunar.",
    "bestWeapons": [
      {
        "name": "Estrella Invernal",
        "rarity": 5,
        "type": "BiS 5★",
        "note": "608 ATQ base, 33.1% Prob. Crítica; Oz aprovecha de forma continua las cargas de ATQ% y Daño de Skill/Burst.",
        "weaponId": "15507",
        "reviewedNote": true
      },
      {
        "name": "Aqua Simulacra",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "542 ATQ base, 88.2% Daño Crítico y +20% de daño universal incluso fuera de campo con Oz.",
        "weaponId": "15508",
        "reviewedNote": true
      },
      {
        "name": "Alas Celestiales",
        "rarity": 5,
        "type": "Alternativa 5★ Estándar",
        "note": "674 ATQ base, 22.1% Prob. Crítica y +20% Daño Crítico.",
        "weaponId": "15501",
        "reviewedNote": true
      },
      {
        "name": "Último Acorde",
        "rarity": 4,
        "type": "Mejor 4★ Gacha",
        "note": "+165 Maestría Elemental y +48% Daño constante para Oz (ideal en Aceleración y Electrocargado Lunar).",
        "weaponId": "15402",
        "reviewedNote": true
      },
      {
        "name": "Cazador del Callejón",
        "rarity": 4,
        "type": "Alternativa 4★",
        "note": "565 ATQ base; gana hasta +20%–40% de daño mientras permanece fuera del campo.",
        "weaponId": "15410",
        "reviewedNote": true
      },
      {
        "name": "Vals Nocturno",
        "rarity": 4,
        "type": "Alternativa 4★",
        "note": "Potencia el daño de Oz si realiza algún golpe normal al entrar o en roles híbridos.",
        "weaponId": "15412",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Golden Troupe (4 piezas)",
        "type": "BiS Universal",
        "bonus": "+70% Daño de Habilidad Elemental continuo para Oz desde fuera de campo.",
        "reviewedBonus": true
      },
      {
        "set": "A Day Carved from Rising Winds (4 piezas)",
        "type": "Alternativa Hexerei",
        "bonus": "+18% ATQ (2p); +25% ATQ y +20% Prob. Crítica con el Rito Secreto en equipos de Aquelarre/Sobrecarga.",
        "reviewedBonus": true
      },
      {
        "set": "Gilded Dreams (4 piezas)",
        "type": "Alternativa Reacciones",
        "bonus": "Fuerte en Aceleración y Electrocargado Lunar cuando necesitas más Maestría Elemental.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Electro%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ%",
      "3. Maestría Elemental (80 – 160 EM en Aceleración / Electrocargado Lunar)",
      "4. Recarga de Energía (115% – 125% ER)"
    ],
    "talentPriority": "Habilidad Elemental (E - Oz) >>> Definitiva (Q) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "16,000",
      "atk": "1,900 – 2,300 ATQ",
      "def": "700",
      "em": "100 – 160 EM",
      "er": "115% – 125% ER",
      "crit": "75%+ CR / 160%+ CD"
    },
    "metaTeams": [
      {
        "name": "Arlecchino Sobrecarga Hexerei",
        "comp": "Arlecchino • Durin • Fischl • Chevreuse",
        "members": [
          "Arlecchino",
          "Durin",
          "Fischl",
          "Chevreuse"
        ],
        "note": "Activa el bufo de Aquelarre (+ATQ en Sobrecarga) junto a Durin mientras mantiene Electro continuo."
      },
      {
        "name": "Electrocargado Lunar F2P",
        "comp": "Flins • Aino • Fischl • Sucrose",
        "members": [
          "Flins",
          "Aino",
          "Fischl",
          "Sucrose"
        ],
        "note": "Junto a Sucrose habilita Aquelarre otorgando Maestría Elemental extra en equipos de Electrocargado Lunar."
      },
      {
        "name": "Aceleración Clásica",
        "comp": "Alhaitham • Fischl • Nahida • Zhongli",
        "members": [
          "Alhaitham",
          "Fischl",
          "Nahida",
          "Zhongli"
        ],
        "note": "Núcleo sólido de Aceleración con escudo y batería Electro constante para Alhaitham."
      }
    ],
    "recommendedPanel": {
      "hp": "16,000",
      "atk": "1,900 – 2,300 ATQ",
      "def": "700",
      "em": "100 – 160 EM",
      "er": "115% – 125% ER",
      "crit": "75%+ CR / 160%+ CD"
    },
    "baseStats": {
      "hp90": 9189,
      "atk90": 244,
      "def90": 594,
      "ascStat": "ATQ%",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Flecha Culminante",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          44.1,
          49,
          53.9,
          58.8,
          63.7,
          68.6,
          73.5,
          78.4,
          83.3,
          88.2,
          93.5,
          98.8,
          104.1
        ]
      },
      "skill": {
        "name": "Alas de Vigilancia E: Daño de Ataque de Oz",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          88.8,
          96.7,
          104.6,
          112.5,
          120.4,
          128.2,
          136.1,
          144,
          151.9,
          159.8,
          169.4,
          179,
          188.6
        ]
      },
      "burst": {
        "name": "Ilusión Nocturna Q (Daño de Nube de Rayos)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          208,
          226.4,
          244.9,
          263.3,
          281.8,
          300.2,
          318.7,
          337.1,
          355.6,
          374,
          396.4,
          418.9,
          441.3
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Electro%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% > 3. Maestría Elemental (80 – 160 EM en Aggravate) > 4. Recarga de Energía (115% – 125% ER)"
    },
    "review": {
      "date": "2026-12-07",
      "targetVersion": "7.2",
      "status": "verified",
      "sourceUrl": "https://keqingmains.com/q/fischl-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://www.prydwen.gg/genshin-impact/characters/fischl",
        "spirifly_builds MCP"
      ],
      "sourceConsulted": true,
      "changes": [
        "Actualizada con pasivas Hexerei (Sobrecarga / Electrocargado Lunar), A Day Carved from Rising Winds y equipo de Aceleración corregido."
      ],
      "pending": [],
      "hideUnverifiedBenchmarks": false,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-12-07"
    }
  },
  {
    "id": "furina",
    "name": {
      "es": "Furina",
      "en": "Furina"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Furina.png",
    "tier": "T0.5 (S) Sub-DPS",
    "role": "Sub-DPS & Buffer Universal Hydro (Fanfarria de Daño%)",
    "roleCategory": "sub_dps",
    "scalingType": "HP",
    "scalingLabel": "Sus pasivas escalan hasta 40,000 Vida mientras mantiene alto daño off-field y Recarga",
    "bestWeapons": [
      {
        "name": "Fulgor de las Aguas Calmas",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "542 ATQ base, 88.2% Daño Crítico; +24% Daño Skill y +28% Vida cuando varía la Vida del equipo.",
        "weaponId": "11513",
        "reviewedNote": true
      },
      {
        "name": "Llave de la Coronación",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "542 ATQ base, 66.2% Vida%; ayuda a capear 40k HP y reparte Maestría Elemental al equipo.",
        "weaponId": "11511",
        "reviewedNote": true
      },
      {
        "name": "Cortador de Jade Primordial",
        "rarity": 5,
        "type": "Alternativa Crít",
        "note": "542 ATQ base, 44.1% Prob. Crítica; +20% Vida y facilita balancear 70/180+ Crít.",
        "weaponId": "11505",
        "reviewedNote": true
      },
      {
        "name": "Deseo Ponzoñoso",
        "rarity": 4,
        "type": "Mejor 4★ Evento",
        "note": "510 ATQ base, 45.9% RE; +32% Daño Skill y +12% Prob. Crítica de Skill.",
        "weaponId": "11413",
        "reviewedNote": true
      },
      {
        "name": "Vado del Río Ceniciento",
        "rarity": 4,
        "type": "Mejor F2P Pesca",
        "note": "510 ATQ base, 45.9% RE; +16% Prob. Crítica de Skill y +32% RE temporal tras usar E.",
        "weaponId": "11426",
        "reviewedNote": true
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Alternativa Batería",
        "note": "454 ATQ base, 61.3% RE; alivia por completo sus necesidades de energía y las del equipo.",
        "weaponId": "11401",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Golden Troupe (4 piezas)",
        "type": "BiS Absoluto",
        "bonus": "+20% Daño Skill (2p) y +50% adicional off-field para sus tres invocaciones.",
        "reviewedBonus": true
      },
      {
        "set": "Tenacity of the Millelith (4 piezas)",
        "type": "Alternativa Buffer",
        "bonus": "+20% Vida y +20% ATQ constante para carries escalados en ATQ.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Vida% / Recarga de Energía",
      "goblet": "Vida% / Bono Daño Hydro",
      "circlet": "Prob. Crítica / Daño Crítico"
    },
    "substatsPriority": [
      "Recarga de Energía (180%+ Solo) > Vida% (hasta 40k) > Prob. Crítica = Daño Crítico."
    ],
    "talentPriority": "Definitiva (Q) = Habilidad Elemental (E) >>> Ataques Normales",
    "benchmarks": {
      "hp": "35,000 – 40,000 HP",
      "atk": "1,100",
      "def": "750",
      "em": "0",
      "er": "180%+ (Solo) / 140%–160% (Doble Hydro)",
      "crit": "60% – 80% CR / 160% – 200%+ CD"
    },
    "metaTeams": [
      {
        "name": "Skirk Freeze Premium",
        "members": [
          "Skirk",
          "Escoffier",
          "Furina",
          "Vodyanitsa"
        ],
        "comp": "Skirk • Escoffier • Furina • Vodyanitsa",
        "note": "Con Vodyanitsa y Escoffier maximiza Fanfarria y bonifica al máximo a Skirk."
      },
      {
        "name": "Neuvillette Freeze Hipercarry",
        "members": [
          "Neuvillette",
          "Escoffier",
          "Furina",
          "Vodyanitsa"
        ],
        "comp": "Neuvillette • Escoffier • Furina • Vodyanitsa",
        "note": "Sinergia clásica Hydro con Vodyanitsa y Escoffier."
      }
    ],
    "recommendedPanel": {
      "hp": "35,000 – 40,000 HP",
      "atk": "1,100",
      "def": "750",
      "em": "0",
      "er": "180%+ (Solo) / 140%–160% (Doble Hydro)",
      "crit": "60% – 80% CR / 160% – 200%+ CD"
    },
    "baseStats": {
      "hp90": 15307,
      "atk90": 244,
      "def90": 696,
      "ascStat": "Prob. Crítica",
      "ascVal": "19.2%"
    },
    "talentsData": {
      "normal": {
        "name": "Solo de la Solista (Ataque Normal)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          48.4,
          53.6,
          58.9,
          64.1,
          69.4,
          74.6,
          79.9,
          85.1,
          90.4,
          95.6,
          101.3,
          107.1,
          112.8
        ]
      },
      "skill": {
        "name": "Salón Solitario: Mademoiselle Crabaletta (E)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          8.3,
          9,
          9.8,
          10.5,
          11.2,
          12,
          12.7,
          13.4,
          14.2,
          14.9,
          15.8,
          16.7,
          17.6
        ]
      },
      "burst": {
        "name": "¡Que el Mundo Entero Festeje! (Daño Q + Fanfarria)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          11.4,
          12.4,
          13.4,
          14.5,
          15.5,
          16.5,
          17.5,
          18.5,
          19.5,
          20.5,
          21.7,
          23,
          24.2
        ]
      }
    },
    "statPriority": {
      "sands": "Vida% / Recarga de Energía",
      "goblet": "Vida% / Bono Daño Hydro",
      "circlet": "Prob. Crítica / Daño Crítico",
      "substats": "Recarga de Energía (180%+ Solo) > Vida% (hasta 40k) > Prob. Crítica = Daño Crítico."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/furina-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/Furina-Best-Builds",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "gaming",
    "name": {
      "es": "Gaming",
      "en": "Gaming"
    },
    "element": "Pyro",
    "rarity": 4,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Gaming.png",
    "tier": "T2 (B) Main DPS",
    "role": "Hypercarry Pyro de Ataques Descendentes (Danza Suanni)",
    "roleCategory": "main_dps",
    "scalingType": "ATK_EM",
    "scalingLabel": "Escalado por ATQ% y Multiplicador de Ataques Descendentes",
    "bestWeapons": [
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y hasta +50% daño directo en sus saltos descendentes.",
        "weaponId": "12409",
        "reviewedNote": false
      },
      {
        "name": "Lápida del Lobo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks de ATQ y Crítico.",
        "weaponId": "12502",
        "reviewedNote": false
      },
      {
        "name": "Emblema del Mar de Juncos",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks de ATQ y Crítico.",
        "weaponId": "12511",
        "reviewedNote": false
      },
      {
        "name": "Espada Real del Bosque",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Floresbor otorga +ATQ% y +110 EM; Sombra de la Marea rinde excelente con healers.",
        "weaponId": "12417",
        "reviewedNote": false
      },
      {
        "name": "Sombra de la Marea",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Floresbor otorga +ATQ% y +110 EM; Sombra de la Marea rinde excelente con healers.",
        "weaponId": "12425",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Cazador Fantasmal (4 piezas)",
        "type": "BiS Absoluto",
        "bonus": "+36% Prob. Crítica gratuita al perder y recuperar vida con sus saltos E.",
        "reviewedBonus": false
      },
      {
        "set": "Bruja Carmesí en Llamas (4 piezas)",
        "type": "Alternativa Vape",
        "bonus": "+15% Bono Pyro y +15% Daño en Vaporizados de salto descendente.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ% o Maestría Elemental",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Daño Crítico% (o Prob. CR)"
    },
    "substatsPriority": [
      "1. Daño Crítico / Prob. Crítica (tope 64% CR con Cazador)",
      "2. Maestría Elemental (120 – 200 EM)",
      "3. ATQ%",
      "4. Recarga (120% – 135% ER)"
    ],
    "talentPriority": "Habilidad Elemental (E) > Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "19,000",
      "atk": "1,900 – 2,200 ATQ",
      "def": "750",
      "em": "150 – 220 EM",
      "er": "125% – 140% ER",
      "crit": "60% CR / 180%+ CD"
    },
    "metaTeams": [
      {
        "name": "Gaming Plunge Vape",
        "comp": "Gaming • Xianyun • Furina • Bennett",
        "members": [
          "Gaming",
          "Xianyun",
          "Furina",
          "Bennett"
        ]
      },
      {
        "name": "Gaming Melt Nuke",
        "comp": "Gaming • Xianyun • Rosaria • Bennett",
        "members": [
          "Gaming",
          "Xianyun",
          "Rosaria",
          "Bennett"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "19,000",
      "atk": "1,900 – 2,200 ATQ",
      "def": "750",
      "em": "150 – 220 EM",
      "er": "125% – 140% ER",
      "crit": "60% CR / 180%+ CD"
    },
    "baseStats": {
      "hp90": 11419,
      "atk90": 302,
      "def90": 703,
      "ascStat": "ATQ%",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Zarpas Estelares",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          81.2,
          90.2,
          99.2,
          108.3,
          117.3,
          126.3,
          135.3,
          144.4,
          153.4,
          162.4,
          172.1,
          181.9,
          191.6
        ]
      },
      "skill": {
        "name": "Salto Suanni: Ataque Descendente E",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          232,
          257.8,
          283.6,
          309.3,
          335.1,
          360.9,
          386.7,
          412.4,
          438.2,
          464,
          491.8,
          519.7,
          547.5
        ]
      },
      "burst": {
        "name": "Danza del León Dorado Q (Golpe Inicial + Reseteo Man Chai)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          370,
          403,
          436,
          469,
          502,
          535,
          568,
          601,
          634,
          667,
          707,
          747,
          787.1
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ% o Maestría Elemental",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Daño Crítico% (o Prob. CR)",
      "substats": "1. Daño Crítico / Prob. Crítica (tope 64% CR con Cazador) > 2. Maestría Elemental (120 – 200 EM) > 3. ATQ% > 4. Recarga (120% – 135% ER)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/gaming-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "ganyu",
    "name": {
      "es": "Ganyu",
      "en": "Ganyu"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Ganyu.png",
    "tier": "T2 (B) Sub-DPS",
    "role": "Sniper Cryo en Campo (Flechas Flor de Escarcha en Área) & Sub-DPS Q",
    "roleCategory": "main_dps",
    "scalingType": "ATK_EM",
    "scalingLabel": "Escalado por ATQ% y Multiplicadores de Flechas Cargadas (A2 da +20% CR)",
    "bestWeapons": [
      {
        "name": "Arco de Amos",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+49.6% ATQ y hasta +52% de daño en Flechas Cargadas según tiempo de vuelo.",
        "weaponId": "15502",
        "reviewedNote": false
      },
      {
        "name": "El Primer Gran Número de Magia",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+66.2% Daño Crítico y bono de daño cargado.",
        "weaponId": "15512",
        "reviewedNote": false
      },
      {
        "name": "Aqua Simulacra",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+66.2% Daño Crítico y bono de daño cargado.",
        "weaponId": "15508",
        "reviewedNote": false
      },
      {
        "name": "Prototipo Luz de Luna",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja accesible: +72% ATQ al acertar en punto débil.",
        "weaponId": "15406",
        "reviewedNote": false
      },
      {
        "name": "Masacrademonios",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja de Inazuma: +48% Daño en Ataques Cargados con la energía al 100%.",
        "weaponId": "15414",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Orquesta del Errante (4 piezas)",
        "type": "BiS Derretido (Melt)",
        "bonus": "+80 Maestría Elemental y +35% Daño permanente en Ataques Cargados.",
        "reviewedBonus": false
      },
      {
        "set": "Nómada del Invierno (4 piezas)",
        "type": "BiS Congelación (Freeze)",
        "bonus": "+Hasta 40% Prob. Crítica contra enemigos congelados.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ% (en Freeze) o Maestría Elemental (en Melt)",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Daño Crítico% (o Prob. CR)"
    },
    "substatsPriority": [
      "1. Daño Crítico / Prob. Crítica (1:2)",
      "2. ATQ%",
      "3. Maestría Elemental (150 – 250 EM en Melt)",
      "4. Recarga de Energía%"
    ],
    "talentPriority": "Ataque Normal (Flecha Flor de Escarcha) >>> Definitiva (Q) >>> Habilidad Elemental (E)",
    "benchmarks": {
      "hp": "16,000",
      "atk": "2,100 – 2,500 ATQ",
      "def": "700",
      "em": "180 – 250 EM (en Melt)",
      "er": "110% – 125% ER",
      "crit": "65%+ CR / 210%+ CD"
    },
    "metaTeams": [
      {
        "name": "Ganyu Melt Clásico",
        "comp": "Ganyu • Xiangling • Bennett • Zhongli",
        "members": [
          "Ganyu",
          "Xiangling",
          "Bennett",
          "Zhongli"
        ]
      },
      {
        "name": "Ganyu Burn-Melt con Nahida",
        "comp": "Ganyu • Nahida • Bennett • Dehya",
        "members": [
          "Ganyu",
          "Nahida",
          "Bennett",
          "Dehya"
        ]
      },
      {
        "name": "Morgana Freeze",
        "comp": "Ganyu • Mona • Venti • Diona",
        "members": [
          "Ganyu",
          "Mona",
          "Venti",
          "Diona"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "16,000",
      "atk": "2,100 – 2,500 ATQ",
      "def": "700",
      "em": "180 – 250 EM (en Melt)",
      "er": "110% – 125% ER",
      "crit": "65%+ CR / 210%+ CD"
    },
    "baseStats": {
      "hp90": 9797,
      "atk90": 335,
      "def90": 630,
      "ascStat": "Daño Crítico",
      "ascVal": "38.4%"
    },
    "talentsData": {
      "normal": {
        "name": "Flecha Flor de Escarcha (Impacto + Explosión)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          230,
          247.9,
          265.8,
          283.7,
          301.6,
          319.4,
          337.3,
          355.2,
          373.1,
          391,
          414.5,
          437.9,
          461.4
        ]
      },
      "skill": {
        "name": "Loto de Kirin E (Señuelo)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          132,
          143.7,
          155.5,
          167.2,
          178.9,
          190.7,
          202.4,
          214.1,
          225.9,
          237.6,
          251.9,
          266.1,
          280.4
        ]
      },
      "burst": {
        "name": "Lluvia Celestial Q (Por Fragmento de Hielo)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          70,
          76.2,
          82.4,
          88.7,
          94.9,
          101.1,
          107.3,
          113.6,
          119.8,
          126,
          133.6,
          141.1,
          148.7
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ% (en Freeze) o Maestría Elemental (en Melt)",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Daño Crítico% (o Prob. CR)",
      "substats": "1. Daño Crítico / Prob. Crítica (1:2) > 2. ATQ% > 3. Maestría Elemental (150 – 250 EM en Melt) > 4. Recarga de Energía%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/ganyu-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "gorou",
    "name": {
      "es": "Gorou",
      "en": "Gorou"
    },
    "element": "Geo",
    "rarity": 4,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Gorou.png",
    "tier": "T1.5 (A) Support",
    "role": "Buffer Especializado de Defensa (DEF Plano + % Daño Crítico Geo en C6)",
    "roleCategory": "support",
    "scalingType": "DEF_ER",
    "scalingLabel": "Buff E escala por Nivel de Talento (DEF Plana fija) • No depende de sus stats",
    "bestWeapons": [
      {
        "name": "Arco de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Genera partículas neutras para recargar las Definitivas de Itto y Noelle.",
        "weaponId": "15401",
        "reviewedNote": false
      },
      {
        "name": "Arco del Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Recarga de energía y reseteo de E.",
        "weaponId": "15403",
        "reviewedNote": false
      },
      {
        "name": "Elegía del Fin",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Recarga y +100 EM / +20% ATQ para todo el equipo.",
        "weaponId": "15503",
        "reviewedNote": false
      },
      {
        "name": "Desvanecimiento del Crepúsculo",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+30.6% Recarga de Energía.",
        "weaponId": "15411",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Exiliado (4 piezas)",
        "type": "BiS Batería Equipo",
        "bonus": "Restaura 2 puntos de energía a todo el equipo cada 2s tras usar su Definitiva.",
        "reviewedBonus": false
      },
      {
        "set": "Cáscara de Sueños Opulentos (4 piezas)",
        "type": "Alternativa DEF",
        "bonus": "+54% DEF para aumentar su daño personal y curación en C4.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía%",
      "goblet": "DEF%",
      "circlet": "Prob. Crítica% (para Favonius)"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (200% - 230% ER)",
      "2. Prob. Crítica (para Favonius)",
      "3. DEF%"
    ],
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "15,000",
      "atk": "1,000",
      "def": "1,800+ DEF",
      "em": "0",
      "er": "210% – 240% ER",
      "crit": "55%+ CR"
    },
    "metaTeams": [
      {
        "name": "Itto Mono Geo",
        "comp": "Arataki Itto • Gorou • Chiori • Albedo",
        "members": [
          "Arataki Itto",
          "Gorou",
          "Chiori",
          "Albedo"
        ]
      },
      {
        "name": "Noelle Hypercarry",
        "comp": "Noelle • Gorou • Furina • Chiori",
        "members": [
          "Noelle",
          "Gorou",
          "Furina",
          "Chiori"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "15,000",
      "atk": "1,000",
      "def": "1,800+ DEF",
      "em": "0",
      "er": "210% – 240% ER",
      "crit": "55%+ CR"
    },
    "baseStats": {
      "hp90": 9570,
      "atk90": 183,
      "def90": 648,
      "ascStat": "Bono Geo",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Flecha Dentada",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          37.8,
          42,
          46.2,
          50.4,
          54.6,
          58.8,
          63,
          67.2,
          71.4,
          75.6,
          80.1,
          84.7,
          89.2
        ]
      },
      "skill": {
        "name": "Defensa Integral Inuzaka E: Buff DEF Plana",
        "scaleStat": "DEF",
        "unit": "DEF Plana",
        "mvByLevel": [
          206,
          224.3,
          242.7,
          261,
          279.3,
          297.7,
          316,
          334.3,
          352.7,
          371,
          393.3,
          415.5,
          437.8
        ]
      },
      "burst": {
        "name": "Colmillos de la Victoria Q",
        "scaleStat": "DEF",
        "unit": "% DEF",
        "mvByLevel": [
          61,
          66.4,
          71.9,
          77.3,
          82.8,
          88.2,
          93.7,
          99.1,
          104.6,
          110,
          116.6,
          123.2,
          129.8
        ]
      }
    },
    "statPriority": {
      "sands": "Recarga de Energía%",
      "goblet": "DEF%",
      "circlet": "Prob. Crítica% (para Favonius)",
      "substats": "1. Recarga de Energía% (200% - 230% ER) > 2. Prob. Crítica (para Favonius) > 3. DEF%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/gorou-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "hu_tao",
    "name": {
      "es": "Hu Tao",
      "en": "Hu Tao"
    },
    "element": "Pyro",
    "rarity": 5,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Hutao.png",
    "tier": "T2 (B) Main DPS",
    "role": "Main DPS Pyro de Cargados Vaporizados (Tier B en 7.2)",
    "roleCategory": "main_dps",
    "scalingType": "HP",
    "scalingLabel": "Superada por Mavuika y nuevas reacciones 7.2; depende de Vaporizados con Furina/Yelan/Xingqiu",
    "bestWeapons": [
      {
        "name": "Báculo de Homa",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "608 ATQ base, 66.2% Daño Crítico; +20% Vida y convierte Vida Máxima en enorme bono de ATQ.",
        "weaponId": "13501",
        "reviewedNote": true
      },
      {
        "name": "Báculo de las Arenas Escarlatas",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "542 ATQ base, 44.1% Prob. Crítica; convierte su alta Maestría Elemental en ATQ.",
        "weaponId": "13511",
        "reviewedNote": true
      },
      {
        "name": "Balada de los Fiordos",
        "rarity": 4,
        "type": "Mejor 4★ PB",
        "note": "510 ATQ base, 27.6% Prob. Crítica; +120–240 ME con 3 elementos en equipo.",
        "weaponId": "13424",
        "reviewedNote": true
      },
      {
        "name": "Perdición del Dragón",
        "rarity": 4,
        "type": "Mejor 4★ Gacha",
        "note": "454 ATQ base, 221 ME; +20%–36% Daño contra enemigos afectados por Hydro o Pyro.",
        "weaponId": "13401",
        "reviewedNote": true
      },
      {
        "name": "Borla Blanca",
        "rarity": 3,
        "type": "Opción F2P (3★)",
        "note": "401 ATQ base, 23.4% Prob. Crítica; +48% Daño de Normales/Cargados R5.",
        "weaponId": "11312",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Marechaussee Hunter (4 piezas)",
        "type": "BiS con Furina",
        "bonus": "+15% Daño Normal/Cargado y +36% Prob. Crítica en equipos con Furina + Xianyun/Xilonen.",
        "reviewedBonus": true
      },
      {
        "set": "Crimson Witch of Flames (4 piezas)",
        "type": "BiS Clásico",
        "bonus": "+15% Daño Pyro y +15% Vaporizado/Derretido con cargas tras su Elemental.",
        "reviewedBonus": true
      },
      {
        "set": "Shimenawa's Reminiscence (4 piezas)",
        "type": "Alternativa Eficiente",
        "bonus": "+50% Daño Normal/Cargado por 10s sacrificando 15 de Energía al activar Elemental.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Vida% / Maestría Elemental",
      "goblet": "Bono Daño Pyro",
      "circlet": "Prob. Crítica / Daño Crítico"
    },
    "substatsPriority": [
      "Prob. Crítica = Daño Crítico > Maestría Elemental (100–200+) > Vida%."
    ],
    "talentPriority": "Ataques Normales = Habilidad Elemental (E) >> Definitiva (Q)",
    "benchmarks": {
      "hp": "30,000+ HP",
      "atk": "Base baja (convierte Vida con E)",
      "def": "850",
      "em": "150 – 250 ME",
      "er": "100% – 115% ER",
      "crit": "65%–75% CR (50% c/ Cazador) / 180%–220%+ CD"
    },
    "metaTeams": [
      {
        "name": "Plunge Vaporizado Furina",
        "members": [
          "Hu Tao",
          "Furina",
          "Yelan",
          "Xianyun"
        ],
        "comp": "Hu Tao • Furina • Yelan • Xianyun",
        "note": "Su techo actual: Descendentes Vaporizados con Fanfarria y Cazador Fantasmal."
      },
      {
        "name": "Doble Hydro Clásico",
        "members": [
          "Hu Tao",
          "Yelan",
          "Xingqiu",
          "Zhongli"
        ],
        "comp": "Hu Tao • Yelan • Xingqiu • Zhongli",
        "note": "Consonancia Hydro, aplicación infinita y protección completa para combos Cargados."
      }
    ],
    "recommendedPanel": {
      "hp": "30,000+ HP",
      "atk": "Base baja (convierte Vida con E)",
      "def": "850",
      "em": "150 – 250 ME",
      "er": "100% – 115% ER",
      "crit": "65%–75% CR (50% c/ Cazador) / 180%–220%+ CD"
    },
    "baseStats": {
      "hp90": 15552,
      "atk90": 106,
      "def90": 876,
      "ascStat": "Daño Crítico",
      "ascVal": "38.4%"
    },
    "talentsData": {
      "normal": {
        "name": "Lanza de las Rosas (Ataque Cargado)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          135.9,
          147.7,
          159.5,
          171.3,
          183.1,
          194.8,
          206.6,
          218.4,
          230.2,
          242,
          256.5,
          271,
          285.6
        ]
      },
      "skill": {
        "name": "Guía hacia el Más Allá (Bono ATQ según HP)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          3.8,
          4.1,
          4.4,
          4.6,
          4.9,
          5.2,
          5.5,
          5.7,
          6,
          6.3,
          6.7,
          7.1,
          7.4
        ]
      },
      "burst": {
        "name": "Calma de los Espíritus Q (Golpe Nuke <50% HP)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          303,
          337.9,
          372.8,
          407.7,
          442.6,
          477.4,
          512.3,
          547.2,
          582.1,
          617,
          654,
          691,
          728.1
        ]
      }
    },
    "statPriority": {
      "sands": "Vida% / Maestría Elemental",
      "goblet": "Bono Daño Pyro",
      "circlet": "Prob. Crítica / Daño Crítico",
      "substats": "Prob. Crítica = Daño Crítico > Maestría Elemental (100–200+) > Vida%."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/hu-tao-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/314347",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "jean",
    "name": {
      "es": "Jean",
      "en": "Jean"
    },
    "element": "Anemo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Qin.png",
    "tier": "T1.5 (A) Support",
    "role": "Healer Instantánea de Equipo (Carga Fanfarria Furina al 100%), VV Shred & Sunfire",
    "roleCategory": "healer_shielder",
    "scalingType": "ATK",
    "scalingLabel": "Curación masiva de Definitiva escala con ATQ Total",
    "bestWeapons": [
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Partículas de recarga constantes para lanzar su Definitiva cada rotación.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Espada Amenoma Gemela",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+ATQ% para curación y regenera energía pasiva.",
        "weaponId": "11414",
        "reviewedNote": false
      },
      {
        "name": "Hoja Afilada Celestial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Alto ATQ Base y recarga.",
        "weaponId": "11502",
        "reviewedNote": false
      },
      {
        "name": "Aquila Favonia",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Alto ATQ Base y recarga.",
        "weaponId": "11501",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sombra Verde Esmeralda (4 piezas)",
        "type": "BiS Obligatorio",
        "bonus": "-40% RES Elemental para potenciar al carry del equipo.",
        "reviewedBonus": false
      },
      {
        "set": "Nobleza Obligada (4 piezas)",
        "type": "Soporte ATQ",
        "bonus": "+20% ATQ para todo el equipo si nadie más lo lleva.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ% o Recarga de Energía%",
      "goblet": "ATQ% o Bono Daño Anemo%",
      "circlet": "Bono de Curación% o Prob. Crítica (con Favonius)"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (170% - 190% ER)",
      "2. ATQ%",
      "3. Prob. Crítica (para Favonius)"
    ],
    "talentPriority": "Definitiva (Q) >>> Habilidad Elemental (E) >>> Ataques Normales",
    "benchmarks": {
      "hp": "19,000",
      "atk": "1,900 – 2,300 ATQ",
      "def": "800",
      "em": "0",
      "er": "175% – 195% ER",
      "crit": "50%+ CR"
    },
    "metaTeams": [
      {
        "name": "Furina Core Healer",
        "comp": "Jean • Furina • Neuvillette • Yelan",
        "members": [
          "Jean",
          "Furina",
          "Neuvillette",
          "Yelan"
        ]
      },
      {
        "name": "Sunfire Clásico",
        "comp": "Jean • Bennett • Xingqiu • Raiden",
        "members": [
          "Jean",
          "Bennett",
          "Xingqiu",
          "Raiden"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "19,000",
      "atk": "1,900 – 2,300 ATQ",
      "def": "800",
      "em": "0",
      "er": "175% – 195% ER",
      "crit": "50%+ CR"
    },
    "baseStats": {
      "hp90": 14695,
      "atk90": 239,
      "def90": 769,
      "ascStat": "Bono Curación",
      "ascVal": "22.1%"
    },
    "talentsData": {
      "normal": {
        "name": "Esgrima Favonius",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          48.3,
          53.7,
          59,
          64.4,
          69.8,
          75.1,
          80.5,
          85.9,
          91.2,
          96.6,
          102.4,
          108.2,
          114
        ]
      },
      "skill": {
        "name": "Espada de Torbellino E (Lanzamiento)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          292,
          318,
          344,
          370,
          396,
          422,
          448,
          474,
          500,
          526,
          557.6,
          589.1,
          620.7
        ]
      },
      "burst": {
        "name": "Brisa de Diente de León Q: Curación de Equipo Instantánea",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          251,
          273.3,
          295.7,
          318,
          340.3,
          362.7,
          385,
          407.3,
          429.7,
          452,
          479.1,
          506.2,
          533.4
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ% o Recarga de Energía%",
      "goblet": "ATQ% o Bono Daño Anemo%",
      "circlet": "Bono de Curación% o Prob. Crítica (con Favonius)",
      "substats": "1. Recarga de Energía% (170% - 190% ER) > 2. ATQ% > 3. Prob. Crítica (para Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/jean-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "kazuha",
    "name": {
      "es": "Kaedehara Kazuha",
      "en": "Kaedehara Kazuha"
    },
    "element": "Anemo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Kazuha.png",
    "tier": "T1 (A+) Support",
    "role": "Buffer de Daño Elemental (+40% DMG), Control de Masas (CC) & Reductor de Resistencias (-40% VV)",
    "roleCategory": "support",
    "scalingType": "EM",
    "scalingLabel": "Escalado por Maestría Elemental (1,000 EM = +40% Bono Daño Elemental al equipo)",
    "bestWeapons": [
      {
        "name": "Juramento por la Libertad",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+198 Maestría Elemental y buff de +20% ATQ y +16% daño en normales/cargados/descendentes.",
        "weaponId": "11503",
        "reviewedNote": false
      },
      {
        "name": "Luz Lunar de Xifos",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Convierte su altísima EM en recarga de energía pasiva para él y todo el equipo.",
        "weaponId": "11418",
        "reviewedNote": false
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Resuelve cualquier problema de recarga de energía con partículas blancas para el equipo.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Espina de Hierro",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja accesible que aporta +165 de Maestría Elemental pura.",
        "weaponId": "11407",
        "reviewedNote": false
      },
      {
        "name": "Diluvio Florífero",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Espada de evento gratuita con +165 ME ideal para amplificar Torbellino.",
        "weaponId": "11422",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sombra Verde Esmeralda / Viridescent Venerer (4 piezas)",
        "type": "BiS Obligatorio",
        "bonus": "-40% Resistencia Elemental al elemento que hace Torbellino (el debuff más fuerte del juego).",
        "reviewedBonus": false
      },
      {
        "set": "Instructor (4 piezas)",
        "type": "Soporte Reacciones",
        "bonus": "+120 de Maestría Elemental a todo el equipo al activar una reacción elemental.",
        "reviewedBonus": false
      },
      {
        "set": "2p Maestría Elemental + 2p Maestría Elemental",
        "type": "Transición F2P",
        "bonus": "+160 de Maestría Elemental pasiva para maximizar el bono elemental transferido.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Maestría Elemental (o Recarga si falta ER)",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental (o Prob. CR con Favonius)"
    },
    "substatsPriority": [
      "1. Maestría Elemental (Meta: 900 – 1,000 EM)",
      "2. Recarga de Energía% (160% - 190% ER)",
      "3. Prob. Crítica (si lleva Favonius)"
    ],
    "talentPriority": "Habilidad Elemental (E) = Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "19,000",
      "atk": "1,200",
      "def": "800",
      "em": "950 – 1,050 EM",
      "er": "160% – 190% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "metaTeams": [
      {
        "name": "International Team",
        "comp": "Tartaglia • Xiangling • Kazuha • Bennett",
        "members": [
          "Tartaglia",
          "Xiangling",
          "Kazuha",
          "Bennett"
        ]
      },
      {
        "name": "Neuvillette Hyper",
        "comp": "Neuvillette • Furina • Kazuha • Xilonen",
        "members": [
          "Neuvillette",
          "Furina",
          "Kazuha",
          "Xilonen"
        ]
      },
      {
        "name": "Raiden Hypercarry",
        "comp": "Raiden Shogun • Sara • Kazuha • Bennett",
        "members": [
          "Raiden Shogun",
          "Sara",
          "Kazuha",
          "Bennett"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "19,000",
      "atk": "1,200",
      "def": "800",
      "em": "950 – 1,050 EM",
      "er": "160% – 190% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "baseStats": {
      "hp90": 13348,
      "atk90": 297,
      "def90": 807,
      "ascStat": "Maestría Elemental",
      "ascVal": "115.2"
    },
    "talentsData": {
      "normal": {
        "name": "Técnica de Espada Garyu",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          45,
          50,
          55,
          60,
          65,
          70,
          75,
          80,
          85,
          90,
          95.4,
          100.8,
          106.2
        ]
      },
      "skill": {
        "name": "Chihayaburu E (Salto + Succión en Área)",
        "scaleStat": "ATK",
        "unit": "% ATQ + Torbellino",
        "mvByLevel": [
          192,
          209.1,
          226.2,
          243.3,
          260.4,
          277.6,
          294.7,
          311.8,
          328.9,
          346,
          366.8,
          387.5,
          408.3
        ]
      },
      "burst": {
        "name": "Filo de las Mil Hojas Q (Campo Viento + Absorción)",
        "scaleStat": "ATK",
        "unit": "% ATQ + Torbellino",
        "mvByLevel": [
          262,
          285.3,
          308.7,
          332,
          355.3,
          378.7,
          402,
          425.3,
          448.7,
          472,
          500.3,
          528.6,
          557
        ]
      }
    },
    "statPriority": {
      "sands": "Maestría Elemental (o Recarga si falta ER)",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental (o Prob. CR con Favonius)",
      "substats": "1. Maestría Elemental (Meta: 900 – 1,000 EM) > 2. Recarga de Energía% (160% - 190% ER) > 3. Prob. Crítica (si lleva Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/kazuha-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "ayaka",
    "name": {
      "es": "Kamisato Ayaka",
      "en": "Kamisato Ayaka"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Ayaka.png",
    "tier": "T1.5 (A) Main DPS",
    "role": "Hypercarry Cryo de Tormenta de Nieve Nuke (20 Ticks de Ventisca)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Multiplicadores de Definitiva Soumetsu",
    "bestWeapons": [
      {
        "name": "Reflejo de las Tinieblas",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+44.1% Daño Crítico, 674 ATQ Base y hasta +40% Bono Daño Elemental con cargas.",
        "weaponId": "11509",
        "reviewedNote": false
      },
      {
        "name": "Espada Amenoma Gemela",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja accesible de Inazuma: restaura hasta 36 de energía, resolviendo toda su recarga.",
        "weaponId": "11414",
        "reviewedNote": false
      },
      {
        "name": "Cortador de Jade Primordial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks de Crítico y ATQ.",
        "weaponId": "11505",
        "reviewedNote": false
      },
      {
        "name": "Luna Ondulante de Futsu",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks de Crítico y ATQ.",
        "weaponId": "11510",
        "reviewedNote": false
      },
      {
        "name": "Espada Negra",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Alternativas viables.",
        "weaponId": "11409",
        "reviewedNote": false
      },
      {
        "name": "Vado del Río Ceniciento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Alternativas viables.",
        "weaponId": "11426",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Nómada del Invierno / Blizzard Strayer (4 piezas)",
        "type": "BiS Obligatorio",
        "bonus": "+15% Bono Cryo y hasta +40% Prob. Crítica contra enemigos congelados (+55% con consonancia Cryo).",
        "reviewedBonus": false
      },
      {
        "set": "Cazador Sombrío (4 piezas)",
        "type": "BiS con Furina",
        "bonus": "+36% Prob. Crítica pasiva con fluctuaciones de vida en equipos con Furina.",
        "reviewedBonus": false
      },
      {
        "set": "Reminiscencia de la Purificación (4 piezas)",
        "type": "Alternativa Nuke",
        "bonus": "+18% ATQ y +50% Daño de Ataques Normales y Cargados.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Daño Crítico%"
    },
    "substatsPriority": [
      "1. Daño Crítico (Meta: 220% – 270%+ CD)",
      "2. ATQ% (2,000 – 2,300 ATQ)",
      "3. Recarga de Energía% (130% - 145% con Amenoma / 140%+ sin Amenoma)",
      "4. Prob. Crítica (tope 35% - 45% con Nómada)"
    ],
    "talentPriority": "Definitiva (Q - Soumetsu) >>> Ataque Normal/Cargado = Habilidad Elemental (E)",
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,100 – 2,400 ATQ",
      "def": "800",
      "em": "0",
      "er": "135% – 145% ER",
      "crit": "40% CR / 240%+ CD"
    },
    "metaTeams": [
      {
        "name": "Ayaka Permafrost Clásico",
        "comp": "Ayaka • Shenhe • Kazuha • Kokomi",
        "members": [
          "Ayaka",
          "Shenhe",
          "Kazuha",
          "Kokomi"
        ]
      },
      {
        "name": "Ayaka Freeze F2P",
        "comp": "Ayaka • Rosaria • Sucrose • Bárbara",
        "members": [
          "Ayaka",
          "Rosaria",
          "Sucrose",
          "Bárbara"
        ]
      },
      {
        "name": "Ayaka-Furina Core",
        "comp": "Ayaka • Furina • Kazuha • Charlotte",
        "members": [
          "Ayaka",
          "Furina",
          "Kazuha",
          "Charlotte"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,100 – 2,400 ATQ",
      "def": "800",
      "em": "0",
      "er": "135% – 145% ER",
      "crit": "40% CR / 240%+ CD"
    },
    "baseStats": {
      "hp90": 12858,
      "atk90": 342,
      "def90": 784,
      "ascStat": "Daño Crítico",
      "ascVal": "38.4%"
    },
    "talentsData": {
      "normal": {
        "name": "Estilo Kamisato: Naname",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          45.7,
          50.8,
          55.9,
          60.9,
          66,
          71.1,
          76.2,
          81.2,
          86.3,
          91.4,
          96.9,
          102.4,
          107.9
        ]
      },
      "skill": {
        "name": "Hyouka E (Flor de Hielo)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          239,
          260.2,
          281.4,
          302.7,
          323.9,
          345.1,
          366.3,
          387.6,
          408.8,
          430,
          455.8,
          481.6,
          507.4
        ]
      },
      "burst": {
        "name": "Soumetsu Q (20 Ticks de Tormenta Helada)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          112,
          122,
          132,
          142,
          152,
          162,
          172,
          182,
          192,
          202,
          214.1,
          226.2,
          238.4
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Daño Crítico%",
      "substats": "1. Daño Crítico (Meta: 220% – 270%+ CD) > 2. ATQ% (2,000 – 2,300 ATQ) > 3. Recarga de Energía% (130% - 145% con Amenoma / 140%+ sin Amenoma) > 4. Prob. Crítica (tope 35% - 45% con Nómada)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/ayaka-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "ayato",
    "name": {
      "es": "Kamisato Ayato",
      "en": "Kamisato Ayato"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Ayato.png",
    "tier": "T3 (C) Main DPS",
    "role": "On-Field DPS Hydro Cómodo (Cortes Shunsuiken en Área)",
    "roleCategory": "main_dps",
    "scalingType": "ATK_HP",
    "scalingLabel": "Escalado Principal por ATQ% con Bono Secundario por Vida Máxima",
    "bestWeapons": [
      {
        "name": "Luna Ondulante de Futsu",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Prob. Crítica, Bono Daño Elemental y +40% Daño en Ataques Normales.",
        "weaponId": "11510",
        "reviewedNote": false
      },
      {
        "name": "Cortador de Jade Primordial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Jade Cutter sinergiza a la perfección con su vida y ATQ.",
        "weaponId": "11505",
        "reviewedNote": false
      },
      {
        "name": "Reflejo de las Tinieblas",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Jade Cutter sinergiza a la perfección con su vida y ATQ.",
        "weaponId": "11509",
        "reviewedNote": false
      },
      {
        "name": "Espada Negra",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y aumento directo a sus cortes normales.",
        "weaponId": "11409",
        "reviewedNote": false
      },
      {
        "name": "Espada Amenoma Gemela",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Amenoma resuelve toda su recarga de forma gratuita.",
        "weaponId": "11414",
        "reviewedNote": false
      },
      {
        "name": "Espada de Madera",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Amenoma resuelve toda su recarga de forma gratuita.",
        "weaponId": "11417",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Eco del Sacrificio (4 piezas)",
        "type": "BiS (Bajo Ping)",
        "bonus": "Probabilidad de +70% de daño en cada golpe Shunsuiken.",
        "reviewedBonus": false
      },
      {
        "set": "Gladiador (4 piezas)",
        "type": "BiS Universal",
        "bonus": "+35% Daño en Ataques Normales consistente sin depender del ping.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Hydro%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ%",
      "3. Recarga de Energía% (120% - 135%)",
      "4. Vida%"
    ],
    "talentPriority": "Habilidad Elemental (E) > Definitiva (Q) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "20,000 – 23,000 HP",
      "atk": "1,900 – 2,200 ATQ",
      "def": "750",
      "em": "0 – 80 EM",
      "er": "125% – 140% ER",
      "crit": "75%+ CR / 160%+ CD"
    },
    "metaTeams": [
      {
        "name": "Ayato Hypercarry",
        "comp": "Ayato • Yun Jin • Kazuha • Bennett",
        "members": [
          "Ayato",
          "Yun Jin",
          "Kazuha",
          "Bennett"
        ]
      },
      {
        "name": "Ayato Burgeon",
        "comp": "Ayato • Nahida • Thoma • Baizhu",
        "members": [
          "Ayato",
          "Nahida",
          "Thoma",
          "Baizhu"
        ]
      },
      {
        "name": "Ayato Soup",
        "comp": "Ayato • Fischl • Bennett • Kazuha",
        "members": [
          "Ayato",
          "Fischl",
          "Bennett",
          "Kazuha"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "20,000 – 23,000 HP",
      "atk": "1,900 – 2,200 ATQ",
      "def": "750",
      "em": "0 – 80 EM",
      "er": "125% – 140% ER",
      "crit": "75%+ CR / 160%+ CD"
    },
    "baseStats": {
      "hp90": 13715,
      "atk90": 299,
      "def90": 769,
      "ascStat": "Daño Crítico",
      "ascVal": "38.4%"
    },
    "talentsData": {
      "normal": {
        "name": "Estilo Kamisato: Marobashi",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          44.9,
          49.9,
          54.9,
          59.9,
          64.9,
          69.9,
          74.9,
          79.9,
          84.9,
          89.9,
          95.3,
          100.7,
          106.1
        ]
      },
      "skill": {
        "name": "Cortes Shunsuiken (3 Golpes E)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          52.8,
          58.7,
          64.6,
          70.4,
          76.3,
          82.2,
          88.1,
          93.9,
          99.8,
          105.7,
          112,
          118.4,
          124.7
        ]
      },
      "burst": {
        "name": "Estilo Kamisato: Jardín del Agua (Lluvia Q)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          66.5,
          73.9,
          81.3,
          88.7,
          96.1,
          103.4,
          110.8,
          118.2,
          125.6,
          133,
          141,
          149,
          156.9
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Hydro%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% > 3. Recarga de Energía% (120% - 135%) > 4. Vida%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/ayato-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "keqing",
    "name": {
      "es": "Keqing",
      "en": "Keqing"
    },
    "element": "Electro",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Keqing.png",
    "tier": "T3 (C) Main DPS",
    "role": "Driver Electro Ágil de Ataques Rápidos & Detonadora de Intensificación (Aggravate)",
    "roleCategory": "main_dps",
    "scalingType": "ATK_EM",
    "scalingLabel": "Escalado por ATQ% y Maestría Elemental (Reacciona frecuentemente con Dendro)",
    "bestWeapons": [
      {
        "name": "Reflejo de las Tinieblas",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Daño Crítico y hasta +40% Bono Daño Elemental al golpear con E y Q.",
        "weaponId": "11509",
        "reviewedNote": false
      },
      {
        "name": "Cortador de Jade Primordial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+44.1% Prob. Crítica masiva y ATQ% adicional según Vida.",
        "weaponId": "11505",
        "reviewedNote": false
      },
      {
        "name": "Rugido del León",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+36% Daño continuo contra enemigos afectados por Electro.",
        "weaponId": "11405",
        "reviewedNote": false
      },
      {
        "name": "Espada de Madera",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Maestría Elemental para Intensificación.",
        "weaponId": "11417",
        "reviewedNote": false
      },
      {
        "name": "Espina de Hierro",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Maestría Elemental para Intensificación.",
        "weaponId": "11407",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Furia del Trueno (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+15% Bono Electro, +20% Daño en Intensificación y reduce el cooldown de su habilidad E a casi 0s.",
        "reviewedBonus": false
      },
      {
        "set": "Sueños Áureos (4 piezas)",
        "type": "Alternativa EM",
        "bonus": "+Hasta 230 de Maestría Elemental para daño de reacción.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ% o Maestría Elemental",
      "goblet": "Bono Daño Electro%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ%",
      "3. Maestría Elemental (100 – 180 EM)",
      "4. Recarga de Energía%"
    ],
    "talentPriority": "Definitiva (Q) = Ataque Normal (Cargados) = Habilidad Elemental (E)",
    "benchmarks": {
      "hp": "17,000",
      "atk": "1,900 – 2,200 ATQ",
      "def": "750",
      "em": "120 – 180 EM",
      "er": "115% ER",
      "crit": "75%+ CR / 175%+ CD"
    },
    "metaTeams": [
      {
        "name": "Keqing Aggravate Clásico",
        "comp": "Keqing • Fischl • Nahida • Baizhu",
        "members": [
          "Keqing",
          "Fischl",
          "Nahida",
          "Baizhu"
        ]
      },
      {
        "name": "Keqing Quickbloom",
        "comp": "Keqing • Furina • Nahida • Baizhu",
        "members": [
          "Keqing",
          "Furina",
          "Nahida",
          "Baizhu"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "17,000",
      "atk": "1,900 – 2,200 ATQ",
      "def": "750",
      "em": "120 – 180 EM",
      "er": "115% ER",
      "crit": "75%+ CR / 175%+ CD"
    },
    "baseStats": {
      "hp90": 13103,
      "atk90": 323,
      "def90": 799,
      "ascStat": "Daño Crítico",
      "ascVal": "38.4%"
    },
    "talentsData": {
      "normal": {
        "name": "Esgrima Yunlai (Ataque Cargado Doble)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          76.8,
          85.3,
          93.9,
          102.4,
          110.9,
          119.5,
          128,
          136.5,
          145.1,
          153.6,
          162.8,
          172,
          181.2
        ]
      },
      "skill": {
        "name": "Retorno Estelar E (Corte Translocador)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          168,
          182.9,
          197.9,
          212.8,
          227.7,
          242.7,
          257.6,
          272.5,
          287.5,
          302.4,
          320.5,
          338.7,
          356.8
        ]
      },
      "burst": {
        "name": "Paseo Celestial Q (8 Cortes + Nuke Final)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          189,
          205.8,
          222.6,
          239.4,
          256.2,
          273,
          289.8,
          306.6,
          323.4,
          340.2,
          360.6,
          381,
          401.4
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ% o Maestría Elemental",
      "goblet": "Bono Daño Electro%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% > 3. Maestría Elemental (100 – 180 EM) > 4. Recarga de Energía%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/keqing-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "kinich",
    "name": {
      "es": "Kinich",
      "en": "Kinich"
    },
    "element": "Dendro",
    "rarity": 5,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Kinich.png",
    "tier": "T1 (A+) Main DPS",
    "role": "Hypercarry Dendro en Campo (Enganche de Gancho & Cañonazos de Escamas)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Multiplicadores Masivos de Cañón E (Escamas Noctámbulas)",
    "bestWeapons": [
      {
        "name": "Colmillo del Rey de la Montaña",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Prob. Crítica, genera acumulaciones de daño al causar Quemadura o Crepitar.",
        "weaponId": "12513",
        "reviewedNote": false
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y hasta +50% daño directo en sus cañonazos de escamas.",
        "weaponId": "12409",
        "reviewedNote": false
      },
      {
        "name": "Terragitador",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja de Natlan: +32% Daño de Habilidad Elemental al causar reacciones Pyro.",
        "weaponId": "12431",
        "reviewedNote": false
      },
      {
        "name": "Lápida del Lobo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Enorme bono de ATQ%.",
        "weaponId": "12502",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Códice de Obsidiana (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+40% Prob. Crítica garantizada al gastar puntos de Noctambulismo en su gancho.",
        "reviewedBonus": false
      },
      {
        "set": "Sueños Inacabados (4 piezas)",
        "type": "Alternativa Quemadura",
        "bonus": "+50% Daño permanente si hay enemigos afectados por Quemadura en combate.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Dendro%",
      "circlet": "Daño Crítico% (o Prob. CR)"
    },
    "substatsPriority": [
      "1. Daño Crítico / Prob. Crítica (tope 60% CR con Obsidiana)",
      "2. ATQ%",
      "3. Recarga de Energía% (120% – 130% ER)",
      "4. Maestría Elemental"
    ],
    "talentPriority": "Habilidad Elemental (E - Cañón) >>> Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,200 – 2,500 ATQ",
      "def": "800",
      "em": "60 – 120 EM",
      "er": "120% – 135% ER",
      "crit": "55% CR / 230%+ CD"
    },
    "metaTeams": [
      {
        "name": "Kinich Burning-Burgeon",
        "comp": "Kinich • Mavuika • Emilie • Bennett",
        "members": [
          "Kinich",
          "Mavuika",
          "Emilie",
          "Bennett"
        ]
      },
      {
        "name": "Kinich Vape-Burgeon",
        "comp": "Kinich • Furina • Xiangling • Bennett",
        "members": [
          "Kinich",
          "Furina",
          "Xiangling",
          "Bennett"
        ]
      },
      {
        "name": "Kinich F2P",
        "comp": "Kinich • Xiangling • Bennett • Dehya",
        "members": [
          "Kinich",
          "Xiangling",
          "Bennett",
          "Dehya"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,200 – 2,500 ATQ",
      "def": "800",
      "em": "60 – 120 EM",
      "er": "120% – 135% ER",
      "crit": "55% CR / 230%+ CD"
    },
    "baseStats": {
      "hp90": 12858,
      "atk90": 332,
      "def90": 815,
      "ascStat": "Daño Crítico",
      "ascVal": "38.4%"
    },
    "talentsData": {
      "normal": {
        "name": "Caza Noctámbula",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          84,
          93.3,
          102.7,
          112,
          121.3,
          130.7,
          140,
          149.3,
          158.7,
          168,
          178.1,
          188.2,
          198.2
        ]
      },
      "skill": {
        "name": "Disparo de Escamas E (Cañonazo Nuke)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          680,
          740.4,
          800.9,
          861.3,
          921.8,
          982.2,
          1042.7,
          1103.1,
          1163.6,
          1224,
          1297.4,
          1370.9,
          1444.3
        ]
      },
      "burst": {
        "name": "Homenaje a Ajaw Q (Aliento de Fuego Láser)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          154,
          167.7,
          181.4,
          195.1,
          208.8,
          222.4,
          236.1,
          249.8,
          263.5,
          277.2,
          293.8,
          310.5,
          327.1
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Dendro%",
      "circlet": "Daño Crítico% (o Prob. CR)",
      "substats": "1. Daño Crítico / Prob. Crítica (tope 60% CR con Obsidiana) > 2. ATQ% > 3. Recarga de Energía% (120% – 130% ER) > 4. Maestría Elemental"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/kinich-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "kuki_shinobu",
    "name": {
      "es": "Kuki Shinobu",
      "en": "Kuki Shinobu"
    },
    "element": "Electro",
    "rarity": 4,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Shinobu.png",
    "tier": "T1.5 (A) Sub-DPS",
    "role": "Reina de Sobreflorecimiento (Hyperbloom) & Healer de Aro Continuo",
    "roleCategory": "healer_shielder",
    "scalingType": "EM_HP",
    "scalingLabel": "Escalado 100% Maestría Elemental para Hyperbloom (35k+ por semilla) + HP para curación",
    "bestWeapons": [
      {
        "name": "Espina de Hierro",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja accesible que otorga +165 de Maestría Elemental pura de forma gratuita.",
        "weaponId": "11407",
        "reviewedNote": false
      },
      {
        "name": "Luz Lunar de Xifos",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Maestría Elemental y convierte EM en recarga para todo el equipo.",
        "weaponId": "11418",
        "reviewedNote": false
      },
      {
        "name": "Diluvio Florífero",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+165 de Maestría Elemental y daño extra contra enemigos marcados.",
        "weaponId": "11422",
        "reviewedNote": false
      },
      {
        "name": "Llave de la Coronación",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "La Llave da Vida% descomunal y comparte hasta 150 EM con el equipo.",
        "weaponId": "11511",
        "reviewedNote": false
      },
      {
        "name": "Juramento por la Libertad",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "La Llave da Vida% descomunal y comparte hasta 150 EM con el equipo.",
        "weaponId": "11503",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Flor Olvidada del Paraíso (4 piezas)",
        "type": "BiS Daño Hyperbloom",
        "bonus": "+80% Daño en reacciones de Sobreflorecimiento (máximo daño por semilla).",
        "reviewedBonus": false
      },
      {
        "set": "Sueños Áureos (4 piezas)",
        "type": "Alternativa Eficiente",
        "bonus": "+Hasta 230 de Maestría Elemental total (más fácil de farmear junto a Recuerdos).",
        "reviewedBonus": false
      },
      {
        "set": "2p EM+80 + 2p EM+80",
        "type": "Transición F2P",
        "bonus": "+160 Maestría Elemental permanente.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental"
    },
    "substatsPriority": [
      "1. Maestría Elemental (Meta estricto: 950 – 1,050 EM)",
      "2. Vida% y Vida Plana (para mayor curación pasiva)",
      "3. Recarga de Energía%"
    ],
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "24,000 – 30,000 HP",
      "atk": "1,100",
      "def": "750",
      "em": "950 – 1,050 EM",
      "er": "115% ER",
      "crit": "Ignorar (Hyperbloom no hace crítico salvo Nahida C2)"
    },
    "metaTeams": [
      {
        "name": "Alhaitham Quickbloom",
        "comp": "Alhaitham • Nahida • Xingqiu • Kuki Shinobu",
        "members": [
          "Alhaitham",
          "Nahida",
          "Xingqiu",
          "Kuki Shinobu"
        ]
      },
      {
        "name": "Nahida Hyperbloom F2P",
        "comp": "Nahida • Xingqiu • Kuki Shinobu • Yelan",
        "members": [
          "Nahida",
          "Xingqiu",
          "Kuki Shinobu",
          "Yelan"
        ]
      },
      {
        "name": "Ayato Hyperbloom",
        "comp": "Ayato • Nahida • Kuki Shinobu • Kazuha",
        "members": [
          "Ayato",
          "Nahida",
          "Kuki Shinobu",
          "Kazuha"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "24,000 – 30,000 HP",
      "atk": "1,100",
      "def": "750",
      "em": "950 – 1,050 EM",
      "er": "115% ER",
      "crit": "Ignorar (Hyperbloom no hace crítico salvo Nahida C2)"
    },
    "baseStats": {
      "hp90": 12288,
      "atk90": 212,
      "def90": 751,
      "ascStat": "Vida%",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Espada de Shinobu",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          48.8,
          54.2,
          59.6,
          65.1,
          70.5,
          75.9,
          81.3,
          86.8,
          92.2,
          97.6,
          103.5,
          109.3,
          115.2
        ]
      },
      "skill": {
        "name": "Aro Santificador E: Curación por Pulso",
        "scaleStat": "HP",
        "unit": "% Vida Máx + Bono EM",
        "mvByLevel": [
          3,
          3.3,
          3.5,
          3.8,
          4.1,
          4.3,
          4.6,
          4.9,
          5.1,
          5.4,
          5.7,
          6,
          6.4
        ]
      },
      "burst": {
        "name": "Rito de Exorcismo Q (Daño por Tick <50% HP)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          3.6,
          3.9,
          4.2,
          4.6,
          4.9,
          5.2,
          5.5,
          5.8,
          6.2,
          6.5,
          6.9,
          7.3,
          7.7
        ]
      }
    },
    "statPriority": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental",
      "substats": "1. Maestría Elemental (Meta estricto: 950 – 1,050 EM) > 2. Vida% y Vida Plana (para mayor curación pasiva) > 3. Recarga de Energía%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/shinobu-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Añadido el detonador Electro ausente en Quickbloom."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "layla",
    "name": {
      "es": "Layla",
      "en": "Layla"
    },
    "element": "Cryo",
    "rarity": 4,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Layla.png",
    "tier": "T1.5 (A) Support",
    "role": "Escudo Cryo Casi Impenetrable (Escala 100% Vida) & Disparo de Estrellas",
    "roleCategory": "healer_shielder",
    "scalingType": "HP",
    "scalingLabel": "Escudo escala 100% con Vida Máxima (Segundo escudo más resistente tras Zhongli)",
    "bestWeapons": [
      {
        "name": "Llave de la Coronación",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+86.2% Vida Máxima para un escudo descomunal y comparte EM.",
        "weaponId": "11511",
        "reviewedNote": false
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería para el equipo.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Vado del Río Ceniciento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Recarga de energía y crítico.",
        "weaponId": "11426",
        "reviewedNote": false
      },
      {
        "name": "Espada del Alba",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "Recarga de energía y crítico.",
        "weaponId": "11301",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Tenacidad de la Geoarmada (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+20% ATQ para todo el equipo y +30% Protección de Escudo con sus estrellas fugaces.",
        "reviewedBonus": false
      },
      {
        "set": "2p Vida+20% + 2p Vida+20%",
        "type": "Escudo Puro (45k+ HP)",
        "bonus": "+40% Vida Máxima total.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Vida%",
      "goblet": "Vida%",
      "circlet": "Vida% (o Prob. CR con Favonius)"
    },
    "substatsPriority": [
      "1. Vida% y Vida Plana (Meta: 38,000 – 44,000 HP)",
      "2. Recarga de Energía% (130% - 150% ER)",
      "3. Prob. Crítica (para Favonius)"
    ],
    "talentPriority": "Habilidad Elemental (E - Escudo) >>> Definitiva (Q) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "38,000 – 45,000 HP",
      "atk": "1,100",
      "def": "750",
      "em": "0",
      "er": "135% – 150% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "metaTeams": [
      {
        "name": "Wanderer Escudo Freeze",
        "comp": "Wanderer • Faruzan • Layla • Xingqiu",
        "members": [
          "Wanderer",
          "Faruzan",
          "Layla",
          "Xingqiu"
        ]
      },
      {
        "name": "Hu Tao Melt Escudo",
        "comp": "Hu Tao • Xingqiu • Layla • Yelan",
        "members": [
          "Hu Tao",
          "Xingqiu",
          "Layla",
          "Yelan"
        ]
      },
      {
        "name": "Ganyu Melt Escudo",
        "comp": "Ganyu • Xiangling • Bennett • Layla",
        "members": [
          "Ganyu",
          "Xiangling",
          "Bennett",
          "Layla"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "38,000 – 45,000 HP",
      "atk": "1,100",
      "def": "750",
      "em": "0",
      "er": "135% – 150% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "baseStats": {
      "hp90": 11092,
      "atk90": 216,
      "def90": 655,
      "ascStat": "Vida%",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Espada de la Luz",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          51.2,
          56.9,
          62.6,
          68.3,
          74,
          79.6,
          85.3,
          91,
          96.7,
          102.4,
          108.5,
          114.7,
          120.8
        ]
      },
      "skill": {
        "name": "Noche de la Floración E: Absorción de Escudo",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          10.8,
          11.8,
          12.7,
          13.7,
          14.6,
          15.6,
          16.6,
          17.5,
          18.5,
          19.4,
          20.6,
          21.7,
          22.9
        ]
      },
      "burst": {
        "name": "Sueño del Firmamento Q (Daño por Rayo Estelar)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          4.6,
          5,
          5.4,
          5.8,
          6.2,
          6.6,
          7.1,
          7.5,
          7.9,
          8.3,
          8.8,
          9.3,
          9.8
        ]
      }
    },
    "statPriority": {
      "sands": "Vida%",
      "goblet": "Vida%",
      "circlet": "Vida% (o Prob. CR con Favonius)",
      "substats": "1. Vida% y Vida Plana (Meta: 38,000 – 44,000 HP) > 2. Recarga de Energía% (130% - 150% ER) > 3. Prob. Crítica (para Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/layla-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "mavuika",
    "name": {
      "es": "Mavuika",
      "en": "Mavuika"
    },
    "element": "Pyro",
    "rarity": 5,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Mavuika.png",
    "tier": "T0 (SS) Main DPS",
    "role": "Arconte Pyro • Hypercarry Melt/Vaporize & Sub-DPS Off-Field (Sin Energía)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Usa Espíritu de Lucha (sin ER); escala con ATQ, Crítico y ME en Derretido",
    "bestWeapons": [
      {
        "name": "Mil Soles Abrasadores",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "741 ATQ base, 11% Prob. Crítica; +49% Daño Crítico y +35% ATQ en Bendición Noctámbula.",
        "weaponId": "12514",
        "reviewedNote": true
      },
      {
        "name": "Emblema del Mar de Juncos",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "33.1% Prob. Crítica y +40% ATQ sin depender de escudo.",
        "weaponId": "12511",
        "reviewedNote": true
      },
      {
        "name": "Llave de la Trascendencia",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base, 44.1% Daño Crítico y +28% ATQ pasivo.",
        "weaponId": "12516",
        "reviewedNote": true
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Mejor 4★ Pase",
        "note": "27.6% Prob. Crítica y hasta +30% Daño total.",
        "weaponId": "12409",
        "reviewedNote": true
      },
      {
        "name": "Sombra de la Marea",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "41.3% ATQ% y +24% ATQ tras recibir curación.",
        "weaponId": "12425",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Obsidian Codex (4 piezas)",
        "type": "BiS On-Field DPS",
        "bonus": "+15% Daño en Noctámbulo (2p) y +40% Prob. Crítica (4p) al consumir puntos.",
        "reviewedBonus": true
      },
      {
        "set": "Scroll of the Hero of Cinder City (4 piezas)",
        "type": "BiS Sub-DPS / Soporte",
        "bonus": "Otorga +40% Bono Elemental al equipo tras activar reacción en Noctámbulo.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ% (o ME en Derretido con arma de ATQ)",
      "goblet": "Bono Daño Pyro",
      "circlet": "Daño Crítico ≥ Prob. Crítica"
    },
    "substatsPriority": [
      "Daño Crítico (200%+) > Prob. Crítica (40–50% base) > ATQ% > Maestría (150–250). Sin ER."
    ],
    "talentPriority": "On-Field: Definitiva (Q) > Habilidad (E) | Off-Field: Habilidad (E) ≥ Q. Normales sin subir.",
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,000 – 2,500 ATQ",
      "def": "800",
      "em": "150 – 250 ME",
      "er": "0% (No necesita)",
      "crit": "40–50% base (+40% set) / 200%+ CD"
    },
    "metaTeams": [
      {
        "name": "Derretido Premium",
        "members": [
          "Mavuika",
          "Bennett",
          "Iansan",
          "Citlali"
        ],
        "comp": "Mavuika • Bennett • Iansan • Citlali",
        "note": "Techo de daño actual con Iansan C6 y Citlali."
      },
      {
        "name": "Vaporizado con Mualani (Sub-DPS)",
        "members": [
          "Mualani",
          "Mavuika",
          "Xilonen",
          "Candace"
        ],
        "comp": "Mualani • Mavuika • Xilonen • Candace",
        "note": "Mavuika aplica Pyro y aporta Pergamino para Mualani."
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,000 – 2,500 ATQ",
      "def": "800",
      "em": "150 – 250 ME",
      "er": "0% (No necesita)",
      "crit": "40–50% base (+40% set) / 200%+ CD"
    },
    "baseStats": {
      "hp90": 12552,
      "atk90": 359,
      "def90": 792,
      "ascStat": "Daño Crítico",
      "ascVal": "38.4%"
    },
    "talentsData": {
      "normal": {
        "name": "Llama del Dragón",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          82.4,
          91.6,
          100.7,
          109.9,
          119,
          128.2,
          137.3,
          146.5,
          155.6,
          164.8,
          174.7,
          184.6,
          194.5
        ]
      },
      "skill": {
        "name": "Anillo de Llamas E",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          92,
          102.2,
          112.4,
          122.7,
          132.9,
          143.1,
          153.3,
          163.6,
          173.8,
          184,
          195,
          206.1,
          217.1
        ]
      },
      "burst": {
        "name": "Nuke Inicial de Definitiva Q (200 Espíritu)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          688,
          764.5,
          841,
          917.5,
          994,
          1070.6,
          1147.1,
          1223.6,
          1300.1,
          1376.6,
          1459.2,
          1541.8,
          1624.4
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ% (o ME en Derretido con arma de ATQ)",
      "goblet": "Bono Daño Pyro",
      "circlet": "Daño Crítico ≥ Prob. Crítica",
      "substats": "Daño Crítico (200%+) > Prob. Crítica (40–50% base) > ATQ% > Maestría (150–250). Sin ER."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/461999",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "mona",
    "name": {
      "es": "Mona",
      "en": "Mona"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Mona.png",
    "tier": "T0.5 (S) Support",
    "role": "Buffer Omen Extendido & Driver Hydro (Bufo del Aquelarre / Hexerei)",
    "roleCategory": "support",
    "scalingType": "ATK_ER",
    "scalingLabel": "Extiende la duración del Presagio (Omen) al activar Hexerei y gana Bono Hydro según su ER%.",
    "bestWeapons": [
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "BiS Soporte (3★)",
        "note": "+48% ATQ para el atacante principal (Venti Carry, Klee o Arlecchino) al cambiar desde Mona.",
        "weaponId": "11316",
        "reviewedNote": true
      },
      {
        "name": "Códice de Favonius",
        "rarity": 4,
        "type": "Mejor 4★ Energía",
        "note": "Asegura recarga fluida para lanzar su Definitiva en cada rotación y genera partículas al equipo.",
        "weaponId": "14401",
        "reviewedNote": true
      },
      {
        "name": "Prototipo Ámbar",
        "rarity": 4,
        "type": "Alternativa Healer (Forja)",
        "note": "Aporta curación grupal y energía plana en equipos sin healer dedicado.",
        "weaponId": "14406",
        "reviewedNote": true
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Opción Driver / Nuke",
        "note": "+55.1% Daño Crítico y bufos enormes cuando actúa como Driver Hydro en campo.",
        "weaponId": "14402",
        "reviewedNote": true
      },
      {
        "name": "Oración Perdida a los Vientos Sagrados",
        "rarity": 5,
        "type": "Opción Driver 5★",
        "note": "33.1% Prob. Crítica y +Bono Elemental en composiciones donde Mona permanece en campo.",
        "weaponId": "14502",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Noblesse Oblige (4 piezas)",
        "type": "BiS Soporte",
        "bonus": "+20% ATQ para todo el equipo al activar su Presagio extendido (Q).",
        "reviewedBonus": true
      },
      {
        "set": "Emblem of Severed Fate (4 piezas)",
        "type": "Alternativa ER / Sub-DPS",
        "bonus": "+20% Recarga y convierte su ER% alto en daño de burbuja.",
        "reviewedBonus": true
      },
      {
        "set": "A Day Carved from Rising Winds (4 piezas)",
        "type": "Opción Driver Hexerei",
        "bonus": "+43% ATQ y +20% Prob. Crítica tras Tareas de la Bruja si juega como Driver en equipos de Aquelarre.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía%",
      "goblet": "Bono Daño Hydro% o ATQ%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (190% - 230% ER según equipo)",
      "2. Prob. Crítica (para Favonius / Driver)",
      "3. Daño Crítico",
      "4. ATQ%"
    ],
    "talentPriority": "Definitiva (Q) >>> Habilidad Elemental (E) >>> Ataques Normales (Subir solo como Driver)",
    "benchmarks": {
      "hp": "17,000",
      "atk": "1,400 – 1,700 ATQ",
      "def": "650",
      "em": "50 – 120 EM",
      "er": "200% – 230% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Aquelarre Anemo Carry",
        "comp": "Venti • Durin • Albedo • Mona",
        "members": [
          "Venti",
          "Durin",
          "Albedo",
          "Mona"
        ],
        "note": "El bufo del Aquelarre extiende el Presagio de Mona para potenciar toda la ventana de daño de Venti y Durin."
      },
      {
        "name": "Klee Aquelarre Vaporizado",
        "comp": "Klee • Durin • Mona • Sucrose",
        "members": [
          "Klee",
          "Durin",
          "Mona",
          "Sucrose"
        ],
        "note": "Aplica Hydro y extiende Omen + Cazadores de Dragones para las explosiones Vaporizadas de Klee."
      },
      {
        "name": "Arlecchino Hexerei",
        "comp": "Arlecchino • Fischl • Sucrose • Mona",
        "members": [
          "Arlecchino",
          "Fischl",
          "Sucrose",
          "Mona"
        ],
        "note": "Equipo Sobrevaporizado Hexerei con gran techo de daño por rotación corta."
      }
    ],
    "recommendedPanel": {
      "hp": "17,000",
      "atk": "1,400 – 1,700 ATQ",
      "def": "650",
      "em": "50 – 120 EM",
      "er": "200% – 230% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "baseStats": {
      "hp90": 10409,
      "atk90": 287,
      "def90": 653,
      "ascStat": "Recarga Energía",
      "ascVal": "32.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Ondas del Destino",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          37.6,
          41.8,
          46,
          50.1,
          54.3,
          58.5,
          62.7,
          66.8,
          71,
          75.2,
          79.7,
          84.2,
          88.7
        ]
      },
      "skill": {
        "name": "Espejo del Destino (E)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          32,
          35.6,
          39.1,
          42.7,
          46.2,
          49.8,
          53.3,
          56.9,
          60.4,
          64,
          67.8,
          71.7,
          75.5
        ]
      },
      "burst": {
        "name": "Órbita del Destino: Daño de Explosión Burbuja Q",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          442,
          481.3,
          520.7,
          560,
          599.3,
          638.7,
          678,
          717.3,
          756.7,
          796,
          843.8,
          891.5,
          939.3
        ]
      }
    },
    "statPriority": {
      "sands": "Recarga de Energía%",
      "goblet": "Bono Daño Hydro% o ATQ%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Recarga de Energía% (200% - 240% ER) > 2. Prob. Crítica (para activar Favonius) > 3. Daño Crítico > 4. ATQ%"
    },
    "review": {
      "date": "2026-12-07",
      "targetVersion": "7.2",
      "status": "verified",
      "sourceUrl": "https://keqingmains.com/q/mona-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://www.prydwen.gg/genshin-impact/characters/mona",
        "spirifly_builds MCP"
      ],
      "sourceConsulted": true,
      "changes": [
        "Actualizada a T0.5 (S) por extensión de Omen con Aquelarre, opción Driver Hexerei con Rising Winds y equipos 7.2."
      ],
      "pending": [],
      "hideUnverifiedBenchmarks": false,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-12-07"
    }
  },
  {
    "id": "mualani",
    "name": {
      "es": "Mualani",
      "en": "Mualani"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Mualani.png",
    "tier": "T1 (A+) Main DPS",
    "role": "Hypercarry DPS en Campo (Mordiscos Vaporizados Masivos)",
    "roleCategory": "main_dps",
    "scalingType": "HP_EM",
    "scalingLabel": "Escalado por Vida Máxima (HP%) + Maestría Elemental (EM en Vape)",
    "bestWeapons": [
      {
        "name": "Hora de Surfear",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Daño Crítico, +Vida Máx y +48% daño en Ataques Normales de Noctambulismo.",
        "weaponId": "14516",
        "reviewedNote": false
      },
      {
        "name": "Laúd de la Luz Celestial",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja de Natlan: escala daño de Ataques Normales según Vida Máxima.",
        "weaponId": "14432",
        "reviewedNote": false
      },
      {
        "name": "Jade Sacrificial",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Excelente stat-stick de Prob. Crítica y gran aumento de Vida Máxima.",
        "weaponId": "14424",
        "reviewedNote": false
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Enorme Daño Crítico y buff masivo con canción de EM o Daño Elemental.",
        "weaponId": "14402",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Códice de Obsidiana (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+40% Prob. Crítica permanente al consumir puntos de Noctambulismo.",
        "reviewedBonus": false
      },
      {
        "set": "Sueños Áureos (4 piezas)",
        "type": "Alternativa Vape",
        "bonus": "+Maestría Elemental masiva para aumentar los multiplicadores de Vaporizado.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Vida% o Maestría Elemental",
      "goblet": "Bono Daño Hydro%",
      "circlet": "Daño Crítico% (o Vida% si ya supera 50% CR)"
    },
    "substatsPriority": [
      "1. Daño Crítico (con Códice de Obsidiana)",
      "2. Vida% (hasta 35,000+ HP)",
      "3. Maestría Elemental (150 – 250 EM)",
      "4. Prob. Crítica (tope 60%)"
    ],
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "35,000 – 42,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "180 – 260 EM",
      "er": "100% – 115% ER",
      "crit": "50% CR / 240%+ CD"
    },
    "metaTeams": [
      {
        "name": "Mualani Vape con Mavuika",
        "comp": "Mualani • Mavuika • Xilonen • Sucrose",
        "members": [
          "Mualani",
          "Mavuika",
          "Xilonen",
          "Sucrose"
        ]
      },
      {
        "name": "Mualani Burn-Vape",
        "comp": "Mualani • Xiangling • Emilie • Zhongli",
        "members": [
          "Mualani",
          "Xiangling",
          "Emilie",
          "Zhongli"
        ]
      },
      {
        "name": "Mualani F2P",
        "comp": "Mualani • Xiangling • Lynette • Dehya",
        "members": [
          "Mualani",
          "Xiangling",
          "Lynette",
          "Dehya"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "35,000 – 42,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "180 – 260 EM",
      "er": "100% – 115% ER",
      "crit": "50% CR / 240%+ CD"
    },
    "baseStats": {
      "hp90": 15185,
      "atk90": 194,
      "def90": 580,
      "ascStat": "Prob. Crítica",
      "ascVal": "19.2%"
    },
    "talentsData": {
      "normal": {
        "name": "Enfriamiento (Ataque Normal)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          42.1,
          46.8,
          51.5,
          56.1,
          60.8,
          65.5,
          70.2,
          74.8,
          79.5,
          84.2,
          89.3,
          94.3,
          99.4
        ]
      },
      "skill": {
        "name": "Surfeando las Olas: Mordisco de Tiburón E (3 Cargas)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          15.4,
          17.1,
          18.8,
          20.5,
          22.2,
          24,
          25.7,
          27.4,
          29.1,
          30.8,
          32.6,
          34.5,
          36.3
        ]
      },
      "burst": {
        "name": "Misil Devoratiburones (Golpe Nuke Q)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          42.6,
          47.3,
          52.1,
          56.8,
          61.5,
          66.3,
          71,
          75.7,
          80.5,
          85.2,
          90.3,
          95.4,
          100.5
        ]
      }
    },
    "statPriority": {
      "sands": "Vida% o Maestría Elemental",
      "goblet": "Bono Daño Hydro%",
      "circlet": "Daño Crítico% (o Vida% si ya supera 50% CR)",
      "substats": "1. Daño Crítico (con Códice de Obsidiana) > 2. Vida% (hasta 35,000+ HP) > 3. Maestría Elemental (150 – 250 EM) > 4. Prob. Crítica (tope 60%)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/mualani-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "nahida",
    "name": {
      "es": "Nahida",
      "en": "Nahida"
    },
    "element": "Dendro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Nahida.png",
    "tier": "T1 (A+) Sub-DPS",
    "role": "Aplicadora Dendro Suprema, Sub-DPS Off-Field (Tri-Karma) & Buffer (+250 EM)",
    "roleCategory": "sub_dps",
    "scalingType": "EM_ATK",
    "scalingLabel": "Escalado Principal por Maestría Elemental (Tope Pasivas A1 y A4 en 1,000 EM) + ATQ%",
    "bestWeapons": [
      {
        "name": "Sueños de las Mil Noches",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+265 Maestría Elemental, +Daño Elemental y +40 EM adicional para todo el equipo.",
        "weaponId": "14511",
        "reviewedNote": false
      },
      {
        "name": "Memorias de Sacrificios",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+221 Maestría Elemental pura para llegar fácilmente a 1,000 EM.",
        "weaponId": "14403",
        "reviewedNote": false
      },
      {
        "name": "Guía Mágica",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+187 Maestría Elemental y +24% daño contra enemigos afectados por Hydro o Electro.",
        "weaponId": "11315",
        "reviewedNote": false
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Vagabundo comparte ATQ según su EM; Sinfonía otorga Daño Crítico alto.",
        "weaponId": "14402",
        "reviewedNote": false
      },
      {
        "name": "Ojo del Juramento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Aporta ATQ% y +48% de Recarga de Energía tras usar su Habilidad Elemental.",
        "weaponId": "14415",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Recuerdos del Bosque / Deepwood Memories (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "-30% Resistencia Dendro a los enemigos marcados con la habilidad E (crucial para todo equipo Dendro).",
        "reviewedBonus": false
      },
      {
        "set": "Sueños Áureos (4 piezas)",
        "type": "Alternativa Sub-DPS",
        "bonus": "Solo si otro compañero del equipo (ej. Zhongli, Kuki o Baizhu) ya lleva Recuerdos del Bosque.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental o Bono Daño Dendro%",
      "circlet": "Maestría Elemental o Prob. Crítica%"
    },
    "substatsPriority": [
      "1. Maestría Elemental (Meta: 800 – 1,000 EM)",
      "2. Prob. Crítica / Daño Crítico (A4 otorga hasta +24% CR y +80% Daño en Tri-Karma)",
      "3. Recarga de Energía% (120% – 135%)",
      "4. ATQ%"
    ],
    "talentPriority": "Habilidad Elemental (E - Tri-Karma) >>> Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "16,000",
      "atk": "1,200",
      "def": "700",
      "em": "850 – 1,000 EM",
      "er": "125% – 135% ER",
      "crit": "50%+ CR / 130%+ CD"
    },
    "metaTeams": [
      {
        "name": "Alhaitham Quickbloom",
        "comp": "Alhaitham • Nahida • Xingqiu • Kuki Shinobu",
        "members": [
          "Alhaitham",
          "Nahida",
          "Xingqiu",
          "Kuki Shinobu"
        ]
      },
      {
        "name": "Nilou Bountiful Bloom",
        "comp": "Nilou • Nahida • Kokomi • Baizhu",
        "members": [
          "Nilou",
          "Nahida",
          "Kokomi",
          "Baizhu"
        ]
      },
      {
        "name": "Cyno / Clorinde Quickbloom",
        "comp": "Cyno • Clorinde • Nahida • Furina",
        "members": [
          "Cyno",
          "Clorinde",
          "Nahida",
          "Furina"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "16,000",
      "atk": "1,200",
      "def": "700",
      "em": "850 – 1,000 EM",
      "er": "125% – 135% ER",
      "crit": "50%+ CR / 130%+ CD"
    },
    "baseStats": {
      "hp90": 10349,
      "atk90": 299,
      "def90": 630,
      "ascStat": "Maestría Elemental",
      "ascVal": "115.2"
    },
    "talentsData": {
      "normal": {
        "name": "Forma Akádika",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          40,
          44.4,
          48.9,
          53.3,
          57.8,
          62.2,
          66.7,
          71.1,
          75.6,
          80,
          84.8,
          89.6,
          94.4
        ]
      },
      "skill": {
        "name": "Esquemas Universales: Purificación Tri-Karma E",
        "scaleStat": "EM",
        "unit": "% ATQ + % EM",
        "mvByLevel": [
          185,
          205.6,
          226.1,
          246.7,
          267.2,
          287.8,
          308.3,
          328.9,
          349.4,
          370,
          392.2,
          414.4,
          436.6
        ]
      },
      "burst": {
        "name": "Corazón Ilusorio Q (Bono de Daño de Tri-Karma)",
        "scaleStat": "EM",
        "unit": "% Bono Daño",
        "mvByLevel": [
          20,
          22.2,
          24.4,
          26.7,
          28.9,
          31.1,
          33.3,
          35.6,
          37.8,
          40,
          42.4,
          44.8,
          47.2
        ]
      }
    },
    "statPriority": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental o Bono Daño Dendro%",
      "circlet": "Maestría Elemental o Prob. Crítica%",
      "substats": "1. Maestría Elemental (Meta: 800 – 1,000 EM) > 2. Prob. Crítica / Daño Crítico (A4 otorga hasta +24% CR y +80% Daño en Tri-Karma) > 3. Recarga de Energía% (120% – 135%) > 4. ATQ%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/nahida-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Añadido el detonador Electro ausente en Quickbloom."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "navia",
    "name": {
      "es": "Navia",
      "en": "Navia"
    },
    "element": "Geo",
    "rarity": 5,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Navia.png",
    "tier": "T2 (B) Main DPS",
    "role": "Hypercarry Geo de Disparos de Escopeta Paragüas (Cristalización)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% & Multiplicador de Balas de Fragmentación (Shrapnel)",
    "bestWeapons": [
      {
        "name": "Sentenciadora",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Prob. Crítica, +20% ATQ y hasta +36% daño en Habilidad Elemental con Cristalización.",
        "weaponId": "12512",
        "reviewedNote": false
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y hasta +50% daño directo en sus disparos de escopeta.",
        "weaponId": "12409",
        "reviewedNote": false
      },
      {
        "name": "Lápida del Lobo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks descomunales de ATQ% o Daño Crítico.",
        "weaponId": "12502",
        "reviewedNote": false
      },
      {
        "name": "Espadón Cornirrojo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+88.2% Daño Crítico puro para maximizar explosiones de Fragmentos.",
        "weaponId": "12510",
        "reviewedNote": false
      },
      {
        "name": "Superespada Mágica Suprema",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Arma de evento con recarga y hasta +48% ATQ% pasivo.",
        "weaponId": "12426",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Murmullo del Bosque Reverberante (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+18% ATQ y hasta +50% Bono Daño Geo continuo con escudos de Cristalización.",
        "reviewedBonus": false
      },
      {
        "set": "Cazador Fantasmal (4 piezas)",
        "type": "BiS con Furina",
        "bonus": "+36% Prob. Crítica si se juega junto a Furina.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Geo%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ%",
      "3. Recarga de Energía% (120% – 135% ER)",
      "4. DEF%"
    ],
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) = Ataques Normales",
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,200 – 2,600 ATQ",
      "def": "800",
      "em": "0",
      "er": "125% – 135% ER",
      "crit": "75%+ CR / 170%+ CD"
    },
    "metaTeams": [
      {
        "name": "Navia doble Pyro",
        "members": [
          "Navia",
          "Zhongli",
          "Xiangling",
          "Bennett"
        ],
        "comp": "Navia • Zhongli • Xiangling • Bennett"
      },
      {
        "name": "Navia-Furina Core",
        "comp": "Navia • Furina • Xilonen • Bennett",
        "members": [
          "Navia",
          "Furina",
          "Xilonen",
          "Bennett"
        ]
      },
      {
        "name": "Navia Plunge",
        "comp": "Navia • Xianyun • Furina • Chiori",
        "members": [
          "Navia",
          "Xianyun",
          "Furina",
          "Chiori"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,200 – 2,600 ATQ",
      "def": "800",
      "em": "0",
      "er": "125% – 135% ER",
      "crit": "75%+ CR / 170%+ CD"
    },
    "baseStats": {
      "hp90": 12648,
      "atk90": 352,
      "def90": 793,
      "ascStat": "Daño Crítico",
      "ascVal": "38.4%"
    },
    "talentsData": {
      "normal": {
        "name": "Rechazo Blunt",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          93.5,
          103.9,
          114.3,
          124.7,
          135.1,
          145.4,
          155.8,
          166.2,
          176.6,
          187,
          198.2,
          209.4,
          220.7
        ]
      },
      "skill": {
        "name": "Disparo Rosácea E (11 Balas de Fragmentación)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          398,
          432.7,
          467.3,
          502,
          536.7,
          571.3,
          606,
          640.7,
          675.3,
          710,
          752.6,
          795.2,
          837.8
        ]
      },
      "burst": {
        "name": "Salva de Cañonazos Q (Por Bombardeo)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          75,
          83.3,
          91.7,
          100,
          108.3,
          116.7,
          125,
          133.3,
          141.7,
          150,
          159,
          168,
          177
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Geo%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% > 3. Recarga de Energía% (120% – 135% ER) > 4. DEF%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/navia-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Doble Pyro ahora incluye dos personajes Pyro."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "neuvillette",
    "name": {
      "es": "Neuvillette",
      "en": "Neuvillette"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Neuvillette.png",
    "tier": "T1.5 (A) Main DPS",
    "role": "Main DPS / Conductor Hydro de Ataque Cargado (Tier A en 7.2)",
    "roleCategory": "main_dps",
    "scalingType": "HP",
    "scalingLabel": "Escala puramente con Vida% y Crítico; en 7.2 cede el Tier SS y actúa también como driver en Cargado Lunar",
    "bestWeapons": [
      {
        "name": "Escrituras del Fluir Sempiterno",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "542 ATQ base, 88.2% Daño Crítico; +16% Vida, hasta +42% Daño Cargado y regenera 8 de Energía.",
        "weaponId": "14514",
        "reviewedNote": true
      },
      {
        "name": "Jade Sacrificial",
        "rarity": 4,
        "type": "Mejor 4★ PB",
        "note": "454 ATQ base, 36.8% Prob. Crítica; +32% Vida R1 (+64% R5) al entrar tras 5s off-field.",
        "weaponId": "14424",
        "reviewedNote": true
      },
      {
        "name": "Hora de Surfear",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "542 ATQ base, 88.2% Daño Crítico; +20% Vida útil incluso como stat-stick.",
        "weaponId": "14516",
        "reviewedNote": true
      },
      {
        "name": "Oración Perdida a los Vientos Sagrados",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "608 ATQ base, 33.1% Prob. Crítica; aporta Bono Elemental al mantenerse en campo.",
        "weaponId": "14502",
        "reviewedNote": true
      },
      {
        "name": "Prototipo Ámbar",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "510 ATQ base, 41.3% Vida%; regenera 12–18 de Energía y cura al equipo con su Q.",
        "weaponId": "14406",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Marechaussee Hunter (4 piezas)",
        "type": "BiS Absoluto",
        "bonus": "+15% Daño Cargado y +36% Prob. Crítica gratis con su drenaje y curación de HP.",
        "reviewedBonus": true
      },
      {
        "set": "Heart of Depth (4 piezas)",
        "type": "Alternativa Clásica",
        "bonus": "+15% Bono Hydro y +30% Daño Normal/Cargado tras Habilidad Elemental.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Vida%",
      "goblet": "Bono Daño Hydro / Vida% (con Furina)",
      "circlet": "Daño Crítico / Prob. Crítica (máx 64% base)"
    },
    "substatsPriority": [
      "Recarga de Energía (hasta meta) > Daño Crítico = Prob. Crítica (64% máx c/ Cazador) ≥ Vida%."
    ],
    "talentPriority": "Ataques Normales (Cargado) >>> Habilidad Elemental (E) >= Definitiva (Q)",
    "benchmarks": {
      "hp": "35,000 – 42,000+ HP",
      "atk": "1,100",
      "def": "750",
      "em": "0 – 80 ME (Lunar)",
      "er": "100%–115% (2 Hydro) / 130%–140% (Solo)",
      "crit": "55%–64% CR base (100% c/ Cazador) / 180%–240%+ CD"
    },
    "metaTeams": [
      {
        "name": "Freeze Hipercarry 7.2",
        "members": [
          "Neuvillette",
          "Escoffier",
          "Furina",
          "Vodyanitsa"
        ],
        "comp": "Neuvillette • Escoffier • Furina • Vodyanitsa",
        "note": "Renueva su techo en Freeze con Vodyanitsa y Escoffier aportando -RES y Fanfarria."
      },
      {
        "name": "Cargado Lunar Driver 7.2",
        "members": [
          "Neuvillette",
          "Columbina",
          "Ineffa",
          "Sucrose"
        ],
        "comp": "Neuvillette • Columbina • Ineffa • Sucrose",
        "note": "Actúa como conductor Hydro on-field habilitando el núcleo Lunar de Columbina e Ineffa."
      }
    ],
    "recommendedPanel": {
      "hp": "35,000 – 42,000+ HP",
      "atk": "1,100",
      "def": "750",
      "em": "0 – 80 ME (Lunar)",
      "er": "100%–115% (2 Hydro) / 130%–140% (Solo)",
      "crit": "55%–64% CR base (100% c/ Cazador) / 180%–240%+ CD"
    },
    "baseStats": {
      "hp90": 14695,
      "atk90": 208,
      "def90": 576,
      "ascStat": "Daño Crítico",
      "ascVal": "38.4%"
    },
    "talentsData": {
      "normal": {
        "name": "Sentencia Firme (Rayo Cargado por Tick)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          7.3,
          8.1,
          8.9,
          9.7,
          10.5,
          11.3,
          12.1,
          12.9,
          13.7,
          14.5,
          15.4,
          16.2,
          17.1
        ]
      },
      "skill": {
        "name": "Lágrimas de la Catarsis (Golpe E)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          12.9,
          14,
          15.1,
          16.3,
          17.4,
          18.6,
          19.7,
          20.9,
          22,
          23.1,
          24.5,
          25.9,
          27.3
        ]
      },
      "burst": {
        "name": "Retorno a la Marea (Golpe Primario Q)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          22.3,
          24.2,
          26.2,
          28.2,
          30.2,
          32.2,
          34.1,
          36.1,
          38.1,
          40.1,
          42.5,
          44.9,
          47.3
        ]
      }
    },
    "statPriority": {
      "sands": "Vida%",
      "goblet": "Bono Daño Hydro / Vida% (con Furina)",
      "circlet": "Daño Crítico / Prob. Crítica (máx 64% base)",
      "substats": "Recarga de Energía (hasta meta) > Daño Crítico = Prob. Crítica (64% máx c/ Cazador) ≥ Vida%."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/neuvillette-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/Neuvillette-Best-Builds",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "nilou",
    "name": {
      "es": "Nilou",
      "en": "Nilou"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Nilou.png",
    "tier": "T1.5 (A) Sub-DPS",
    "role": "Reina del Florecimiento Abundante (Bountiful Cores)",
    "roleCategory": "sub_dps",
    "scalingType": "HP",
    "scalingLabel": "Escalado Puro por Vida Máxima (Tope Pasiva A4 en 74,444 HP)",
    "bestWeapons": [
      {
        "name": "Llave de la Coronación",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+86.2% Vida Máxima y convierte Vida en Maestría Elemental masiva para el equipo.",
        "weaponId": "11511",
        "reviewedNote": false
      },
      {
        "name": "Espada de Madera",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Aportan recarga y Maestría Elemental.",
        "weaponId": "11417",
        "reviewedNote": false
      },
      {
        "name": "Luz Lunar de Xifos",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Aportan recarga y Maestría Elemental.",
        "weaponId": "11418",
        "reviewedNote": false
      },
      {
        "name": "Vado del Río Ceniciento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Espina de Hierro da EM pura; Vado da recarga.",
        "weaponId": "11426",
        "reviewedNote": false
      },
      {
        "name": "Espina de Hierro",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Espina de Hierro da EM pura; Vado da recarga.",
        "weaponId": "11407",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "2p Vida+20% (Tenacidad) + 2p Vida+20% (Vourukasha)",
        "type": "BiS Óptimo",
        "bonus": "+40% Vida Máxima total para maximizar daño de núcleos de Florecimiento.",
        "reviewedBonus": false
      },
      {
        "set": "Flor Olvidada del Paraíso (4 piezas)",
        "type": "Alternativa EM",
        "bonus": "Solo si Nilou detona la mayoría de los núcleos (poco habitual).",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Vida%",
      "goblet": "Vida%",
      "circlet": "Vida%"
    },
    "substatsPriority": [
      "1. Vida% y Vida Plana (Meta: acercarse lo más posible a 74,444 HP)",
      "2. Maestría Elemental",
      "3. Recarga de Energía%"
    ],
    "talentPriority": "Habilidad Elemental (E) = Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "65,000 – 74,400 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "200 – 400 EM",
      "er": "130% – 150% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "metaTeams": [
      {
        "name": "Nilou Superbloom Premium",
        "comp": "Nilou • Nahida • Kokomi • Baizhu",
        "members": [
          "Nilou",
          "Nahida",
          "Kokomi",
          "Baizhu"
        ]
      },
      {
        "name": "Nilou Bloom F2P",
        "comp": "Nilou • Viajero Dendro • Collei • Bárbara",
        "members": [
          "Nilou",
          "Viajero Dendro",
          "Collei",
          "Bárbara"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "65,000 – 74,400 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "200 – 400 EM",
      "er": "130% – 150% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "baseStats": {
      "hp90": 15185,
      "atk90": 230,
      "def90": 729,
      "ascStat": "Vida%",
      "ascVal": "28.8%"
    },
    "talentsData": {
      "normal": {
        "name": "Danza de la Luna Creciente",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          50.3,
          55.9,
          61.5,
          67.1,
          72.7,
          78.2,
          83.8,
          89.4,
          95,
          100.6,
          106.6,
          112.7,
          118.7
        ]
      },
      "skill": {
        "name": "Danza de los Siete Reinos: Paso Giratorio E",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          5.5,
          6,
          6.5,
          7,
          7.5,
          7.9,
          8.4,
          8.9,
          9.4,
          9.9,
          10.5,
          11.1,
          11.7
        ]
      },
      "burst": {
        "name": "Danza de Abzendegi: Lirio Lejano Q",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          24.7,
          26.9,
          29.1,
          31.3,
          33.5,
          35.7,
          37.9,
          40.1,
          42.3,
          44.5,
          47.2,
          49.8,
          52.5
        ]
      }
    },
    "statPriority": {
      "sands": "Vida%",
      "goblet": "Vida%",
      "circlet": "Vida%",
      "substats": "1. Vida% y Vida Plana (Meta: acercarse lo más posible a 74,444 HP) > 2. Maestría Elemental > 3. Recarga de Energía%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/nilou-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "noelle",
    "name": {
      "es": "Noelle",
      "en": "Noelle"
    },
    "element": "Geo",
    "rarity": 4,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Noel.png",
    "tier": "T3 (C) Main DPS",
    "role": "Carry Geo de Barrido Masivo, Healer de Equipo & Escudo en C6",
    "roleCategory": "main_dps",
    "scalingType": "DEF",
    "scalingLabel": "Definitiva en C6 convierte más del 130% de su DEF en ATQ gigante",
    "bestWeapons": [
      {
        "name": "Espadón Cornirrojo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+88.2% Daño Crítico, +DEF% y aumento de daño plano en sus barridos normales.",
        "weaponId": "12510",
        "reviewedNote": false
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y hasta +50% daño directo continuo.",
        "weaponId": "12409",
        "reviewedNote": false
      },
      {
        "name": "Sombra Blanca",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Aporte masivo de hasta +99.7% DEF total de forma gratuita.",
        "weaponId": "12407",
        "reviewedNote": false
      },
      {
        "name": "Gran Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Si el equipo no tiene baterías Geo externas.",
        "weaponId": "12401",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Cazador Fantasmal (4 piezas)",
        "type": "BiS con Furina",
        "bonus": "+36% Prob. Crítica permanente al jugarla como Healer/Driver junto a Furina.",
        "reviewedBonus": false
      },
      {
        "set": "Cáscara de Sueños Opulentos (4 piezas)",
        "type": "BiS Tradicional",
        "bonus": "+54% DEF y +24% Bono Daño Geo.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "DEF%",
      "goblet": "Bono Daño Geo%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. DEF%",
      "3. Recarga de Energía% (130% - 145% ER)",
      "4. ATQ%"
    ],
    "talentPriority": "Ataque Normal (Barridos) = Definitiva (Q) > Habilidad Elemental (E)",
    "benchmarks": {
      "hp": "18,000",
      "atk": "Base 1,200 (Buff Q: 4,000+)",
      "def": "2,200 – 2,600 DEF",
      "em": "0",
      "er": "135% – 145% ER",
      "crit": "70%+ CR / 160%+ CD"
    },
    "metaTeams": [
      {
        "name": "Noelle-Furina Hypercarry",
        "comp": "Noelle • Furina • Chiori • Albedo",
        "members": [
          "Noelle",
          "Furina",
          "Chiori",
          "Albedo"
        ]
      },
      {
        "name": "Noelle Triple Hydro",
        "comp": "Noelle • Furina • Yelan • Xingqiu",
        "members": [
          "Noelle",
          "Furina",
          "Yelan",
          "Xingqiu"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "Base 1,200 (Buff Q: 4,000+)",
      "def": "2,200 – 2,600 DEF",
      "em": "0",
      "er": "135% – 145% ER",
      "crit": "70%+ CR / 160%+ CD"
    },
    "baseStats": {
      "hp90": 12071,
      "atk90": 191,
      "def90": 799,
      "ascStat": "DEF%",
      "ascVal": "30.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Técnica de Espada Favonius: Doncella",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          79.2,
          88,
          96.8,
          105.6,
          114.4,
          123.2,
          132,
          140.8,
          149.6,
          158.4,
          167.9,
          177.4,
          186.9
        ]
      },
      "skill": {
        "name": "Guardia del Corazón E: Escudo y Curación",
        "scaleStat": "DEF",
        "unit": "% DEF",
        "mvByLevel": [
          160,
          174.2,
          188.4,
          202.7,
          216.9,
          231.1,
          245.3,
          259.6,
          273.8,
          288,
          305.3,
          322.6,
          339.8
        ]
      },
      "burst": {
        "name": "Brazo Fantasma Q: Conversión DEF a ATQ (% DEF C6)",
        "scaleStat": "DEF",
        "unit": "% Conversión DEF",
        "mvByLevel": [
          40,
          43.6,
          47.1,
          50.7,
          54.2,
          57.8,
          61.3,
          64.9,
          68.4,
          72,
          76.3,
          80.6,
          85
        ]
      }
    },
    "statPriority": {
      "sands": "DEF%",
      "goblet": "Bono Daño Geo%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. DEF% > 3. Recarga de Energía% (130% - 145% ER) > 4. ATQ%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/noelle-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "raiden",
    "name": {
      "es": "Raiden Shogun",
      "en": "Raiden Shogun"
    },
    "element": "Electro",
    "rarity": 5,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Shougun.png",
    "tier": "T1.5 (A) Sub-DPS",
    "role": "Batería Universal de Equipo, Buffer de Definitivas & Burst DPS",
    "roleCategory": "main_dps",
    "scalingType": "ER",
    "scalingLabel": "Escalado por Recarga de Energía (Pasiva A4 convierte ER en Bono Electro y regeneración)",
    "bestWeapons": [
      {
        "name": "Luz del Segador",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+55.1% Recarga de Energía, convierte ER en hasta +80% ATQ y da +30% ER al tirar Q.",
        "weaponId": "13509",
        "reviewedNote": false
      },
      {
        "name": "La Captura",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+45.9% Recarga de Energía, +32% Daño en la Definitiva y +12% Prob. Crítica en Q.",
        "weaponId": "13415",
        "reviewedNote": false
      },
      {
        "name": "Halcón de Jade",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks de Crítico descomunales.",
        "weaponId": "13505",
        "reviewedNote": false
      },
      {
        "name": "Báculo de Homa",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+66.2% Daño Crítico y bono adicional de ATQ escalado con Vida Máxima.",
        "weaponId": "13501",
        "reviewedNote": false
      },
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Aporte masivo de partículas blancas para el equipo.",
        "weaponId": "13407",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Emblema del Destino (4 piezas)",
        "type": "BiS Obligatorio",
        "bonus": "Convierte el 25% de su Recarga de Energía en hasta +75% de Daño en su Definitiva Musou no Hitotachi.",
        "reviewedBonus": false
      },
      {
        "set": "Flor Olvidada del Paraíso (4 piezas)",
        "type": "Solo en Hyperbloom",
        "bonus": "Solo si se juega como activadora de Hyperbloom a Full EM con su habilidad E.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía% (con La Captura) o ATQ% (con Luz del Segador)",
      "goblet": "Bono Daño Electro% o ATQ%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. Recarga de Energía% (250% - 280% ER)",
      "3. ATQ%",
      "4. Maestría Elemental"
    ],
    "talentPriority": "Definitiva (Q) >>> Habilidad Elemental (E) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "19,000",
      "atk": "1,800 – 2,200 ATQ",
      "def": "800",
      "em": "0 – 80 EM",
      "er": "250% – 280% ER",
      "crit": "65%+ CR / 150%+ CD"
    },
    "metaTeams": [
      {
        "name": "Raiden National (Rational)",
        "members": [
          "Raiden Shogun",
          "Xiangling",
          "Xingqiu",
          "Bennett"
        ],
        "comp": "Raiden Shogun • Xiangling • Xingqiu • Bennett"
      },
      {
        "name": "Raiden Hypercarry",
        "comp": "Raiden Shogun • Sara • Kazuha • Bennett",
        "members": [
          "Raiden Shogun",
          "Sara",
          "Kazuha",
          "Bennett"
        ]
      },
      {
        "name": "Raiden Hyperbloom (EM)",
        "comp": "Raiden • Nahida • Xingqiu • Baizhu",
        "members": [
          "Raiden",
          "Nahida",
          "Xingqiu",
          "Baizhu"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "19,000",
      "atk": "1,800 – 2,200 ATQ",
      "def": "800",
      "em": "0 – 80 EM",
      "er": "250% – 280% ER",
      "crit": "65%+ CR / 150%+ CD"
    },
    "baseStats": {
      "hp90": 12907,
      "atk90": 337,
      "def90": 789,
      "ascStat": "Recarga Energía",
      "ascVal": "32.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Técnica de Lanza Genryuu",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          39.6,
          44,
          48.4,
          52.8,
          57.2,
          61.6,
          66,
          70.4,
          74.8,
          79.2,
          84,
          88.7,
          93.5
        ]
      },
      "skill": {
        "name": "Ojo de la Penitencia E (% Daño Coordinado)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          42,
          45.7,
          49.5,
          53.2,
          56.9,
          60.7,
          64.4,
          68.1,
          71.9,
          75.6,
          80.1,
          84.7,
          89.2
        ]
      },
      "burst": {
        "name": "Musou no Hitotachi Q (Golpe Inicial Nuke con 60 Cargas de Resuelto)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          441,
          472.1,
          503.2,
          534.3,
          565.4,
          596.6,
          627.7,
          658.8,
          689.9,
          721,
          764.3,
          807.5,
          850.8
        ]
      }
    },
    "statPriority": {
      "sands": "Recarga de Energía% (con La Captura) o ATQ% (con Luz del Segador)",
      "goblet": "Bono Daño Electro% o ATQ%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. Recarga de Energía% (250% - 280% ER) > 3. ATQ% > 4. Maestría Elemental"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/raiden-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Rational recupera a Bennett; eliminado el segundo Hydro de esa etiqueta."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "kokomi",
    "name": {
      "es": "Sangonomiya Kokomi",
      "en": "Sangonomiya Kokomi"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Kokomi.png",
    "tier": "T1.5 (A) Support",
    "role": "Healer Universal, Aplicadora Hydro en Área & Driver",
    "roleCategory": "healer_shielder",
    "scalingType": "HP",
    "scalingLabel": "Escalado por Vida Máx y Bono de Curación (-100% Prob. Crítica)",
    "bestWeapons": [
      {
        "name": "Luna Inalterable",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Vida Máx, Bono de Curación y regeneración de energía al golpear en Q.",
        "weaponId": "14506",
        "reviewedNote": false
      },
      {
        "name": "Prototipo Ámbar",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Mejor arma global: genera energía para la Q y cura a todo el equipo.",
        "weaponId": "14406",
        "reviewedNote": false
      },
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+48% ATQ para el Hypercarry al cambiar de personaje.",
        "weaponId": "11316",
        "reviewedNote": false
      },
      {
        "name": "Memorias de Sacrificios",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Reinicia la medusa E y aporta gran Maestría Elemental.",
        "weaponId": "14403",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Perla Oceánica (4 piezas)",
        "type": "BiS Daño/Cura",
        "bonus": "Burbuja de daño físico de hasta 30,000 cada 3.5 segundos con curación.",
        "reviewedBonus": false
      },
      {
        "set": "Tenacidad de la Geoarmada (4 piezas)",
        "type": "Soporte Freeze",
        "bonus": "+20% ATQ constante para Ayaka o Ganyu con la medusa E.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Vida% o Recarga de Energía%",
      "goblet": "Vida% o Bono Daño Hydro%",
      "circlet": "Bono de Curación%"
    },
    "substatsPriority": [
      "1. Bono de Curación (Pasiva A4 convierte cura en daño)",
      "2. Vida%",
      "3. Recarga de Energía% (140% - 160%)",
      "❌ El Crítico es matemáticamente inútil"
    ],
    "talentPriority": "Habilidad Elemental (E) = Definitiva (Q) > Ataques Normales",
    "benchmarks": {
      "hp": "35,000 – 42,000 HP",
      "atk": "1,100",
      "def": "700",
      "em": "0 – 100 EM",
      "er": "150% – 170% ER",
      "crit": "-100% CR (Ignorar)"
    },
    "metaTeams": [
      {
        "name": "Nilou Bountiful Bloom",
        "comp": "Nilou • Nahida • Kokomi • Alhaitham",
        "members": [
          "Nilou",
          "Nahida",
          "Kokomi",
          "Alhaitham"
        ]
      },
      {
        "name": "Ayaka Permafrost",
        "comp": "Ayaka • Shenhe • Kazuha • Kokomi",
        "members": [
          "Ayaka",
          "Shenhe",
          "Kazuha",
          "Kokomi"
        ]
      },
      {
        "name": "Sukokomon",
        "comp": "Kokomi • Xiangling • Fischl • Sucrose",
        "members": [
          "Kokomi",
          "Xiangling",
          "Fischl",
          "Sucrose"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "35,000 – 42,000 HP",
      "atk": "1,100",
      "def": "700",
      "em": "0 – 100 EM",
      "er": "150% – 170% ER",
      "crit": "-100% CR (Ignorar)"
    },
    "baseStats": {
      "hp90": 13471,
      "atk90": 222,
      "def90": 657,
      "ascStat": "Bono Hydro",
      "ascVal": "28.8%"
    },
    "talentsData": {
      "normal": {
        "name": "Forma del Agua (Ataque Normal)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          68.4,
          74.5,
          80.6,
          86.6,
          92.7,
          98.8,
          104.9,
          110.9,
          117,
          123.1,
          130.5,
          137.9,
          145.3
        ]
      },
      "skill": {
        "name": "Juramento de Kurage: Curación Medusa E",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          4.4,
          4.8,
          5.2,
          5.6,
          6,
          6.4,
          6.7,
          7.1,
          7.5,
          7.9,
          8.4,
          8.8,
          9.3
        ]
      },
      "burst": {
        "name": "Encarnación de las Nereidas (Bono Daño Q)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          4.8,
          5.3,
          5.7,
          6.1,
          6.6,
          7,
          7.4,
          7.9,
          8.3,
          8.7,
          9.2,
          9.7,
          10.3
        ]
      }
    },
    "statPriority": {
      "sands": "Vida% o Recarga de Energía%",
      "goblet": "Vida% o Bono Daño Hydro%",
      "circlet": "Bono de Curación%",
      "substats": "1. Bono de Curación (Pasiva A4 convierte cura en daño) > 2. Vida% > 3. Recarga de Energía% (140% - 160%) > ❌ El Crítico es matemáticamente inútil"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/kokomi-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "shenhe",
    "name": {
      "es": "Shenhe",
      "en": "Shenhe"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Shenhe.png",
    "tier": "T1 (A+) Support",
    "role": "Buffer Especializada Cryo (Plumas Glaciares Icy Quill con Daño Plano Masivo)",
    "roleCategory": "support",
    "scalingType": "ATK",
    "scalingLabel": "Escalado 100% por ATQ Total (Transfiere su ATQ como Daño Plano a los ataques Cryo del equipo)",
    "bestWeapons": [
      {
        "name": "Pacificadora del Desastre",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "741 ATQ Base descomunal y hasta +38.4% ATQ adicional fuera de campo.",
        "weaponId": "13507",
        "reviewedNote": false
      },
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Resuelve la alta demanda de recarga para lanzar su Definitiva cada rotación.",
        "weaponId": "13407",
        "reviewedNote": false
      },
      {
        "name": "Aleta Cortaolas",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "ATQ Base altísimo (620) y sub-stat de ATQ%.",
        "weaponId": "13416",
        "reviewedNote": false
      },
      {
        "name": "La Captura",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Recarga de energía accesible.",
        "weaponId": "13415",
        "reviewedNote": false
      },
      {
        "name": "Prototipo Estelar",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Recarga de energía accesible.",
        "weaponId": "13402",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Nobleza Obligada (4 piezas)",
        "type": "BiS Soporte Equipo",
        "bonus": "+20% ATQ para todo el equipo tras activar su Definitiva.",
        "reviewedBonus": false
      },
      {
        "set": "2p ATQ+18% + 2p ATQ+18%",
        "type": "Máximo Daño Plumas",
        "bonus": "+36% ATQ total para maximizar el valor de cada Pluma Glaciar.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ% o Recarga de Energía%",
      "goblet": "ATQ%",
      "circlet": "ATQ% (o Prob. CR con Favonius)"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (170% - 200% ER)",
      "2. ATQ% y ATQ Plano (Meta: 3,400 – 4,000 ATQ)",
      "3. Prob. Crítica (si usa Favonius)"
    ],
    "talentPriority": "Habilidad Elemental (E - Plumas) >>> Definitiva (Q) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "17,000",
      "atk": "3,400 – 4,000+ ATQ",
      "def": "800",
      "em": "0",
      "er": "175% – 200% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "metaTeams": [
      {
        "name": "Ayaka Mono Cryo / Freeze",
        "comp": "Ayaka • Shenhe • Kazuha • Kokomi",
        "members": [
          "Ayaka",
          "Shenhe",
          "Kazuha",
          "Kokomi"
        ]
      },
      {
        "name": "Wriothesley Freeze",
        "comp": "Wriothesley • Shenhe • Furina • Jean",
        "members": [
          "Wriothesley",
          "Shenhe",
          "Furina",
          "Jean"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "17,000",
      "atk": "3,400 – 4,000+ ATQ",
      "def": "800",
      "em": "0",
      "er": "175% – 200% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "baseStats": {
      "hp90": 12993,
      "atk90": 304,
      "def90": 830,
      "ascStat": "ATQ%",
      "ascVal": "28.8%"
    },
    "talentsData": {
      "normal": {
        "name": "Lanza Plateada",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          43.3,
          48.1,
          52.9,
          57.7,
          62.5,
          67.4,
          72.2,
          77,
          81.8,
          86.6,
          91.8,
          97,
          102.2
        ]
      },
      "skill": {
        "name": "Espíritu Convocador E: Daño Plano Pluma Glaciar",
        "scaleStat": "ATK",
        "unit": "% ATQ Plano",
        "mvByLevel": [
          45.7,
          49.8,
          53.8,
          57.9,
          61.9,
          66,
          70,
          74.1,
          78.1,
          82.2,
          87.1,
          92.1,
          97
        ]
      },
      "burst": {
        "name": "Encantamiento de la Doncella Q (Reducción RES Cryo/Física)",
        "scaleStat": "ATK",
        "unit": "% RES Shred",
        "mvByLevel": [
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          15.9,
          16.8,
          17.7
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ% o Recarga de Energía%",
      "goblet": "ATQ%",
      "circlet": "ATQ% (o Prob. CR con Favonius)",
      "substats": "1. Recarga de Energía% (170% - 200% ER) > 2. ATQ% y ATQ Plano (Meta: 3,400 – 4,000 ATQ) > 3. Prob. Crítica (si usa Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/shenhe-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "sigewinne",
    "name": {
      "es": "Sigewinne",
      "en": "Sigewinne"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Sigewinne.png",
    "tier": "T2 (B) Support",
    "role": "Healer de Equipo & Buffer de Daño de Habilidades Elementales",
    "roleCategory": "healer_shielder",
    "scalingType": "HP",
    "scalingLabel": "Escalado 100% por Vida Máxima (Tope Pasiva A1 en 65,000 HP)",
    "bestWeapons": [
      {
        "name": "Corazón de la Lluvia",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Vida% masiva y regeneración de energía.",
        "weaponId": "15513",
        "reviewedNote": false
      },
      {
        "name": "Arco de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Generación de energía constante.",
        "weaponId": "15401",
        "reviewedNote": false
      },
      {
        "name": "Arco Recurvo",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+46.9% Vida gratuita.",
        "weaponId": "11321",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Canción de Días Pretéritos (4 piezas)",
        "type": "BiS Soporte",
        "bonus": "Registra su masiva curación y suma hasta 1,200 de daño plano a los ataques.",
        "reviewedBonus": false
      },
      {
        "set": "Perla Oceánica (4 piezas)",
        "type": "Alternativa Daño",
        "bonus": "Aporta daño físico pasivo consistente con sus burbujas curativas.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Vida%",
      "goblet": "Vida%",
      "circlet": "Vida% (o Bono Curación)"
    },
    "substatsPriority": [
      "1. Vida% y Vida Plana (Meta: 65,000 HP para tope del buff)",
      "2. Recarga de Energía% (140% - 160%)"
    ],
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) >>> Ataques Básicos",
    "benchmarks": {
      "hp": "58,000 – 65,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "140% – 160% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "metaTeams": [
      {
        "name": "Furina + Sigewinne Core",
        "comp": "Furina • Sigewinne • Kazuha • Nahida",
        "members": [
          "Furina",
          "Sigewinne",
          "Kazuha",
          "Nahida"
        ]
      },
      {
        "name": "Navia Geo-Hydro",
        "comp": "Navia • Chiori • Furina • Sigewinne",
        "members": [
          "Navia",
          "Chiori",
          "Furina",
          "Sigewinne"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "58,000 – 65,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "140% – 160% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "baseStats": {
      "hp90": 13348,
      "atk90": 192,
      "def90": 500,
      "ascStat": "Vida%",
      "ascVal": "28.8%"
    },
    "talentsData": {
      "normal": {
        "name": "Disparo Asistencial",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          49.9,
          55.4,
          61,
          66.5,
          72.1,
          77.6,
          83.2,
          88.7,
          94.3,
          99.8,
          105.8,
          111.8,
          117.8
        ]
      },
      "skill": {
        "name": "Burbuja de Rebote E (Curación por Salto)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          4.1,
          4.5,
          4.8,
          5.2,
          5.6,
          5.9,
          6.3,
          6.7,
          7,
          7.4,
          7.8,
          8.3,
          8.7
        ]
      },
      "burst": {
        "name": "Jeringa de Inyección Q (Daño por Tick)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          2,
          2.2,
          2.4,
          2.5,
          2.7,
          2.9,
          3.1,
          3.2,
          3.4,
          3.6,
          3.8,
          4,
          4.2
        ]
      }
    },
    "statPriority": {
      "sands": "Vida%",
      "goblet": "Vida%",
      "circlet": "Vida% (o Bono Curación)",
      "substats": "1. Vida% y Vida Plana (Meta: 65,000 HP para tope del buff) > 2. Recarga de Energía% (140% - 160%)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/sigewinne-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "sucrose",
    "name": {
      "es": "Sucrose (Sacarosa)",
      "en": "Sucrose"
    },
    "element": "Anemo",
    "rarity": 4,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Sucrose.png",
    "tier": "T0 (SS) Support",
    "role": "Soporte / Buffer de ME Anemo (Hexerei / Cargado Lunar / Sombra Verde)",
    "roleCategory": "support",
    "scalingType": "EM",
    "scalingLabel": "Comparte 20% de su ME con el equipo; pieza clave de Hexerei y Lunar-Charged en 7.2 (800+ ME)",
    "bestWeapons": [
      {
        "name": "Memorias de Sacrificios",
        "rarity": 4,
        "type": "BiS Práctico 4★",
        "note": "454 ATQ base, 221 ME; doble carga de Elemental para recargar y compartir más ME.",
        "weaponId": "14403",
        "reviewedNote": true
      },
      {
        "name": "Hibernación Matutina de Año Nuevo",
        "rarity": 5,
        "type": "BiS Techo ME 5★",
        "note": "542 ATQ base, 265 ME; añade hasta +248 ME extra tras Torbellinos, Skill y Definitiva.",
        "weaponId": "14518",
        "reviewedNote": true
      },
      {
        "name": "Sueños de las Mil Noches",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "542 ATQ base, 265 ME; aporta +40 ME adicionales a todos los aliados.",
        "weaponId": "14511",
        "reviewedNote": true
      },
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "Buffer F2P (3★)",
        "note": "354 ATQ base; otorga +48% ATQ R5 directo al carry principal al cambiar.",
        "weaponId": "11316",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Viridescent Venerer (4 piezas)",
        "type": "BiS Absoluto",
        "bonus": "+60% Torbellino, +20% Torbellino Estelar y -40% RES elemental del enemigo.",
        "reviewedBonus": true
      },
      {
        "set": "Instructor (4 piezas)",
        "type": "Alternativa ME",
        "bonus": "+120 ME a todo el equipo durante 8s cuando otro aliado ya lleva Sombra Verde.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental"
    },
    "substatsPriority": [
      "Maestría Elemental >>> Recarga de Energía (130%–160%) > Prob. Crítica (si usa Favonius)."
    ],
    "talentPriority": "Habilidad Elemental (E) ≥ Definitiva (Q) >>> Ataques Normales (Escala por Nivel 90 y ME)",
    "benchmarks": {
      "hp": "16,000",
      "atk": "1,100",
      "def": "700",
      "em": "800+ ME",
      "er": "130% – 160% ER",
      "crit": "No requerido"
    },
    "metaTeams": [
      {
        "name": "Flins Cargado Lunar SS 7.2",
        "members": [
          "Flins",
          "Columbina",
          "Ineffa",
          "Sucrose"
        ],
        "comp": "Flins • Columbina • Ineffa • Sucrose",
        "note": "Equipo premium de Flins: aplica Sombra Verde y comparte ~200 ME para Cargado Lunar."
      },
      {
        "name": "Arlecchino Hexerei",
        "members": [
          "Arlecchino",
          "Fischl",
          "Sucrose",
          "Mona"
        ],
        "comp": "Arlecchino • Fischl • Sucrose • Mona",
        "note": "Activa sinergia Hexerei y amplifica Vaporizados / Sobrevaporizados."
      }
    ],
    "recommendedPanel": {
      "hp": "16,000",
      "atk": "1,100",
      "def": "700",
      "em": "800+ ME",
      "er": "130% – 160% ER",
      "crit": "No requerido"
    },
    "baseStats": {
      "hp90": 9274,
      "atk90": 170,
      "def90": 703,
      "ascStat": "Bono Anemo",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Creación del Viento",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          33.5,
          37.2,
          40.9,
          44.7,
          48.4,
          52.1,
          55.8,
          59.6,
          63.3,
          67,
          71,
          75,
          79.1
        ]
      },
      "skill": {
        "name": "Creación de Espíritu del Viento E",
        "scaleStat": "ATK",
        "unit": "% ATQ + Torbellino",
        "mvByLevel": [
          211,
          229.8,
          248.6,
          267.3,
          286.1,
          304.9,
          323.7,
          342.4,
          361.2,
          380,
          402.8,
          425.6,
          448.4
        ]
      },
      "burst": {
        "name": "Materia Prohibida Isomorfa Q (Absorción Elemental)",
        "scaleStat": "ATK",
        "unit": "% ATQ + Torbellino",
        "mvByLevel": [
          148,
          161.1,
          174.2,
          187.3,
          200.4,
          213.6,
          226.7,
          239.8,
          252.9,
          266,
          282,
          297.9,
          313.9
        ]
      }
    },
    "statPriority": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental",
      "substats": "Maestría Elemental >>> Recarga de Energía (130%–160%) > Prob. Crítica (si usa Favonius)."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/sucrose-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/297525",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "tartaglia",
    "name": {
      "es": "Tartaglia",
      "en": "Tartaglia"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Tartaglia.png",
    "tier": "T2 (B) Main DPS",
    "role": "Enabler Hydro en Área & Burst DPS Nuke",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por Ataque (ATQ%) con Aplicación Hydro Cuadrática",
    "bestWeapons": [
      {
        "name": "Estrella Invernal",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y hasta +48% ATQ acumulable con todas las habilidades.",
        "weaponId": "15507",
        "reviewedNote": false
      },
      {
        "name": "Agitador del Relámpago",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks masivos de Daño Crítico.",
        "weaponId": "15509",
        "reviewedNote": false
      },
      {
        "name": "Aqua Simulacra",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks masivos de Daño Crítico.",
        "weaponId": "15508",
        "reviewedNote": false
      },
      {
        "name": "Arco de la Cazadora Esmeralda",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Crea vórtices de atracción en área para agrupar y detonar Riptide.",
        "weaponId": "15409",
        "reviewedNote": false
      },
      {
        "name": "Herrumbre",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Herrumbre potencia ataques normales; Último Acorde maximiza el Nuke de Q.",
        "weaponId": "15405",
        "reviewedNote": false
      },
      {
        "name": "Último Acorde",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Herrumbre potencia ataques normales; Último Acorde maximiza el Nuke de Q.",
        "weaponId": "15402",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sueño de la Ninfa (4 piezas)",
        "type": "BiS Óptimo",
        "bonus": "+Bono Daño Hydro y +ATQ% al golpear con normales, E y Q.",
        "reviewedBonus": false
      },
      {
        "set": "Corazón de las Profundidades (4 piezas)",
        "type": "Alternativa Sólida",
        "bonus": "+15% Bono Hydro y +30% Daño en normales de cuerpo a cuerpo.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Hydro%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica (esencial para aplicar Riptide en golpes críticos)",
      "2. Daño Crítico",
      "3. ATQ%",
      "4. Maestría Elemental (100 - 150 EM en Vaporize)"
    ],
    "talentPriority": "Definitiva (Q) = Habilidad Elemental (E) >>> Ataques Normales",
    "benchmarks": {
      "hp": "18,000",
      "atk": "1,900 – 2,200 ATQ",
      "def": "800",
      "em": "100 – 160 EM",
      "er": "120% – 135% ER",
      "crit": "75%+ CR / 160%+ CD"
    },
    "metaTeams": [
      {
        "name": "International Team (Top Meta)",
        "comp": "Tartaglia • Xiangling • Kazuha • Bennett",
        "members": [
          "Tartaglia",
          "Xiangling",
          "Kazuha",
          "Bennett"
        ]
      },
      {
        "name": "Childe Fireworks (Electrocharge)",
        "comp": "Tartaglia • Fischl • Beidou • Bennett",
        "members": [
          "Tartaglia",
          "Fischl",
          "Beidou",
          "Bennett"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "1,900 – 2,200 ATQ",
      "def": "800",
      "em": "100 – 160 EM",
      "er": "120% – 135% ER",
      "crit": "75%+ CR / 160%+ CD"
    },
    "baseStats": {
      "hp90": 13103,
      "atk90": 301,
      "def90": 815,
      "ascStat": "Bono Hydro",
      "ascVal": "28.8%"
    },
    "talentsData": {
      "normal": {
        "name": "Disparo Torrencial (Ataque Normal)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          41.3,
          45.9,
          50.5,
          55,
          59.6,
          64.2,
          68.8,
          73.3,
          77.9,
          82.5,
          87.5,
          92.4,
          97.3
        ]
      },
      "skill": {
        "name": "Oleada Desatada (Cuerpo a Cuerpo E)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          72,
          80,
          88,
          96,
          104,
          112,
          120,
          128,
          136,
          144,
          152.6,
          161.3,
          169.9
        ]
      },
      "burst": {
        "name": "Caos: Luz de la Obliteración (Nuke Cuerpo a Cuerpo Q)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          464,
          505.2,
          546.4,
          587.7,
          628.9,
          670.1,
          711.3,
          752.6,
          793.8,
          835,
          885.1,
          935.2,
          985.3
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Hydro%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica (esencial para aplicar Riptide en golpes críticos) > 2. Daño Crítico > 3. ATQ% > 4. Maestría Elemental (100 - 150 EM en Vaporize)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/tartaglia-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "thoma",
    "name": {
      "es": "Thoma",
      "en": "Thoma"
    },
    "element": "Pyro",
    "rarity": 4,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Tohma.png",
    "tier": "T2 (B) Sub-DPS",
    "role": "Detonador de Crepitar (Burgeon) a Full EM & Escudo Apilable",
    "roleCategory": "sub_dps",
    "scalingType": "EM_HP",
    "scalingLabel": "Escalado por Maestría Elemental (Burgeon) + HP (Escudo)",
    "bestWeapons": [
      {
        "name": "Cruz de Kitain",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+110 Maestría Elemental y restaura energía pasivamente sin requerir críticos.",
        "weaponId": "13414",
        "reviewedNote": false
      },
      {
        "name": "Perdición del Dragón",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+221 Maestría Elemental para daño máximo en semillas.",
        "weaponId": "13401",
        "reviewedNote": false
      },
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Si se juega como escudo puro en equipos de Hu Tao o Yoimiya.",
        "weaponId": "13407",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Flor Olvidada del Paraíso (4 piezas)",
        "type": "BiS Burgeon",
        "bonus": "+80% Daño en reacciones de Crepitar.",
        "reviewedBonus": false
      },
      {
        "set": "Sueños Áureos (4 piezas)",
        "type": "Alternativa EM",
        "bonus": "+Hasta 230 de Maestría Elemental continua.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Maestría Elemental o Recarga ER%",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (180% - 210% ER crucial)",
      "2. Maestría Elemental (800 – 950 EM)",
      "3. Vida% (para mayor escudo)"
    ],
    "talentPriority": "Definitiva (Q) = Habilidad Elemental (E) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "22,000",
      "atk": "1,100",
      "def": "750",
      "em": "800 – 900 EM",
      "er": "190% – 220% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "metaTeams": [
      {
        "name": "Ayato Burgeon",
        "comp": "Ayato • Nahida • Thoma • Baizhu",
        "members": [
          "Ayato",
          "Nahida",
          "Thoma",
          "Baizhu"
        ]
      },
      {
        "name": "Alhaitham Burgeon",
        "comp": "Alhaitham • Xingqiu • Thoma • Baizhu",
        "members": [
          "Alhaitham",
          "Xingqiu",
          "Thoma",
          "Baizhu"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "22,000",
      "atk": "1,100",
      "def": "750",
      "em": "800 – 900 EM",
      "er": "190% – 220% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "baseStats": {
      "hp90": 10331,
      "atk90": 202,
      "def90": 751,
      "ascStat": "ATQ%",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Lanza Veloz",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          44,
          48.9,
          53.8,
          58.7,
          63.6,
          68.4,
          73.3,
          78.2,
          83.1,
          88,
          93.3,
          98.6,
          103.8
        ]
      },
      "skill": {
        "name": "Bendición Llameante E: Absorción de Escudo",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          7.2,
          7.8,
          8.5,
          9.1,
          9.8,
          10.4,
          11,
          11.7,
          12.3,
          13,
          13.8,
          14.6,
          15.3
        ]
      },
      "burst": {
        "name": "Coraza Ígnea Q (Daño por Colapso Pyro)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          58,
          63.2,
          68.3,
          73.5,
          78.6,
          83.8,
          88.9,
          94.1,
          99.2,
          104.4,
          110.7,
          116.9,
          123.2
        ]
      }
    },
    "statPriority": {
      "sands": "Maestría Elemental o Recarga ER%",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental",
      "substats": "1. Recarga de Energía% (180% - 210% ER crucial) > 2. Maestría Elemental (800 – 950 EM) > 3. Vida% (para mayor escudo)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/thoma-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "wanderer",
    "name": {
      "es": "Trotamundos (Scaramouche)",
      "en": "Wanderer"
    },
    "element": "Anemo",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Wanderer.png",
    "tier": "T2 (B) Main DPS",
    "role": "Hypercarry Anemo Volador en Campo (Ataques Normales Rápidos)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Multiplicadores de Ataques Normales durante Vuelo E",
    "bestWeapons": [
      {
        "name": "Sueños de las Mil Noches",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+44.1% Daño Crítico, +10% Velocidad de Ataque y hasta +48% daño en normales.",
        "weaponId": "14511",
        "reviewedNote": false
      },
      {
        "name": "Oración Perdida a los Vientos Sagrados",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y velocidad de movimiento.",
        "weaponId": "14502",
        "reviewedNote": false
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+55.1% Daño Crítico y buffs explosivos de canción.",
        "weaponId": "14402",
        "reviewedNote": false
      },
      {
        "name": "Cuentos de Dodoco",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Potencia ataques normales y cargados.",
        "weaponId": "14413",
        "reviewedNote": false
      },
      {
        "name": "Jade Sacrificial",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Potencia ataques normales y cargados.",
        "weaponId": "14424",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Pabellón del Desierto (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+10% Velocidad de Ataque y +40% Daño en normales/cargados tras un cargado.",
        "reviewedBonus": false
      },
      {
        "set": "Reminiscencia de la Purificación (4 piezas)",
        "type": "Alternativa Normales",
        "bonus": "+50% Daño en Ataques Normales a cambio de 15 de energía.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Anemo%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ%",
      "3. Recarga de Energía% (110% – 125% ER)"
    ],
    "talentPriority": "Ataque Normal (NA) = Habilidad Elemental (E) > Definitiva (Q)",
    "benchmarks": {
      "hp": "16,000",
      "atk": "2,000 – 2,400 ATQ",
      "def": "700",
      "em": "0 – 80 EM",
      "er": "115% – 125% ER",
      "crit": "75%+ CR / 180%+ CD"
    },
    "metaTeams": [
      {
        "name": "Wanderer Hypercarry",
        "comp": "Wanderer • Faruzan • Bennett • Zhongli",
        "members": [
          "Wanderer",
          "Faruzan",
          "Bennett",
          "Zhongli"
        ]
      },
      {
        "name": "Wanderer-Furina Core",
        "comp": "Wanderer • Faruzan • Furina • Mika",
        "members": [
          "Wanderer",
          "Faruzan",
          "Furina",
          "Mika"
        ]
      },
      {
        "name": "Wanderer Taser",
        "comp": "Wanderer • Xingqiu • Yelan • Fischl",
        "members": [
          "Wanderer",
          "Xingqiu",
          "Yelan",
          "Fischl"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "16,000",
      "atk": "2,000 – 2,400 ATQ",
      "def": "700",
      "em": "0 – 80 EM",
      "er": "115% – 125% ER",
      "crit": "75%+ CR / 180%+ CD"
    },
    "baseStats": {
      "hp90": 10164,
      "atk90": 328,
      "def90": 607,
      "ascStat": "Prob. Crítica",
      "ascVal": "19.2%"
    },
    "talentsData": {
      "normal": {
        "name": "Ondas Plumíferas (Normales)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          68.7,
          76.3,
          84,
          91.6,
          99.2,
          106.9,
          114.5,
          122.1,
          129.8,
          137.4,
          145.6,
          153.9,
          162.1
        ]
      },
      "skill": {
        "name": "Hanega: Gracia Cantarina E (% Multiplicador Vuelo)",
        "scaleStat": "ATK",
        "unit": "% Daño",
        "mvByLevel": [
          132.9,
          135.2,
          137.4,
          139.7,
          141.9,
          144.2,
          146.4,
          148.7,
          150.9,
          153.2,
          162.4,
          171.6,
          180.8
        ]
      },
      "burst": {
        "name": "Kyougen: Cinco Actos Q (5 Pisotones Nuke)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          147,
          160.1,
          173.1,
          186.2,
          199.3,
          212.3,
          225.4,
          238.5,
          251.5,
          264.6,
          280.5,
          296.4,
          312.2
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Anemo%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% > 3. Recarga de Energía% (110% – 125% ER)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/wanderer-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "venti",
    "name": {
      "es": "Venti",
      "en": "Venti"
    },
    "element": "Anemo",
    "rarity": 5,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Venti.png",
    "tier": "T0.5 (S) Main DPS / Sub-DPS",
    "role": "Carry Anemo CRIT & Control de Masas (Bufo del Aquelarre / Hexerei)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Tras el bufo Hexerei sus Normales infundidos y Q escalan con ATQ%, Bono Anemo y Crítico.",
    "bestWeapons": [
      {
        "name": "Aqua Simulacra",
        "rarity": 5,
        "type": "BiS Carry 5★",
        "note": "542 ATQ base, 88.2% Daño Crítico y +20% Daño universal; excelente para Venti DPS Hexerei.",
        "weaponId": "15508",
        "reviewedNote": true
      },
      {
        "name": "Estrella Invernal",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "608 ATQ base, 33.1% Prob. Crítica; apila fácilmente todas las cargas de ATQ% y potencia Skill/Burst.",
        "weaponId": "15507",
        "reviewedNote": true
      },
      {
        "name": "Alas Celestiales",
        "rarity": 5,
        "type": "Alternativa 5★ Estándar",
        "note": "674 ATQ base, 22.1% Prob. Crítica y +20% Daño Crítico; muy consistente para Carry Anemo.",
        "weaponId": "15501",
        "reviewedNote": true
      },
      {
        "name": "Elegía del Fin",
        "rarity": 5,
        "type": "BiS Soporte 5★",
        "note": "+55.1% Recarga, +100 EM y +20% ATQ grupal cuando juega en rol de soporte/batería.",
        "weaponId": "15503",
        "reviewedNote": true
      },
      {
        "name": "Último Acorde",
        "rarity": 4,
        "type": "Mejor 4★ Sub-DPS",
        "note": "+165 Maestría Elemental y +48% Daño directo en E y Vórtice Q.",
        "weaponId": "15402",
        "reviewedNote": true
      },
      {
        "name": "Arco de Favonius",
        "rarity": 4,
        "type": "Mejor 4★ Soporte",
        "note": "Asegura recarga total en cada rotación y alimenta al equipo con partículas blancas.",
        "weaponId": "15401",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "A Day Carved from Rising Winds (4 piezas)",
        "type": "BiS Carry Hexerei",
        "bonus": "+18% ATQ (2p); +25% ATQ y +20% Prob. Crítica adicional tras Tareas de la Bruja.",
        "reviewedBonus": true
      },
      {
        "set": "Desert Pavilion Chronicle (4 piezas)",
        "type": "Alternativa Carry Anemo",
        "bonus": "+15% Bono Anemo y +40% Daño a Ataques Normales/Cargados/Descendentes en campo.",
        "reviewedBonus": true
      },
      {
        "set": "Viridescent Venerer (4 piezas)",
        "type": "BiS Soporte",
        "bonus": "-40% RES Elemental al elemento absorbido para potenciar a carries Pyro/Hydro/Electro.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ% (Carry) / Recarga ER%",
      "goblet": "Bono Daño Anemo%",
      "circlet": "Prob. Crítica / Daño Crítico"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ%",
      "3. Recarga de Energía (140%–160% Carry / 170%+ Soporte)"
    ],
    "talentPriority": "Definitiva (Q) = Ataques Normales (Carry Hexerei) > Habilidad Elemental (E)",
    "benchmarks": {
      "hp": "17,000",
      "atk": "1,900 – 2,200 ATQ",
      "def": "700",
      "em": "0 – 150 EM",
      "er": "140% – 160% ER",
      "crit": "70%+ CR / 160%+ CD"
    },
    "metaTeams": [
      {
        "name": "Venti Aquelarre Carry",
        "comp": "Venti • Durin • Albedo • Mona",
        "members": [
          "Venti",
          "Durin",
          "Albedo",
          "Mona"
        ],
        "note": "Su equipo insignia en 7.2: sinergia completa de Aquelarre con Omen extendido, Pyro off-field y daño Geo constante."
      },
      {
        "name": "Venti Hipercarry Anemo Hexerei",
        "comp": "Venti • Durin • Faruzan • Bennett",
        "members": [
          "Venti",
          "Durin",
          "Faruzan",
          "Bennett"
        ],
        "note": "Maximiza el daño Anemo personal de Venti con Faruzan + Bennett mientras Durin activa el bufo Hexerei."
      },
      {
        "name": "Venti Soporte Sombra Verde",
        "comp": "Klee • Durin • Venti • Bennett",
        "members": [
          "Klee",
          "Durin",
          "Venti",
          "Bennett"
        ],
        "note": "Variante de soporte VV agrupando enemigos y reduciendo -40% RES Pyro para Klee y Durin."
      }
    ],
    "recommendedPanel": {
      "hp": "17,000",
      "atk": "1,900 – 2,200 ATQ",
      "def": "700",
      "em": "0 – 150 EM",
      "er": "140% – 160% ER",
      "crit": "70%+ CR / 160%+ CD"
    },
    "baseStats": {
      "hp90": 10531,
      "atk90": 263,
      "def90": 669,
      "ascStat": "Recarga Energía",
      "ascVal": "32.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Puntería Divina",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          44.5,
          49.4,
          54.4,
          59.3,
          64.3,
          69.2,
          74.2,
          79.1,
          84.1,
          89,
          94.3,
          99.7,
          105
        ]
      },
      "skill": {
        "name": "Sonata Celestial E",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          276,
          300.5,
          325.1,
          349.6,
          374.1,
          398.7,
          423.2,
          447.7,
          472.3,
          496.8,
          526.6,
          556.4,
          586.2
        ]
      },
      "burst": {
        "name": "Gran Oda al Viento Q (20 Ticks de Succión)",
        "scaleStat": "ATK",
        "unit": "% ATQ + Torbellino",
        "mvByLevel": [
          37.8,
          41.2,
          44.5,
          47.9,
          51.2,
          54.6,
          57.9,
          61.3,
          64.6,
          68,
          72.1,
          76.2,
          80.2
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ% (Carry) / Recarga ER%",
      "goblet": "Bono Daño Anemo%",
      "circlet": "Prob. Crítica / Daño Crítico",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% > 3. Recarga de Energía (140%–160%)"
    },
    "review": {
      "date": "2026-12-07",
      "targetVersion": "7.2",
      "status": "verified",
      "sourceUrl": "https://keqingmains.com/q/venti-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://www.prydwen.gg/genshin-impact/characters/venti",
        "spirifly_builds MCP"
      ],
      "sourceConsulted": true,
      "changes": [
        "Actualizado a Carry Anemo CRIT de Aquelarre (Rising Winds 4p, arcos CRIT y núcleo Venti/Durin/Albedo/Mona)."
      ],
      "pending": [],
      "hideUnverifiedBenchmarks": false,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-12-07"
    }
  },
  {
    "id": "wriothesley",
    "name": {
      "es": "Wriothesley",
      "en": "Wriothesley"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Wriothesley.png",
    "tier": "T0 (SS) Main DPS",
    "role": "Main DPS Cryo On-Field (Conducto Estelar / Derretidos / Congelados)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Ataques Normales/Cargados potenciados; en 7.2 domina en Conducto Estelar con ATQ%/ATQ%/CRIT",
    "bestWeapons": [
      {
        "name": "Supervisor Flujoáurico",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "674 ATQ base, 22.1% Prob. Crítica; +16% ATQ, +48% Daño Normal, +42% Cargado y +8% Vel. Ataque.",
        "weaponId": "14513",
        "reviewedNote": true
      },
      {
        "name": "Reminiscencia de Tulaytulah",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base, 44.1% Daño Crítico; +10% Vel. Ataque y hasta +48% Daño Normal tras la Elemental.",
        "weaponId": "14512",
        "reviewedNote": true
      },
      {
        "name": "Oración Perdida a los Vientos Sagrados",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "608 ATQ base, 33.1% Prob. Crítica; +32% Bono Elemental en campo prolongado.",
        "weaponId": "14502",
        "reviewedNote": true
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Mejor 4★ Gacha",
        "note": "510 ATQ base, 55.1% Daño Crítico; bufo enorme de ATQ, Bono Elemental o ME al entrar al campo.",
        "weaponId": "14402",
        "reviewedNote": true
      },
      {
        "name": "Fluencia Impoluta",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "565 ATQ base, 27.6% ATQ%; gana hasta +20% Bono Elemental al limpiar el Pacto Vital con Cargados.",
        "weaponId": "14425",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Disenchantment in Deep Shadows (4 piezas)",
        "type": "BiS Conducto Estelar",
        "bonus": "+18% ATQ (2p); +80% Superconductor, +40% Conducto Estelar y +16% Prob. Crítica sobre enemigos afectados.",
        "reviewedBonus": true
      },
      {
        "set": "Marechaussee Hunter (4 piezas)",
        "type": "Alternativa General",
        "bonus": "+15% Daño Normal/Cargado (2p); hasta +36% Prob. Crítica por sus propias fluctuaciones de Vida.",
        "reviewedBonus": true
      },
      {
        "set": "Blizzard Strayer (4 piezas)",
        "type": "Alternativa Freeze",
        "bonus": "+15% Bono Cryo y hasta +40% Prob. Crítica contra enemigos congelados.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "ATQ% (Conducto Estelar) / Bono Daño Cryo",
      "circlet": "Daño Crítico / Prob. Crítica"
    },
    "substatsPriority": [
      "Daño Crítico > Prob. Crítica > ATQ% > Recarga de Energía (100%–130%)."
    ],
    "talentPriority": "Ataques Normales >>> Habilidad Elemental (E) >> Definitiva (Q)",
    "benchmarks": {
      "hp": "20,000",
      "atk": "2,000 – 2,200 ATQ",
      "def": "800",
      "em": "0 – 150 ME (Derretido)",
      "er": "100% – 130% ER",
      "crit": "50–60% (Cazador) / 70–80% CR / 200%+ CD"
    },
    "metaTeams": [
      {
        "name": "Conducto Estelar 7.3 (Dánica)",
        "members": [
          "Wriothesley",
          "Dánica",
          "Yae Miko",
          "Odette"
        ],
        "comp": "Wriothesley • Dánica • Yae Miko • Odette",
        "note": "Mejor variante de Conducto Estelar para Wriothesley en v7.3 gracias al escudo y reducción de RES de Dánica."
      },
      {
        "name": "Conducto Estelar Meta 7.2",
        "members": [
          "Wriothesley",
          "Yae Miko",
          "Odette",
          "Alyosha"
        ],
        "comp": "Wriothesley • Yae Miko • Odette • Alyosha",
        "note": "Driver Cryo principal para Conducto Estelar con Desencanto en las Sombras Profundas."
      }
    ],
    "recommendedPanel": {
      "hp": "20,000",
      "atk": "2,000 – 2,200 ATQ",
      "def": "800",
      "em": "0 – 150 ME (Derretido)",
      "er": "100% – 130% ER",
      "crit": "50–60% (Cazador) / 70–80% CR / 200%+ CD"
    },
    "baseStats": {
      "hp90": 12858,
      "atk90": 332,
      "def90": 815,
      "ascStat": "Daño Crítico",
      "ascVal": "38.4%"
    },
    "talentsData": {
      "normal": {
        "name": "Puñetazos Helados (Combo 5 Golpes)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          51.3,
          57,
          62.7,
          68.4,
          74.1,
          79.8,
          85.5,
          91.2,
          96.9,
          102.6,
          108.8,
          114.9,
          121.1
        ]
      },
      "skill": {
        "name": "Colmillos de Hielo E (% Multiplicador Puñetazos)",
        "scaleStat": "ATK",
        "unit": "% Daño",
        "mvByLevel": [
          140,
          143.3,
          146.7,
          150,
          153.3,
          156.7,
          160,
          163.3,
          166.7,
          170,
          180.2,
          190.4,
          200.6
        ]
      },
      "burst": {
        "name": "Mordedura Ártica Q (5 Impactos Nuke)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          127,
          138.3,
          149.6,
          160.9,
          172.2,
          183.4,
          194.7,
          206,
          217.3,
          228.6,
          242.3,
          256,
          269.7
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "ATQ% (Conducto Estelar) / Bono Daño Cryo",
      "circlet": "Daño Crítico / Prob. Crítica",
      "substats": "Daño Crítico > Prob. Crítica > ATQ% > Recarga de Energía (100%–130%)."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/wriothesley-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/Wriothesley-Best-Builds",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Equipo principal actualizado al meta 7.3 con Dánica."
      ]
    }
  },
  {
    "id": "xiangling",
    "name": {
      "es": "Xiangling",
      "en": "Xiangling"
    },
    "element": "Pyro",
    "rarity": 4,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Xiangling.png",
    "tier": "T1 (A+) Sub-DPS",
    "role": "Reina del Sub-DPS Pyro Off-Field (Pyronado Sin ICD)",
    "roleCategory": "sub_dps",
    "scalingType": "ATK_EM",
    "scalingLabel": "Pyronado hace Snapshot del buff de Bennett y no tiene ICD",
    "bestWeapons": [
      {
        "name": "La Captura",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Gratis pescando en Inazuma: +45.9% ER, +32% Daño en Q y +12% CR en Q.",
        "weaponId": "13415",
        "reviewedNote": false
      },
      {
        "name": "Báculo de las Arenas Escarlatas",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Arenas Escarlatas convierte su EM en ATQ masivo.",
        "weaponId": "13511",
        "reviewedNote": false
      },
      {
        "name": "Báculo de Homa",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+66.2% Daño Crítico y sólido ATQ adicional para maximizar Pyronado.",
        "weaponId": "13501",
        "reviewedNote": false
      },
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Si el equipo tiene problemas de recarga.",
        "weaponId": "13407",
        "reviewedNote": false
      },
      {
        "name": "Perdición del Dragón",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Enorme daño en Vaporizado si ya tiene ~200% ER en artefactos.",
        "weaponId": "13401",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Emblema del Destino (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "Convierte su alta recarga en hasta +75% de bono de daño para el Pyronado.",
        "reviewedBonus": false
      },
      {
        "set": "Bruja Carmesí en Llamas (4 piezas)",
        "type": "Alternativa Vape",
        "bonus": "+15% Bono Pyro y +15% Daño en Vaporizados.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía% o ATQ%",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (180% - 220% ER)",
      "2. Prob. Crítica / Daño Crítico (1:2)",
      "3. Maestría Elemental (150 – 250 EM)",
      "4. ATQ%"
    ],
    "talentPriority": "Definitiva (Q) >>> Habilidad Elemental (E) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "18,000",
      "atk": "1,400 – 1,700 ATQ",
      "def": "750",
      "em": "180 – 260 EM",
      "er": "190% – 220% ER",
      "crit": "65%+ CR / 140%+ CD"
    },
    "metaTeams": [
      {
        "name": "Raiden National (Rational)",
        "comp": "Raiden Shogun • Xiangling • Xingqiu • Bennett",
        "members": [
          "Raiden Shogun",
          "Xiangling",
          "Xingqiu",
          "Bennett"
        ]
      },
      {
        "name": "International Team",
        "comp": "Tartaglia • Xiangling • Kazuha • Bennett",
        "members": [
          "Tartaglia",
          "Xiangling",
          "Kazuha",
          "Bennett"
        ]
      },
      {
        "name": "Sukokomon",
        "comp": "Kokomi • Xiangling • Fischl • Sucrose",
        "members": [
          "Kokomi",
          "Xiangling",
          "Fischl",
          "Sucrose"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "1,400 – 1,700 ATQ",
      "def": "750",
      "em": "180 – 260 EM",
      "er": "190% – 220% ER",
      "crit": "65%+ CR / 140%+ CD"
    },
    "baseStats": {
      "hp90": 10875,
      "atk90": 225,
      "def90": 669,
      "ascStat": "Maestría Elemental",
      "ascVal": "96.0"
    },
    "talentsData": {
      "normal": {
        "name": "Técnica de Lanza Kung-Fu",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          42.1,
          46.8,
          51.5,
          56.1,
          60.8,
          65.5,
          70.2,
          74.8,
          79.5,
          84.2,
          89.3,
          94.3,
          99.4
        ]
      },
      "skill": {
        "name": "Ataque de Guoba E (Por Escupitajo)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          111,
          124.9,
          138.8,
          152.7,
          166.6,
          180.4,
          194.3,
          208.2,
          222.1,
          236,
          250.2,
          264.3,
          278.5
        ]
      },
      "burst": {
        "name": "Pyronado Q (Daño por Giro)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          112,
          126,
          140,
          154,
          168,
          182,
          196,
          210,
          224,
          238,
          252.3,
          266.6,
          280.8
        ]
      }
    },
    "statPriority": {
      "sands": "Recarga de Energía% o ATQ%",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Recarga de Energía% (180% - 220% ER) > 2. Prob. Crítica / Daño Crítico (1:2) > 3. Maestría Elemental (150 – 250 EM) > 4. ATQ%"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/xiangling-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "xianyun",
    "name": {
      "es": "Xianyun (Preservadora de Nubes)",
      "en": "Xianyun"
    },
    "element": "Anemo",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Liuyun.png",
    "tier": "T1.5 (A) Support",
    "role": "Habilitadora Universal de Ataques Descendentes, Healer de Equipo & Buffer de Daño Plano",
    "roleCategory": "support",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ Total (Meta: 4,000 – 4,500 ATQ para tope pasiva A4 de 9,000 daño plano)",
    "bestWeapons": [
      {
        "name": "Reverberación de la Grulla",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+741 ATQ Base descomunal, +28% daño en Ataques Descendentes para el equipo y recarga.",
        "weaponId": "14515",
        "reviewedNote": false
      },
      {
        "name": "Ojo del Juramento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+27.6% ATQ y +48% Recarga de Energía al usar su Habilidad Elemental.",
        "weaponId": "14415",
        "reviewedNote": false
      },
      {
        "name": "Códice de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Resuelve cualquier problema de recarga para lanzar la Definitiva cada rotación.",
        "weaponId": "14401",
        "reviewedNote": false
      },
      {
        "name": "Fluencia Impoluta",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Forja de Fontaine con 565 ATQ Base y bono de ATQ%.",
        "weaponId": "14425",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sombra Verde Esmeralda (4 piezas)",
        "type": "BiS Universal",
        "bonus": "-40% RES Elemental para el carry Pyro, Hydro, Electro o Cryo.",
        "reviewedBonus": false
      },
      {
        "set": "Canción de Días Pretéritos (4 piezas)",
        "type": "Alternativa Xiao",
        "bonus": "Suma daño plano adicional a los saltos de Xiao o personajes Anemo/Geo.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía% o ATQ%",
      "goblet": "ATQ%",
      "circlet": "ATQ% (o Bono de Curación)"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (170% - 200% ER)",
      "2. ATQ% y ATQ Plano (Meta: acercarse a 4,000+ ATQ)",
      "3. Prob. Crítica (si usa Favonius)"
    ],
    "talentPriority": "Definitiva (Q) >>> Habilidad Elemental (E) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "17,000",
      "atk": "3,500 – 4,200 ATQ",
      "def": "750",
      "em": "0",
      "er": "175% – 210% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "metaTeams": [
      {
        "name": "Xiao Plunge Premium",
        "comp": "Xiao • Xianyun • Faruzan • Furina",
        "members": [
          "Xiao",
          "Xianyun",
          "Faruzan",
          "Furina"
        ]
      },
      {
        "name": "Gaming Plunge Vape",
        "comp": "Gaming • Xianyun • Furina • Bennett",
        "members": [
          "Gaming",
          "Xianyun",
          "Furina",
          "Bennett"
        ]
      },
      {
        "name": "Hu Tao Plunge",
        "comp": "Hu Tao • Xianyun • Furina • Yelan",
        "members": [
          "Hu Tao",
          "Xianyun",
          "Furina",
          "Yelan"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "17,000",
      "atk": "3,500 – 4,200 ATQ",
      "def": "750",
      "em": "0",
      "er": "175% – 210% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "baseStats": {
      "hp90": 10409,
      "atk90": 335,
      "def90": 580,
      "ascStat": "ATQ%",
      "ascVal": "28.8%"
    },
    "talentsData": {
      "normal": {
        "name": "Loto Etéreo",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          40,
          44.4,
          48.9,
          53.3,
          57.8,
          62.2,
          66.7,
          71.1,
          75.6,
          80,
          84.8,
          89.6,
          94.4
        ]
      },
      "skill": {
        "name": "Salto Nuboso E (Ataque Descendente Grulla)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          170,
          188.9,
          207.8,
          226.7,
          245.6,
          264.4,
          283.3,
          302.2,
          321.1,
          340,
          360.4,
          380.8,
          401.2
        ]
      },
      "burst": {
        "name": "Estrellas del Atardecer Q (Curación Inicial + Buff Descendentes)",
        "scaleStat": "ATK",
        "unit": "% ATQ Curación",
        "mvByLevel": [
          221,
          240.6,
          260.3,
          279.9,
          299.6,
          319.2,
          338.9,
          358.5,
          378.2,
          397.8,
          421.7,
          445.5,
          469.4
        ]
      }
    },
    "statPriority": {
      "sands": "Recarga de Energía% o ATQ%",
      "goblet": "ATQ%",
      "circlet": "ATQ% (o Bono de Curación)",
      "substats": "1. Recarga de Energía% (170% - 200% ER) > 2. ATQ% y ATQ Plano (Meta: acercarse a 4,000+ ATQ) > 3. Prob. Crítica (si usa Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/xianyun-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "xiao",
    "name": {
      "es": "Xiao",
      "en": "Xiao"
    },
    "element": "Anemo",
    "rarity": 5,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Xiao.png",
    "tier": "T2 (B) Main DPS",
    "role": "Hypercarry Anemo en Campo (Saltos Descendentes Masivos en Área)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Multiplicadores de Ataques Descendentes en Q",
    "bestWeapons": [
      {
        "name": "Halcón de Jade",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Prob. Crítica, +22.4% ATQ y +12% daño universal al golpear.",
        "weaponId": "13505",
        "reviewedNote": false
      },
      {
        "name": "Báculo de Homa",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+66.2% Daño Crítico masivo que equilibra sus estadísticas.",
        "weaponId": "13501",
        "reviewedNote": false
      },
      {
        "name": "Lanza del Duelo",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+36.8% Prob. Crítica altísima y bono de ATQ continuo.",
        "weaponId": "13405",
        "reviewedNote": false
      },
      {
        "name": "Borla Negra",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "Lanza de Favonius o Alabarda del Viento para solventar recarga.",
        "weaponId": "11313",
        "reviewedNote": false
      },
      {
        "name": "Alabarda del Viento Epistolar",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Lanza de Favonius o Alabarda del Viento para solventar recarga.",
        "weaponId": "13419",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Deceso del Cinabrio (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "+Hasta 66% de ATQ al perder vida continuamente durante su Definitiva.",
        "reviewedBonus": false
      },
      {
        "set": "Cazador Fantasmal (4 piezas)",
        "type": "BiS con Furina",
        "bonus": "+36% Prob. Crítica permanente por pérdida de vida durante saltos.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Anemo% (o ATQ% con Furina + Xianyun)",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ%",
      "3. Recarga de Energía% (120% – 135% ER)"
    ],
    "talentPriority": "Ataque Normal (Descendentes) = Definitiva (Q) > Habilidad Elemental (E)",
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,100 – 2,500 ATQ",
      "def": "800",
      "em": "0",
      "er": "125% – 135% ER",
      "crit": "75%+ CR / 180%+ CD"
    },
    "metaTeams": [
      {
        "name": "FFXX (Equipo Definitivo de Xiao)",
        "comp": "Xiao • Xianyun • Faruzan • Furina",
        "members": [
          "Xiao",
          "Xianyun",
          "Faruzan",
          "Furina"
        ]
      },
      {
        "name": "Xiao Geo Bros",
        "comp": "Xiao • Faruzan • Zhongli • Bennett",
        "members": [
          "Xiao",
          "Faruzan",
          "Zhongli",
          "Bennett"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,100 – 2,500 ATQ",
      "def": "800",
      "em": "0",
      "er": "125% – 135% ER",
      "crit": "75%+ CR / 180%+ CD"
    },
    "baseStats": {
      "hp90": 12720,
      "atk90": 349,
      "def90": 799,
      "ascStat": "Prob. Crítica",
      "ascVal": "19.2%"
    },
    "talentsData": {
      "normal": {
        "name": "Impulso de Torbellino (Descendente Alto)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          204,
          226.2,
          248.4,
          270.7,
          292.9,
          315.1,
          337.3,
          359.6,
          381.8,
          404,
          428.2,
          452.5,
          476.7
        ]
      },
      "skill": {
        "name": "Viento Lemniscático E (Doble Embestida)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          253,
          275.4,
          297.9,
          320.3,
          342.8,
          365.2,
          387.7,
          410.1,
          432.6,
          455,
          482.3,
          509.6,
          536.9
        ]
      },
      "burst": {
        "name": "Azote de Todos los Males Q (Bono Daño Saltos %)",
        "scaleStat": "ATK",
        "unit": "% Bono Daño",
        "mvByLevel": [
          58.5,
          62.6,
          66.7,
          70.7,
          74.8,
          78.9,
          83,
          87,
          91.1,
          95.2,
          100.9,
          106.6,
          112.3
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Anemo% (o ATQ% con Furina + Xianyun)",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% > 3. Recarga de Energía% (120% – 135% ER)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/xiao-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "xilonen",
    "name": {
      "es": "Xilonen",
      "en": "Xilonen"
    },
    "element": "Geo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Xilonen.png",
    "tier": "T0.5 (S) Support",
    "role": "Soporte Shredder & Healer Geo (Escala con RE y DEF)",
    "roleCategory": "support",
    "scalingType": "DEF",
    "scalingLabel": "Reduce hasta -36% RES elemental; con su firma necesita llegar a 2,500–3,000 DEF",
    "bestWeapons": [
      {
        "name": "Himno de las Cumbres",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "542 ATQ base, 82.7% DEF%; otorga hasta +25.6% Bono Elemental a todo el equipo con ~3,000 DEF.",
        "weaponId": "11516",
        "reviewedNote": true
      },
      {
        "name": "Juramento por la Libertad",
        "rarity": 5,
        "type": "Alternativa Soporte 5★",
        "note": "608 ATQ base, 198 ME; otorga +20% ATQ y +16% Daño Normal/Cargado al activar Cristalización.",
        "weaponId": "11503",
        "reviewedNote": true
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Mejor 4★ General",
        "note": "454 ATQ base, 61.3% RE; genera partículas blancas para aliviar energía del equipo.",
        "weaponId": "11401",
        "reviewedNote": true
      },
      {
        "name": "Flauta de Ezpitzal",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "454 ATQ base, 69.0% DEF%; excelente para llegar a 2,500+ DEF y mejorar curación.",
        "weaponId": "11431",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Scroll of the Hero of Cinder City (4 piezas)",
        "type": "BiS Absoluto",
        "bonus": "+40% Bono Elemental para Pyro/Hydro/Cryo/Electro y Geo al cristalizar en Noctámbulo.",
        "reviewedBonus": true
      },
      {
        "set": "Husk of Opulent Dreams (4 piezas)",
        "type": "Alternativa Sub-DPS/DEF",
        "bonus": "+30% DEF (2p) y hasta +24% DEF / Bono Geo si ya hay otro portador de Pergamino.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía / DEF%",
      "goblet": "DEF%",
      "circlet": "Bono de Curación / DEF%"
    },
    "substatsPriority": [
      "Recarga de Energía (190%+) > DEF% (2,500–3,000) > Prob. Crítica (si usa Favonius)."
    ],
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "18,000",
      "atk": "1,100",
      "def": "2,500 – 3,000 DEF",
      "em": "0",
      "er": "190%+ ER",
      "crit": "Opcional (Solo Favonius)"
    },
    "metaTeams": [
      {
        "name": "Mavuika Derretidos",
        "members": [
          "Mavuika",
          "Citlali",
          "Xilonen",
          "Bennett"
        ],
        "comp": "Mavuika • Citlali • Xilonen • Bennett",
        "note": "Carga Espíritu Noctámbulo de Mavuika rapidísimo mientras aplica -36% RES Pyro."
      },
      {
        "name": "Neuvillette Hipercarry",
        "members": [
          "Neuvillette",
          "Furina",
          "Kazuha",
          "Xilonen"
        ],
        "comp": "Neuvillette • Furina • Kazuha • Xilonen",
        "note": "Doble reducción de RES + Pergamino Natlan + curación para Fanfarria."
      }
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "1,100",
      "def": "2,500 – 3,000 DEF",
      "em": "0",
      "er": "190%+ ER",
      "crit": "Opcional (Solo Favonius)"
    },
    "baseStats": {
      "hp90": 12405,
      "atk90": 275,
      "def90": 930,
      "ascStat": "DEF%",
      "ascVal": "36.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Giro Rítmico",
        "scaleStat": "DEF",
        "unit": "% DEF",
        "mvByLevel": [
          42.5,
          47.2,
          51.9,
          56.7,
          61.4,
          66.1,
          70.8,
          75.6,
          80.3,
          85,
          90.1,
          95.2,
          100.3
        ]
      },
      "skill": {
        "name": "Muestreo Fonográfico E (Reducción RES %)",
        "scaleStat": "DEF",
        "unit": "% RES Shred",
        "mvByLevel": [
          18,
          20,
          22,
          24,
          26,
          28,
          30,
          32,
          34,
          36,
          38.2,
          40.3,
          42.5
        ]
      },
      "burst": {
        "name": "Ritmo Eufórico Q: Curación por Tick",
        "scaleStat": "DEF",
        "unit": "% DEF",
        "mvByLevel": [
          104,
          113.2,
          122.5,
          131.7,
          141,
          150.2,
          159.5,
          168.7,
          178,
          187.2,
          198.4,
          209.7,
          220.9
        ]
      }
    },
    "statPriority": {
      "sands": "Recarga de Energía / DEF%",
      "goblet": "DEF%",
      "circlet": "Bono de Curación / DEF%",
      "substats": "Recarga de Energía (190%+) > DEF% (2,500–3,000) > Prob. Crítica (si usa Favonius)."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/xilonen-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/461997",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "xingqiu",
    "name": {
      "es": "Xingqiu",
      "en": "Xingqiu"
    },
    "element": "Hydro",
    "rarity": 4,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Xingqiu.png",
    "tier": "T1 (A+) Sub-DPS",
    "role": "Off-Field Sub-DPS, Aplicador Hydro & Reductor de Daño",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por Ataque (ATQ%) con Alta Demanda de Recarga",
    "bestWeapons": [
      {
        "name": "Espada de Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "R3+ reinicia la E y genera dobles partículas, resolviendo toda su recarga.",
        "weaponId": "11403",
        "reviewedNote": false
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería sólida si Sacrificio no tiene refinamientos altos.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Cortador de Jade Primordial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Máximo daño personal si el equipo cubre su recarga.",
        "weaponId": "11505",
        "reviewedNote": false
      },
      {
        "name": "Vado del Río Ceniciento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Buena opción F2P de pesca con recarga.",
        "weaponId": "11426",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Emblema del Destino (4 piezas)",
        "type": "BiS Daño Personal",
        "bonus": "Multiplica el daño de cada espada de lluvia según su ER.",
        "reviewedBonus": false
      },
      {
        "set": "Nobleza Obligada (4 piezas)",
        "type": "Soporte Equipo",
        "bonus": "+20% ATQ para todo el equipo si nadie más lo lleva.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía% o ATQ%",
      "goblet": "Bono Daño Hydro%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (180% - 210% con Sacrificio R3+)",
      "2. Prob. Crítica / Daño Crítico",
      "3. ATQ%",
      "4. Maestría Elemental"
    ],
    "talentPriority": "Definitiva (Q) > Habilidad Elemental (E) >>> Ataques Básicos",
    "benchmarks": {
      "hp": "18,000 – 20,000 HP",
      "atk": "1,500 – 1,800 ATQ",
      "def": "750",
      "em": "50 – 100 EM",
      "er": "190% – 220% ER",
      "crit": "60%+ CR / 130%+ CD"
    },
    "metaTeams": [
      {
        "name": "National Team Clásico",
        "comp": "Xiangling • Xingqiu • Bennett • Sucrose",
        "members": [
          "Xiangling",
          "Xingqiu",
          "Bennett",
          "Sucrose"
        ]
      },
      {
        "name": "Hu Tao Double Hydro",
        "comp": "Hu Tao • Xingqiu • Yelan • Zhongli",
        "members": [
          "Hu Tao",
          "Xingqiu",
          "Yelan",
          "Zhongli"
        ]
      },
      {
        "name": "Hyperbloom F2P",
        "comp": "Nahida • Xingqiu • Kuki Shinobu • Alhaitham",
        "members": [
          "Nahida",
          "Xingqiu",
          "Kuki Shinobu",
          "Alhaitham"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "18,000 – 20,000 HP",
      "atk": "1,500 – 1,800 ATQ",
      "def": "750",
      "em": "50 – 100 EM",
      "er": "190% – 220% ER",
      "crit": "60%+ CR / 130%+ CD"
    },
    "baseStats": {
      "hp90": 10222,
      "atk90": 202,
      "def90": 758,
      "ascStat": "ATQ%",
      "ascVal": "24.0%"
    },
    "talentsData": {
      "normal": {
        "name": "Estilo Guhua (Ataque Normal)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          46.6,
          51.7,
          56.7,
          61.8,
          66.8,
          71.9,
          76.9,
          82,
          87,
          92.1,
          97.6,
          103.2,
          108.7
        ]
      },
      "skill": {
        "name": "Espada Guhua: Lluvia Torrencial (E)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          168,
          186.7,
          205.3,
          224,
          242.7,
          261.3,
          280,
          298.7,
          317.3,
          336,
          356.2,
          376.3,
          396.5
        ]
      },
      "burst": {
        "name": "Espada Guhua: Sable de Lluvia (Q)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          54.3,
          61,
          67.8,
          74.5,
          81.3,
          88,
          94.8,
          101.5,
          108.3,
          115,
          121.9,
          128.8,
          135.7
        ]
      }
    },
    "statPriority": {
      "sands": "Recarga de Energía% o ATQ%",
      "goblet": "Bono Daño Hydro%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Recarga de Energía% (180% - 210% con Sacrificio R3+) > 2. Prob. Crítica / Daño Crítico > 3. ATQ% > 4. Maestría Elemental"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/xingqiu-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "yae_miko",
    "name": {
      "es": "Yae Miko",
      "en": "Yae Miko"
    },
    "element": "Electro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Yae.png",
    "tier": "T0 (SS) Sub-DPS",
    "role": "Sub-DPS Electro Off-Field (Conducto Estelar / Hexerei / Aceleración)",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Los buffs de Hexerei mejoraron la duración de sus tótems; en 7.2 brilla en Conducto Estelar con ATQ%/ATQ%/CRIT",
    "bestWeapons": [
      {
        "name": "Axioma de la Kagura",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "608 ATQ base, 66.2% Daño Crítico; hasta +36% Daño Elemental Skill y +12% Bono Elemental.",
        "weaponId": "14509",
        "reviewedNote": true
      },
      {
        "name": "Sueños de las Mil Noches",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "542 ATQ base, 265 ME; excelente en Aceleración/Dendro y bufa ME grupal.",
        "weaponId": "14511",
        "reviewedNote": true
      },
      {
        "name": "Pergamino Celestial",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base, 33.1% Prob./ATQ; sólido aporte de ATQ y +12% Bono Elemental.",
        "weaponId": "14501",
        "reviewedNote": true
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Mejor 4★ Gacha",
        "note": "510 ATQ base, 55.1% Daño Crítico; aprovecha cualquiera de los 3 bufos en rotación rápida.",
        "weaponId": "14402",
        "reviewedNote": true
      },
      {
        "name": "Fluencia Impoluta",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "565 ATQ base, 27.6% ATQ%; +8% a +20% Bono Elemental tras usar Elemental con curación.",
        "weaponId": "14425",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Golden Troupe (4 piezas)",
        "type": "BiS Universal",
        "bonus": "+20% Daño Skill (2p); +50% extra off-field para maximizar sus tótems.",
        "reviewedBonus": true
      },
      {
        "set": "Disenchantment in Deep Shadows (4 piezas)",
        "type": "BiS Conducto Estelar",
        "bonus": "+18% ATQ (2p); +40% Daño Conducto Estelar y +16% Prob. Crítica gratis.",
        "reviewedBonus": true
      },
      {
        "set": "Gilded Dreams (2 piezas) + Gladiator's Finale (2 piezas)",
        "type": "Alternativa Mixta",
        "bonus": "+80 Maestría Elemental y +18% ATQ fácil de armar mientras completas set de 4 piezas.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ% / Maestría Elemental",
      "goblet": "ATQ% (Estelar) / Bono Daño Electro",
      "circlet": "Daño Crítico / Prob. Crítica"
    },
    "substatsPriority": [
      "Daño Crítico ≥ Prob. Crítica > ATQ% / Maestría Elemental > Recarga de Energía (130%–140%)."
    ],
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "16,500",
      "atk": "2,000+ ATQ",
      "def": "750",
      "em": "100 – 200 ME",
      "er": "130%–140% (2 Electro) / 160%+ (Solo)",
      "crit": "60% – 70% CR / 175%+ CD"
    },
    "metaTeams": [
      {
        "name": "Carry Dual Estelar 7.3",
        "members": [
          "Anastasia",
          "Dánica",
          "Yae Miko",
          "Odette"
        ],
        "comp": "Anastasia • Dánica • Yae Miko • Odette",
        "note": "Aplicación Electro constante fuera de campo para Anastasia en Modo Honor dentro del meta v7.3."
      },
      {
        "name": "Conducto Estelar Premium 7.2",
        "members": [
          "Sandrone",
          "Yae Miko",
          "Nicole",
          "Qiqi"
        ],
        "comp": "Sandrone • Yae Miko • Nicole • Qiqi",
        "note": "Su mejor equipo en 7.2: Conducto Estelar continuo potenciado por Nicole y Qiqi."
      },
      {
        "name": "Conducto Estelar Mitya",
        "members": [
          "Mitya",
          "Yae Miko",
          "Odette",
          "Valeri"
        ],
        "comp": "Mitya • Yae Miko • Odette • Valeri",
        "note": "Doble Electro Estelar con gran sinergia off-field junto a Odette y Valeri."
      }
    ],
    "recommendedPanel": {
      "hp": "16,500",
      "atk": "2,000+ ATQ",
      "def": "750",
      "em": "100 – 200 ME",
      "er": "130%–140% (2 Electro) / 160%+ (Solo)",
      "crit": "60% – 70% CR / 175%+ CD"
    },
    "baseStats": {
      "hp90": 10372,
      "atk90": 340,
      "def90": 569,
      "ascStat": "Prob. Crítica",
      "ascVal": "19.2%"
    },
    "talentsData": {
      "normal": {
        "name": "Espíritu Devorazorro",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          39.7,
          44.1,
          48.5,
          52.9,
          57.3,
          61.8,
          66.2,
          70.6,
          75,
          79.4,
          84.2,
          88.9,
          93.7
        ]
      },
      "skill": {
        "name": "Evocación Yakan: Daño Tótem Nivel 3 (Por Rayo)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          88,
          97.2,
          106.4,
          115.5,
          124.7,
          133.9,
          143.1,
          152.2,
          161.4,
          170.6,
          180.8,
          191.1,
          201.3
        ]
      },
      "burst": {
        "name": "Gran Arte Secreto Q: Relámpago Tenko Nuke (4 Impactos)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          260,
          283.1,
          306.2,
          329.3,
          352.4,
          375.6,
          398.7,
          421.8,
          444.9,
          468,
          496.1,
          524.2,
          552.2
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ% / Maestría Elemental",
      "goblet": "ATQ% (Estelar) / Bono Daño Electro",
      "circlet": "Daño Crítico / Prob. Crítica",
      "substats": "Daño Crítico ≥ Prob. Crítica > ATQ% / Maestría Elemental > Recarga de Energía (130%–140%)."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/yae-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/327533",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Equipo 7.3 actualizado con Anastasia y Dánica."
      ]
    }
  },
  {
    "id": "yelan",
    "name": {
      "es": "Yelan",
      "en": "Yelan"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Yelan.png",
    "tier": "T1 (A+) Sub-DPS",
    "role": "Off-Field Sub-DPS & Buffer de Daño Progresivo",
    "roleCategory": "sub_dps",
    "scalingType": "HP",
    "scalingLabel": "Escalado 100% Vida Máxima (HP%) — El ATQ es inútil",
    "bestWeapons": [
      {
        "name": "Aqua Simulacra",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+88.2% Daño Crítico y +20% Daño universal (requiere reloj de ER%).",
        "weaponId": "15508",
        "reviewedNote": false
      },
      {
        "name": "Arco de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Mejor arma global en C0 para asegurar rotaciones con Definitiva.",
        "weaponId": "15401",
        "reviewedNote": false
      },
      {
        "name": "Estrella Invernal",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+33.1% Prob. Crítica y fuerte aumento de daño en Habilidad Elemental y Definitiva.",
        "weaponId": "15507",
        "reviewedNote": false
      },
      {
        "name": "Elegía del Fin",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Elegía aporta gran recarga y buff de ATQ y EM a todo el equipo.",
        "weaponId": "15503",
        "reviewedNote": false
      },
      {
        "name": "Último Acorde",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Aumenta drásticamente el daño de E y Q si ya tiene suficiente ER.",
        "weaponId": "15402",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Emblema del Destino (4 piezas)",
        "type": "BiS Indiscutible",
        "bonus": "Convierte la Recarga de Energía en hasta +75% Daño en la Definitiva.",
        "reviewedBonus": false
      },
      {
        "set": "2p Vida+20% + 2p Hydro+15%",
        "type": "Alternativa C1+",
        "bonus": "Excelente daño equilibrado en composiciones Doble Hydro.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía% (con Aqua) o Vida% (con Favonius)",
      "goblet": "Bono Daño Hydro%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (180% - 220% en C0)",
      "2. Prob. Crítica / Daño Crítico (1:2)",
      "3. Vida% (hasta 35,000 HP)",
      "❌ ATQ% no hace nada"
    ],
    "talentPriority": "Definitiva (Q) > Habilidad Elemental (E) >>> Ataques Normales",
    "benchmarks": {
      "hp": "32,000 – 36,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0 – 60 EM",
      "er": "180% – 210% ER",
      "crit": "70%+ CR / 150%+ CD"
    },
    "metaTeams": [
      {
        "name": "Hu Tao Double Hydro",
        "comp": "Hu Tao • Xingqiu • Yelan • Zhongli",
        "members": [
          "Hu Tao",
          "Xingqiu",
          "Yelan",
          "Zhongli"
        ]
      },
      {
        "name": "Alhaitham Hyperbloom",
        "comp": "Alhaitham • Nahida • Yelan • Kuki Shinobu",
        "members": [
          "Alhaitham",
          "Nahida",
          "Yelan",
          "Kuki Shinobu"
        ]
      },
      {
        "name": "Raiden National",
        "comp": "Raiden Shogun • Yelan • Xiangling • Bennett",
        "members": [
          "Raiden Shogun",
          "Yelan",
          "Xiangling",
          "Bennett"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "32,000 – 36,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0 – 60 EM",
      "er": "180% – 210% ER",
      "crit": "70%+ CR / 150%+ CD"
    },
    "baseStats": {
      "hp90": 14450,
      "atk90": 244,
      "def90": 547,
      "ascStat": "Prob. Crítica",
      "ascVal": "19.2%"
    },
    "talentsData": {
      "normal": {
        "name": "Flecha Acechadora (Disparo Cargado)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          11.6,
          12.6,
          13.6,
          14.7,
          15.7,
          16.7,
          17.8,
          18.8,
          19.8,
          20.8,
          22,
          23.3,
          24.5
        ]
      },
      "skill": {
        "name": "Atadura Salvavidas (Lazo E)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          22.6,
          24.6,
          26.6,
          28.6,
          30.6,
          32.7,
          34.7,
          36.7,
          38.7,
          40.7,
          43.1,
          45.6,
          48
        ]
      },
      "burst": {
        "name": "Dado Clarividente (Daño por Proyectil Q)",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          4.9,
          5.3,
          5.7,
          6.2,
          6.6,
          7,
          7.5,
          7.9,
          8.3,
          8.8,
          9.3,
          9.9,
          10.4
        ]
      }
    },
    "statPriority": {
      "sands": "Recarga de Energía% (con Aqua) o Vida% (con Favonius)",
      "goblet": "Bono Daño Hydro%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Recarga de Energía% (180% - 220% en C0) > 2. Prob. Crítica / Daño Crítico (1:2) > 3. Vida% (hasta 35,000 HP) > ❌ ATQ% no hace nada"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/yelan-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "yoimiya",
    "name": {
      "es": "Yoimiya",
      "en": "Yoimiya"
    },
    "element": "Pyro",
    "rarity": 5,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Yoimiya.png",
    "tier": "T3 (C) Main DPS",
    "role": "Hypercarry Pyro Monobjetivo (Ataques Normales Ametralladora)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Multiplicador Infusión E en Ataques Normales",
    "bestWeapons": [
      {
        "name": "Agitador del Relámpago",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+66.2% Daño Crítico, +20% ATQ y hasta +40% daño en Ataques Normales.",
        "weaponId": "15509",
        "reviewedNote": false
      },
      {
        "name": "Herrumbre",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "R5 otorga un descomunal +80% de daño en Ataques Normales, casi igualando a las 5★.",
        "weaponId": "15405",
        "reviewedNote": false
      },
      {
        "name": "Aqua Simulacra",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks de Crítico excepcionales.",
        "weaponId": "15508",
        "reviewedNote": false
      },
      {
        "name": "Alas Celestiales",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Stat-sticks de Crítico excepcionales.",
        "weaponId": "15501",
        "reviewedNote": false
      },
      {
        "name": "Tirachinas",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+31.2% Prob. Crítica y +60% daño normal a corta distancia (usar con Bennett).",
        "weaponId": "11320",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Reminiscencia de la Purificación (4 piezas)",
        "type": "BiS Óptimo",
        "bonus": "+50% Daño en Ataques Normales durante toda la duración de su habilidad E.",
        "reviewedBonus": false
      },
      {
        "set": "Bruja Carmesí en Llamas (4 piezas)",
        "type": "Alternativa Vape",
        "bonus": "+15% Bono Pyro y +15% Daño en Vaporizados continuos.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ% (o EM en Vaporizado)",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Prob. Crítica% / Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ%",
      "3. Maestría Elemental (80 – 150 EM)",
      "4. Recarga (baja prioridad con Reminiscencia)"
    ],
    "talentPriority": "Ataque Normal (NA) >>> Habilidad Elemental (E) >>> Definitiva (Q)",
    "benchmarks": {
      "hp": "17,000",
      "atk": "2,000 – 2,400 ATQ",
      "def": "750",
      "em": "80 – 160 EM",
      "er": "100% – 115% ER",
      "crit": "75%+ CR / 170%+ CD"
    },
    "metaTeams": [
      {
        "name": "Yoimiya Vape",
        "comp": "Yoimiya • Yelan • Xingqiu • Zhongli",
        "members": [
          "Yoimiya",
          "Yelan",
          "Xingqiu",
          "Zhongli"
        ]
      },
      {
        "name": "Yoimiya Overload con Chevreuse",
        "comp": "Yoimiya • Chevreuse • Fischl • Bennett",
        "members": [
          "Yoimiya",
          "Chevreuse",
          "Fischl",
          "Bennett"
        ]
      },
      {
        "name": "Yoimiya Monopyro",
        "comp": "Yoimiya • Bennett • Yun Jin • Zhongli",
        "members": [
          "Yoimiya",
          "Bennett",
          "Yun Jin",
          "Zhongli"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "17,000",
      "atk": "2,000 – 2,400 ATQ",
      "def": "750",
      "em": "80 – 160 EM",
      "er": "100% – 115% ER",
      "crit": "75%+ CR / 170%+ CD"
    },
    "baseStats": {
      "hp90": 10164,
      "atk90": 323,
      "def90": 615,
      "ascStat": "Prob. Crítica",
      "ascVal": "19.2%"
    },
    "talentsData": {
      "normal": {
        "name": "Fuego Artificial Pirotécnico (Combo Normal)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          63.6,
          70.7,
          77.7,
          84.8,
          91.9,
          98.9,
          106,
          113.1,
          120.1,
          127.2,
          134.8,
          142.5,
          150.1
        ]
      },
      "skill": {
        "name": "Danza de la Pólvora E (% Multiplicador Normal)",
        "scaleStat": "ATK",
        "unit": "% Daño",
        "mvByLevel": [
          137.9,
          140.5,
          143.2,
          145.8,
          148.5,
          151.1,
          153.8,
          156.4,
          159.1,
          161.7,
          171.4,
          181.1,
          190.8
        ]
      },
      "burst": {
        "name": "Saxifraga Dorada Q (Daño de Marca)",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          122,
          135.6,
          149.1,
          162.7,
          176.2,
          189.8,
          203.3,
          216.9,
          230.4,
          244,
          258.6,
          273.3,
          287.9
        ]
      }
    },
    "statPriority": {
      "sands": "ATQ% (o EM en Vaporizado)",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Prob. Crítica% / Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% > 3. Maestría Elemental (80 – 150 EM) > 4. Recarga (baja prioridad con Reminiscencia)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/yoimiya-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "zhongli",
    "name": {
      "es": "Zhongli",
      "en": "Zhongli"
    },
    "element": "Geo",
    "rarity": 5,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Zhongli.png",
    "tier": "T1.5 (A) Support",
    "role": "Escudo Indestructible & Reductor de Resistencias Universal (-20% All RES)",
    "roleCategory": "healer_shielder",
    "scalingType": "HP",
    "scalingLabel": "Escalado 100% Vida Máxima (HP%) para el escudo • Daño de Q escala con HP y ATQ",
    "bestWeapons": [
      {
        "name": "Borla Negra",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "Arma 3★ que aporta +46.9% Vida Máxima, ideal para superar los 50,000 HP.",
        "weaponId": "11313",
        "reviewedNote": false
      },
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Genera partículas neutras para el equipo manteniendo un escudo sólido.",
        "weaponId": "13407",
        "reviewedNote": false
      },
      {
        "name": "Báculo de Homa",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Vida Máx, Daño Crítico masivo y excelente daño en la Definitiva.",
        "weaponId": "13501",
        "reviewedNote": false
      },
      {
        "name": "Cruz de Kitain",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Regenera energía pasivamente.",
        "weaponId": "13414",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Tenacidad de la Geoarmada (4 piezas)",
        "type": "BiS Soporte",
        "bonus": "+20% ATQ para todo el equipo y +30% Protección de Escudo con el pilar E.",
        "reviewedBonus": false
      },
      {
        "set": "Instructor (4 piezas)",
        "type": "Soporte Reacciones",
        "bonus": "+120 Maestría Elemental para equipos de Hu Tao o Navia al cristalizar.",
        "reviewedBonus": false
      },
      {
        "set": "2p Tenacidad + 2p Vourukasha",
        "type": "Escudo Dios (55k+ HP)",
        "bonus": "+40% Vida Máxima total para un escudo imposible de romper.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Vida%",
      "goblet": "Vida% (o Bono Geo en Híbrido)",
      "circlet": "Vida% (o Prob. CR con Favonius)"
    },
    "substatsPriority": [
      "1. Vida% y Vida Plana",
      "2. Recarga de Energía% (si se usa la Definitiva)",
      "3. Prob. Crítica (para Favonius)"
    ],
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) >>> Ataques Normales (No subir)",
    "benchmarks": {
      "hp": "45,000 – 54,000 HP",
      "atk": "1,200",
      "def": "750",
      "em": "0",
      "er": "130% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "metaTeams": [
      {
        "name": "Hu Tao Double Hydro",
        "comp": "Hu Tao • Xingqiu • Yelan • Zhongli",
        "members": [
          "Hu Tao",
          "Xingqiu",
          "Yelan",
          "Zhongli"
        ]
      },
      {
        "name": "Navia Geo Bros",
        "comp": "Navia • Zhongli • Bennett • Xiangling",
        "members": [
          "Navia",
          "Zhongli",
          "Bennett",
          "Xiangling"
        ]
      },
      {
        "name": "Tighnari Spread",
        "comp": "Tighnari • Yae Miko • Nahida • Zhongli",
        "members": [
          "Tighnari",
          "Yae Miko",
          "Nahida",
          "Zhongli"
        ]
      }
    ],
    "recommendedPanel": {
      "hp": "45,000 – 54,000 HP",
      "atk": "1,200",
      "def": "750",
      "em": "0",
      "er": "130% ER",
      "crit": "40%+ CR (con Favonius) / No req."
    },
    "baseStats": {
      "hp90": 14695,
      "atk90": 251,
      "def90": 738,
      "ascStat": "Bono Geo",
      "ascVal": "28.8%"
    },
    "talentsData": {
      "normal": {
        "name": "Lluvia de Piedra",
        "scaleStat": "ATK",
        "unit": "% ATQ",
        "mvByLevel": [
          30.8,
          34.2,
          37.6,
          41.1,
          44.5,
          47.9,
          51.3,
          54.8,
          58.2,
          61.6,
          65.3,
          69,
          72.7
        ]
      },
      "skill": {
        "name": "Dominus Lapidis: Absorción Escudo E",
        "scaleStat": "HP",
        "unit": "% Vida Máx",
        "mvByLevel": [
          12.8,
          13.9,
          15.1,
          16.2,
          17.4,
          18.5,
          19.6,
          20.8,
          21.9,
          23,
          24.4,
          25.8,
          27.1
        ]
      },
      "burst": {
        "name": "Lluvia Estelar Q (Nuke de Meteorito)",
        "scaleStat": "HP",
        "unit": "% Vida Máx + ATQ",
        "mvByLevel": [
          401,
          456.4,
          511.9,
          567.3,
          622.8,
          678.2,
          733.7,
          789.1,
          844.6,
          900,
          954,
          1008,
          1062
        ]
      }
    },
    "statPriority": {
      "sands": "Vida%",
      "goblet": "Vida% (o Bono Geo en Híbrido)",
      "circlet": "Vida% (o Prob. CR con Favonius)",
      "substats": "1. Vida% y Vida Plana > 2. Recarga de Energía% (si se usa la Definitiva) > 3. Prob. Crítica (para Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/zhongli-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "columbina",
    "name": {
      "es": "Columbina (Damselette)",
      "en": "Columbina"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Columbina.png",
    "tier": "T0 (SS) Sub-DPS",
    "role": "Habilitadora Universal y Sub-DPS Hydro de Reacciones Lunares (Escala HP)",
    "roleCategory": "sub_dps",
    "scalingType": "HP",
    "scalingLabel": "Buffs Lunares alcanzan su tope en 35,000 HP; prioridad HP% y ER%",
    "bestWeapons": [
      {
        "name": "Nocturno tras el Velo",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "88.2% Daño Crítico; +HP%, restaura Energía y aumenta Daño Crítico de reacciones Lunares.",
        "weaponId": "14522",
        "reviewedNote": true
      },
      {
        "name": "Relicario de la Verdad",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "88.2% Daño Crítico, +8% Prob. Crítica y +80 ME.",
        "weaponId": "14521",
        "reviewedNote": true
      },
      {
        "name": "Jade Sacrificial",
        "rarity": 4,
        "type": "Mejor 4★ Pase",
        "note": "36.8% Prob. Crítica y hasta +64% HP Máx y +80 ME fuera de campo.",
        "weaponId": "14424",
        "reviewedNote": true
      },
      {
        "name": "Prototipo Ámbar",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "41.3% Vida%, regenera Energía para su Definitiva y cura al equipo.",
        "weaponId": "14406",
        "reviewedNote": true
      },
      {
        "name": "Códice de Favonius",
        "rarity": 4,
        "type": "Opción 4★ Batería",
        "note": "45.9% Recarga de Energía y partículas blancas para el equipo.",
        "weaponId": "14401",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Silken Moon's Serenade (4 piezas)",
        "type": "BiS Soporte Lunar",
        "bonus": "+20% ER (2p); +60/120 ME al equipo y +10% Daño Lunar activable off-field.",
        "reviewedBonus": true
      },
      {
        "set": "Aubade of Morningstar and Moon (4 piezas)",
        "type": "BiS Daño Off-Field",
        "bonus": "+80 ME (2p); +20%/60% Daño de Reacción Lunar mientras está fuera de campo.",
        "reviewedBonus": true
      },
      {
        "set": "Night of the Sky's Unveiling (4 piezas)",
        "type": "Variante Driver",
        "bonus": "+80 ME y +15%/30% Prob. Crítica si juega en campo (Florecimiento Lunar).",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Vida% / Recarga de Energía",
      "goblet": "Vida% (o Bono Hydro en Vaporizado)",
      "circlet": "Prob. Crítica / Daño Crítico"
    },
    "substatsPriority": [
      "Vida% (hasta 35,000 HP) > Recarga (160–180%+) > Prob. Crítica > Daño Crítico > ME."
    ],
    "recommendedPanel": {
      "hp": "30,000 – 35,000 HP",
      "atk": "1,100",
      "def": "750",
      "em": "100 – 200 ME",
      "er": "160%+ (arma ER) / 180%+",
      "crit": "60% – 80% CR / 160% – 200%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E) ≥ Definitiva (Q) >>> Ataques Normales",
    "metaTeams": [
      {
        "name": "Electrocargado Lunar",
        "members": [
          "Columbina",
          "Flins",
          "Ineffa",
          "Sucrose"
        ],
        "comp": "Columbina • Flins • Ineffa • Sucrose",
        "note": "Núcleo Lunar-Charged con Flins e Ineffa."
      },
      {
        "name": "Cristalización Lunar",
        "members": [
          "Columbina",
          "Zibai",
          "Linnea",
          "Illuga"
        ],
        "comp": "Columbina • Zibai • Linnea • Illuga",
        "note": "Habilita Cristalización Lunar para Zibai."
      },
      {
        "name": "Florecimiento Lunar",
        "members": [
          "Columbina",
          "Lauma",
          "Nefer",
          "Kuki Shinobu"
        ],
        "comp": "Columbina • Lauma • Nefer • Kuki Shinobu",
        "note": "Núcleo Lunar-Bloom con Nefer y Lauma."
      }
    ],
    "statPriority": {
      "sands": "Vida% / Recarga de Energía",
      "goblet": "Vida% (o Bono Hydro en Vaporizado)",
      "circlet": "Prob. Crítica / Daño Crítico",
      "substats": "Vida% (hasta 35,000 HP) > Recarga (160–180%+) > Prob. Crítica > Daño Crítico > ME."
    },
    "benchmarks": {
      "hp": "30,000 – 35,000 HP",
      "atk": "1,100",
      "def": "750",
      "em": "100 – 200 ME",
      "er": "160%+ (arma ER) / 180%+",
      "crit": "60% – 80% CR / 160% – 200%+ CD"
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/382106",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "sandrone",
    "name": {
      "es": "Sandrone (Marionette)",
      "en": "Sandrone"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_MarionetteNew.png",
    "tier": "T0 (SS) Main DPS",
    "role": "Hypercarry Cryo de Conducto Estelar (Ataques Cargados + Autómata)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escala con ATQ (pasiva A4 convierte ATQ en ME hasta 2,000 ATQ)",
    "bestWeapons": [
      {
        "name": "Llave de la Trascendencia",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "674 ATQ base, 44.1% Daño Crítico; +28% ATQ y hasta +48% Daño de Conducto y Torbellino Estelar con Cargados.",
        "weaponId": "12516",
        "reviewedNote": true
      },
      {
        "name": "Mil Soles Abrasadores",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "741 ATQ base, 11% Prob. Crítica; +28% Daño Crítico y +20% ATQ tras Skill o Burst.",
        "weaponId": "12514",
        "reviewedNote": true
      },
      {
        "name": "Sentenciadora",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base, 22.1% Prob. Crítica y +20% ATQ pasivo.",
        "weaponId": "12512",
        "reviewedNote": true
      },
      {
        "name": "Sombra de la Marea",
        "rarity": 4,
        "type": "Mejor 4★ Forja",
        "note": "41.3% ATQ% y +24–48% ATQ adicional tras recibir curación.",
        "weaponId": "12425",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Disenchantment in Deep Shadows (4 piezas)",
        "type": "BiS Absoluto",
        "bonus": "+18% ATQ; +40% Daño de Conducto Estelar y +16% Prob. Crítica al golpear afectados.",
        "reviewedBonus": true
      },
      {
        "set": "Gilded Dreams (4 piezas)",
        "type": "Alternativa",
        "bonus": "+80 ME y hasta +150 ME / +42% ATQ según composición elemental.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ% / Maestría Elemental",
      "goblet": "ATQ% / Maestría Elemental",
      "circlet": "Daño Crítico ≥ Prob. Crítica"
    },
    "substatsPriority": [
      "Recarga (125–145%) > Daño Crítico > Prob. Crítica > ATQ% (hasta 2,000+) > Maestría Elemental."
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,000+ ATQ",
      "def": "800",
      "em": "150 – 200 ME",
      "er": "125% – 145% ER",
      "crit": "30–40% base (sin set/asc.) / 180%+ CD"
    },
    "talentPriority": "Ataques Normales (Cargados) > Definitiva (Q) > Habilidad Elemental (E)",
    "metaTeams": [
      {
        "name": "Conducto Estelar 7.3 con Dánica",
        "members": [
          "Sandrone",
          "Dánica",
          "Yae Miko",
          "Odette"
        ],
        "comp": "Sandrone • Dánica • Yae Miko • Odette",
        "note": "Dánica eleva la comodidad y el daño de Sandrone con escudo, Electro fuera de campo y reducción de RES."
      },
      {
        "name": "Conducto Estelar Premium",
        "members": [
          "Sandrone",
          "Yae Miko",
          "Odette",
          "Alyosha"
        ],
        "comp": "Sandrone • Yae Miko • Odette • Alyosha",
        "note": "Techo de daño actual de Snezhnaya con Yae Miko C1+, Odette y Alyosha."
      },
      {
        "name": "Conducto Estelar Accesible",
        "members": [
          "Sandrone",
          "Beidou",
          "Sucrose",
          "Qiqi"
        ],
        "comp": "Sandrone • Beidou • Sucrose • Qiqi",
        "note": "Variante F2P haciendo doble cambio con Sacarosa para mantener buffs."
      }
    ],
    "statPriority": {
      "sands": "ATQ% / Maestría Elemental",
      "goblet": "ATQ% / Maestría Elemental",
      "circlet": "Daño Crítico ≥ Prob. Crítica",
      "substats": "Recarga (125–145%) > Daño Crítico > Prob. Crítica > ATQ% (hasta 2,000+) > Maestría Elemental."
    },
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,000+ ATQ",
      "def": "800",
      "em": "150 – 200 ME",
      "er": "125% – 145% ER",
      "crit": "30–40% base (sin set/asc.) / 180%+ CD"
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/382107",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Equipo 7.3 actualizado con Dánica."
      ]
    }
  },
  {
    "id": "chasca",
    "name": {
      "es": "Chasca",
      "en": "Chasca"
    },
    "element": "Anemo",
    "rarity": 5,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Chasca.png",
    "tier": "T1 (A+) Main DPS",
    "role": "Hypercarry Anemo & Proyectiles Multi-Elementales en Cañón Volador",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Balas Espirituales de Colores",
    "bestWeapons": [
      {
        "name": "Pluma Carmesí Buitreastral",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Crítico y daño a proyectiles multi-elementales.",
        "weaponId": "15514",
        "reviewedNote": false
      },
      {
        "name": "El Primer Gran Número de Magia",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Daño Crítico y ATQ por aliados.",
        "weaponId": "15512",
        "reviewedNote": false
      },
      {
        "name": "Aqua Simulacra",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+88.2% Daño Crítico y +20% daño universal.",
        "weaponId": "15508",
        "reviewedNote": false
      },
      {
        "name": "Rompecadenas",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+ATQ% y bono por miembros de distinta región.",
        "weaponId": "15431",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Códice de Obsidiana (4 piezas)",
        "type": "BiS Natlan",
        "bonus": "+40% Prob. Crítica masiva en modo de vuelo de Espíritu de la Noche.",
        "reviewedBonus": false
      },
      {
        "set": "Cazador Fantasmal (4 piezas)",
        "type": "BiS con Furina",
        "bonus": "+36% Prob. Crítica.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Anemo% o ATQ%",
      "circlet": "Daño Crítico% o Prob. Crítica%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ% (1,900 – 2,300 ATQ)",
      "3. Recarga de Energía% (120% ER)",
      "4. Maestría Elemental"
    ],
    "recommendedPanel": {
      "hp": "18,000 HP",
      "atk": "2,100 – 2,400 ATQ",
      "def": "750 DEF",
      "em": "100 – 160 EM",
      "er": "120% – 130% ER",
      "crit": "70%+ CR / 180%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E) > Ataque Normal > Definitiva (Q)",
    "metaTeams": [
      {
        "name": "Chasca Rainbow Cannon",
        "members": [
          "Chasca",
          "Furina",
          "Mavuika",
          "Shenhe"
        ],
        "comp": "Chasca • Furina • Mavuika • Shenhe"
      },
      {
        "name": "Chasca Electro-Charged Swirl",
        "members": [
          "Chasca",
          "Ororon",
          "Furina",
          "Bennett"
        ],
        "comp": "Chasca • Ororon • Furina • Bennett"
      }
    ],
    "benchmarks": {
      "hp": "18,000 HP",
      "atk": "2,100 – 2,400 ATQ",
      "def": "750 DEF",
      "em": "100 – 160 EM",
      "er": "120% – 130% ER",
      "crit": "70%+ CR / 180%+ CD"
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Anemo% o ATQ%",
      "circlet": "Daño Crítico% o Prob. Crítica%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% (1,900 – 2,300 ATQ) > 3. Recarga de Energía% (120% ER) > 4. Maestría Elemental"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/chasca-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "ororon",
    "name": {
      "es": "Ororon",
      "en": "Ororon"
    },
    "element": "Electro",
    "rarity": 4,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Olorun.png",
    "tier": "T1.5 (A) Sub-DPS",
    "role": "Soporte Electro de Natlan • Daño Pasivo en Electrocargados y Buffer de Recarga",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Ojos del Abismo",
    "bestWeapons": [
      {
        "name": "Elegía del Fin",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Recarga de energía y buff masivo de +100 EM y +20% ATQ al equipo.",
        "weaponId": "15503",
        "reviewedNote": false
      },
      {
        "name": "Arco de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Generación inagotable de partículas de energía blanca.",
        "weaponId": "15401",
        "reviewedNote": false
      },
      {
        "name": "Último Acorde",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+48% daño en Habilidad Elemental y Definitiva.",
        "weaponId": "15402",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Pergamino del Héroe de la Ciudad de las Cenizas (4p)",
        "type": "BiS Natlan",
        "bonus": "+40% Bono Daño Elemental a los elementos activados.",
        "reviewedBonus": false
      },
      {
        "set": "Emblema del Destino (4 piezas)",
        "type": "BiS Sub-DPS",
        "bonus": "+75% Daño en la Definitiva según Recarga de Energía.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ% o Recarga de Energía%",
      "goblet": "Bono Daño Electro%",
      "circlet": "Prob. Crítica% o Daño Crítico%"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (170% – 200% ER)",
      "2. Prob. Crítica / Daño Crítico (1:2)",
      "3. ATQ% (1,600 – 1,900 ATQ)",
      "4. Maestría Elemental"
    ],
    "recommendedPanel": {
      "hp": "17,000 HP",
      "atk": "1,800 ATQ",
      "def": "700 DEF",
      "em": "100 – 160 EM",
      "er": "180% – 200% ER",
      "crit": "60%+ CR / 130%+ CD"
    },
    "talentPriority": "Definitiva (Q) = Habilidad Elemental (E) >>> Básicos",
    "metaTeams": [
      {
        "name": "Ororon Electro-Charged Flash",
        "members": [
          "Chasca",
          "Ororon",
          "Furina",
          "Xilonen"
        ],
        "comp": "Chasca • Ororon • Furina • Xilonen"
      },
      {
        "name": "Ororon Overload Blitz",
        "members": [
          "Clorinde",
          "Ororon",
          "Chevreuse",
          "Xiangling"
        ],
        "comp": "Clorinde • Ororon • Chevreuse • Xiangling"
      }
    ],
    "benchmarks": {
      "hp": "17,000 HP",
      "atk": "1,800 ATQ",
      "def": "700 DEF",
      "em": "100 – 160 EM",
      "er": "180% – 200% ER",
      "crit": "60%+ CR / 130%+ CD"
    },
    "statPriority": {
      "sands": "ATQ% o Recarga de Energía%",
      "goblet": "Bono Daño Electro%",
      "circlet": "Prob. Crítica% o Daño Crítico%",
      "substats": "1. Recarga de Energía% (170% – 200% ER) > 2. Prob. Crítica / Daño Crítico (1:2) > 3. ATQ% (1,600 – 1,900 ATQ) > 4. Maestría Elemental"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/ororon-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "emilie",
    "name": {
      "es": "Émilie (Emilie)",
      "en": "Emilie"
    },
    "element": "Dendro",
    "rarity": 5,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Emilie.png",
    "tier": "T1 (A+) Sub-DPS",
    "role": "Perfumista de Fontaine • Sub-DPS Dendro Especialista en Quemadura y Daño Fuera de Campo",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Frascos de Fragancia",
    "bestWeapons": [
      {
        "name": "Elegía Lumidulce",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y hasta +60% Daño amplificado continuo con Quemadura.",
        "weaponId": "13513",
        "reviewedNote": false
      },
      {
        "name": "Báculo de las Arenas Escarlatas",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Altísimo stat-stick de Prob. o Daño Crítico.",
        "weaponId": "13511",
        "reviewedNote": false
      },
      {
        "name": "Báculo de Homa",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Altísimo stat-stick de Prob. o Daño Crítico.",
        "weaponId": "13501",
        "reviewedNote": false
      },
      {
        "name": "Lanza del Duelo",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+36.8% Prob. Crítica sólida.",
        "weaponId": "13405",
        "reviewedNote": false
      },
      {
        "name": "La Captura",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+32% Daño y +12% CR en la Definitiva con alta Recarga.",
        "weaponId": "13415",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Ensoñación Inacabada (4 piezas)",
        "type": "BiS Exclusivo Quemadura",
        "bonus": "+50% Daño infligido continuo al quemar enemigos.",
        "reviewedBonus": false
      },
      {
        "set": "Recuerdos del Bosque (4 piezas)",
        "type": "BiS Reducción RES",
        "bonus": "-30% Resistencia Dendro a todos los enemigos.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Dendro%",
      "circlet": "Prob. Crítica% o Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ% (2,000 – 2,400 ATQ)",
      "3. Recarga de Energía% (130% – 150% ER)",
      "4. Maestría Elemental (80 – 140 EM)"
    ],
    "recommendedPanel": {
      "hp": "18,000 HP",
      "atk": "2,200 – 2,500 ATQ",
      "def": "800 DEF",
      "em": "100 – 150 EM",
      "er": "130% – 150% ER",
      "crit": "75%+ CR / 170%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E - Frasco Lumidulce) > Definitiva (Q) >>> Básicos",
    "metaTeams": [
      {
        "name": "Emilie Kinich Burning Squad",
        "members": [
          "Kinich",
          "Emilie",
          "Xiangling",
          "Bennett"
        ],
        "comp": "Kinich • Emilie • Xiangling • Bennett"
      },
      {
        "name": "Emilie Burn-Melt Ganyu",
        "members": [
          "Ganyu",
          "Emilie",
          "Dehya",
          "Bennett"
        ],
        "comp": "Ganyu • Emilie • Dehya • Bennett"
      },
      {
        "name": "Emilie Burn-Vape Wriothesley",
        "members": [
          "Wriothesley",
          "Emilie",
          "Thoma",
          "Bennett"
        ],
        "comp": "Wriothesley • Emilie • Thoma • Bennett"
      }
    ],
    "benchmarks": {
      "hp": "18,000 HP",
      "atk": "2,200 – 2,500 ATQ",
      "def": "800 DEF",
      "em": "100 – 150 EM",
      "er": "130% – 150% ER",
      "crit": "75%+ CR / 170%+ CD"
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Dendro%",
      "circlet": "Prob. Crítica% o Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% (2,000 – 2,400 ATQ) > 3. Recarga de Energía% (130% – 150% ER) > 4. Maestría Elemental (80 – 140 EM)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/emilie-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "sethos",
    "name": {
      "es": "Sethos",
      "en": "Sethos"
    },
    "element": "Electro",
    "rarity": 4,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Sethos.png",
    "tier": "T3 (C) Main DPS",
    "role": "Tirador Electro de Sumeru • Flechas Perforantes de Carga Rápida o Disparos de Energía",
    "roleCategory": "main_dps",
    "scalingType": "EM",
    "scalingLabel": "Escalado Dual por Maestría Elemental (EM) & ATQ",
    "bestWeapons": [
      {
        "name": "Cazador del Callejón",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Aumento masivo de Maestría Elemental tras consumir energía.",
        "weaponId": "15410",
        "reviewedNote": false
      },
      {
        "name": "Cimentador de Nubes",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Aumento masivo de Maestría Elemental tras consumir energía.",
        "weaponId": "15426",
        "reviewedNote": false
      },
      {
        "name": "Tirachinas",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+31.2% Prob. Crítica y +60% Daño en disparos directos.",
        "weaponId": "11320",
        "reviewedNote": false
      },
      {
        "name": "Aqua Simulacra",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Estadísticas críticas legendarias.",
        "weaponId": "15508",
        "reviewedNote": false
      },
      {
        "name": "El Primer Gran Número de Magia",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Estadísticas críticas legendarias.",
        "weaponId": "15512",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Orquesta del Errante (4 piezas)",
        "type": "BiS Disparos Cargados",
        "bonus": "+80 EM y +35% Daño continuo en Ataques Cargados con Arco.",
        "reviewedBonus": false
      },
      {
        "set": "Sueños Áureos (4 piezas)",
        "type": "BiS Maestría",
        "bonus": "+Hasta 230 de Maestría Elemental en equipos multi-elemento.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Maestría Elemental",
      "goblet": "Bono Daño Electro%",
      "circlet": "Prob. Crítica% o Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. Maestría Elemental (300 – 450 EM)",
      "3. ATQ% (1,300 – 1,600 ATQ)",
      "4. Recarga de Energía% (120% ER)"
    ],
    "recommendedPanel": {
      "hp": "16,000 HP",
      "atk": "1,400 ATQ",
      "def": "650 DEF",
      "em": "350 – 450 EM",
      "er": "120% – 130% ER",
      "crit": "70%+ CR / 160%+ CD"
    },
    "talentPriority": "Ataque Normal (Disparos) = Habilidad Elemental (E) = Definitiva (Q)",
    "metaTeams": [
      {
        "name": "Sethos Aggravate Sniper",
        "members": [
          "Sethos",
          "Nahida",
          "Fischl",
          "Zhongli"
        ],
        "comp": "Sethos • Nahida • Fischl • Zhongli"
      },
      {
        "name": "Sethos Quickbloom",
        "members": [
          "Sethos",
          "Furina",
          "Baizhu",
          "Nahida"
        ],
        "comp": "Sethos • Furina • Baizhu • Nahida"
      }
    ],
    "benchmarks": {
      "hp": "16,000 HP",
      "atk": "1,400 ATQ",
      "def": "650 DEF",
      "em": "350 – 450 EM",
      "er": "120% – 130% ER",
      "crit": "70%+ CR / 160%+ CD"
    },
    "statPriority": {
      "sands": "Maestría Elemental",
      "goblet": "Bono Daño Electro%",
      "circlet": "Prob. Crítica% o Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. Maestría Elemental (300 – 450 EM) > 3. ATQ% (1,300 – 1,600 ATQ) > 4. Recarga de Energía% (120% ER)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/sethos-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "kachina",
    "name": {
      "es": "Kachina",
      "en": "Kachina"
    },
    "element": "Geo",
    "rarity": 4,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Kachina.png",
    "tier": "T3 (C) Sub-DPS",
    "role": "Piloto del Turbogiro de Natlan • Portadora Estelar del Pergamino del Héroe",
    "roleCategory": "buffer",
    "scalingType": "DEF",
    "scalingLabel": "Escalado por Defensa (DEF%) y Taladro Turbogiro",
    "bestWeapons": [
      {
        "name": "Estela Iridiscente",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+DEF% masiva tras usar Habilidad Elemental.",
        "weaponId": "13431",
        "reviewedNote": false
      },
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería de energía para todo el equipo.",
        "weaponId": "13407",
        "reviewedNote": false
      },
      {
        "name": "Retribución de la Justicia",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Vida y energía al recibir curación.",
        "weaponId": "13425",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Pergamino del Héroe de la Ciudad de las Cenizas (4p)",
        "type": "BiS Obligatorio Buffer",
        "bonus": "+40% Bono Daño Elemental continuo a todo el equipo al activar reacciones de Espíritu Nocturno.",
        "reviewedBonus": false
      },
      {
        "set": "Cáscara de Sueños Opulentos (4 piezas)",
        "type": "Daño Personal DEF",
        "bonus": "+54% DEF y +24% Bono Geo.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "DEF% o Recarga de Energía%",
      "goblet": "DEF% o Bono Daño Geo%",
      "circlet": "DEF% o Prob. Crítica% (Favonius)"
    },
    "substatsPriority": [
      "1. DEF% y DEF Plana (2,000 – 2,500 DEF)",
      "2. Recarga de Energía% (170% – 200% ER)",
      "3. Prob. Crítica (40%+ si usa Favonius)"
    ],
    "recommendedPanel": {
      "hp": "17,000 HP",
      "atk": "950 ATQ",
      "def": "2,200 – 2,600 DEF",
      "em": "50 EM",
      "er": "180% – 200% ER",
      "crit": "40%+ CR"
    },
    "talentPriority": "Habilidad Elemental (E - Turbogiro) > Definitiva (Q) >>> Básicos",
    "metaTeams": [
      {
        "name": "Kachina Mualani Vaporize",
        "members": [
          "Mualani",
          "Kachina",
          "Xiangling",
          "Furina"
        ],
        "comp": "Mualani • Kachina • Xiangling • Furina"
      },
      {
        "name": "Kachina Navia Geo Core",
        "members": [
          "Navia",
          "Kachina",
          "Xiangling",
          "Bennett"
        ],
        "comp": "Navia • Kachina • Xiangling • Bennett"
      }
    ],
    "benchmarks": {
      "hp": "17,000 HP",
      "atk": "950 ATQ",
      "def": "2,200 – 2,600 DEF",
      "em": "50 EM",
      "er": "180% – 200% ER",
      "crit": "40%+ CR"
    },
    "statPriority": {
      "sands": "DEF% o Recarga de Energía%",
      "goblet": "DEF% o Bono Daño Geo%",
      "circlet": "DEF% o Prob. Crítica% (Favonius)",
      "substats": "1. DEF% y DEF Plana (2,000 – 2,500 DEF) > 2. Recarga de Energía% (170% – 200% ER) > 3. Prob. Crítica (40%+ si usa Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/kachina-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "iansan",
    "name": {
      "es": "Iansán (Iansan)",
      "en": "Iansan"
    },
    "element": "Electro",
    "rarity": 4,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Iansan.png",
    "tier": "T0 (SS) Support",
    "role": "Soporte Buffer de ATQ Electro (Escala con ATQ% y Movilidad del Carry)",
    "roleCategory": "support",
    "scalingType": "ATK",
    "scalingLabel": "Su Definitiva otorga ATQ plano rivalizando con Bennett para carries móviles",
    "bestWeapons": [
      {
        "name": "Sinfonista de Aromas",
        "rarity": 5,
        "type": "BiS Firma/Soporte",
        "note": "608 ATQ base; suma +12%–24% ATQ y otorga bono de ATQ al equipo tras curar.",
        "weaponId": "13514",
        "reviewedNote": true
      },
      {
        "name": "Pacificadora del Desastre",
        "rarity": 5,
        "type": "BiS ATQ Máximo",
        "note": "741 ATQ base, 16.5% ATQ%; el mayor ATQ base del juego para maximizar el techo del bufo.",
        "weaponId": "13507",
        "reviewedNote": true
      },
      {
        "name": "Charla en el Pabellón",
        "rarity": 4,
        "type": "Mejor 4★ Evento",
        "note": "565 ATQ base, 30.6% RE; +20%–40% ATQ tras Elemental más Recarga perfecta.",
        "weaponId": "13432",
        "reviewedNote": true
      },
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Mejor 4★ Gacha",
        "note": "565 ATQ base, 30.6% RE; genera partículas blancas para reducir necesidades de energía.",
        "weaponId": "13407",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Scroll of the Hero of Cinder City (4 piezas)",
        "type": "BiS Natlan",
        "bonus": "Regenera energía en Explosiones Noctámbulas y da +40% Bono Elemental al equipo.",
        "reviewedBonus": true
      },
      {
        "set": "Noblesse Oblige (4 piezas)",
        "type": "Alternativa ATQ",
        "bonus": "+20% ATQ al equipo durante 12s si otro aliado Natlan ya porta Pergamino.",
        "reviewedBonus": true
      },
      {
        "set": "Gladiator's Finale (2 piezas) + Shimenawa's Reminiscence (2 piezas)",
        "type": "Alternativa Mixta",
        "bonus": "+36% ATQ combinado si requieres alcanzar los 2,500+ ATQ sin set de 4p.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ% / Recarga de Energía",
      "goblet": "ATQ%",
      "circlet": "ATQ%"
    },
    "substatsPriority": [
      "Recarga de Energía (hasta umbral) > ATQ% > Prob. Crítica (si usa Favonius)."
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,500+ ATQ",
      "def": "750",
      "em": "0",
      "er": "180%–200%+ (140%–160% con Doble Electro)",
      "crit": "Opcional (Solo Favonius)"
    },
    "talentPriority": "Definitiva (Q) >>> Habilidad Elemental (E) >>> Ataques Normales",
    "metaTeams": [
      {
        "name": "Varesa Sobrecarga Durin (Meta 7.2)",
        "members": [
          "Varesa",
          "Durin",
          "Chevreuse",
          "Iansan"
        ],
        "comp": "Varesa • Durin • Chevreuse • Iansan",
        "note": "El mejor equipo de Varesa en 7.2: Iansan aporta ATQ plano, Cinder City (+40% Electro/Pyro) y cons. energética."
      },
      {
        "name": "Varesa Sobrecarga Mavuika",
        "members": [
          "Varesa",
          "Mavuika",
          "Chevreuse",
          "Iansan"
        ],
        "comp": "Varesa • Mavuika • Chevreuse • Iansan",
        "note": "Doble núcleo Natlan en Sobrecarga con gran pico de daño desde el inicio de la rotación."
      },
      {
        "name": "Varesa Hipercarry Móvil",
        "members": [
          "Varesa",
          "Iansan",
          "Furina",
          "Xianyun"
        ],
        "comp": "Varesa • Iansan • Furina • Xianyun",
        "note": "Los Descendentes de Varesa mantienen al máximo el medidor noctámbulo de Iansan."
      },
      {
        "name": "Mavuika Derretido",
        "members": [
          "Mavuika",
          "Iansan",
          "Citlali",
          "Bennett"
        ],
        "comp": "Mavuika • Iansan • Citlali • Bennett",
        "note": "Doble bufo de ATQ masivo para maximizar las rotaciones de Mavuika."
      }
    ],
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,500+ ATQ",
      "def": "750",
      "em": "0",
      "er": "180%–200%+ (140%–160% con Doble Electro)",
      "crit": "Opcional (Solo Favonius)"
    },
    "statPriority": {
      "sands": "ATQ% / Recarga de Energía",
      "goblet": "ATQ%",
      "circlet": "ATQ%",
      "substats": "Recarga de Energía (hasta umbral) > ATQ% > Prob. Crítica (si usa Favonius)."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-12-07",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/iansan-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/345881",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "lyney",
    "name": {
      "es": "Lyney",
      "en": "Lyney"
    },
    "element": "Pyro",
    "rarity": 5,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Liney.png",
    "tier": "T2 (B) Main DPS",
    "role": "Hypercarry Pyro de Ataques Cargados • Especialista en Equipos Mono Pyro",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Bonificación por Pyro en Enemigo",
    "bestWeapons": [
      {
        "name": "El Primer Gran Número de Magia",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+66.2% Daño Crítico y +ATQ% por personajes Pyro.",
        "weaponId": "15512",
        "reviewedNote": false
      },
      {
        "name": "Aqua Simulacra",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+88.2% Daño Crítico y +20% daño.",
        "weaponId": "15508",
        "reviewedNote": false
      },
      {
        "name": "Serenata del Sosiego",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+32% Daño tras recibir curación.",
        "weaponId": "15425",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Cazador Fantasmal (4 piezas)",
        "type": "BiS Absoluto",
        "bonus": "+36% Prob. Crítica masiva al consumir o recuperar Vida con sus flechas de gato.",
        "reviewedBonus": false
      },
      {
        "set": "Virtuoso Corredor de Lava (4 piezas)",
        "type": "BiS Mono Pyro",
        "bonus": "+35% Daño continuo contra enemigos afectados por Pyro.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Daño Crítico%"
    },
    "substatsPriority": [
      "1. Daño Crítico% y Prob. Crítica% (1:2)",
      "2. ATQ% (2,100 – 2,500 ATQ)",
      "3. Recarga de Energía% (120% – 130% ER)"
    ],
    "recommendedPanel": {
      "hp": "18,000 HP",
      "atk": "2,200 – 2,500 ATQ",
      "def": "750 DEF",
      "em": "50 EM",
      "er": "120% – 130% ER",
      "crit": "65%+ CR / 220%+ CD"
    },
    "talentPriority": "Ataque Normal (Flecha Ocultagatos) >>> Definitiva (Q) = Elemental (E)",
    "metaTeams": [
      {
        "name": "Lyney Mono Pyro Sovereign",
        "members": [
          "Lyney",
          "Xiangling",
          "Bennett",
          "Kaedehara Kazuha"
        ],
        "comp": "Lyney • Xiangling • Bennett • Kaedehara Kazuha"
      },
      {
        "name": "Lyney Shielded Pyro",
        "members": [
          "Lyney",
          "Zhongli",
          "Bennett",
          "Xiangling"
        ],
        "comp": "Lyney • Zhongli • Bennett • Xiangling"
      }
    ],
    "benchmarks": {
      "hp": "18,000 HP",
      "atk": "2,200 – 2,500 ATQ",
      "def": "750 DEF",
      "em": "50 EM",
      "er": "120% – 130% ER",
      "crit": "65%+ CR / 220%+ CD"
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Daño Crítico%",
      "substats": "1. Daño Crítico% y Prob. Crítica% (1:2) > 2. ATQ% (2,100 – 2,500 ATQ) > 3. Recarga de Energía% (120% – 130% ER)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/lyney-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "lynette",
    "name": {
      "es": "Lynette",
      "en": "Lynette"
    },
    "element": "Anemo",
    "rarity": 4,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Linette.png",
    "tier": "T2 (B) Sub-DPS",
    "role": "Soporte Anemo de Fontaine • Provocación de Gato con Sombrero y Sombra Verde",
    "roleCategory": "buffer",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Dispersión Ousia",
    "bestWeapons": [
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería para rotación continua de la Definitiva.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Espada de Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Permite dos carreras sombrías consecutivas.",
        "weaponId": "11403",
        "reviewedNote": false
      },
      {
        "name": "Vado del Río Ceniciento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Alta Recarga de Energía y Prob. Crítica en E.",
        "weaponId": "11426",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sombra Verde Esmeralda (4 piezas)",
        "type": "BiS Obligatorio",
        "bonus": "-40% RES Elemental al elemento dispersado.",
        "reviewedBonus": false
      },
      {
        "set": "Nobleza Obligada (4 piezas)",
        "type": "Buff de Equipo",
        "bonus": "+20% ATQ para todo el equipo tras usar Q.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía% o ATQ%",
      "goblet": "Bono Daño Anemo%",
      "circlet": "Prob. Crítica% o Daño Crítico%"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (180% – 210% ER)",
      "2. Prob. Crítica / Daño Crítico (1:2)",
      "3. ATQ% y Maestría Elemental"
    ],
    "recommendedPanel": {
      "hp": "17,000 HP",
      "atk": "1,500 ATQ",
      "def": "700 DEF",
      "em": "100 – 180 EM",
      "er": "190% – 210% ER",
      "crit": "55%+ CR / 120%+ CD"
    },
    "talentPriority": "Definitiva (Q) > Habilidad Elemental (E) >>> Básicos",
    "metaTeams": [
      {
        "name": "Lynette National Swirl",
        "members": [
          "Xiangling",
          "Xingqiu",
          "Bennett",
          "Lynette"
        ],
        "comp": "Xiangling • Xingqiu • Bennett • Lynette"
      },
      {
        "name": "Lynette Fontaine Freeze",
        "members": [
          "Freminet",
          "Furina",
          "Charlotte",
          "Lynette"
        ],
        "comp": "Freminet • Furina • Charlotte • Lynette"
      }
    ],
    "benchmarks": {
      "hp": "17,000 HP",
      "atk": "1,500 ATQ",
      "def": "700 DEF",
      "em": "100 – 180 EM",
      "er": "190% – 210% ER",
      "crit": "55%+ CR / 120%+ CD"
    },
    "statPriority": {
      "sands": "Recarga de Energía% o ATQ%",
      "goblet": "Bono Daño Anemo%",
      "circlet": "Prob. Crítica% o Daño Crítico%",
      "substats": "1. Recarga de Energía% (180% – 210% ER) > 2. Prob. Crítica / Daño Crítico (1:2) > 3. ATQ% y Maestría Elemental"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/lynette-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "cyno",
    "name": {
      "es": "Cyno (General Mahamatra)",
      "en": "Cyno"
    },
    "element": "Electro",
    "rarity": 5,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Cyno.png",
    "tier": "T0 (SS) Main DPS",
    "role": "Main DPS Electro On-Field (Conducto Estelar / Aceleración / Quickbloom)",
    "roleCategory": "main_dps",
    "scalingType": "EM",
    "scalingLabel": "Conversión híbrida ATQ/ME; en 7.2 brilla en Conducto Estelar con Desencanto en las Sombras",
    "bestWeapons": [
      {
        "name": "Báculo de las Arenas Escarlatas",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "542 ATQ base, 44.1% Prob. Crítica; convierte hasta 136% de su ME en ATQ adicional tras golpear con Elemental.",
        "weaponId": "13511",
        "reviewedNote": true
      },
      {
        "name": "Báculo de Homa",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "608 ATQ base, 66.2% Daño Crítico; +20% Vida y gran bono de ATQ adicional.",
        "weaponId": "13501",
        "reviewedNote": true
      },
      {
        "name": "Halcón de Jade",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base, 22.1% Prob. Crítica; acumula cargas de ATQ y +12% Daño en combos rápidos.",
        "weaponId": "13505",
        "reviewedNote": true
      },
      {
        "name": "Balada de los Fiordos",
        "rarity": 4,
        "type": "Mejor 4★ PB",
        "note": "510 ATQ base, 27.6% Prob. Crítica; +120 ME R1 (240 R5) con 3 elementos distintos en equipo.",
        "weaponId": "13424",
        "reviewedNote": true
      },
      {
        "name": "Borla Blanca",
        "rarity": 3,
        "type": "Mejor F2P (3★)",
        "note": "401 ATQ base, 23.4% Prob. Crítica; +48% Daño de Ataques Normales R5 durante su Definitiva.",
        "weaponId": "11312",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Disenchantment in Deep Shadows (4 piezas)",
        "type": "BiS Conducto Estelar",
        "bonus": "+18% ATQ (2p); +80% Superconductor, +40% Conducto Estelar y +16% Prob. Crítica gratis en equipo Estelar.",
        "reviewedBonus": true
      },
      {
        "set": "Gilded Dreams (4 piezas)",
        "type": "Alternativa Aceleración",
        "bonus": "+80 ME (2p); otorga hasta +150 ME y ATQ% en equipos Dendro/Quickbloom.",
        "reviewedBonus": true
      },
      {
        "set": "Thundering Fury (4 piezas)",
        "type": "Alternativa Electro",
        "bonus": "+15% Bono Electro; reduce CD de su Elemental para más partículas y daño Electro.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Maestría Elemental / ATQ%",
      "goblet": "ATQ% (Estelar) / Bono Daño Electro",
      "circlet": "Daño Crítico / Prob. Crítica"
    },
    "substatsPriority": [
      "Daño Crítico > Prob. Crítica > Maestría Elemental > Recarga de Energía (130%–150%)."
    ],
    "recommendedPanel": {
      "hp": "19,000",
      "atk": "1,800+ ATQ",
      "def": "850",
      "em": "300 – 500 ME",
      "er": "130% – 150% ER",
      "crit": "60% – 70% CR / 175%+ CD"
    },
    "talentPriority": "Definitiva (Q) >>> Habilidad Elemental (E) >>> Ataques Normales (Ignorar)",
    "metaTeams": [
      {
        "name": "Conducto Estelar 7.3 (Anastasia & Dánica)",
        "members": [
          "Cyno",
          "Anastasia",
          "Dánica",
          "Odette"
        ],
        "comp": "Cyno • Anastasia • Dánica • Odette",
        "note": "Mejor techo de Cyno en v7.3: Anastasia (Modo Amor), Dánica (escudo/shred) y Odette sostienen Conducto Estelar."
      },
      {
        "name": "Conducto Estelar 7.2",
        "members": [
          "Cyno",
          "Yae Miko",
          "Odette",
          "Valeri"
        ],
        "comp": "Cyno • Yae Miko • Odette • Valeri",
        "note": "Nueva composición SS 7.2 centrada en Conducto Estelar con alto escalado de ATQ y Crítico."
      },
      {
        "name": "Conducto Estelar Mitya (Premium 7.2)",
        "members": [
          "Cyno",
          "Odette",
          "Yae Miko",
          "Mitya"
        ],
        "comp": "Cyno • Odette • Yae Miko • Mitya",
        "note": "Variante ofensiva con Mitya y Odette maximizando las reacciones de Conducto Estelar en ventana extendida."
      }
    ],
    "benchmarks": {
      "hp": "19,000",
      "atk": "1,800+ ATQ",
      "def": "850",
      "em": "300 – 500 ME",
      "er": "130% – 150% ER",
      "crit": "60% – 70% CR / 175%+ CD"
    },
    "statPriority": {
      "sands": "Maestría Elemental / ATQ%",
      "goblet": "ATQ% (Estelar) / Bono Daño Electro",
      "circlet": "Daño Crítico / Prob. Crítica",
      "substats": "Daño Crítico > Prob. Crítica > Maestría Elemental > Recarga de Energía (130%–150%)."
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/cyno-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/315233",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Equipo principal actualizado al meta 7.3 con Anastasia y Dánica."
      ]
    }
  },
  {
    "id": "dehya",
    "name": {
      "es": "Dehya",
      "en": "Dehya"
    },
    "element": "Pyro",
    "rarity": 5,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Dehya.png",
    "tier": "T2 (B) Support",
    "role": "Guerrera Pyro del Desierto • Mitigación de Daño, Resistencia a la Interrupción & Crepitar",
    "roleCategory": "healer_shield",
    "scalingType": "HP",
    "scalingLabel": "Escalado Híbrido por Vida Máxima (HP%) & ATQ",
    "bestWeapons": [
      {
        "name": "Emblema del Mar de Juncos",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Prob. Crítica, +Vida% y enorme bono de ATQ al recibir daño.",
        "weaponId": "12511",
        "reviewedNote": false
      },
      {
        "name": "Gran Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería de recarga para solucionar su coste de Definitiva.",
        "weaponId": "12401",
        "reviewedNote": false
      },
      {
        "name": "Segadora de la Lluvia",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+165 Maestría y +36% Daño contra Hydro/Pyro.",
        "weaponId": "12405",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Tenacidad de la Geoarmada (4 piezas)",
        "type": "BiS Soporte Equipo",
        "bonus": "+20% Vida Máx y +20% ATQ para el equipo al impactar su campo de llamas.",
        "reviewedBonus": false
      },
      {
        "set": "Emblema del Destino (4 piezas)",
        "type": "BiS DPS Nuke",
        "bonus": "Máximo daño en su ráfaga de puñetazos ardientes.",
        "reviewedBonus": false
      },
      {
        "set": "Flor Olvidada del Paraíso (4 piezas)",
        "type": "BiS Crepitar / Burgeon",
        "bonus": "+80% Daño de Reacción de Crepitar continuo.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Vida% o Maestría Elemental (Burgeon) o ER%",
      "goblet": "Bono Daño Pyro% o Vida% o EM",
      "circlet": "Prob. Crítica% o Vida% o EM"
    },
    "substatsPriority": [
      "1. Vida% y Vida Plana (35,000 – 42,000 HP)",
      "2. Recarga de Energía% (170% – 200% ER)",
      "3. Prob. Crítica / Daño Crítico (1:2)",
      "4. Maestría Elemental"
    ],
    "recommendedPanel": {
      "hp": "36,000 – 42,000 HP",
      "atk": "1,500 ATQ",
      "def": "800 DEF",
      "em": "100 – 200 EM (800+ en Burgeon)",
      "er": "180% – 200% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E - Cerco Ígneo) > Definitiva (Q) >>> Básicos",
    "metaTeams": [
      {
        "name": "Dehya Burn-Melt Ganyu",
        "members": [
          "Ganyu",
          "Dehya",
          "Nahida",
          "Bennett"
        ],
        "comp": "Ganyu • Dehya • Nahida • Bennett"
      },
      {
        "name": "Dehya Burgeon Core",
        "members": [
          "Dehya",
          "Neuvillette",
          "Nahida",
          "Baizhu"
        ],
        "comp": "Dehya • Neuvillette • Nahida • Baizhu"
      }
    ],
    "benchmarks": {
      "hp": "36,000 – 42,000 HP",
      "atk": "1,500 ATQ",
      "def": "800 DEF",
      "em": "100 – 200 EM (800+ en Burgeon)",
      "er": "180% – 200% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "statPriority": {
      "sands": "Vida% o Maestría Elemental (Burgeon) o ER%",
      "goblet": "Bono Daño Pyro% o Vida% o EM",
      "circlet": "Prob. Crítica% o Vida% o EM",
      "substats": "1. Vida% y Vida Plana (35,000 – 42,000 HP) > 2. Recarga de Energía% (170% – 200% ER) > 3. Prob. Crítica / Daño Crítico (1:2) > 4. Maestría Elemental"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/dehya-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "klee",
    "name": {
      "es": "Klee",
      "en": "Klee"
    },
    "element": "Pyro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Klee.png",
    "tier": "T0.5 (S) Main DPS",
    "role": "Main DPS Pyro Explosivo (Bufo del Aquelarre / Hexerei)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "El bufo Hexerei agiliza sus Ataques Cargados gratuitos y potencia combos Vaporizado / Sobrecarga.",
    "bestWeapons": [
      {
        "name": "Oración Perdida a los Vientos Sagrados",
        "rarity": 5,
        "type": "BiS 5★",
        "note": "608 ATQ base, 33.1% Prob. Crítica, velocidad de movimiento y hasta +32% Bono Elemental en campo.",
        "weaponId": "14502",
        "reviewedNote": true
      },
      {
        "name": "Axioma de la Kagura",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "608 ATQ base, 66.2% Daño Crítico; excelente stat-stick y bono a sus Bombas Saltarinas (E).",
        "weaponId": "14509",
        "reviewedNote": true
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Mejor 4★ Gacha",
        "note": "510 ATQ base, 55.1% Daño Crítico; pico explosivo de daño en rotaciones cortas.",
        "weaponId": "14402",
        "reviewedNote": true
      },
      {
        "name": "Cuentos de Dodoco",
        "rarity": 4,
        "type": "Mejor 4★ Evento",
        "note": "Armas clásica de evento que potencia directamente sus Ataques Cargados tras golpear con Normales.",
        "weaponId": "14413",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "A Day Carved from Rising Winds (4 piezas)",
        "type": "BiS Hexerei",
        "bonus": "+18% ATQ (2p); +25% ATQ y +20% Prob. Crítica con el Rito Secreto en cualquier equipo con otro Hexerei.",
        "reviewedBonus": true
      },
      {
        "set": "Crimson Witch of Flames (4 piezas)",
        "type": "Alternativa Vaporizado",
        "bonus": "+15% Bono Pyro y daño aumentado en Vaporizados y Sobrecarga.",
        "reviewedBonus": true
      },
      {
        "set": "Marechaussee Hunter (4 piezas)",
        "type": "BiS con Furina",
        "bonus": "+36% Prob. Crítica y +15% Daño Normal/Cargado cuando juega junto a Furina.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Prob. Crítica% o Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ% (2,000 – 2,400 ATQ)",
      "3. Maestría Elemental (100 – 160 EM en Vaporizado)",
      "4. Recarga de Energía% (115%–125% ER)"
    ],
    "recommendedPanel": {
      "hp": "17,000 HP",
      "atk": "2,100 – 2,400 ATQ",
      "def": "750 DEF",
      "em": "100 – 180 EM",
      "er": "115% – 130% ER",
      "crit": "70%+ CR / 165%+ CD"
    },
    "talentPriority": "Ataque Normal (Bombas) = Habilidad Elemental (E) = Definitiva (Q)",
    "metaTeams": [
      {
        "name": "Klee Aquelarre Vaporizado",
        "members": [
          "Klee",
          "Durin",
          "Mona",
          "Sucrose"
        ],
        "comp": "Klee • Durin • Mona • Sucrose",
        "note": "Equipo insignia de Aquelarre: Omen extendido de Mona + reducción de RES/ME de Sucrose y doble Pyro con Durin."
      },
      {
        "name": "Klee Sobrecarga Hexerei",
        "members": [
          "Klee",
          "Durin",
          "Fischl",
          "Chevreuse"
        ],
        "comp": "Klee • Durin • Fischl • Chevreuse",
        "note": "Sobrecarga comodísima que mezcla los bufos de Chevreuse con la pasiva de Aquelarre de Durin y Fischl."
      },
      {
        "name": "Klee Furina Aquelarre",
        "members": [
          "Klee",
          "Furina",
          "Albedo",
          "Bennett"
        ],
        "comp": "Klee • Furina • Albedo • Bennett",
        "note": "Núcleo Vaporizado con Cazador Fantasmal, Flor Solar Geo de Albedo y Fanfarria."
      }
    ],
    "benchmarks": {
      "hp": "17,000 HP",
      "atk": "2,100 – 2,400 ATQ",
      "def": "750 DEF",
      "em": "100 – 180 EM",
      "er": "115% – 130% ER",
      "crit": "70%+ CR / 165%+ CD"
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Prob. Crítica% o Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% (2,000 – 2,400 ATQ) > 3. Maestría Elemental (100 – 160 EM) > 4. Recarga de Energía% (115%–125% ER)"
    },
    "review": {
      "date": "2026-12-07",
      "targetVersion": "7.2",
      "status": "verified",
      "sourceUrl": "https://keqingmains.com/q/klee-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://www.prydwen.gg/genshin-impact/characters/klee",
        "spirifly_builds MCP"
      ],
      "sourceConsulted": true,
      "changes": [
        "Actualizada a T0.5 (S) con bufo de Aquelarre (Rising Winds 4p, Marechaussee con Furina y equipos con Durin/Mona/Chevreuse)."
      ],
      "pending": [],
      "hideUnverifiedBenchmarks": false,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-12-07"
    }
  },
  {
    "id": "charlotte",
    "name": {
      "es": "Charlotte",
      "en": "Charlotte"
    },
    "element": "Cryo",
    "rarity": 4,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Charlotte.png",
    "tier": "T1.5 (A) Support",
    "role": "Periodista de Fontaine • Curación Instantánea para todo el Equipo con Flash Fotográfico",
    "roleCategory": "healer_shield",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Flash Fotográfico",
    "bestWeapons": [
      {
        "name": "Códice de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Alivia su alto coste de energía en la Definitiva.",
        "weaponId": "14401",
        "reviewedNote": false
      },
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+48% ATQ para tu Main DPS.",
        "weaponId": "11316",
        "reviewedNote": false
      },
      {
        "name": "Ojo del Juramento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Aporte de ATQ y Recarga de Energía.",
        "weaponId": "14415",
        "reviewedNote": false
      },
      {
        "name": "Prototipo Ámbar",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Aporte de ATQ y Recarga de Energía.",
        "weaponId": "14406",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "type": "BiS Buffer Equipo",
        "bonus": "+20% ATQ para todos los aliados tras usar su flash fotográfico.",
        "reviewedBonus": false
      },
      {
        "set": "Doncella Amada (4 piezas)",
        "type": "Máxima Curación",
        "bonus": "Curación masiva de emergencia.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía% o ATQ%",
      "goblet": "ATQ%",
      "circlet": "Bono Curación% o Prob. Crítica% (Favonius)"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (200% – 240% ER)",
      "2. ATQ% (1,800 – 2,200 ATQ)",
      "3. Prob. Crítica (si usa Favonius)"
    ],
    "recommendedPanel": {
      "hp": "16,500 HP",
      "atk": "1,900 – 2,200 ATQ",
      "def": "700 DEF",
      "em": "50 EM",
      "er": "210% – 240% ER",
      "crit": "45%+ CR"
    },
    "talentPriority": "Definitiva (Q - Foto de Primera Plana) >>> Habilidad Elemental (E) > Básicos",
    "metaTeams": [
      {
        "name": "Charlotte Furina Freeze Engine",
        "members": [
          "Wriothesley",
          "Furina",
          "Charlotte",
          "Kaedehara Kazuha"
        ],
        "comp": "Wriothesley • Furina • Charlotte • Kaedehara Kazuha"
      },
      {
        "name": "Charlotte Neuvillette Freeze",
        "members": [
          "Neuvillette",
          "Furina",
          "Charlotte",
          "Kaedehara Kazuha"
        ],
        "comp": "Neuvillette • Furina • Charlotte • Kaedehara Kazuha"
      }
    ],
    "benchmarks": {
      "hp": "16,500 HP",
      "atk": "1,900 – 2,200 ATQ",
      "def": "700 DEF",
      "em": "50 EM",
      "er": "210% – 240% ER",
      "crit": "45%+ CR"
    },
    "statPriority": {
      "sands": "Recarga de Energía% o ATQ%",
      "goblet": "ATQ%",
      "circlet": "Bono Curación% o Prob. Crítica% (Favonius)",
      "substats": "1. Recarga de Energía% (200% – 240% ER) > 2. ATQ% (1,800 – 2,200 ATQ) > 3. Prob. Crítica (si usa Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/charlotte-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "kirara",
    "name": {
      "es": "Kirara",
      "en": "Kirara"
    },
    "element": "Dendro",
    "rarity": 4,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Momoka.png",
    "tier": "T1.5 (A) Support",
    "role": "Repartidora de Komaniya Express • Escudo de Caja de Gato Indestructible y Aplicación Dendro",
    "roleCategory": "healer_shield",
    "scalingType": "HP",
    "scalingLabel": "Escalado por Vida Máxima (HP%) & Escudo de Caja Nekomata",
    "bestWeapons": [
      {
        "name": "Llave de la Coronación",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+66.2% Vida Máx masiva y conversión de Vida a Maestría para el equipo.",
        "weaponId": "11511",
        "reviewedNote": false
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Recarga de energía y partículas para rotaciones perfectas.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Espada de Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Recarga de energía y partículas para rotaciones perfectas.",
        "weaponId": "11403",
        "reviewedNote": false
      },
      {
        "name": "Espada de Madera",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Suelta hojas que otorgan hasta 120 de Maestría Elemental al DPS.",
        "weaponId": "11417",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Recuerdos del Bosque (4 piezas)",
        "type": "BiS Soporte Dendro",
        "bonus": "-30% Resistencia Dendro al golpear a los enemigos en modo caja.",
        "reviewedBonus": false
      },
      {
        "set": "Tenacidad de la Geoarmada (4 piezas)",
        "type": "Escudo y Buff",
        "bonus": "+20% Vida Máx y +20% ATQ para el equipo.",
        "reviewedBonus": false
      },
      {
        "set": "Instructor (4 piezas)",
        "type": "BiS Buffer EM",
        "bonus": "+120 Maestría Elemental para todo el equipo tras provocar reacciones.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Vida%",
      "goblet": "Vida%",
      "circlet": "Vida% o Prob. Crítica (Favonius)"
    },
    "substatsPriority": [
      "1. Vida% y Vida Plana (38,000 – 48,000 HP)",
      "2. Recarga de Energía% (140% – 160% ER)",
      "3. Prob. Crítica (para Favonius)"
    ],
    "recommendedPanel": {
      "hp": "42,000 – 48,000 HP",
      "atk": "1,100 ATQ",
      "def": "750 DEF",
      "em": "80 EM",
      "er": "150% – 170% ER",
      "crit": "35%+ CR"
    },
    "talentPriority": "Habilidad Elemental (E - Caja de Paquete) >>> Definitiva (Q) > Básicos",
    "metaTeams": [
      {
        "name": "Kirara Aggravate Fortress",
        "members": [
          "Clorinde",
          "Fischl",
          "Kirara",
          "Kaedehara Kazuha"
        ],
        "comp": "Clorinde • Fischl • Kirara • Kaedehara Kazuha"
      },
      {
        "name": "Kirara Nilou Bloom",
        "members": [
          "Nilou",
          "Nahida",
          "Kirara",
          "Sangonomiya Kokomi"
        ],
        "comp": "Nilou • Nahida • Kirara • Sangonomiya Kokomi"
      }
    ],
    "benchmarks": {
      "hp": "42,000 – 48,000 HP",
      "atk": "1,100 ATQ",
      "def": "750 DEF",
      "em": "80 EM",
      "er": "150% – 170% ER",
      "crit": "35%+ CR"
    },
    "statPriority": {
      "sands": "Vida%",
      "goblet": "Vida%",
      "circlet": "Vida% o Prob. Crítica (Favonius)",
      "substats": "1. Vida% y Vida Plana (38,000 – 48,000 HP) > 2. Recarga de Energía% (140% – 160% ER) > 3. Prob. Crítica (para Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/kirara-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "yaoyao",
    "name": {
      "es": "Yaoyao",
      "en": "Yaoyao"
    },
    "element": "Dendro",
    "rarity": 4,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Yaoyao.png",
    "tier": "T1.5 (A) Support",
    "role": "Discípula de Madame Ping • Rábanos Sanadores de Yuegui y Batería Dendro",
    "roleCategory": "healer_shield",
    "scalingType": "HP",
    "scalingLabel": "Escalado por Vida Máxima (HP%) & Rábanos de Yuegui",
    "bestWeapons": [
      {
        "name": "Borla Negra",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+46.9% Vida Máx gratuita para curación colosal.",
        "weaponId": "11313",
        "reviewedNote": false
      },
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Partículas de recarga constantes para el equipo.",
        "weaponId": "13407",
        "reviewedNote": false
      },
      {
        "name": "Cruz de Kitain",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Maestría y regeneración pasiva de energía.",
        "weaponId": "13414",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Recuerdos del Bosque (4 piezas)",
        "type": "BiS Reducción RES",
        "bonus": "-30% Resistencia Dendro continua con los rábanos de Yuegui.",
        "reviewedBonus": false
      },
      {
        "set": "Tenacidad de la Geoarmada (4 piezas)",
        "type": "BiS Buffer ATQ",
        "bonus": "+20% ATQ continuo para el equipo mientras Yuegui lanza rábanos.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Vida% o Recarga de Energía%",
      "goblet": "Vida%",
      "circlet": "Bono de Curación% o Vida%"
    },
    "substatsPriority": [
      "1. Vida% y Vida Plana (34,000 – 40,000 HP)",
      "2. Recarga de Energía% (160% – 190% ER)",
      "3. Maestría Elemental",
      "4. Prob. Crítica (Favonius)"
    ],
    "recommendedPanel": {
      "hp": "35,000 – 40,000 HP",
      "atk": "1,050 ATQ",
      "def": "750 DEF",
      "em": "100 EM",
      "er": "170% – 190% ER",
      "crit": "30% CR"
    },
    "talentPriority": "Habilidad Elemental (E - Yuegui) > Definitiva (Q) >>> Básicos",
    "metaTeams": [
      {
        "name": "Yaoyao Alhaitham Quicken",
        "members": [
          "Alhaitham",
          "Yae Miko",
          "Fischl",
          "Yaoyao"
        ],
        "comp": "Alhaitham • Yae Miko • Fischl • Yaoyao"
      },
      {
        "name": "Yaoyao Nilou Bloom",
        "members": [
          "Nilou",
          "Nahida",
          "Xingqiu",
          "Yaoyao"
        ],
        "comp": "Nilou • Nahida • Xingqiu • Yaoyao"
      }
    ],
    "benchmarks": {
      "hp": "35,000 – 40,000 HP",
      "atk": "1,050 ATQ",
      "def": "750 DEF",
      "em": "100 EM",
      "er": "170% – 190% ER",
      "crit": "30% CR"
    },
    "statPriority": {
      "sands": "Vida% o Recarga de Energía%",
      "goblet": "Vida%",
      "circlet": "Bono de Curación% o Vida%",
      "substats": "1. Vida% y Vida Plana (34,000 – 40,000 HP) > 2. Recarga de Energía% (160% – 190% ER) > 3. Maestría Elemental > 4. Prob. Crítica (Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/yaoyao-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "yanfei",
    "name": {
      "es": "Yanfei",
      "en": "Yanfei"
    },
    "element": "Pyro",
    "rarity": 4,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Feiyan.png",
    "tier": "T4 (D) Main DPS",
    "role": "Letrada de Liyue • Hypercarry Pyro de Sellos Escarlatas o Escudo Escarlata (Tankfei C4)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% & Sellos Escarlatas",
    "bestWeapons": [
      {
        "name": "Oración Perdida a los Vientos Sagrados",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Crítico y bono elemental.",
        "weaponId": "14502",
        "reviewedNote": false
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Daño Crítico colosal.",
        "weaponId": "14402",
        "reviewedNote": false
      },
      {
        "name": "Prototipo Ámbar",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Vida y curación con escudo colosal en C4.",
        "weaponId": "14406",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Bruja Carmesí en Llamas (4 piezas)",
        "type": "BiS Vaporizados",
        "bonus": "+15% Bono Pyro y +15% Daño en Vaporizados.",
        "reviewedBonus": false
      },
      {
        "set": "Orquesta del Errante (4 piezas)",
        "type": "BiS Ataques Cargados",
        "bonus": "+80 EM y +35% Daño continuo en Ataques Cargados.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ% o EM",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Prob. Crítica% o Daño Crítico%"
    },
    "substatsPriority": [
      "1. Prob. Crítica / Daño Crítico (1:2)",
      "2. ATQ% (1,800 – 2,200 ATQ)",
      "3. Maestría Elemental (120 – 200 EM)",
      "4. Recarga de Energía% (130% ER)"
    ],
    "recommendedPanel": {
      "hp": "17,000 HP",
      "atk": "1,900 – 2,200 ATQ",
      "def": "750 DEF",
      "em": "150 – 220 EM",
      "er": "130% – 140% ER",
      "crit": "70%+ CR / 150%+ CD"
    },
    "talentPriority": "Ataque Normal (Cargados) > Definitiva (Q) = Habilidad Elemental (E)",
    "metaTeams": [
      {
        "name": "Yanfei Vape Classic",
        "members": [
          "Yanfei",
          "Xingqiu",
          "Yelan",
          "Bennett"
        ],
        "comp": "Yanfei • Xingqiu • Yelan • Bennett"
      },
      {
        "name": "Yanfei Overload Driver",
        "members": [
          "Yanfei",
          "Chevreuse",
          "Fischl",
          "Beidou"
        ],
        "comp": "Yanfei • Chevreuse • Fischl • Beidou"
      }
    ],
    "benchmarks": {
      "hp": "17,000 HP",
      "atk": "1,900 – 2,200 ATQ",
      "def": "750 DEF",
      "em": "150 – 220 EM",
      "er": "130% – 140% ER",
      "crit": "70%+ CR / 150%+ CD"
    },
    "statPriority": {
      "sands": "ATQ% o EM",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Prob. Crítica% o Daño Crítico%",
      "substats": "1. Prob. Crítica / Daño Crítico (1:2) > 2. ATQ% (1,800 – 2,200 ATQ) > 3. Maestría Elemental (120 – 200 EM) > 4. Recarga de Energía% (130% ER)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/yanfei-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "aino",
    "name": {
      "es": "Aino",
      "en": "Aino"
    },
    "element": "Hydro",
    "rarity": 4,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Aino.png",
    "tier": "T1.5 (A) Sub-DPS",
    "role": "Soporte Elemental Hydro & Buffer de Maestría Elemental (EM)",
    "roleCategory": "support",
    "scalingType": "EM",
    "scalingLabel": "Escala con Maestría Elemental (EM) y Recarga de Energía",
    "bestWeapons": [
      {
        "name": "Sabiduría Fraguada",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Mandoble de Maestría Elemental y soporte de reacciones lunares.",
        "weaponId": "12432",
        "reviewedNote": false
      },
      {
        "name": "Fierro Floriorlado",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Excelente aporte de Maestría Elemental pasiva.",
        "weaponId": "12418",
        "reviewedNote": false
      },
      {
        "name": "Gran Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Generación de partículas blancas para todo el equipo.",
        "weaponId": "12401",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Serenata de la Luna Tejida / Silken Moon's Serenade (4 piezas)",
        "type": "BiS",
        "bonus": "Aumenta la Maestría Elemental y potencia las reacciones del equipo.",
        "reviewedBonus": false
      },
      {
        "set": "Instructor (4 piezas)",
        "type": "Opción F2P",
        "bonus": "+120 EM para todo el equipo tras activar una reacción.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Maestría Elemental o Recarga de Energía",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental o Prob. Crítica",
      "substats": "Maestría Elemental > Recarga de Energía% > Prob. Crítica > Daño Crítico"
    },
    "benchmarks": {
      "hp": "18,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "800 - 1,000 EM",
      "er": "160% - 180% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Nod-Krai Lunar Vaporize",
        "members": [
          "Aino",
          "Mualani",
          "Furina",
          "Xilonen"
        ],
        "comp": "Aino • Mualani • Furina • Xilonen"
      },
      {
        "name": "Nod-Krai Overburn",
        "members": [
          "Aino",
          "Kinich",
          "Xiangling",
          "Bennett"
        ],
        "comp": "Aino • Kinich • Xiangling • Bennett"
      }
    ],
    "mainStats": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Prob. Crítica / Maestría Elemental"
    },
    "substatsPriority": [
      "1. Maestría Elemental",
      "2. Recarga de Energía%",
      "3. Prob. Crítica",
      "4. Daño Crítico"
    ],
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "800 - 1,000 EM",
      "er": "160% - 180% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Definitiva (Q) >> Habilidad (E). Talentos de baja prioridad; nivel del personaje para reacciones.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/aino-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "flins",
    "name": {
      "es": "Flins",
      "en": "Flins"
    },
    "element": "Electro",
    "rarity": 5,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Flins.png",
    "tier": "T0 (SS) Main DPS",
    "role": "Main DPS Electro de Electrocargado Lunar (Mini-Definitivas)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Más de 2,000 ATQ aporta +160 ME pasivo para Electrocargado Lunar",
    "bestWeapons": [
      {
        "name": "Ruinas Ensangrentadas",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "674 ATQ base, 22.1% Prob. Crítica; +36% Daño Electrocargado Lunar, +28% CD y recupera 12 Energía.",
        "weaponId": "13516",
        "reviewedNote": true
      },
      {
        "name": "Báculo de las Arenas Escarlatas",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "44.1% Prob. Crítica y convierte hasta 136% de Maestría Elemental en ATQ.",
        "weaponId": "13511",
        "reviewedNote": true
      },
      {
        "name": "Halcón de Jade",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base, 22.1% Prob. Crítica y acumulaciones de ATQ% en campo.",
        "weaponId": "13505",
        "reviewedNote": true
      },
      {
        "name": "Azada Excavatesoros",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "41.3% ATQ%; +48% Electrocargado y +24% Daño Electrocargado Lunar en Ascendant Gleam.",
        "weaponId": "13433",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Night of the Sky's Unveiling (4 piezas)",
        "type": "BiS Lunar",
        "bonus": "+80 ME (2p); +15%/30% Prob. Crítica y +10% Daño de Reacción Lunar para el equipo.",
        "reviewedBonus": true
      },
      {
        "set": "Gilded Dreams (2 piezas) + Gladiator's Finale (2 piezas)",
        "type": "Alternativa 2p+2p",
        "bonus": "+80 ME y +18% ATQ mientras completas el set de Nod-Krai.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "ATQ%",
      "circlet": "Daño Crítico / Prob. Crítica",
      "substats": "Recarga (130–140% Doble Electro) > ATQ% (2,500+) > Daño Crítico > Prob. Crítica > Maestría."
    },
    "benchmarks": {
      "hp": "17,500",
      "atk": "2,500+ ATQ",
      "def": "750",
      "em": "100 – 200 ME",
      "er": "130–140% (160%+ Solo)",
      "crit": "40–50% base (sin set) / 175%+ CD"
    },
    "metaTeams": [
      {
        "name": "Electrocargado Lunar Premium",
        "members": [
          "Flins",
          "Sucrose",
          "Columbina",
          "Ineffa"
        ],
        "comp": "Flins • Sucrose • Columbina • Ineffa",
        "note": "Trío núcleo de Nod-Krai con Sacarosa para VV y Maestría."
      },
      {
        "name": "Electrocargado Lunar F2P",
        "members": [
          "Flins",
          "Aino",
          "Fischl",
          "Sucrose"
        ],
        "comp": "Flins • Aino • Fischl • Sucrose",
        "note": "Aino habilita Ascendant Gleam sin Columbina ni Ineffa."
      }
    ],
    "substatsPriority": [
      "Recarga (130–140% Doble Electro) > ATQ% (2,500+) > Daño Crítico > Prob. Crítica > Maestría."
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "ATQ%",
      "circlet": "Daño Crítico / Prob. Crítica"
    },
    "recommendedPanel": {
      "hp": "17,500",
      "atk": "2,500+ ATQ",
      "def": "750",
      "em": "100 – 200 ME",
      "er": "130–140% (160%+ Solo)",
      "crit": "40–50% base (sin set) / 175%+ CD"
    },
    "talentPriority": "Definitiva (Q) > Habilidad Elemental (E) >>> Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/538451",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "lauma",
    "name": {
      "es": "Lauma",
      "en": "Lauma"
    },
    "element": "Dendro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Lauma.png",
    "tier": "T0 (SS) Support",
    "role": "Soporte & Sub-DPS Dendro de Florecimiento Lunar (Meta 1,000 ME)",
    "roleCategory": "support",
    "scalingType": "EM",
    "scalingLabel": "Buffs de Florecimiento y Florecimiento Lunar escalan directo con ME",
    "bestWeapons": [
      {
        "name": "Espejo Tejenoches",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "265 ME; +120 ME personal y +120% Bloom / +80% Hyperbloom-Burgeon / +40% Lunar-Bloom al equipo.",
        "weaponId": "14520",
        "reviewedNote": true
      },
      {
        "name": "Laúd de la Luz Celestial",
        "rarity": 4,
        "type": "Mejor F2P Evento",
        "note": "45.9% Recarga de Energía y +100 ME durante 20s tras usar Habilidad Elemental.",
        "weaponId": "14432",
        "reviewedNote": true
      },
      {
        "name": "Sueños de las Mil Noches",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "265 ME y otorga +40 ME al equipo o bono elemental.",
        "weaponId": "14511",
        "reviewedNote": true
      },
      {
        "name": "Lámpara Medulaoscura",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "221 ME y bono a Bloom / Florecimiento Lunar.",
        "weaponId": "14433",
        "reviewedNote": true
      },
      {
        "name": "Memorias de Sacrificios",
        "rarity": 4,
        "type": "Opción 4★",
        "note": "221 ME base y reinicio de Habilidad Elemental.",
        "weaponId": "14403",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Deepwood Memories (4 piezas)",
        "type": "BiS Solo Dendro",
        "bonus": "+15% Bono Dendro y -30% RES Dendro enemiga activable fuera de campo.",
        "reviewedBonus": true
      },
      {
        "set": "Silken Moon's Serenade (4 piezas)",
        "type": "BiS Soporte Lunar",
        "bonus": "+20% ER; +60/120 ME al equipo y +10% Daño Lunar si otro lleva Deepwood.",
        "reviewedBonus": true
      },
      {
        "set": "Night of the Sky's Unveiling (4 piezas)",
        "type": "Variante Sub-DPS",
        "bonus": "+80 ME y +15%/30% Prob. Crítica si juega como driver/daño personal.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental (o Crítico en Sub-DPS)",
      "substats": "Maestría Elemental (1,000) > Recarga de Energía (160–200%) > Prob. Crítica > Daño Crítico."
    },
    "benchmarks": {
      "hp": "17,000",
      "atk": "1,000",
      "def": "750",
      "em": "1,000 ME",
      "er": "160% – 200% ER",
      "crit": "40% – 50% CR / 100%+ CD"
    },
    "metaTeams": [
      {
        "name": "Florecimiento Lunar con Nefer",
        "members": [
          "Columbina",
          "Lauma",
          "Nefer",
          "Kuki Shinobu"
        ],
        "comp": "Columbina • Lauma • Nefer • Kuki Shinobu",
        "note": "Potencia al máximo el daño de Nefer y los núcleos Lunares."
      },
      {
        "name": "Hyperbloom Clásico Potenciado",
        "members": [
          "Lauma",
          "Raiden Shogun",
          "Xingqiu",
          "Yelan"
        ],
        "comp": "Lauma • Raiden Shogun • Xingqiu • Yelan",
        "note": "Eleva el techo de daño de Hyperbloom tradicional."
      }
    ],
    "substatsPriority": [
      "Maestría Elemental (1,000) > Recarga de Energía (160–200%) > Prob. Crítica > Daño Crítico."
    ],
    "mainStats": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental (o Crítico en Sub-DPS)"
    },
    "recommendedPanel": {
      "hp": "17,000",
      "atk": "1,000",
      "def": "750",
      "em": "1,000 ME",
      "er": "160% – 200% ER",
      "crit": "40% – 50% CR / 100%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E) > Definitiva (Q) >>> Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/538066",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "alyosha",
    "name": {
      "es": "Alyosha",
      "en": "Alyosha"
    },
    "element": "Electro",
    "rarity": 4,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Alyosha.png",
    "tier": "T0.5 (S) Support",
    "role": "Buffer & Healer Electro de Conducto Estelar (Meta 180–230% ER)",
    "roleCategory": "support",
    "scalingType": "ATK",
    "scalingLabel": "Utilidad y curación escalan con ATQ y requieren Definitiva cada rotación",
    "bestWeapons": [
      {
        "name": "Luz del Segador",
        "rarity": 5,
        "type": "BiS 5★ ER+ATQ",
        "note": "608 ATQ base, 55.1% ER; convierte el exceso de Recarga en hasta +80% ATQ.",
        "weaponId": "13509",
        "reviewedNote": true
      },
      {
        "name": "Sinfonista de Aromas",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "66.2% Daño Crítico; +24% ATQ off-field y +32% ATQ tras iniciar curación.",
        "weaponId": "13514",
        "reviewedNote": true
      },
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Mejor F2P Batería",
        "note": "30.6% ER y genera partículas blancas para todo el equipo (requiere 50–60% CR).",
        "weaponId": "13407",
        "reviewedNote": true
      },
      {
        "name": "Charla en el Pabellón",
        "rarity": 4,
        "type": "Opción 4★ Evento",
        "note": "30.6% ER y +20% ATQ tras usar Habilidad Elemental.",
        "weaponId": "13432",
        "reviewedNote": true
      },
      {
        "name": "Balada de la Custodia",
        "rarity": 4,
        "type": "Opción 4★ Forja",
        "note": "110 ME; restaura 4 Energía tras reacción y +20% ATQ con Fulgor Estelar.",
        "weaponId": "13436",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Noblesse Oblige (4 piezas)",
        "type": "BiS Soporte",
        "bonus": "+20% Daño de Definitiva y +20% ATQ para todo el equipo durante 12s.",
        "reviewedBonus": true
      },
      {
        "set": "Heart of the Furnace (4 piezas)",
        "type": "Alternativa Estelar",
        "bonus": "+18% ATQ y +50% Daño de Fulgor Estelar para el equipo si nadie más lo lleva.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía / ATQ%",
      "goblet": "ATQ%",
      "circlet": "ATQ% (o Prob. Crítica con Favonius)",
      "substats": "Recarga de Energía (180–230%) > ATQ% (2,000–3,000) > ATQ plano > Prob. Crítica (con Favonius)."
    },
    "benchmarks": {
      "hp": "17,500",
      "atk": "2,000 – 3,000 ATQ",
      "def": "750",
      "em": "0",
      "er": "180% – 230% ER",
      "crit": "50% – 60% CR (si usa Favonius)"
    },
    "metaTeams": [
      {
        "name": "Anastasia Hypercarry 7.3",
        "members": [
          "Anastasia",
          "Dánica",
          "Alyosha",
          "Odette"
        ],
        "comp": "Anastasia • Dánica • Alyosha • Odette",
        "note": "Alyosha potencia el daño personal de Anastasia en Modo Honor en equipos de Conducto Estelar v7.3."
      },
      {
        "name": "Conducto Estelar Premium con Sandrone",
        "members": [
          "Sandrone",
          "Yae Miko",
          "Odette",
          "Alyosha"
        ],
        "comp": "Sandrone • Yae Miko • Odette • Alyosha",
        "note": "Equipo principal 7.2 de Sandrone maximizando buffs y curación."
      },
      {
        "name": "Conducto Estelar con Cyno",
        "members": [
          "Cyno",
          "Yae Miko",
          "Odette",
          "Alyosha"
        ],
        "comp": "Cyno • Yae Miko • Odette • Alyosha",
        "note": "Variante con Cyno como carry principal."
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía / ATQ%",
      "goblet": "ATQ%",
      "circlet": "ATQ% (o Prob. Crítica con Favonius)"
    },
    "substatsPriority": [
      "Recarga de Energía (180–230%) > ATQ% (2,000–3,000) > ATQ plano > Prob. Crítica (con Favonius)."
    ],
    "recommendedPanel": {
      "hp": "17,500",
      "atk": "2,000 – 3,000 ATQ",
      "def": "750",
      "em": "0",
      "er": "180% – 230% ER",
      "crit": "50% – 60% CR (si usa Favonius)"
    },
    "talentPriority": "Definitiva (Q) >> Habilidad Elemental (E) >>> Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/606884",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Equipo 7.3 actualizado con Anastasia y Dánica."
      ]
    }
  },
  {
    "id": "vesna",
    "name": {
      "es": "Vesna",
      "en": "Vesna"
    },
    "element": "Anemo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Vesna.png",
    "tier": "T0 (SS) Main DPS",
    "role": "Hypercarry Anemo de Torbellino Estelar (Infusión Elemental E)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Torbellino Estelar escala con ATQ total y Crítico",
    "bestWeapons": [
      {
        "name": "Allende la Crisálida",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "674 ATQ base, 44.1% Daño Crítico; otorga +56% CD, +36% Daño Torbellino Estelar y 5 Energía.",
        "weaponId": "11522",
        "reviewedNote": true
      },
      {
        "name": "Pluma Invernal Lagoblanco",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base, 22.1% Prob. Crítica; +24% ATQ, +50% CD en Fulgor Estelar y 4 Energía.",
        "weaponId": "11520",
        "reviewedNote": true
      },
      {
        "name": "Fulgor Cerúleo",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base, 22.1% Prob. Crítica; +24% ATQ tras Skill (y +24% ATQ / +40% CD con 0 Energía).",
        "weaponId": "11517",
        "reviewedNote": true
      },
      {
        "name": "Fuente de Ignición",
        "rarity": 4,
        "type": "Mejor 4★ F2P",
        "note": "565 ATQ base, 110 ME; +16% ATQ y +16% Daño Fulgor Estelar al activar reacción.",
        "weaponId": "11436",
        "reviewedNote": true
      },
      {
        "name": "Filo de la Caza de los Herejes",
        "rarity": 4,
        "type": "Opción 4★",
        "note": "510 ATQ base, 27.6% Prob. Crítica y +18–36% ATQ al moverse en combate.",
        "weaponId": "11435",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Scarlet Proof (4 piezas)",
        "type": "BiS DPS",
        "bonus": "+18% ATQ (2p); +16% Prob. Crítica y +40% Daño Torbellino Estelar durante 10s tras activarlo.",
        "reviewedBonus": true
      },
      {
        "set": "Viridescent Venerer (4 piezas)",
        "type": "Alternativa",
        "bonus": "+15% Bono Anemo, +20% Torbellino Estelar y -40% RES elemental + Cryo.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "ATQ%",
      "circlet": "Prob. Crítica / Daño Crítico",
      "substats": "Daño Crítico > Prob. Crítica > ATQ% > Maestría Elemental (120–180)."
    },
    "benchmarks": {
      "hp": "16,500",
      "atk": "2,000 – 3,000 ATQ",
      "def": "750",
      "em": "120 – 180 ME",
      "er": "100% – 135% ER",
      "crit": "50% – 60% CR / 180%+ CD"
    },
    "metaTeams": [
      {
        "name": "Torbellino Estelar Premium 7.3 (Anastasia)",
        "members": [
          "Vesna",
          "Anastasia",
          "Odette",
          "Vodyanitsa"
        ],
        "comp": "Vesna • Anastasia • Odette • Vodyanitsa",
        "note": "Techo de Torbellino Estelar en v7.3 con Anastasia fuera de campo (Modo Amor) y curación/buff de Vodyanitsa."
      },
      {
        "name": "Torbellino Estelar Premium",
        "members": [
          "Vesna",
          "Viajero Cryo",
          "Odette",
          "Faruzan"
        ],
        "comp": "Vesna • Viajero Cryo • Odette • Faruzan",
        "note": "Con Faruzan C6 maximiza el daño Anemo y mantiene Cryo con Odette."
      },
      {
        "name": "Torbellino Estelar con Curación",
        "members": [
          "Vesna",
          "Viajero Cryo",
          "Odette",
          "Vodyanitsa"
        ],
        "comp": "Vesna • Viajero Cryo • Odette • Vodyanitsa",
        "note": "Vodyanitsa aporta curación y vórtice en lugar de Faruzan."
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "ATQ%",
      "circlet": "Prob. Crítica / Daño Crítico"
    },
    "substatsPriority": [
      "Daño Crítico > Prob. Crítica > ATQ% > Maestría Elemental (120–180)."
    ],
    "recommendedPanel": {
      "hp": "16,500",
      "atk": "2,000 – 3,000 ATQ",
      "def": "750",
      "em": "120 – 180 ME",
      "er": "100% – 135% ER",
      "crit": "50% – 60% CR / 180%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E) ≥ Definitiva (Q) >>> Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://www.prydwen.gg/genshin-impact/characters/vesna",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/606901",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Equipo premium 7.3 añadido manteniendo a Odette en todas las variantes."
      ]
    }
  },
  {
    "id": "vodyanitsa",
    "name": {
      "es": "Vodyanitsa",
      "en": "Vodyanitsa"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Vodyanitsa.png",
    "tier": "T0.5 (S) Support",
    "role": "Soporte / Healer Hydro de Vida Máxima (Torbellino Estelar & Freeze 7.2)",
    "roleCategory": "support",
    "scalingType": "HP",
    "scalingLabel": "Sus plumas A4 requieren 65,000+ Vida para capear el bono Cryo/Hydro y bajar RES con su Skill",
    "bestWeapons": [
      {
        "name": "Himno del Vórtice",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "542 ATQ base, 66.2% Vida; maximiza sus 65,000+ HP y potencia curación/bufos.",
        "weaponId": "14524",
        "reviewedNote": true
      },
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "Alternativa F2P (3★)",
        "note": "35.2% Vida%; opción baratísima que además otorga +48% ATQ R5 al carry.",
        "weaponId": "11316",
        "reviewedNote": true
      },
      {
        "name": "Prototipo Ámbar",
        "rarity": 4,
        "type": "Alternativa Forja",
        "note": "510 ATQ base, 41.3% Vida%; suma curación grupal extra al usar Definitiva.",
        "weaponId": "14406",
        "reviewedNote": true
      },
      {
        "name": "Centelleo Jadecaído",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "608 ATQ base, 49.6% Vida%; otorga energía y Bono Elemental tras escudo/Definitiva.",
        "weaponId": "14505",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Tenacity of the Millelith (4 piezas)",
        "type": "BiS Soporte",
        "bonus": "+20% Vida (2p); otorga +20% ATQ constante al equipo con su Elemental off-field.",
        "reviewedBonus": true
      },
      {
        "set": "Song of Days Past (4 piezas)",
        "type": "Alternativa Healer",
        "bonus": "+15% Bono Curación; transforma la curación acumulada en daño plano adicional.",
        "reviewedBonus": true
      },
      {
        "set": "Tenacity of the Millelith (2 piezas) + Vourukasha's Glow (2 piezas)",
        "type": "Alternativa +40% Vida",
        "bonus": "Combina +40% Vida para alcanzar los 65,000+ HP si falta vida en sub-stats.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "Vida%",
      "goblet": "Vida%",
      "circlet": "Vida%",
      "substats": "Vida% > Vida Plana > Recarga de Energía (bajo coste de Definitiva, casi opcional)."
    },
    "benchmarks": {
      "hp": "65,000+ HP",
      "atk": "1,000",
      "def": "800",
      "em": "0",
      "er": "100% – 120% ER",
      "crit": "No requerido"
    },
    "metaTeams": [
      {
        "name": "Vesna + Anastasia Torbellino Estelar (7.3)",
        "members": [
          "Vesna",
          "Anastasia",
          "Odette",
          "Vodyanitsa"
        ],
        "comp": "Vesna • Anastasia • Odette • Vodyanitsa",
        "note": "Variante de Torbellino Estelar v7.3 con Vodyanitsa aportando curación y bono de daño."
      },
      {
        "name": "Skirk Freeze BiS",
        "members": [
          "Skirk",
          "Escoffier",
          "Furina",
          "Vodyanitsa"
        ],
        "comp": "Skirk • Escoffier • Furina • Vodyanitsa",
        "note": "Completa la alineación premium de Skirk aportando curación para Furina y bonos Cryo/Hydro."
      },
      {
        "name": "Vesna Torbellino Estelar",
        "members": [
          "Vesna",
          "Viajero Cryo",
          "Odette",
          "Vodyanitsa"
        ],
        "comp": "Vesna • Viajero Cryo • Odette • Vodyanitsa",
        "note": "Aporta curación, Geoarmada (+20% ATQ) y aplicación Hydro segura."
      }
    ],
    "mainStats": {
      "sands": "Vida%",
      "goblet": "Vida%",
      "circlet": "Vida%"
    },
    "substatsPriority": [
      "Vida% > Vida Plana > Recarga de Energía (bajo coste de Definitiva, casi opcional)."
    ],
    "recommendedPanel": {
      "hp": "65,000+ HP",
      "atk": "1,000",
      "def": "800",
      "em": "0",
      "er": "100% – 120% ER",
      "crit": "No requerido"
    },
    "talentPriority": "Habilidad Elemental (E) >>> Definitiva (Q) >>> Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/vodyanitsa-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/606400",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Equipo 7.3 actualizado con Anastasia."
      ]
    }
  },
  {
    "id": "skirk",
    "name": {
      "es": "Skirk",
      "en": "Skirk"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_SkirkNew.png",
    "tier": "T0.5 (S) Main DPS",
    "role": "Main DPS Cryo de Vacío (Sin Recarga de Energía tradicional)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escala con ATQ y Crítico; usa recurso propio (0% Recarga requerida)",
    "bestWeapons": [
      {
        "name": "Fulgor Cerúleo",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "674 ATQ base, 22.1% Prob. Crítica; al tener 0 Energía mantiene +48% ATQ y +40% Daño Crítico permanentes.",
        "weaponId": "11517",
        "reviewedNote": true
      },
      {
        "name": "Luna Ondulante de Futsu",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "33.1% Prob. Crítica, +12% Bono Elemental y +40% Daño de Ataques Normales.",
        "weaponId": "11510",
        "reviewedNote": true
      },
      {
        "name": "Reflejo de las Tinieblas",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base, 44.1% Daño Crítico y hasta +40% Bono Elemental Cryo.",
        "weaponId": "11509",
        "reviewedNote": true
      },
      {
        "name": "Réquiem Abisal",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "565 ATQ base, 27.6% ATQ% y bono plano de ATQ tras limpiar Pacto Vital con curación.",
        "weaponId": "11425",
        "reviewedNote": true
      },
      {
        "name": "Calamidad de Eshu",
        "rarity": 4,
        "type": "Opción 4★ Evento",
        "note": "+20% Daño y +8% Prob. Crítica en Normales/Cargados bajo escudo (ej. Dahlia).",
        "weaponId": "11432",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Finale of the Deep Galleries (4 piezas)",
        "type": "BiS Absoluto",
        "bonus": "+15% Bono Cryo; con 0 Energía otorga +60% Daño de Normales y +60% Daño de Definitiva.",
        "reviewedBonus": true
      },
      {
        "set": "Blizzard Strayer (4 piezas)",
        "type": "Alternativa Congelado",
        "bonus": "+15% Bono Cryo y hasta +40% Prob. Crítica contra enemigos congelados.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Cryo",
      "circlet": "Daño Crítico / Prob. Crítica",
      "substats": "ATQ% (2,100+) > Prob. Crítica (70–80%) > Daño Crítico (200%+). Evitar Recarga y ME."
    },
    "benchmarks": {
      "hp": "17,000",
      "atk": "2,100+ ATQ",
      "def": "750",
      "em": "0 (Evitar)",
      "er": "0% (Sin energía)",
      "crit": "70% – 80% CR / 200%+ CD"
    },
    "metaTeams": [
      {
        "name": "Congelado Premium Hydro/Cryo",
        "members": [
          "Skirk",
          "Escoffier",
          "Furina",
          "Vodyanitsa"
        ],
        "comp": "Skirk • Escoffier • Furina • Vodyanitsa",
        "note": "Respeta la restricción Hydro/Cryo de su pasiva con máximo techo de daño."
      },
      {
        "name": "Congelado Accesible",
        "members": [
          "Skirk",
          "Xingqiu",
          "Rosaria",
          "Dahlia"
        ],
        "comp": "Skirk • Xingqiu • Rosaria • Dahlia",
        "note": "Variante 4★/accesible manteniendo 100% Hydro/Cryo y escudo para Eshu."
      }
    ],
    "substatsPriority": [
      "ATQ% (2,100+) > Prob. Crítica (70–80%) > Daño Crítico (200%+). Evitar Recarga y ME."
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Cryo",
      "circlet": "Daño Crítico / Prob. Crítica"
    },
    "recommendedPanel": {
      "hp": "17,000",
      "atk": "2,100+ ATQ",
      "def": "750",
      "em": "0 (Evitar)",
      "er": "0% (Sin energía)",
      "crit": "70% – 80% CR / 200%+ CD"
    },
    "talentPriority": "En campo: Habilidad (E) > Definitiva (Q). Quickswap: Q > E. Normales sin subir.",
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/333140",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "durin",
    "name": {
      "es": "Durin",
      "en": "Durin"
    },
    "element": "Pyro",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Durin.png",
    "tier": "T0.5 (S) Sub-DPS",
    "role": "Sub-DPS Pyro Off-Field Hexerei (Forma Blanca & Forma Oscura)",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Pasiva A4 escala hasta 2,000+ ATQ; E al 10 elimina casi toda necesidad de ER",
    "bestWeapons": [
      {
        "name": "Athame Artis",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "Espada 5★ firma optimizada para el daño de Definitiva y pasivas Hexerei de Durin.",
        "weaponId": "11518",
        "reviewedNote": true
      },
      {
        "name": "Juramento por la Libertad",
        "rarity": 5,
        "type": "Alternativa Soporte",
        "note": "198 ME y buff de +20% ATQ / +16% Daño de Ataques al equipo (clave en Crepitar).",
        "weaponId": "11503",
        "reviewedNote": true
      },
      {
        "name": "Cortador de Jade Primordial",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "44.1% Prob. Crítica y bono de ATQ estable.",
        "weaponId": "11505",
        "reviewedNote": true
      },
      {
        "name": "Colmillo Lupino",
        "rarity": 4,
        "type": "Mejor 4★ Pase",
        "note": "27.6% Prob. Crítica y +16–32% Daño/CR de Habilidad y Definitiva.",
        "weaponId": "11424",
        "reviewedNote": true
      },
      {
        "name": "Espada Amenoma Gemela",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "55.1% ATQ% y regeneración plana de Energía tras lanzar Definitiva.",
        "weaponId": "11414",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "A Day Carved from Rising Winds (4 piezas)",
        "type": "BiS Hexerei",
        "bonus": "+18% ATQ (2p); +25% ATQ y +20% Prob. Crítica adicional con Deberes de Bruja (Hexerei), funcionando también off-field.",
        "reviewedBonus": true
      },
      {
        "set": "Celestial Gift (4 piezas)",
        "type": "BiS Forma Blanca (Soporte)",
        "bonus": "Maximiza los bufos al equipo cuando Durin prioriza su Forma Blanca de soporte en rotaciones rápidas.",
        "reviewedBonus": true
      },
      {
        "set": "Noblesse Oblige (4 piezas)",
        "type": "Alternativa Soporte",
        "bonus": "+20% Daño de Definitiva y +20% ATQ al equipo si ningún otro aliado lo equipa.",
        "reviewedBonus": true
      },
      {
        "set": "Emblem of Severed Fate (4 piezas)",
        "type": "Alternativa Solo Pyro",
        "bonus": "+20% ER y potencia su Definitiva cuando necesita recarga extra.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "ATQ% (o ME en Crepitar)",
      "goblet": "Bono Daño Pyro / ATQ%",
      "circlet": "Daño Crítico / Prob. Crítica",
      "substats": "ATQ% (2,000+) > Prob. Crítica (60–70%) > Daño Crítico (200%+) > Maestría Elemental."
    },
    "benchmarks": {
      "hp": "17,500",
      "atk": "2,000+ ATQ",
      "def": "750",
      "em": "100+ ME",
      "er": "100% (E Lv.10) / 110–140% Solo Pyro",
      "crit": "60% – 70% CR / 200%+ CD"
    },
    "metaTeams": [
      {
        "name": "Varesa Sobrecarga (Meta 7.2)",
        "members": [
          "Varesa",
          "Durin",
          "Chevreuse",
          "Iansan"
        ],
        "comp": "Varesa • Durin • Chevreuse • Iansan",
        "note": "Durin aporta aplicación Pyro continua off-field y soporte de Forma Blanca dentro del mejor equipo de Sobrecarga de Varesa."
      },
      {
        "name": "Sobrecarga Hexerei",
        "members": [
          "Arlecchino",
          "Durin",
          "Fischl",
          "Chevreuse"
        ],
        "comp": "Arlecchino • Durin • Fischl • Chevreuse",
        "note": "Fischl habilita Hexerei y Durin aporta aplicación Pyro y reducción de RES."
      },
      {
        "name": "Aquelarre Anemo Carry",
        "members": [
          "Venti",
          "Durin",
          "Albedo",
          "Mona"
        ],
        "comp": "Venti • Durin • Albedo • Mona",
        "note": "Núcleo completo del Aquelarre potenciando el Venti Carry CRIT de 7.2."
      },
      {
        "name": "Klee Aquelarre Vaporizado",
        "members": [
          "Klee",
          "Durin",
          "Mona",
          "Sucrose"
        ],
        "comp": "Klee • Durin • Mona • Sucrose",
        "note": "Doble Pyro + doble soporte Hexerei con Omen extendido de Mona y VV/ME de Sucrose."
      }
    ],
    "substatsPriority": [
      "ATQ% (2,000+) > Prob. Crítica (60–70%) > Daño Crítico (200%+) > Maestría Elemental."
    ],
    "mainStats": {
      "sands": "ATQ% (o ME en Crepitar)",
      "goblet": "Bono Daño Pyro / ATQ%",
      "circlet": "Daño Crítico / Prob. Crítica"
    },
    "recommendedPanel": {
      "hp": "17,500",
      "atk": "2,000+ ATQ",
      "def": "750",
      "em": "100+ ME",
      "er": "100% (E Lv.10) / 110–140% Solo Pyro",
      "crit": "60% – 70% CR / 200%+ CD"
    },
    "talentPriority": "Definitiva (Q) > Habilidad Elemental (E) (subir a 10 por energía) >>> Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-12-07",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/462478",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "varka",
    "name": {
      "es": "Varka",
      "en": "Varka"
    },
    "element": "Anemo",
    "rarity": 5,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Varka.png",
    "tier": "T0.5 (S) Main DPS",
    "role": "Main DPS Anemo / Multi-Elemental Hexerei (Mandoble Rápido)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Daño elemental convertido y Habilidad E escalan con ATQ y Crítico",
    "bestWeapons": [
      {
        "name": "Cantar de Gesta del Lobo",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "608 ATQ base, 33.1% Prob. Crítica; +10% Vel. Ataque, +30% Daño y +30% Daño Crítico con Hexerei.",
        "weaponId": "12515",
        "reviewedNote": true
      },
      {
        "name": "Mil Soles Abrasadores",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "741 ATQ base, 11% Prob. Crítica; +28% Daño Crítico y +20% ATQ tras Skill.",
        "weaponId": "12514",
        "reviewedNote": true
      },
      {
        "name": "Lápida del Lobo",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "49.6% ATQ% + 20% ATQ base y +40% ATQ al equipo bajo 30% HP.",
        "weaponId": "12502",
        "reviewedNote": true
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Mejor 4★ Pase",
        "note": "27.6% Prob. Crítica y hasta +30% Daño total con acumulaciones.",
        "weaponId": "12409",
        "reviewedNote": true
      },
      {
        "name": "Sombra de la Marea",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "41.3% ATQ% y +24% ATQ al recibir curación.",
        "weaponId": "12425",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "A Day Carved from Rising Winds (4 piezas)",
        "type": "BiS Hexerei",
        "bonus": "+18% ATQ (2p); +25% ATQ y +20% Prob. Crítica adicional si completó Deberes de Bruja (Hexerei).",
        "reviewedBonus": true
      },
      {
        "set": "Cazador Fantasmal (4 piezas)",
        "type": "Alternativa con Furina",
        "bonus": "+15% Daño de Ataque Normal y Cargado (2p); hasta +36% Prob. Crítica (4p) al jugar con Furina.",
        "reviewedBonus": true
      },
      {
        "set": "Gladiator's Finale (2 piezas) + Shimenawa's Reminiscence (2 piezas)",
        "type": "Alternativa 2p+2p",
        "bonus": "+36% ATQ total mientras completas el set de Vientos Alzantes.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "ATQ% / Bono del Elemento Convertido",
      "circlet": "Daño Crítico / Prob. Crítica",
      "substats": "Prob. Crítica (70–80%) > Daño Crítico (200%+) > ATQ% (2,500–3,000+) > Recarga (100–130%)."
    },
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,500 – 3,000+ ATQ",
      "def": "800",
      "em": "0 – 100",
      "er": "100% – 130% ER",
      "crit": "70% – 80% CR / 200%+ CD"
    },
    "metaTeams": [
      {
        "name": "Hexerei Doble Pyro / Anemo",
        "members": [
          "Varka",
          "Nicole",
          "Durin",
          "Prune"
        ],
        "comp": "Varka • Nicole • Durin • Prune",
        "note": "Cumple todos los requisitos Hexerei para maximizar el daño de Varka."
      },
      {
        "name": "Variante F2P Doble Pyro",
        "members": [
          "Varka",
          "Xiangling",
          "Sucrose",
          "Bennett"
        ],
        "comp": "Varka • Xiangling • Sucrose • Bennett",
        "note": "Sacarosa activa el estado Hexerei junto al dúo clásico Pyro."
      }
    ],
    "substatsPriority": [
      "Prob. Crítica (70–80%) > Daño Crítico (200%+) > ATQ% (2,500–3,000+) > Recarga (100–130%)."
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "ATQ% / Bono del Elemento Convertido",
      "circlet": "Daño Crítico / Prob. Crítica"
    },
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,500 – 3,000+ ATQ",
      "def": "800",
      "em": "0 – 100",
      "er": "100% – 130% ER",
      "crit": "70% – 80% CR / 200%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E) >>> Ataques Normales / Definitiva (Q rara vez compensa lanzarla)",
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-31",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/314346",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://keqingmains.com/q/varka-quickguide/",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "ifa",
    "name": {
      "es": "Ifa",
      "en": "Ifa"
    },
    "element": "Anemo",
    "rarity": 4,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Ifa.png",
    "tier": "T3 (C) Main DPS",
    "role": "Veterinario Saurio de Natlan • Soporte Anemo Swirl y Curación Elemental",
    "roleCategory": "support",
    "scalingType": "EM",
    "scalingLabel": "Escalado por Maestría Elemental (EM) y Vida%",
    "bestWeapons": [
      {
        "name": "Hibernación Matutina de Año Nuevo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+EM y daño a torbellinos.",
        "weaponId": "14518",
        "reviewedNote": false
      },
      {
        "name": "Memorias de Sacrificios",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+221 EM y reinicio de E.",
        "weaponId": "14403",
        "reviewedNote": false
      },
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+48% ATQ.",
        "weaponId": "11316",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sombra Verde Esmeralda (4 piezas)",
        "note": "-40% Resistencia elemental enemiga.",
        "bonus": "-40% Resistencia elemental enemiga.",
        "reviewedBonus": false
      },
      {
        "set": "Instructor (4 piezas)",
        "note": "+120 EM al equipo.",
        "bonus": "+120 EM al equipo.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental",
      "substats": "Maestría Elemental > Recarga de Energía% > Vida%"
    },
    "benchmarks": {
      "hp": "17,000 - 20,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "800+ EM",
      "er": "160%",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Ifa Swirl Assist",
        "members": [
          "Mavuika",
          "Chasca",
          "Ifa",
          "Bennett"
        ],
        "comp": "Mavuika • Chasca • Ifa • Bennett"
      },
      {
        "name": "Ifa National Anemo Driver",
        "members": [
          "Ifa",
          "Xiangling",
          "Xingqiu",
          "Bennett"
        ],
        "comp": "Ifa • Xiangling • Xingqiu • Bennett"
      }
    ],
    "substatsPriority": [
      "1. Maestría Elemental",
      "2. Recarga de Energía%",
      "3. Vida%"
    ],
    "mainStats": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental"
    },
    "recommendedPanel": {
      "hp": "17,000 - 20,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "800+ EM",
      "er": "160%",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Nivel 90 > Habilidad (E) > Definitiva (Q) >> Normales.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/ifa-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "lan_yan",
    "name": {
      "es": "Lan Yan",
      "en": "Lan Yan"
    },
    "element": "Anemo",
    "rarity": 4,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Lanyan.png",
    "tier": "T1.5 (A) Support",
    "role": "Escudera Anemo y Control de Masas • Escudo de Viento Absorbente",
    "roleCategory": "healer_shielder",
    "scalingType": "ATK",
    "scalingLabel": "Escudo escala con ATQ% y Recarga de Energía",
    "bestWeapons": [
      {
        "name": "Candado Terrenal",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Fuerza de escudo y ATQ%.",
        "weaponId": "14504",
        "reviewedNote": false
      },
      {
        "name": "Ojo de la Perspicacia",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+ATQ% para el escudo.",
        "weaponId": "14409",
        "reviewedNote": false
      },
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+48% ATQ transferible.",
        "weaponId": "11316",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sombra Verde Esmeralda (4 piezas)",
        "note": "-40% Resistencia enemiga.",
        "bonus": "-40% Resistencia enemiga.",
        "reviewedBonus": false
      },
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "+20% ATQ.",
        "bonus": "+20% ATQ.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "ATQ% o Recarga",
      "goblet": "ATQ%",
      "circlet": "ATQ%",
      "substats": "ATQ% > Recarga de Energía% > Prob. Crítica"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "2,400+ ATQ",
      "def": "Base (~750)",
      "em": "0",
      "er": "180%",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Intensificación con escudo",
        "members": [
          "Lan Yan",
          "Clorinde",
          "Fischl",
          "Nahida"
        ],
        "comp": "Lan Yan • Clorinde • Fischl • Nahida",
        "note": ""
      },
      {
        "name": "Vaporizado con escudo",
        "members": [
          "Lan Yan",
          "Arlecchino",
          "Bennett",
          "Yelan"
        ],
        "comp": "Lan Yan • Arlecchino • Bennett • Yelan",
        "note": ""
      }
    ],
    "substatsPriority": [
      "1. ATQ%",
      "2. Recarga de Energía%",
      "3. Prob. Crítica"
    ],
    "mainStats": {
      "sands": "ATQ% o Recarga",
      "goblet": "ATQ%",
      "circlet": "ATQ%"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "2,400+ ATQ",
      "def": "Base (~750)",
      "em": "0",
      "er": "180%",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Escudo: Habilidad (E) > Definitiva (Q). Driver: nivel 90 > E > Q.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/lan-yan-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico.",
        "Corregido Hyperbloom sin Electro y composición con Furina sin curación suficiente."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "illuga",
    "name": {
      "es": "Illuga",
      "en": "Illuga"
    },
    "element": "Geo",
    "rarity": 4,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Illuga.png",
    "tier": "T1 (A+) Support",
    "role": "Soporte Geo de Cristalización Lunar • Escudos Reforzados y Buff de Daño",
    "roleCategory": "support",
    "scalingType": "DEF",
    "scalingLabel": "Escalado por DEF% y Maestría Elemental",
    "bestWeapons": [
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería de energía.",
        "weaponId": "13407",
        "reviewedNote": false
      },
      {
        "name": "Estela Iridiscente",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+DEF% masiva.",
        "weaponId": "13431",
        "reviewedNote": false
      },
      {
        "name": "La Captura",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+45.9% Recarga y +32% Daño en Definitiva.",
        "weaponId": "13415",
        "reviewedNote": false
      },
      {
        "name": "Balada de los Fiordos",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+27.6% Prob. Crítica y Maestría Elemental.",
        "weaponId": "13424",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Silken Moon's Serenade (4 piezas)",
        "note": "BiS Cristalización Lunar.",
        "bonus": "BiS Cristalización Lunar.",
        "reviewedBonus": false
      },
      {
        "set": "Cáscara de Sueños Opulentos (4 piezas)",
        "note": "+DEF% y Bono Geo.",
        "bonus": "+DEF% y Bono Geo.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Maestría / Recarga",
      "goblet": "Maestría",
      "circlet": "Maestría / Prob. Crítica con Favonius",
      "substats": "Recarga hasta lo requerido > Maestría > Prob. Crítica con Favonius."
    },
    "benchmarks": {
      "hp": "16,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "2,500 DEF",
      "em": "0",
      "er": "170%",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Illuga Geo Resonance",
        "members": [
          "Navia",
          "Illuga",
          "Furina",
          "Bennett"
        ],
        "comp": "Navia • Illuga • Furina • Bennett"
      },
      {
        "name": "Illuga Spallation Crystal",
        "members": [
          "Illuga",
          "Chiori",
          "Furina",
          "Bennett"
        ],
        "comp": "Illuga • Chiori • Furina • Bennett"
      }
    ],
    "substatsPriority": [
      "Recarga hasta lo requerido > Maestría > Prob. Crítica con Favonius."
    ],
    "mainStats": {
      "sands": "Maestría / Recarga",
      "goblet": "Maestría",
      "circlet": "Maestría / Prob. Crítica con Favonius"
    },
    "recommendedPanel": {
      "hp": "16,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "2,500 DEF",
      "em": "0",
      "er": "170%",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Definitiva (Q) > nivel del personaje. Habilidad y normales opcionales.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/illuga-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico.",
        "Estadísticas contrastadas con la guía del rol indicado."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "ineffa",
    "name": {
      "es": "Ineffa",
      "en": "Ineffa"
    },
    "element": "Electro",
    "rarity": 5,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Ineffa.png",
    "tier": "T0 (SS) Sub-DPS",
    "role": "Sub-DPS & Escudera Electro de Electrocargado Lunar (Escala con ATQ)",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escudo y pasiva Lunar escalan con ATQ hasta 2,000 ATQ + Crítico/ME",
    "bestWeapons": [
      {
        "name": "Halo Fracturado",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "66.2% Daño Crítico; +24% ATQ y +40% Daño de Electrocargado Lunar para todo el equipo al crear escudo.",
        "weaponId": "13515",
        "reviewedNote": true
      },
      {
        "name": "Báculo de las Arenas Escarlatas",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "44.1% Prob. Crítica y convierte Maestría Elemental en ATQ.",
        "weaponId": "13511",
        "reviewedNote": true
      },
      {
        "name": "Ruinas Ensangrentadas",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base, 22.1% Prob. Crítica y +36% Daño Electrocargado Lunar.",
        "weaponId": "13516",
        "reviewedNote": true
      },
      {
        "name": "Azada Excavatesoros",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "41.3% ATQ%; +48% Electrocargado y +24% Electrocargado Lunar.",
        "weaponId": "13433",
        "reviewedNote": true
      },
      {
        "name": "Cruz de Kitain",
        "rarity": 4,
        "type": "Opción 4★ Forja ER",
        "note": "110 ME y regenera Energía plana fuera de campo.",
        "weaponId": "13414",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Aubade of Morningstar and Moon (4 piezas)",
        "type": "BiS Daño Personal",
        "bonus": "+80 ME (2p); +20%/60% Daño de Reacción Lunar mientras está fuera de campo.",
        "reviewedBonus": true
      },
      {
        "set": "Silken Moon's Serenade (4 piezas)",
        "type": "BiS Soporte Lunar",
        "bonus": "+20% ER; +60/120 ME al equipo y +10% Daño Lunar si Columbina lleva Aubade.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "ATQ%",
      "circlet": "Prob. Crítica ≥ Daño Crítico",
      "substats": "Daño Crítico > Prob. Crítica > ATQ% (meta 2,000) > Maestría Elemental (300+)."
    },
    "benchmarks": {
      "hp": "17,000",
      "atk": "2,000 ATQ",
      "def": "750",
      "em": "300+ ME",
      "er": "110–140% (130–170% Solo)",
      "crit": "60% – 70% CR / 150%+ CD"
    },
    "metaTeams": [
      {
        "name": "Electrocargado Lunar con Flins",
        "members": [
          "Flins",
          "Sucrose",
          "Columbina",
          "Ineffa"
        ],
        "comp": "Flins • Sucrose • Columbina • Ineffa",
        "note": "Equipo insignia de Electrocargado Lunar."
      },
      {
        "name": "Núcleo Bineffa Universal",
        "members": [
          "Columbina",
          "Ineffa",
          "Sucrose",
          "Neuvillette"
        ],
        "comp": "Columbina • Ineffa • Sucrose • Neuvillette",
        "note": "Core Columbina + Ineffa compatible con cualquier driver Hydro/Anemo."
      }
    ],
    "substatsPriority": [
      "Daño Crítico > Prob. Crítica > ATQ% (meta 2,000) > Maestría Elemental (300+)."
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "ATQ%",
      "circlet": "Prob. Crítica ≥ Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "17,000",
      "atk": "2,000 ATQ",
      "def": "750",
      "em": "300+ ME",
      "er": "110–140% (130–170% Solo)",
      "crit": "60% – 70% CR / 150%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E) > Definitiva (Q) >>> Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/531360",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "linnea",
    "name": {
      "es": "Linnea",
      "en": "Linnea"
    },
    "element": "Geo",
    "rarity": 5,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Linnea.png",
    "tier": "T0 (SS) Sub-DPS",
    "role": "Sub-DPS & Soporte Geo de Cristalización Lunar (Escala con DEF%)",
    "roleCategory": "sub_dps",
    "scalingType": "DEF",
    "scalingLabel": "Reduce RES Geo y amplifica Cristalización Lunar proporcionalmente a su DEF (objetivo 2,000+ DEF)",
    "bestWeapons": [
      {
        "name": "Rama del Juramento Escarchado",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "542 ATQ base, 88.2% Daño Crítico; sube DEF% y potencia Cristalización Lunar.",
        "weaponId": "15516",
        "reviewedNote": true
      },
      {
        "name": "Aqua Simulacra",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "542 ATQ base, 88.2% Daño Crítico; +16% Vida y +20% Daño total incluso off-field.",
        "weaponId": "15508",
        "reviewedNote": true
      },
      {
        "name": "Estrella Invernal",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "608 ATQ base, 33.1% Prob. Crítica; +12% Daño Elemental/Definitiva.",
        "weaponId": "15507",
        "reviewedNote": true
      },
      {
        "name": "Último Acorde",
        "rarity": 4,
        "type": "Alternativa 4★",
        "note": "510 ATQ base, 165 ME; mejora su Habilidad Elemental y aporta ME a Cristalización Lunar.",
        "weaponId": "15402",
        "reviewedNote": true
      },
      {
        "name": "Tirachinas",
        "rarity": 3,
        "type": "Opción Crít F2P",
        "note": "354 ATQ base, 31.2% Prob. Crítica; stat-stick económico de Crítico.",
        "weaponId": "11320",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Aubade of Morningstar and Moon (4 piezas)",
        "type": "BiS Off-Field",
        "bonus": "+80 ME (2p); +20%–60% Daño de Reacción Lunar desde fuera del campo con Presagio Lunar.",
        "reviewedBonus": true
      },
      {
        "set": "Husk of Opulent Dreams (4 piezas)",
        "type": "Alternativa DEF%",
        "bonus": "+30% DEF (2p); hasta +24% DEF y +24% Bono Geo adicionales con cargas.",
        "reviewedBonus": true
      },
      {
        "set": "Silken Moon's Serenade (4 piezas)",
        "type": "Alternativa Soporte",
        "bonus": "+20% RE (2p); otorga +60/+120 ME grupal si nadie más porta el set.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "DEF% (o RE si falta)",
      "goblet": "DEF%",
      "circlet": "Prob. Crítica / Daño Crítico",
      "substats": "DEF% > Daño Crítico > Prob. Crítica > Recarga de Energía > Maestría Elemental."
    },
    "benchmarks": {
      "hp": "16,500",
      "atk": "1,200",
      "def": "2,000+ DEF",
      "em": "100 – 200 ME",
      "er": "110%–140% (2 Geo) / 130%–170% (1 Geo)",
      "crit": "60% – 70% CR / 150%+ CD"
    },
    "metaTeams": [
      {
        "name": "Cristalización Lunar SS 7.2",
        "members": [
          "Zibai",
          "Linnea",
          "Illuga",
          "Columbina"
        ],
        "comp": "Zibai • Linnea • Illuga • Columbina",
        "note": "Acompañante BiS de Zibai: reduce RES Geo y escala el daño de Cristalización Lunar."
      },
      {
        "name": "Doble Geo Lunar Alternativo",
        "members": [
          "Zibai",
          "Linnea",
          "Columbina",
          "Zhongli"
        ],
        "comp": "Zibai • Linnea • Columbina • Zhongli",
        "note": "Variante con escudo y consonancia Geo garantizada."
      }
    ],
    "mainStats": {
      "sands": "DEF% (o RE si falta)",
      "goblet": "DEF%",
      "circlet": "Prob. Crítica / Daño Crítico"
    },
    "substatsPriority": [
      "DEF% > Daño Crítico > Prob. Crítica > Recarga de Energía > Maestría Elemental."
    ],
    "recommendedPanel": {
      "hp": "16,500",
      "atk": "1,200",
      "def": "2,000+ DEF",
      "em": "100 – 200 ME",
      "er": "110%–140% (2 Geo) / 130%–170% (1 Geo)",
      "crit": "60% – 70% CR / 150%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E) >> Definitiva (Q) >>> Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/linnea-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/551088",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "nefer",
    "name": {
      "es": "Nefer",
      "en": "Nefer"
    },
    "element": "Dendro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Nefer.png",
    "tier": "T0 (SS) Main DPS",
    "role": "Main DPS Dendro de Florecimiento Lunar (Ataque Cargado Especial)",
    "roleCategory": "main_dps",
    "scalingType": "EM",
    "scalingLabel": "Florecimiento Lunar escala con Maestría Elemental y Crítico (no usar cáliz Dendro)",
    "bestWeapons": [
      {
        "name": "Relicario de la Verdad",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "88.2% Daño Crítico, +8% Prob. Crítica, hasta +120 ME y +36% Daño Crítico en Florecimiento Lunar.",
        "weaponId": "14521",
        "reviewedNote": true
      },
      {
        "name": "Espejo Tejenoches",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "265 ME; +120 ME y +40% Daño de Florecimiento Lunar para el equipo.",
        "weaponId": "14520",
        "reviewedNote": true
      },
      {
        "name": "Escrituras del Fluir Sempiterno",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "88.2% Daño Crítico y fuerte bono de Daño en Ataques Cargados.",
        "weaponId": "14514",
        "reviewedNote": true
      },
      {
        "name": "Escarcha del Albor",
        "rarity": 4,
        "type": "Mejor 4★",
        "note": "55.1% Daño Crítico; +72 ME tras Cargado y +48 ME tras Skill.",
        "weaponId": "14434",
        "reviewedNote": true
      },
      {
        "name": "Lámpara Medulaoscura",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "221 ME; aumenta +48% Bloom y +12%/24% Daño de Florecimiento Lunar.",
        "weaponId": "14433",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Night of the Sky's Unveiling (4 piezas)",
        "type": "BiS Lunar",
        "bonus": "+80 ME (2p); +15%/30% Prob. Crítica y bono de Daño Lunar en equipo.",
        "reviewedBonus": true
      },
      {
        "set": "Gilded Dreams (4 piezas)",
        "type": "Alternativa ME",
        "bonus": "+80 ME y hasta +150 ME según elementos del equipo.",
        "reviewedBonus": true
      },
      {
        "set": "Deepwood Memories (4 piezas)",
        "type": "Solo si nadie más lo lleva",
        "bonus": "-30% RES Dendro a enemigos tras golpear con Habilidad o Definitiva.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Daño Crítico / Prob. Crítica",
      "substats": "Maestría Elemental (500+) > Prob. Crítica (40–50% sin set) > Daño Crítico (220%+) > Recarga (opcional 130%)."
    },
    "benchmarks": {
      "hp": "17,000",
      "atk": "1,100",
      "def": "750",
      "em": "500+ ME",
      "er": "100% – 130% ER",
      "crit": "40–50% base (sin set) / 220%+ CD"
    },
    "metaTeams": [
      {
        "name": "Florecimiento Lunar Premium",
        "members": [
          "Nefer",
          "Columbina",
          "Lauma",
          "Kuki Shinobu"
        ],
        "comp": "Nefer • Columbina • Lauma • Kuki Shinobu",
        "note": "Lauma + Columbina maximizan núcleos y buff Lunar; Kuki cura."
      },
      {
        "name": "Florecimiento Lunar F2P",
        "members": [
          "Nefer",
          "Aino",
          "Xingqiu",
          "Kirara"
        ],
        "comp": "Nefer • Aino • Xingqiu • Kirara",
        "note": "Variante accesible sin Lauma ni Columbina."
      }
    ],
    "substatsPriority": [
      "Maestría Elemental (500+) > Prob. Crítica (40–50% sin set) > Daño Crítico (220%+) > Recarga (opcional 130%)."
    ],
    "mainStats": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Daño Crítico / Prob. Crítica"
    },
    "recommendedPanel": {
      "hp": "17,000",
      "atk": "1,100",
      "def": "750",
      "em": "500+ ME",
      "er": "100% – 130% ER",
      "crit": "40–50% base (sin set) / 220%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E) > Definitiva (Q) >>> Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/538448",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "odette",
    "name": {
      "es": "Odette",
      "en": "Odette"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Odette.png",
    "tier": "T0 (SS) Sub-DPS",
    "role": "Sub-DPS & Soporte Cryo Universal de Fulgor Estelar (Invocación Off-Field)",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Su pasiva A4 convierte ATQ (hasta 3,000) en +30% Daño Estelar para el equipo",
    "bestWeapons": [
      {
        "name": "Pluma Invernal Lagoblanco",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "674 ATQ base, 22.1% Prob. Crítica; +24% ATQ, +50% Daño Crítico Estelar y regenera Energía off-field.",
        "weaponId": "11520",
        "reviewedNote": true
      },
      {
        "name": "Fulgor Cerúleo",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base, 22.1% Prob. Crítica; fuerte stat-stick ofensivo si no usas Definitiva.",
        "weaponId": "11517",
        "reviewedNote": true
      },
      {
        "name": "Juramento por la Libertad",
        "rarity": 5,
        "type": "Alternativa Soporte",
        "note": "198 ME; otorga +20% ATQ y +16% Daño de Ataques al equipo tras reacciones.",
        "weaponId": "11503",
        "reviewedNote": true
      },
      {
        "name": "Réquiem Abisal",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "565 ATQ base, 27.6% ATQ% más +12% ATQ al usar Habilidad Elemental.",
        "weaponId": "11425",
        "reviewedNote": true
      },
      {
        "name": "Fuente de Ignición",
        "rarity": 4,
        "type": "Opción 4★ Estelar",
        "note": "565 ATQ base, 110 ME; +16% ATQ y +16% Daño de Fulgor Estelar incluso fuera de campo.",
        "weaponId": "11436",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Heart of the Furnace (4 piezas)",
        "type": "BiS Soporte Estelar",
        "bonus": "+18% ATQ (2p); +12% ATQ personal y +50% Daño de Fulgor Estelar para todo el equipo.",
        "reviewedBonus": true
      },
      {
        "set": "Disenchantment in Deep Shadows (4 piezas)",
        "type": "Alternativa Sub-DPS",
        "bonus": "+18% ATQ; +40% Conducto Estelar y +16% Prob. Crítica personal.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "ATQ%",
      "circlet": "Prob. Crítica ≥ Daño Crítico",
      "substats": "Daño Crítico > Prob. Crítica > ATQ% (meta 2,000–3,000) > Maestría Elemental."
    },
    "benchmarks": {
      "hp": "16,500",
      "atk": "2,000 – 3,000 ATQ",
      "def": "750",
      "em": "150 – 200 ME",
      "er": "125% – 145% (opcional)",
      "crit": "50% – 60% CR / 180%+ CD"
    },
    "metaTeams": [
      {
        "name": "Conducto Estelar Techo 7.3",
        "members": [
          "Anastasia",
          "Dánica",
          "Mitya",
          "Odette"
        ],
        "comp": "Anastasia • Dánica • Mitya • Odette",
        "note": "Mejor equipo de Conducto Estelar en v7.3; Odette porta Heart of the Furnace (4p) si Dánica usa Tenacidad."
      },
      {
        "name": "Conducto Estelar Core",
        "members": [
          "Sandrone",
          "Yae Miko",
          "Odette",
          "Alyosha"
        ],
        "comp": "Sandrone • Yae Miko • Odette • Alyosha",
        "note": "Base de los equipos Conducto Estelar con daño off-field constante."
      },
      {
        "name": "Torbellino Estelar con Mizuki",
        "members": [
          "Viajero Cryo",
          "Mizuki",
          "Odette",
          "Sucrose"
        ],
        "comp": "Viajero Cryo • Mizuki • Odette • Sucrose",
        "note": "Mejor equipo de Torbellino Estelar con Mizuki."
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "ATQ%",
      "circlet": "Prob. Crítica ≥ Daño Crítico"
    },
    "substatsPriority": [
      "Daño Crítico > Prob. Crítica > ATQ% (meta 2,000–3,000) > Maestría Elemental."
    ],
    "recommendedPanel": {
      "hp": "16,500",
      "atk": "2,000 – 3,000 ATQ",
      "def": "750",
      "em": "150 – 200 ME",
      "er": "125% – 145% (opcional)",
      "crit": "50% – 60% CR / 180%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E) >> Definitiva (Q) >>> Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/606893",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Equipo techo 7.3 actualizado con Anastasia y Dánica."
      ]
    }
  },
  {
    "id": "prune",
    "name": {
      "es": "Prune",
      "en": "Prune"
    },
    "element": "Anemo",
    "rarity": 4,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Prune.png",
    "tier": "T1 (A+) Support",
    "role": "Sub-DPS y Soporte Hexerei • Vórtices Anemo y Debuff de Resistencia",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Maestría Elemental",
    "bestWeapons": [
      {
        "name": "Pergamino Celestial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+ATQ% masivo y bono elemental.",
        "weaponId": "14501",
        "reviewedNote": false
      },
      {
        "name": "Ojo del Juramento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Recarga tras usar E.",
        "weaponId": "14415",
        "reviewedNote": false
      },
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+48% ATQ.",
        "weaponId": "11316",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sombra Verde Esmeralda (4 piezas)",
        "note": "-40% Resistencia enemiga.",
        "bonus": "-40% Resistencia enemiga.",
        "reviewedBonus": false
      },
      {
        "set": "Compañía Dorada (4 piezas)",
        "note": "+70% Daño E fuera de campo.",
        "bonus": "+70% Daño E fuera de campo.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "ATQ% / Recarga",
      "goblet": "ATQ%",
      "circlet": "ATQ%",
      "substats": "Recarga hasta lo requerido > ATQ% > Prob. Crítica con Favonius."
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "1,900",
      "def": "Base (~750)",
      "em": "0",
      "er": "170%",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Prune Swirl",
        "members": [
          "Klee",
          "Prune",
          "Furina",
          "Bennett"
        ],
        "comp": "Klee • Prune • Furina • Bennett"
      },
      {
        "name": "Prune Electro Swirl Taser",
        "members": [
          "Prune",
          "Yae Miko",
          "Furina",
          "Baizhu"
        ],
        "comp": "Prune • Yae Miko • Furina • Baizhu"
      }
    ],
    "substatsPriority": [
      "Recarga hasta lo requerido > ATQ% > Prob. Crítica con Favonius."
    ],
    "mainStats": {
      "sands": "ATQ% / Recarga",
      "goblet": "ATQ%",
      "circlet": "ATQ%"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "1,900",
      "def": "Base (~750)",
      "em": "0",
      "er": "170%",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Nivel del personaje >> Definitiva (Q) > Habilidad (E). Sus buffs no dependen de talentos.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/prune-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico.",
        "Estadísticas contrastadas con la guía del rol indicado."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "varesa",
    "name": {
      "es": "Varesa",
      "en": "Varesa"
    },
    "element": "Electro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Varesa.png",
    "tier": "T0.5 (S) Main DPS",
    "role": "Main DPS Electro de Ataque Descendente (Sobrecarga / Hipercarry)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ%, Daño Electro, Ataque Descendente y Crítico",
    "bestWeapons": [
      {
        "name": "Reflexión Iridiscente",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "674 ATQ base, 44.1% Daño Crítico; +ATQ% y bono masivo de Daño Crítico tras Ataques Descendentes.",
        "weaponId": "14519",
        "reviewedNote": true
      },
      {
        "name": "Relicario de la Verdad",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "542 ATQ base, 88.2% Daño Crítico; excelente stat-stick de Crítico y bono de Maestría/Daño.",
        "weaponId": "14521",
        "reviewedNote": true
      },
      {
        "name": "Axioma de la Kagura",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "608 ATQ base, 66.2% Daño Crítico; apila Daño de Habilidad y Bono Elemental al usar su Elemental en combos.",
        "weaponId": "14509",
        "reviewedNote": true
      },
      {
        "name": "Oración Perdida a los Vientos Sagrados",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "608 ATQ base, 33.1% Prob. Crítica; facilita equilibrar el ratio crítico mientras permanece en campo.",
        "weaponId": "14502",
        "reviewedNote": true
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Mejor 4★ Gacha",
        "note": "510 ATQ base, 55.1% Daño Crítico; enorme pico de ATQ o Bono Elemental al entrar a la rotación.",
        "weaponId": "14402",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Long Night's Oath (4 piezas)",
        "type": "BiS Ataque Descendente",
        "note": "+25% Daño Descendente (2p); hasta +100% Daño Descendente con cargas al combinar E, Cargados y Descendentes.",
        "bonus": "+25% Daño Descendente (2p); hasta +100% Daño Descendente con cargas al combinar E, Cargados y Descendentes.",
        "reviewedBonus": true
      },
      {
        "set": "Obsidian Codex (4 piezas)",
        "type": "Alternativa Natlan",
        "note": "+15% Daño en Noctámbulo y +40% Prob. Crítica gratis al consumir puntos de Noctámbulo; muy cerca de Long Night's Oath.",
        "bonus": "+15% Daño en Noctámbulo y +40% Prob. Crítica gratis al consumir puntos de Noctámbulo; muy cerca de Long Night's Oath.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Electro%",
      "circlet": "Daño Crítico / Prob. Crítica",
      "substats": "Prob. Crítica > Daño Crítico > ATQ% > Recarga de Energía (115%–130%)"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "2,100+ ATQ",
      "def": "Base (~750)",
      "em": "0 – 80",
      "er": "115% – 130% ER",
      "crit": "75%+ CR / 190%+ CD"
    },
    "metaTeams": [
      {
        "name": "Sobrecarga Durin (Meta 7.2)",
        "members": [
          "Varesa",
          "Durin",
          "Chevreuse",
          "Iansan"
        ],
        "comp": "Varesa • Durin • Chevreuse • Iansan",
        "note": "Techo actual en 7.2: Chevreuse baja 40% RES Pyro/Electro y da +40% ATQ, Iansan bufa ATQ y Cinder City, y Durin (Forma Blanca) aporta Pyro off-field constante y reducción extra."
      },
      {
        "name": "Sobrecarga Mavuika",
        "members": [
          "Varesa",
          "Mavuika",
          "Chevreuse",
          "Iansan"
        ],
        "comp": "Varesa • Mavuika • Chevreuse • Iansan",
        "note": "Doble núcleo Natlan con Explosiones Noctámbulas constantes, sub-DPS Pyro explosivo de Mavuika y todos los bufos de Sobrecarga."
      },
      {
        "name": "Hipercarry Descendente",
        "members": [
          "Varesa",
          "Iansan",
          "Furina",
          "Xianyun"
        ],
        "comp": "Varesa • Iansan • Furina • Xianyun",
        "note": "Alternativa sin restricción Pyro/Electro que aprovecha Fanfarria de Furina y la potenciación de Ataques Descendentes de Xianyun."
      }
    ],
    "substatsPriority": [
      "1. Prob. Crítica",
      "2. Daño Crítico",
      "3. ATQ%",
      "4. Recarga de Energía (115%–130%)"
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Electro%",
      "circlet": "Daño Crítico / Prob. Crítica"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "2,100+ ATQ",
      "def": "Base (~750)",
      "em": "0 – 80",
      "er": "115% – 130% ER",
      "crit": "75%+ CR / 190%+ CD"
    },
    "talentPriority": "Ataque Normal (descendentes) > Definitiva (Q) > nivel 90 > Habilidad (E).",
    "review": {
      "date": "2026-12-07",
      "targetVersion": "7.2",
      "status": "verified",
      "sourceUrl": "https://keqingmains.com/q/varesa-quickguide/",
      "crossCheckedSources": [
        "https://www.prydwen.gg/genshin-impact/characters/varesa",
        "https://game8.co/games/Genshin-Impact/archives/497704",
        "spirifly_builds MCP"
      ],
      "sourceConsulted": true,
      "changes": [
        "Actualizada a núcleo Sobrecarga 7.2 (Varesa, Durin, Chevreuse, Iansan) y Obsidian Codex como alternativa BiS."
      ],
      "pending": [],
      "hideUnverifiedBenchmarks": false,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-12-07"
    }
  },
  {
    "id": "zibai",
    "name": {
      "es": "Zibai",
      "en": "Zibai"
    },
    "element": "Geo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Zibai.png",
    "tier": "T0 (SS) Main DPS",
    "role": "Hypercarry Geo de Cristalización Lunar (Escala 100% con DEF)",
    "roleCategory": "main_dps",
    "scalingType": "DEF",
    "scalingLabel": "Habilidad Elemental mejorada y Cristalización Lunar escalan 100% con DEF",
    "bestWeapons": [
      {
        "name": "Refulgencia de la Luna",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "88.2% Daño Crítico; +20% DEF y +64% Daño de Cristalización Lunar tras usar Habilidad Elemental.",
        "weaponId": "11519",
        "reviewedNote": true
      },
      {
        "name": "Cortatelones de Urakusai",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "88.2% Daño Crítico, +20% DEF y hasta +48% Daño de Habilidad Elemental con Geo.",
        "weaponId": "11514",
        "reviewedNote": true
      },
      {
        "name": "Himno de las Cumbres",
        "rarity": 5,
        "type": "Alternativa 5★ DEF",
        "note": "82.7% DEF%; +16% DEF y hasta +25.6% Bono Elemental al equipo.",
        "weaponId": "11516",
        "reviewedNote": true
      },
      {
        "name": "Flauta de Ezpitzal",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "69.0% DEF% más +16% DEF durante 15s tras usar Habilidad Elemental.",
        "weaponId": "11431",
        "reviewedNote": true
      },
      {
        "name": "Espada del Alba",
        "rarity": 3,
        "type": "Opción 3★ F2P",
        "note": "46.9% Daño Crítico y +28% Prob. Crítica sobre 90% HP (con escudo).",
        "weaponId": "11301",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Night of the Sky's Unveiling (4 piezas)",
        "type": "BiS Lunar",
        "bonus": "+80 ME (2p); +15%/30% Prob. Crítica en reacciones Lunares y +10% Daño Lunar al equipo.",
        "reviewedBonus": true
      },
      {
        "set": "Husk of Opulent Dreams (4 piezas)",
        "type": "Alternativa DEF",
        "bonus": "+30% DEF (2p) y hasta +24% DEF + 24% Bono Geo por acumulaciones.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "DEF%",
      "goblet": "DEF%",
      "circlet": "Prob. Crítica / Daño Crítico",
      "substats": "Prob. Crítica > Daño Crítico > DEF% (2,500+) > Maestría Elemental (100–200) > Recarga."
    },
    "benchmarks": {
      "hp": "16,500",
      "atk": "1,000",
      "def": "2,500+ DEF",
      "em": "100 – 200 ME",
      "er": "110% – 130% ER",
      "crit": "40–50% base (sin set) / 175%+ CD"
    },
    "metaTeams": [
      {
        "name": "Cristalización Lunar Premium",
        "members": [
          "Zibai",
          "Columbina",
          "Linnea",
          "Illuga"
        ],
        "comp": "Zibai • Columbina • Linnea • Illuga",
        "note": "Composición óptima 7.2 para Cristalización Lunar."
      },
      {
        "name": "Cristalización Lunar F2P",
        "members": [
          "Zibai",
          "Aino",
          "Xingqiu",
          "Gorou"
        ],
        "comp": "Zibai • Aino • Xingqiu • Gorou",
        "note": "Variante accesible con aplicación Hydro y buff de DEF de Gorou."
      }
    ],
    "substatsPriority": [
      "Prob. Crítica > Daño Crítico > DEF% (2,500+) > Maestría Elemental (100–200) > Recarga."
    ],
    "mainStats": {
      "sands": "DEF%",
      "goblet": "DEF%",
      "circlet": "Prob. Crítica / Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "16,500",
      "atk": "1,000",
      "def": "2,500+ DEF",
      "em": "100 – 200 ME",
      "er": "110% – 130% ER",
      "crit": "40–50% base (sin set) / 175%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E) >> Definitiva (Q) > Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/570263",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "dahlia",
    "name": {
      "es": "Dahlia",
      "en": "Dahlia"
    },
    "element": "Hydro",
    "rarity": 4,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Dahlia.png",
    "tier": "T3 (C) Support",
    "role": "Diácono de Favonius • Escudo Hydro y Regeneración para el Escuadrón",
    "roleCategory": "healer_shielder",
    "scalingType": "HP",
    "scalingLabel": "Escudo y cura escalan con Vida Máxima (HP%)",
    "bestWeapons": [
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Generación de energía.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Espada de Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Reset de escudo.",
        "weaponId": "11403",
        "reviewedNote": false
      },
      {
        "name": "Vado del Río Ceniciento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Recarga y Prob. Crítica en E.",
        "weaponId": "11426",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "+20% ATQ para aliados.",
        "bonus": "+20% ATQ para aliados.",
        "reviewedBonus": false
      },
      {
        "set": "Tenacidad de la Geoarmada (4 piezas)",
        "note": "+20% Vida Máx.",
        "bonus": "+20% Vida Máx.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Vida% o Recarga",
      "goblet": "Vida%",
      "circlet": "Vida% o Bono Curación",
      "substats": "Vida% > Recarga de Energía% > Vida Plana"
    },
    "benchmarks": {
      "hp": "32,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "180%",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Dahlia Hydro Defense",
        "members": [
          "Hu Tao",
          "Yelan",
          "Dahlia",
          "Kazuha"
        ],
        "comp": "Hu Tao • Yelan • Dahlia • Kazuha"
      },
      {
        "name": "Dahlia Permafrost Core",
        "members": [
          "Ayaka",
          "Dahlia",
          "Kazuha",
          "Shenhe"
        ],
        "comp": "Ayaka • Dahlia • Kazuha • Shenhe"
      }
    ],
    "substatsPriority": [
      "1. Vida%",
      "2. Recarga de Energía%",
      "3. Vida Plana"
    ],
    "mainStats": {
      "sands": "Vida% o Recarga",
      "goblet": "Vida%",
      "circlet": "Vida% o Bono Curación"
    },
    "recommendedPanel": {
      "hp": "32,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "180%",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Nivel 90 > Definitiva (Q). Habilidad y normales sin prioridad.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/dahlia-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "escoffier",
    "name": {
      "es": "Escoffier",
      "en": "Escoffier"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Escoffier.png",
    "tier": "T0.5 (S) Sub-DPS",
    "role": "Sub-DPS & Healer Cryo Especialista en Freeze (-55% RES Hydro/Cryo)",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Curación y Sub-DPS escalan con ATQ% (2,000+ ATQ); brilla al llevar 4 Hydro/Cryo",
    "bestWeapons": [
      {
        "name": "Sinfonista de Aromas",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "608 ATQ base, 66.2% Daño Crítico; +24% ATQ off-field y +32% ATQ extra al activo al curar.",
        "weaponId": "13514",
        "reviewedNote": true
      },
      {
        "name": "Báculo de Homa",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "608 ATQ base, 66.2% Daño Crítico; sólido aporte de Daño Crítico y ATQ.",
        "weaponId": "13501",
        "reviewedNote": true
      },
      {
        "name": "Báculo Rutilante de la Sacerdotisa",
        "rarity": 4,
        "type": "Mejor 4★ Gacha",
        "note": "620 ATQ base, 9.2% Prob. Crítica; +24% ATQ y +18% RE al golpear con Elemental.",
        "weaponId": "13434",
        "reviewedNote": true
      },
      {
        "name": "Charla en el Pabellón",
        "rarity": 4,
        "type": "Mejor F2P Evento",
        "note": "565 ATQ base, 30.6% RE; combina Recarga con +20%–40% ATQ.",
        "weaponId": "13432",
        "reviewedNote": true
      },
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Alternativa Batería",
        "note": "565 ATQ base, 30.6% RE; recarga rápidamente a Furina y Skirk.",
        "weaponId": "13407",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Golden Troupe (4 piezas)",
        "type": "BiS Daño Off-Field",
        "bonus": "+70% Daño de Habilidad Elemental mientras permanece fuera del campo.",
        "reviewedBonus": true
      },
      {
        "set": "Noblesse Oblige (4 piezas)",
        "type": "Alternativa Soporte",
        "bonus": "+20% ATQ grupal si nadie más porta el set.",
        "reviewedBonus": true
      },
      {
        "set": "Tenacity of the Millelith (4 piezas)",
        "type": "Alternativa Buffer",
        "bonus": "+20% ATQ constante para carries de ATQ con los ticks de su Skill.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "ATQ% / Recarga de Energía",
      "goblet": "Bono Daño Cryo / ATQ%",
      "circlet": "Prob. Crítica / Daño Crítico",
      "substats": "Recarga de Energía (160%–180%+) > Prob. Crítica = Daño Crítico > ATQ%."
    },
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,000+ ATQ",
      "def": "780",
      "em": "0",
      "er": "160% – 180% ER",
      "crit": "60% – 70% CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Skirk Freeze Techo 7.2",
        "members": [
          "Skirk",
          "Escoffier",
          "Furina",
          "Vodyanitsa"
        ],
        "comp": "Skirk • Escoffier • Furina • Vodyanitsa",
        "note": "Núcleo Cryo/Hydro de 4 integrantes para activar la reducción máxima de -55% RES."
      },
      {
        "name": "Neuvillette Freeze",
        "members": [
          "Neuvillette",
          "Escoffier",
          "Furina",
          "Citlali"
        ],
        "comp": "Neuvillette • Escoffier • Furina • Citlali",
        "note": "Control de área y curación grupal instantánea para las cargas de Furina."
      }
    ],
    "substatsPriority": [
      "Recarga de Energía (160%–180%+) > Prob. Crítica = Daño Crítico > ATQ%."
    ],
    "mainStats": {
      "sands": "ATQ% / Recarga de Energía",
      "goblet": "Bono Daño Cryo / ATQ%",
      "circlet": "Prob. Crítica / Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,000+ ATQ",
      "def": "780",
      "em": "0",
      "er": "160% – 180% ER",
      "crit": "60% – 70% CR / 120%+ CD"
    },
    "talentPriority": "Habilidad Elemental (E) >= Definitiva (Q) >>> Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/escoffier-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/385307",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "mizuki",
    "name": {
      "es": "Mizuki",
      "en": "Mizuki"
    },
    "element": "Anemo",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Mizuki.png",
    "tier": "T0 (SS) Main DPS",
    "role": "Main DPS / Conductora Anemo de Torbellino Estelar y Torbellinos",
    "roleCategory": "main_dps",
    "scalingType": "EM",
    "scalingLabel": "Escala daño y curación con ME; en 7.2 alcanza Tier SS como driver de Torbellino Estelar",
    "bestWeapons": [
      {
        "name": "Hibernación Matutina de Año Nuevo",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "542 ATQ base, 265 ME; suma hasta +248 ME adicionales al activar Torbellino, Elemental y Definitiva.",
        "weaponId": "14518",
        "reviewedNote": true
      },
      {
        "name": "Sueños de las Mil Noches",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "542 ATQ base, 265 ME; +40 ME al equipo y fuerte aporte elemental.",
        "weaponId": "14511",
        "reviewedNote": true
      },
      {
        "name": "Relicario de la Verdad",
        "rarity": 5,
        "type": "Alternativa Crít/Estelar",
        "note": "542 ATQ base, 88.2% Daño Crítico; gran opción ofensiva híbrida con +8% Prob. Crítica y +80–120 ME.",
        "weaponId": "14521",
        "reviewedNote": true
      },
      {
        "name": "Laúd de la Luz Celestial",
        "rarity": 4,
        "type": "Mejor F2P Evento",
        "note": "510 ATQ base, 45.9% RE; otorga +100 ME R1 (+200 R5) por 20s tras usar Habilidad Elemental.",
        "weaponId": "14432",
        "reviewedNote": true
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Alternativa 4★",
        "note": "510 ATQ base, 55.1% Daño Crítico; su nota Interludio otorga +240 ME masivos.",
        "weaponId": "14402",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Gilded Dreams (4 piezas)",
        "type": "BiS Torbellino Estelar",
        "bonus": "+80 ME (2p); si otro Anemo lleva Sombra Verde, maximiza su Maestría Elemental.",
        "reviewedBonus": true
      },
      {
        "set": "Viridescent Venerer (4 piezas)",
        "type": "Alternativa Soporte",
        "bonus": "+15% Bono Anemo; +60% Torbellino, +20% Torbellino Estelar y -40% RES elemental y Cryo.",
        "reviewedBonus": true
      },
      {
        "set": "Scarlet Proof (4 piezas)",
        "type": "Alternativa Estelar",
        "bonus": "+18% ATQ (2p); +16% Prob. Crítica y +40% Daño de Torbellino Estelar.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Prob./Daño Crítico (Estelar) / Maestría Elemental",
      "substats": "Críticos (Estelar) ≥ Maestría Elemental > Recarga de Energía (110%–140%)."
    },
    "benchmarks": {
      "hp": "18,000",
      "atk": "1,400",
      "def": "750",
      "em": "600 – 900+ ME",
      "er": "110% – 140% ER",
      "crit": "50%+ CR / 100%+ CD (Híbrido Estelar)"
    },
    "metaTeams": [
      {
        "name": "Torbellino Estelar SS 7.2",
        "members": [
          "Yumemizuki Mizuki",
          "Odette",
          "Vodyanitsa",
          "Sucrose"
        ],
        "comp": "Yumemizuki Mizuki • Odette • Vodyanitsa • Sucrose",
        "note": "Equipo meta 7.2 donde Odette habilita Torbellino Estelar, Vodyanitsa cura/bufa y Sucrose aporta ME."
      },
      {
        "name": "Cargado Lunar Driver",
        "members": [
          "Yumemizuki Mizuki",
          "Columbina",
          "Ineffa",
          "Sucrose"
        ],
        "comp": "Yumemizuki Mizuki • Columbina • Ineffa • Sucrose",
        "note": "Variante Lunar-Charged con reducción de RES por Sombra Verde y doble Anemo."
      }
    ],
    "substatsPriority": [
      "Críticos (Estelar) ≥ Maestría Elemental > Recarga de Energía (110%–140%)."
    ],
    "mainStats": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Prob./Daño Crítico (Estelar) / Maestría Elemental"
    },
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "1,400",
      "def": "750",
      "em": "600 – 900+ ME",
      "er": "110% – 140% ER",
      "crit": "50%+ CR / 100%+ CD (Híbrido Estelar)"
    },
    "talentPriority": "Habilidad Elemental (E) >> Definitiva (Q) >>> Ataques Normales",
    "review": {
      "status": "verified",
      "targetVersion": "7.2",
      "date": "2026-11-12",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://keqingmains.com/q/mizuki-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://game8.co/games/Genshin-Impact/archives/492414",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "chongyun",
    "name": {
      "es": "Chongyun",
      "en": "Chongyun"
    },
    "element": "Cryo",
    "rarity": 4,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Chongyun.png",
    "tier": "T3 (C) Sub-DPS",
    "role": "Sub-DPS Cryo y Enabler • Infusión Cryo para armas cuerpo a cuerpo y Burst rápido",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Daño Definitivo",
    "bestWeapons": [
      {
        "name": "Lápida del Lobo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+ATQ% masivo y buff al escuadrón.",
        "weaponId": "12502",
        "reviewedNote": false
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y hasta +50% daño.",
        "weaponId": "12409",
        "reviewedNote": false
      },
      {
        "name": "Gran Espada de Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Doble campo de infusión Cryo.",
        "weaponId": "12403",
        "reviewedNote": false
      },
      {
        "name": "Gran Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Generación de partículas para el equipo.",
        "weaponId": "12401",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Emblema del Destino (4 piezas)",
        "note": "+Daño masivo a los 3-4 espadazos de su Definitiva.",
        "bonus": "+Daño masivo a los 3-4 espadazos de su Definitiva.",
        "reviewedBonus": false
      },
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "+20% ATQ al equipo con Burst de 40 energía.",
        "bonus": "+20% ATQ al equipo con Burst de 40 energía.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "ATQ% o Maestría Elemental",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Prob. Crítica o Daño Crítico",
      "substats": "Prob. Crítica > Daño Crítico > ATQ% > Maestría Elemental > Recarga"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "1,800 - 2,100",
      "def": "Base (~750)",
      "em": "0",
      "er": "130%",
      "crit": "65%+ CR / 150%+ CD"
    },
    "metaTeams": [
      {
        "name": "National Original Clásico",
        "members": [
          "Chongyun",
          "Xiangling",
          "Xingqiu",
          "Bennett"
        ],
        "comp": "Chongyun • Xiangling • Xingqiu • Bennett"
      },
      {
        "name": "Shenhe Chongyun Cryo Core",
        "members": [
          "Chongyun",
          "Shenhe",
          "Kazuha",
          "Kokomi"
        ],
        "comp": "Chongyun • Shenhe • Kazuha • Kokomi"
      }
    ],
    "substatsPriority": [
      "1. Prob. Crítica",
      "2. Daño Crítico",
      "3. ATQ%",
      "4. Maestría Elemental",
      "5. Recarga"
    ],
    "mainStats": {
      "sands": "ATQ% o Maestría Elemental",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Prob. Crítica o Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "1,800 - 2,100",
      "def": "Base (~750)",
      "em": "0",
      "er": "130%",
      "crit": "65%+ CR / 150%+ CD"
    },
    "talentPriority": "Definitiva (Q) > Habilidad (E). Normales solo para un rol en campo.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/chongyun-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "diona",
    "name": {
      "es": "Diona",
      "en": "Diona"
    },
    "element": "Cryo",
    "rarity": 4,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Diona.png",
    "tier": "T1 (A+) Support",
    "role": "Escudera, Sanadora, Batería Cryo & Soporte de Conducto Estelar",
    "roleCategory": "healer_shielder",
    "scalingType": "HP",
    "scalingLabel": "Escudo y curación escalan con Vida Máxima (HP%); en 7.2 brilla como batería y escudo en Conducto Estelar.",
    "bestWeapons": [
      {
        "name": "Arco del Sacrificio",
        "rarity": 4,
        "type": "BiS Soporte (4★)",
        "note": "Reset inmediato de su Elemental para escudo continuo y hasta 8–10 partículas Cryo por rotación.",
        "weaponId": "15403",
        "reviewedNote": true
      },
      {
        "name": "Arco de Favonius",
        "rarity": 4,
        "type": "Alternativa 4★ Energía",
        "note": "Aporta partículas blancas universales para carries de energía exigente como Cyno o Beidou.",
        "weaponId": "15401",
        "reviewedNote": true
      },
      {
        "name": "Elegía del Fin",
        "rarity": 5,
        "type": "BiS Soporte 5★",
        "note": "+55.1% Recarga, +100 EM y +20% ATQ al equipo tras activar su Definitiva y habilidades.",
        "weaponId": "15503",
        "reviewedNote": true
      },
      {
        "name": "Arco Recurvo",
        "rarity": 3,
        "type": "Opción F2P (3★)",
        "note": "+46.9% Vida Máxima para maximizar la absorción de su escudo si ya cubres Recarga con artefactos.",
        "weaponId": "11321",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Noblesse Oblige (4 piezas)",
        "type": "BiS Soporte",
        "note": "+20% ATQ grupal al activar su Definitiva (se suma a sus +200 EM en C6).",
        "bonus": "+20% ATQ grupal al activar su Definitiva (se suma a sus +200 EM en C6).",
        "reviewedBonus": true
      },
      {
        "set": "Song of Days Past (4 piezas)",
        "type": "Alternativa Curación / Daño",
        "note": "Convierte la curación de su Definitiva en daño plano adicional para el carry de Conducto Estelar.",
        "bonus": "Convierte la curación de su Definitiva en daño plano adicional para el carry de Conducto Estelar.",
        "reviewedBonus": true
      },
      {
        "set": "Tenacity of the Millelith (2 piezas) + Emblem of Severed Fate (2 piezas)",
        "type": "Alternativa Mixta HP/ER",
        "note": "+20% Vida Máxima y +20% Recarga de Energía si otro aliado ya porta Nobleza Obligada.",
        "bonus": "+20% Vida Máxima y +20% Recarga de Energía si otro aliado ya porta Nobleza Obligada.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "Vida% o Recarga de Energía",
      "goblet": "Vida%",
      "circlet": "Vida% o Bono de Curación",
      "substats": "Vida% > Recarga de Energía% (180%–200%) > Vida Plana > Prob. Crítica (con Favonius)"
    },
    "benchmarks": {
      "hp": "30,000 - 35,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "180% - 200% ER",
      "crit": "40%+ CR (solo Favonius)"
    },
    "metaTeams": [
      {
        "name": "Conducto Estelar Wriothesley",
        "members": [
          "Wriothesley",
          "Yae Miko",
          "Mitya",
          "Diona"
        ],
        "comp": "Wriothesley • Yae Miko • Mitya • Diona",
        "note": "Aporta escudo, curación, partículas Cryo y activa la mecánica de Conducto Estelar con Mitya y Yae Miko."
      },
      {
        "name": "Conducto Estelar Cyno",
        "members": [
          "Cyno",
          "Yae Miko",
          "Mitya",
          "Diona"
        ],
        "comp": "Cyno • Yae Miko • Mitya • Diona",
        "note": "Escudo defensivo, curación y +200 ME (C6) ideales para sostener las largas rotaciones de Cyno."
      },
      {
        "name": "Ayaka Freeze Clásico",
        "members": [
          "Ayaka",
          "Diona",
          "Mona",
          "Kazuha"
        ],
        "comp": "Ayaka • Diona • Mona • Kazuha",
        "note": "Clásico núcleo Freeze con Diona como batería Cryo, escudo y curación."
      }
    ],
    "substatsPriority": [
      "1. Vida%",
      "2. Recarga de Energía% (180%–200%)",
      "3. Vida Plana",
      "4. Prob. Crítica (con Favonius)"
    ],
    "mainStats": {
      "sands": "Vida% o Recarga de Energía",
      "goblet": "Vida%",
      "circlet": "Vida% o Bono de Curación"
    },
    "recommendedPanel": {
      "hp": "30,000 - 35,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "180% - 200% ER",
      "crit": "40%+ CR (solo Favonius)"
    },
    "talentPriority": "Nivel del personaje ≥ Habilidad (E) ≥ Definitiva (Q). Normales sin subir.",
    "review": {
      "date": "2026-12-07",
      "targetVersion": "7.2",
      "status": "verified",
      "sourceUrl": "https://keqingmains.com/q/diona-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://www.prydwen.gg/genshin-impact/characters/diona",
        "spirifly_builds MCP"
      ],
      "sourceConsulted": true,
      "changes": [
        "Actualizada a T1 (A+) como soporte defensivo/batería en Conducto Estelar (Wriothesley/Cyno + Mitya/Yae Miko) y Song of Days Past."
      ],
      "pending": [],
      "hideUnverifiedBenchmarks": false,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-12-07"
    }
  },
  {
    "id": "dori",
    "name": {
      "es": "Dori",
      "en": "Dori"
    },
    "element": "Electro",
    "rarity": 4,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Dori.png",
    "tier": "T3 (C) Support",
    "role": "Sanadora y Batería de Energía • Recarga Plana por Conexión de Djinn y Curación",
    "roleCategory": "healer_shielder",
    "scalingType": "HP",
    "scalingLabel": "Curación escala por Vida Máxima (HP%), Batería por Recarga",
    "bestWeapons": [
      {
        "name": "Gran Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería máxima para aliados con alto costo de energía.",
        "weaponId": "12401",
        "reviewedNote": false
      },
      {
        "name": "Gran Espada de Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Doble uso de E para regeneración.",
        "weaponId": "12403",
        "reviewedNote": false
      },
      {
        "name": "Orgullo Celestial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Recarga y daño residual.",
        "weaponId": "12501",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "+20% ATQ para aliados.",
        "bonus": "+20% ATQ para aliados.",
        "reviewedBonus": false
      },
      {
        "set": "Perla Oceánica (4 piezas)",
        "note": "Burbujas de daño por exceso de cura.",
        "bonus": "Burbujas de daño por exceso de cura.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía o Vida%",
      "goblet": "Vida%",
      "circlet": "Bono de Curación o Vida%",
      "substats": "Recarga de Energía% > Vida% > Vida Plana"
    },
    "benchmarks": {
      "hp": "30,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "200% - 220% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Dori Hyperbloom Battery",
        "members": [
          "Alhaitham",
          "Dori",
          "Nahida",
          "Xingqiu"
        ],
        "comp": "Alhaitham • Dori • Nahida • Xingqiu"
      },
      {
        "name": "Dori Aggravate Energy",
        "members": [
          "Keqing",
          "Fischl",
          "Nahida",
          "Dori"
        ],
        "comp": "Keqing • Fischl • Nahida • Dori"
      }
    ],
    "substatsPriority": [
      "1. Recarga de Energía%",
      "2. Vida%",
      "3. Vida Plana"
    ],
    "mainStats": {
      "sands": "Recarga de Energía o Vida%",
      "goblet": "Vida%",
      "circlet": "Bono de Curación o Vida%"
    },
    "recommendedPanel": {
      "hp": "30,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "200% - 220% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Soporte: Definitiva (Q) > Habilidad (E). Driver C6: Q > Normales > E.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/dori-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "heizou",
    "name": {
      "es": "Shikanoin Heizou",
      "en": "Shikanoin Heizou"
    },
    "element": "Anemo",
    "rarity": 4,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Heizo.png",
    "tier": "T4 (D) Main DPS",
    "role": "Detective de la Comisión Tenryou • Artes Marciales Anemo de Ráfaga Corta",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Puñetazo Cardíaco escala con ATQ% y acumulaciones de Convicción",
    "bestWeapons": [
      {
        "name": "Axioma de la Kagura",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+66.2% Daño Crítico y buff apilable a su puño elemental.",
        "weaponId": "14509",
        "reviewedNote": false
      },
      {
        "name": "Oración Perdida a los Vientos Sagrados",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+33.1% Prob. Crítica y velocidad.",
        "weaponId": "14502",
        "reviewedNote": false
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+55.1% Daño Crítico y ráfaga demoledora.",
        "weaponId": "14402",
        "reviewedNote": false
      },
      {
        "name": "Cuentos de Dodoco",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+ATQ% y daño a básicos.",
        "weaponId": "14413",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sombra Verde Esmeralda (4 piezas)",
        "note": "-40% Resistencia elemental enemiga y +60% daño torbellino.",
        "bonus": "-40% Resistencia elemental enemiga y +60% daño torbellino.",
        "reviewedBonus": false
      },
      {
        "set": "Pabellón del Desierto (4 piezas)",
        "note": "+40% Daño a golpes normales y cargados.",
        "bonus": "+40% Daño a golpes normales y cargados.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "ATQ% o Maestría Elemental",
      "goblet": "Bono Daño Anemo%",
      "circlet": "Prob. Crítica o Daño Crítico",
      "substats": "Prob. Crítica > Daño Crítico > ATQ% > Maestría Elemental > Recarga"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "1,900 - 2,200",
      "def": "Base (~750)",
      "em": "150 - 250 EM",
      "er": "120% ER",
      "crit": "70%+ CR / 160%+ CD"
    },
    "metaTeams": [
      {
        "name": "Heizou Taser Martial",
        "members": [
          "Shikanoin Heizou",
          "Fischl",
          "Beidou",
          "Xingqiu"
        ],
        "comp": "Shikanoin Heizou • Fischl • Beidou • Xingqiu"
      },
      {
        "name": "Heizou National Punch",
        "members": [
          "Shikanoin Heizou",
          "Xiangling",
          "Xingqiu",
          "Bennett"
        ],
        "comp": "Shikanoin Heizou • Xiangling • Xingqiu • Bennett"
      }
    ],
    "substatsPriority": [
      "1. Prob. Crítica",
      "2. Daño Crítico",
      "3. ATQ%",
      "4. Maestría Elemental",
      "5. Recarga"
    ],
    "mainStats": {
      "sands": "ATQ% o Maestría Elemental",
      "goblet": "Bono Daño Anemo%",
      "circlet": "Prob. Crítica o Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "1,900 - 2,200",
      "def": "Base (~750)",
      "em": "150 - 250 EM",
      "er": "120% ER",
      "crit": "70%+ CR / 160%+ CD"
    },
    "talentPriority": "Driver: Habilidad (E) > Normales > Definitiva (Q). Quickswap de soporte: E > Q > Normales.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/heizou-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "kaeya",
    "name": {
      "es": "Kaeya",
      "en": "Kaeya"
    },
    "element": "Cryo",
    "rarity": 4,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Kaeya.png",
    "tier": "T2 (B) Sub-DPS",
    "role": "Capitán de Caballería de Favonius • Vals Glacial Continuo Off-Field y Derretidos Inversos",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ%, Bono Cryo y Daño Definitivo",
    "bestWeapons": [
      {
        "name": "Reflejo de las Tinieblas",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+44.1% Daño Crítico y daño elemental masivo.",
        "weaponId": "11509",
        "reviewedNote": false
      },
      {
        "name": "Cortador de Jade Primordial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+44.1% Prob. Crítica y ATQ por vida.",
        "weaponId": "11505",
        "reviewedNote": false
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Recarga garantizada para rotaciones continuas.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Espada Negra",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Crítico y daño a normales si opera como on-field.",
        "weaponId": "11409",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Emblema del Destino (4 piezas)",
        "note": "BiS Sub-DPS: +Daño al Vals Glacial continuo.",
        "bonus": "BiS Sub-DPS: +Daño al Vals Glacial continuo.",
        "reviewedBonus": false
      },
      {
        "set": "Nómada del Invierno (4 piezas)",
        "note": "+40% Prob. Crítica en equipos Permafrost.",
        "bonus": "+40% Prob. Crítica en equipos Permafrost.",
        "reviewedBonus": false
      },
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "+20% ATQ para aliados.",
        "bonus": "+20% ATQ para aliados.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "ATQ% o Recarga de Energía",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Prob. Crítica o Daño Crítico",
      "substats": "Prob. Crítica > Daño Crítico > ATQ% > Recarga de Energía% > EM"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "1,900",
      "def": "Base (~750)",
      "em": "0",
      "er": "160% - 180%",
      "crit": "65%+ CR / 150%+ CD"
    },
    "metaTeams": [
      {
        "name": "Kaeya Reverse Melt",
        "members": [
          "Kaeya",
          "Rosaria",
          "Xiangling",
          "Bennett"
        ],
        "comp": "Kaeya • Rosaria • Xiangling • Bennett"
      },
      {
        "name": "Kaeya Freeze Skirmish",
        "members": [
          "Kaeya",
          "Chongyun",
          "Xingqiu",
          "Kazuha"
        ],
        "comp": "Kaeya • Chongyun • Xingqiu • Kazuha"
      }
    ],
    "substatsPriority": [
      "1. Prob. Crítica",
      "2. Daño Crítico",
      "3. ATQ%",
      "4. Recarga de Energía%",
      "5. EM"
    ],
    "mainStats": {
      "sands": "ATQ% o Recarga de Energía",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Prob. Crítica o Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "1,900",
      "def": "Base (~750)",
      "em": "0",
      "er": "160% - 180%",
      "crit": "65%+ CR / 150%+ CD"
    },
    "talentPriority": "Definitiva (Q) > Habilidad (E) >> Normales, para daño fuera de campo.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/kaeya-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "kaveh",
    "name": {
      "es": "Kaveh",
      "en": "Kaveh"
    },
    "element": "Dendro",
    "rarity": 4,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Kaveh.png",
    "tier": "T4 (D) Main DPS",
    "role": "Arquitecto de Sumeru • Detonación Inmediata de Núcleos Dendro y Auto-Sanación",
    "roleCategory": "main_dps",
    "scalingType": "EM",
    "scalingLabel": "Escalado por Maestría Elemental (EM) y Recarga de Energía",
    "bestWeapons": [
      {
        "name": "Fierro Floriorlado",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+EM y ATQ% tras usar E o reacciones.",
        "weaponId": "12418",
        "reviewedNote": false
      },
      {
        "name": "Gran Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Soluciona su elevado costo de 80 energía.",
        "weaponId": "12401",
        "reviewedNote": false
      },
      {
        "name": "Segadora de la Lluvia",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+165 EM y +36% Daño contra Hydro/Electro.",
        "weaponId": "12405",
        "reviewedNote": false
      },
      {
        "name": "Espada Real del Bosque",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Recarga y otorga hoja de +120 EM.",
        "weaponId": "12417",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Flor del Paraíso Perdido (4 piezas)",
        "note": "+80% Daño a explosión de Núcleos Dendro.",
        "bonus": "+80% Daño a explosión de Núcleos Dendro.",
        "reviewedBonus": false
      },
      {
        "set": "Recuerdos del Bosque (4 piezas)",
        "note": "-30% Resistencia Dendro enemiga.",
        "bonus": "-30% Resistencia Dendro enemiga.",
        "reviewedBonus": false
      },
      {
        "set": "Sueños Áureos (4 piezas)",
        "note": "+EM masiva para maximizar auto-curación.",
        "bonus": "+EM masiva para maximizar auto-curación.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía o Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental",
      "substats": "Recarga de Energía% > Maestría Elemental > ATQ% > Vida%"
    },
    "benchmarks": {
      "hp": "17,000 - 20,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "750 - 900 EM",
      "er": "180% - 200% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Kaveh Nilou Bloom Palace",
        "members": [
          "Kaveh",
          "Nilou",
          "Xingqiu",
          "Nahida"
        ],
        "comp": "Kaveh • Nilou • Xingqiu • Nahida"
      },
      {
        "name": "Kaveh Hyperbloom Shatter",
        "members": [
          "Kaveh",
          "Yelan",
          "Kuki Shinobu",
          "Baizhu"
        ],
        "comp": "Kaveh • Yelan • Kuki Shinobu • Baizhu"
      }
    ],
    "substatsPriority": [
      "1. Recarga de Energía%",
      "2. Maestría Elemental",
      "3. ATQ%",
      "4. Vida%"
    ],
    "mainStats": {
      "sands": "Recarga de Energía o Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Maestría Elemental"
    },
    "recommendedPanel": {
      "hp": "17,000 - 20,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "750 - 900 EM",
      "er": "180% - 200% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Definitiva (Q) > Normales = Habilidad (E). Nivel 90 si desencadena Florecimiento.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/kaveh-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "lisa",
    "name": {
      "es": "Lisa",
      "en": "Lisa"
    },
    "element": "Electro",
    "rarity": 4,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Lisa.png",
    "tier": "T3 (C) Sub-DPS",
    "role": "Bibliotecaria de Favonius • Reducción del -15% DEF Enemiga en Burst y Campo Electro",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Rayo Conductor escala con ATQ%, DEF Shred activa en Definitiva",
    "bestWeapons": [
      {
        "name": "Axioma de la Kagura",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+66.2% Daño Crítico y buff apilable de E.",
        "weaponId": "14509",
        "reviewedNote": false
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Daño Crítico y buff rotativo letal.",
        "weaponId": "14402",
        "reviewedNote": false
      },
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "-15% DEF enemiga + 48% ATQ para el carry.",
        "weaponId": "11316",
        "reviewedNote": false
      },
      {
        "name": "Prototipo Ámbar",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Curación de equipo y regeneración de energía.",
        "weaponId": "14406",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Emblema del Destino (4 piezas)",
        "note": "Soluciona costo de 80 energía y potencia su campo eléctrico.",
        "bonus": "Soluciona costo de 80 energía y potencia su campo eléctrico.",
        "reviewedBonus": false
      },
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "+20% ATQ para aliados.",
        "bonus": "+20% ATQ para aliados.",
        "reviewedBonus": false
      },
      {
        "set": "Sueños Áureos (4 piezas)",
        "note": "+EM en equipos de Agravado/Hiperflorecimiento.",
        "bonus": "+EM en equipos de Agravado/Hiperflorecimiento.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía o ATQ%",
      "goblet": "Bono Daño Electro%",
      "circlet": "Prob. Crítica o Daño Crítico",
      "substats": "Recarga de Energía% > Prob. Crítica > Daño Crítico > ATQ% > EM"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750)",
      "em": "0",
      "er": "200% - 220% ER",
      "crit": "60%+ CR / 130%+ CD"
    },
    "metaTeams": [
      {
        "name": "Raiden Hypercarry Shred",
        "members": [
          "Raiden",
          "Lisa",
          "Kazuha",
          "Bennett"
        ],
        "comp": "Raiden • Lisa • Kazuha • Bennett"
      },
      {
        "name": "Lisa Aggravate Scholar",
        "members": [
          "Lisa",
          "Nahida",
          "Fischl",
          "Zhongli"
        ],
        "comp": "Lisa • Nahida • Fischl • Zhongli"
      }
    ],
    "substatsPriority": [
      "1. Recarga de Energía%",
      "2. Prob. Crítica",
      "3. Daño Crítico",
      "4. ATQ%",
      "5. EM"
    ],
    "mainStats": {
      "sands": "Recarga de Energía o ATQ%",
      "goblet": "Bono Daño Electro%",
      "circlet": "Prob. Crítica o Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750)",
      "em": "0",
      "er": "200% - 220% ER",
      "crit": "60%+ CR / 130%+ CD"
    },
    "talentPriority": "Definitiva (Q) ≥ Habilidad (E) > Normales. Nivel 90 para Intensificación.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/lisa-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "mika",
    "name": {
      "es": "Mika",
      "en": "Mika"
    },
    "element": "Cryo",
    "rarity": 4,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Mika.png",
    "tier": "T3 (C) Support",
    "role": "Agrimensor de Favonius • Buff de +Velocidad de Ataque, +Daño Físico y Sanación Grupal",
    "roleCategory": "support",
    "scalingType": "HP",
    "scalingLabel": "Curación escala con Vida Máxima (HP%), Buffs por nivel de talento",
    "bestWeapons": [
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Generación de energía crítica para el carry físico.",
        "weaponId": "13407",
        "reviewedNote": false
      },
      {
        "name": "Borla Negra",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+46.9% Vida Máx totalmente gratis.",
        "weaponId": "11313",
        "reviewedNote": false
      },
      {
        "name": "La Captura",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Recarga de energía.",
        "weaponId": "13415",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "+20% ATQ para aliados.",
        "bonus": "+20% ATQ para aliados.",
        "reviewedBonus": false
      },
      {
        "set": "Perla Oceánica (4 piezas)",
        "note": "Convierte exceso de cura en daño físico.",
        "bonus": "Convierte exceso de cura en daño físico.",
        "reviewedBonus": false
      },
      {
        "set": "Sonata de Días Pretéritos (4 piezas)",
        "note": "+Bono de daño plano según curación.",
        "bonus": "+Bono de daño plano según curación.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía o Vida%",
      "goblet": "Vida%",
      "circlet": "Bono de Curación o Prob. Crítica (Favonius)",
      "substats": "Recarga de Energía% > Vida% > Prob. Crítica > Vida Plana"
    },
    "benchmarks": {
      "hp": "32,000+ HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "200% - 230% ER",
      "crit": "45%+ CR"
    },
    "metaTeams": [
      {
        "name": "Eula Physical Blitz",
        "members": [
          "Eula",
          "Mika",
          "Raiden",
          "Furina"
        ],
        "comp": "Eula • Mika • Raiden • Furina"
      },
      {
        "name": "Razor Rainbow Physical",
        "members": [
          "Razor",
          "Mika",
          "Fischl",
          "Zhongli"
        ],
        "comp": "Razor • Mika • Fischl • Zhongli"
      }
    ],
    "substatsPriority": [
      "1. Recarga de Energía%",
      "2. Vida%",
      "3. Prob. Crítica",
      "4. Vida Plana"
    ],
    "mainStats": {
      "sands": "Recarga de Energía o Vida%",
      "goblet": "Vida%",
      "circlet": "Bono de Curación o Prob. Crítica (Favonius)"
    },
    "recommendedPanel": {
      "hp": "32,000+ HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "200% - 230% ER",
      "crit": "45%+ CR"
    },
    "talentPriority": "Definitiva (Q) ≥ Habilidad (E). E mejora velocidad de ataque, no el bono físico.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/mika-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "ningguang",
    "name": {
      "es": "Ningguang",
      "en": "Ningguang"
    },
    "element": "Geo",
    "rarity": 4,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Ningguang.png",
    "tier": "T4 (D) Main DPS",
    "role": "El Equilibrio Celestial de Liyue • Bombardeo de Gemas Geo y Pantalla de Jade",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ%, Bono Geo y Multiplicadores de Proyectil",
    "bestWeapons": [
      {
        "name": "Oración Perdida a los Vientos Sagrados",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+33.1% Prob. Crítica y bono elemental continuo.",
        "weaponId": "14502",
        "reviewedNote": false
      },
      {
        "name": "Axioma de la Kagura",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+66.2% Daño Crítico.",
        "weaponId": "14509",
        "reviewedNote": false
      },
      {
        "name": "Sinfonía de los Merodeadores",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+55.1% Daño Crítico y ráfaga brutal de gemas.",
        "weaponId": "14402",
        "reviewedNote": false
      },
      {
        "name": "Ágata del Peñasco Oscuro",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Daño Crítico y ATQ tras derrotas.",
        "weaponId": "14408",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Murmullo del Bosque en la Noche Ecoica (4 piezas)",
        "note": "+50% Bono Geo continuo tras cristalizar.",
        "bonus": "+50% Bono Geo continuo tras cristalizar.",
        "reviewedBonus": false
      },
      {
        "set": "Petra Arcaica (2 piezas) + Gladiador (2 piezas)",
        "note": "+15% Bono Geo y +18% ATQ.",
        "bonus": "+15% Bono Geo y +18% ATQ.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Geo%",
      "circlet": "Prob. Crítica o Daño Crítico",
      "substats": "Prob. Crítica > Daño Crítico > ATQ% > Recarga de Energía%"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "1,900 - 2,200",
      "def": "Base (~750)",
      "em": "0",
      "er": "125%",
      "crit": "70%+ CR / 160%+ CD"
    },
    "metaTeams": [
      {
        "name": "Ningguang Double Geo Double Pyro",
        "members": [
          "Ningguang",
          "Zhongli",
          "Xiangling",
          "Bennett"
        ],
        "comp": "Ningguang • Zhongli • Xiangling • Bennett"
      },
      {
        "name": "Ningguang Furina Hyper",
        "members": [
          "Ningguang",
          "Furina",
          "Xilonen",
          "Bennett"
        ],
        "comp": "Ningguang • Furina • Xilonen • Bennett"
      }
    ],
    "substatsPriority": [
      "1. Prob. Crítica",
      "2. Daño Crítico",
      "3. ATQ%",
      "4. Recarga de Energía%"
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Geo%",
      "circlet": "Prob. Crítica o Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "1,900 - 2,200",
      "def": "Base (~750)",
      "em": "0",
      "er": "125%",
      "crit": "70%+ CR / 160%+ CD"
    },
    "talentPriority": "Definitiva (Q) > Normales ≥ Habilidad (E). En C6: Q y Normales similares.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/ningguang-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "qiqi",
    "name": {
      "es": "Qiqi",
      "en": "Qiqi"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Qiqi.png",
    "tier": "T0.5 (S) Support",
    "role": "Sanadora Cryo & Buffer de Conducto Estelar (Revelación de la Bruja)",
    "roleCategory": "healer_shielder",
    "scalingType": "ATK",
    "scalingLabel": "Curación escala con ATQ Total; tras Revelación de la Bruja es pieza clave en Conducto Estelar 7.2.",
    "bestWeapons": [
      {
        "name": "Aquila Favonia",
        "rarity": 5,
        "type": "BiS 5★ Curación",
        "note": "674 ATQ base (máximo del juego en espada), maximizando el escalado por ATQ de su curación.",
        "weaponId": "11501",
        "reviewedNote": true
      },
      {
        "name": "Espada de Sacrificio",
        "rarity": 4,
        "type": "BiS 4★ Uptime",
        "note": "Resuelve el enfriamiento de 30s de su Habilidad Elemental para mantener 100% uptime de cura y Tenacidad.",
        "weaponId": "11403",
        "reviewedNote": true
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Mejor 4★ Energía",
        "note": "Genera partículas blancas para aliviar la recarga del carry en equipos de Conducto Estelar.",
        "weaponId": "11401",
        "reviewedNote": true
      },
      {
        "name": "Llave de la Coronación",
        "rarity": 5,
        "type": "Alternativa Soporte 5★",
        "note": "Aporta Maestría Elemental grupal en rotaciones de reacción cuando actúa como soporte puro.",
        "weaponId": "11511",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Tenacity of the Millelith (4 piezas)",
        "type": "BiS Conducto Estelar",
        "note": "El Heraldo de Escarcha activa de forma continua el bufo grupal de +20% ATQ sin perder curación.",
        "bonus": "El Heraldo de Escarcha activa de forma continua el bufo grupal de +20% ATQ sin perder curación.",
        "reviewedBonus": true
      },
      {
        "set": "Ocean-Hued Clam (4 piezas)",
        "type": "Alternativa Daño / Furina",
        "note": "Convierte su sobrecuración masiva en burbujas de daño físico cada 3.5s (ideal con Furina o en rol Driver).",
        "bonus": "Convierte su sobrecuración masiva en burbujas de daño físico cada 3.5s (ideal con Furina o en rol Driver).",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "ATQ% / Recarga de Energía",
      "goblet": "ATQ%",
      "circlet": "Bono de Curación / ATQ%",
      "substats": "ATQ% > Recarga de Energía% (170%–200%) > Prob. Crítica (con Favonius)"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000 (Cura: 7,000+ por talismán)",
      "atk": "2,200+ ATQ",
      "def": "Base (~750)",
      "em": "0",
      "er": "180% – 200% ER",
      "crit": "40%+ CR (solo Favonius)"
    },
    "metaTeams": [
      {
        "name": "Conducto Estelar Sandrone (Meta 7.2)",
        "members": [
          "Sandrone",
          "Yae Miko",
          "Nicole",
          "Qiqi"
        ],
        "comp": "Sandrone • Yae Miko • Nicole • Qiqi",
        "note": "Equipo meta de Sandrone en 7.2: Qiqi sostiene al equipo, aplica Cryo y activa Tenacidad + Conducto Estelar."
      },
      {
        "name": "Conducto Estelar Cyno",
        "members": [
          "Cyno",
          "Viajero Cryo",
          "Valeri",
          "Qiqi"
        ],
        "comp": "Cyno • Viajero Cryo • Valeri • Qiqi",
        "note": "Núcleo accesible de Conducto Estelar con doble Cryo/Electro de alta supervivencia."
      },
      {
        "name": "Conducto Estelar Mizuki",
        "members": [
          "Viajero Cryo",
          "Mizuki",
          "Odette",
          "Qiqi"
        ],
        "comp": "Viajero Cryo • Mizuki • Odette • Qiqi",
        "note": "Composición de Conducto Estelar con Mizuki en campo aportando Swirl y control mientras Qiqi cura."
      }
    ],
    "substatsPriority": [
      "1. ATQ%",
      "2. Recarga de Energía% (180%–200%)",
      "3. Prob. Crítica (con Favonius)"
    ],
    "mainStats": {
      "sands": "ATQ% / Recarga de Energía",
      "goblet": "ATQ%",
      "circlet": "Bono de Curación / ATQ%"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000 (Cura: 7,000+ por talismán)",
      "atk": "2,200+ ATQ",
      "def": "Base (~750)",
      "em": "0",
      "er": "180% – 200% ER",
      "crit": "40%+ CR (solo Favonius)"
    },
    "talentPriority": "Habilidad (E) > Definitiva (Q), según la curación necesaria. Normales sin subir.",
    "review": {
      "date": "2026-12-07",
      "targetVersion": "7.2",
      "status": "verified",
      "sourceUrl": "https://keqingmains.com/q/qiqi-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://www.prydwen.gg/genshin-impact/characters/qiqi",
        "spirifly_builds MCP"
      ],
      "sourceConsulted": true,
      "changes": [
        "Actualizada a su rol T0.5 (S) de Conducto Estelar (Tenacity 4p, Aquila Favonia / Sacrificio y equipos con Sandrone, Cyno y Mizuki)."
      ],
      "pending": [],
      "hideUnverifiedBenchmarks": false,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-12-07"
    }
  },
  {
    "id": "razor",
    "name": {
      "es": "Razor",
      "en": "Razor"
    },
    "element": "Electro",
    "rarity": 4,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Razor.png",
    "tier": "T1 (A+) Main DPS",
    "role": "Main DPS Electro / Sobrecarga (Bufo del Aquelarre / Hexerei)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "El bufo Hexerei potencia su daño Electro y velocidad en Sobrecarga / Aquelarre (sigue siendo viable en Rainbow EM).",
    "bestWeapons": [
      {
        "name": "Emblema del Mar de Juncos",
        "rarity": 5,
        "type": "BiS 5★",
        "note": "608 ATQ base, 33.1% Prob. Crítica y +40% ATQ adicional tras golpear con Elemental y recibir daño.",
        "weaponId": "12511",
        "reviewedNote": true
      },
      {
        "name": "Lápida del Lobo",
        "rarity": 5,
        "type": "Alternativa 5★ Estándar",
        "note": "608 ATQ base y enorme ATQ% personal + buff grupal para Durin y Fischl.",
        "weaponId": "12502",
        "reviewedNote": true
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Mejor 4★ PB",
        "note": "27.6% Prob. Crítica y hasta +50% Daño universal si va protegido o esquiva golpes.",
        "weaponId": "12409",
        "reviewedNote": true
      },
      {
        "name": "Fierro Floriorlado",
        "rarity": 4,
        "type": "Mejor 4★ Evento / EM",
        "note": "565 ATQ base; +EM y +ATQ% tras reacciones, excelente tanto en Sobrecarga como en Rainbow EM.",
        "weaponId": "12418",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "A Day Carved from Rising Winds (4 piezas)",
        "type": "BiS Hexerei",
        "note": "+18% ATQ (2p); +25% ATQ y +20% Prob. Crítica con el Rito Secreto en equipos de Sobrecarga/Aquelarre.",
        "bonus": "+18% ATQ (2p); +25% ATQ y +20% Prob. Crítica con el Rito Secreto en equipos de Sobrecarga/Aquelarre.",
        "reviewedBonus": true
      },
      {
        "set": "Gilded Dreams (4 piezas)",
        "type": "BiS Reacciones / EM",
        "note": "+80 EM y grandes bonos de ATQ%/EM en equipos de reacciones (Rainbow o Sobrecarga).",
        "bonus": "+80 EM y grandes bonos de ATQ%/EM en equipos de reacciones (Rainbow o Sobrecarga).",
        "reviewedBonus": true
      },
      {
        "set": "Thundering Fury (4 piezas)",
        "type": "Alternativa Electro",
        "note": "+15% Bono Electro, potencia reacciones Electro y reduce el CD de su Habilidad Elemental.",
        "bonus": "+15% Bono Electro, potencia reacciones Electro y reduce el CD de su Habilidad Elemental.",
        "reviewedBonus": true
      },
      {
        "set": "Pale Flame (4 piezas)",
        "type": "Variante Físico Clásico",
        "note": "Solo recomendable si juegas su variante clásica de Daño Físico + Superconductor.",
        "bonus": "Solo recomendable si juegas su variante clásica de Daño Físico + Superconductor.",
        "reviewedBonus": true
      }
    ],
    "statPriority": {
      "sands": "ATQ% (Hexerei/Sobrecarga) o EM (Rainbow)",
      "goblet": "Bono Daño Electro% (Hexerei) o EM",
      "circlet": "Prob. Crítica / Daño Crítico",
      "substats": "Prob. Crítica > Daño Crítico > ATQ% > EM > Recarga (120%)"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "2,100+ ATQ",
      "def": "Base (~750)",
      "em": "80 – 200 (o 700+ en Rainbow)",
      "er": "120%",
      "crit": "70%+ CR / 155%+ CD"
    },
    "metaTeams": [
      {
        "name": "Razor Sobrecarga Hexerei",
        "members": [
          "Razor",
          "Durin",
          "Fischl",
          "Chevreuse"
        ],
        "comp": "Razor • Durin • Fischl • Chevreuse",
        "note": "El mejor equipo actual de Razor en 7.2: activa Hexerei + -40% RES Pyro/Electro y +40% ATQ de Chevreuse."
      },
      {
        "name": "Razor Aquelarre Doble Geo/Pyro",
        "members": [
          "Razor",
          "Fischl",
          "Durin",
          "Albedo"
        ],
        "comp": "Razor • Fischl • Durin • Albedo",
        "note": "Variante cuádruple Aquelarre con alto daño sostenido fuera de campo y escudos de Cristalización."
      },
      {
        "name": "Thundering Furry (Rainbow EM)",
        "members": [
          "Razor",
          "Bennett",
          "Xingqiu",
          "Nahida"
        ],
        "comp": "Razor • Bennett • Xingqiu • Nahida",
        "note": "Clásico equipo de reacciones múltiples (Sobrecarga, Crepitar e Hiperflorecimiento simultáneos con C6 de Bennett)."
      }
    ],
    "substatsPriority": [
      "1. Prob. Crítica",
      "2. Daño Crítico",
      "3. ATQ%",
      "4. EM",
      "5. Recarga"
    ],
    "mainStats": {
      "sands": "ATQ% (Hexerei/Sobrecarga) o EM (Rainbow)",
      "goblet": "Bono Daño Electro% (Hexerei) o EM",
      "circlet": "Prob. Crítica / Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "2,100+ ATQ",
      "def": "Base (~750)",
      "em": "80 – 200 (o 700+ en Rainbow)",
      "er": "120%",
      "crit": "70%+ CR / 155%+ CD"
    },
    "talentPriority": "Hexerei/Electro: Definitiva (Q) > Normales > E. Reacciones Rainbow: nivel 90.",
    "review": {
      "date": "2026-12-07",
      "targetVersion": "7.2",
      "status": "verified",
      "sourceUrl": "https://keqingmains.com/q/razor-quickguide/",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://www.prydwen.gg/genshin-impact/characters/razor",
        "spirifly_builds MCP"
      ],
      "sourceConsulted": true,
      "changes": [
        "Actualizado a T1 (A+) por bufo del Aquelarre: Rising Winds (4p), Goblet Electro y Sobrecarga con Durin/Fischl/Chevreuse."
      ],
      "pending": [],
      "hideUnverifiedBenchmarks": false,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-12-07"
    }
  },
  {
    "id": "rosaria",
    "name": {
      "es": "Rosaria",
      "en": "Rosaria"
    },
    "element": "Cryo",
    "rarity": 4,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Rosaria.png",
    "tier": "T1.5 (A) Sub-DPS",
    "role": "Monja de la Iglesia de Favonius • Transferencia de hasta +15% Prob. Crítica y Daño Cryo Constante",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escala con ATQ%, Prob. Crítica (hasta 100% CR) y Daño Burst",
    "bestWeapons": [
      {
        "name": "Halcón de Jade",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y ATQ apilable.",
        "weaponId": "13505",
        "reviewedNote": false
      },
      {
        "name": "Lanza del Duelo",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+36.8% Prob. Crítica para maximizar el buff a aliados.",
        "weaponId": "13405",
        "reviewedNote": false
      },
      {
        "name": "La Captura",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+32% Daño y +12% CR en Burst.",
        "weaponId": "13415",
        "reviewedNote": false
      },
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería para el equipo con alto crítico.",
        "weaponId": "13407",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "BiS Buff: +20% ATQ para aliados + transferencia de crítico.",
        "bonus": "BiS Buff: +20% ATQ para aliados + transferencia de crítico.",
        "reviewedBonus": false
      },
      {
        "set": "Emblema del Destino (4 piezas)",
        "note": "+Daño masivo a su lanza glacial continua.",
        "bonus": "+Daño masivo a su lanza glacial continua.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "ATQ% o Recarga de Energía",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Prob. Crítica (Target 80-88% CR)",
      "substats": "Prob. Crítica > Daño Crítico > ATQ% > Recarga de Energía% > EM"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "1,900",
      "def": "Base (~750)",
      "em": "0",
      "er": "150%",
      "crit": "80%+ CR (Transfiere 12-15% CR al equipo)"
    },
    "metaTeams": [
      {
        "name": "Rosaria Reverse Melt",
        "members": [
          "Rosaria",
          "Xiangling",
          "Kaeya",
          "Bennett"
        ],
        "comp": "Rosaria • Xiangling • Kaeya • Bennett"
      },
      {
        "name": "Eula Physical Resonance",
        "members": [
          "Eula",
          "Rosaria",
          "Raiden",
          "Zhongli"
        ],
        "comp": "Eula • Rosaria • Raiden • Zhongli"
      }
    ],
    "substatsPriority": [
      "1. Prob. Crítica",
      "2. Daño Crítico",
      "3. ATQ%",
      "4. Recarga de Energía%",
      "5. EM"
    ],
    "mainStats": {
      "sands": "ATQ% o Recarga de Energía",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Prob. Crítica (Target 80-88% CR)"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "1,900",
      "def": "Base (~750)",
      "em": "0",
      "er": "150%",
      "crit": "80%+ CR (Transfiere 12-15% CR al equipo)"
    },
    "talentPriority": "Definitiva (Q) > Habilidad (E). Normales solo en un rol físico en campo.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/rosaria-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "sara",
    "name": {
      "es": "Kujou Sara",
      "en": "Kujou Sara"
    },
    "element": "Electro",
    "rarity": 4,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Sara.png",
    "tier": "T2 (B) Support",
    "role": "General de la Comisión Tenryou • Buff de ATQ y +60% Daño Crítico Electro en C6",
    "roleCategory": "support",
    "scalingType": "ATK",
    "scalingLabel": "Buff de ATQ escala exclusivamente con su ATQ Base (Personaje + Arma)",
    "bestWeapons": [
      {
        "name": "Alas Celestiales",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "674 ATQ Base colosal + Crítico.",
        "weaponId": "15501",
        "reviewedNote": false
      },
      {
        "name": "Elegía del Fin",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Recarga y buff de +100 EM y +20% ATQ.",
        "weaponId": "15503",
        "reviewedNote": false
      },
      {
        "name": "Luna de Mouun",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Alto ATQ Base (565) y potencia la Definitiva.",
        "weaponId": "15416",
        "reviewedNote": false
      },
      {
        "name": "Arco del Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Asegura recarga de 80 energía.",
        "weaponId": "15403",
        "reviewedNote": false
      },
      {
        "name": "Arco de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Asegura recarga de 80 energía.",
        "weaponId": "15401",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Emblema del Destino (4 piezas)",
        "note": "Convierte su alta recarga en daño demoledor de tormenta tengu.",
        "bonus": "Convierte su alta recarga en daño demoledor de tormenta tengu.",
        "reviewedBonus": false
      },
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "+20% ATQ para aliados.",
        "bonus": "+20% ATQ para aliados.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía",
      "goblet": "Bono Daño Electro%",
      "circlet": "Prob. Crítica o Daño Crítico",
      "substats": "Recarga de Energía% > Prob. Crítica > Daño Crítico > ATQ%"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750)",
      "em": "0",
      "er": "200% - 220% ER",
      "crit": "60%+ CR / 130%+ CD"
    },
    "metaTeams": [
      {
        "name": "Raiden Hypercarry Tengu",
        "members": [
          "Raiden",
          "Kujou Sara",
          "Kazuha",
          "Bennett"
        ],
        "comp": "Raiden • Kujou Sara • Kazuha • Bennett"
      },
      {
        "name": "Keqing Aggravate Tengu",
        "members": [
          "Keqing",
          "Kujou Sara",
          "Nahida",
          "Zhongli"
        ],
        "comp": "Keqing • Kujou Sara • Nahida • Zhongli"
      }
    ],
    "substatsPriority": [
      "1. Recarga de Energía%",
      "2. Prob. Crítica",
      "3. Daño Crítico",
      "4. ATQ%"
    ],
    "mainStats": {
      "sands": "Recarga de Energía",
      "goblet": "Bono Daño Electro%",
      "circlet": "Prob. Crítica o Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750)",
      "em": "0",
      "er": "200% - 220% ER",
      "crit": "60%+ CR / 130%+ CD"
    },
    "talentPriority": "Habilidad (E), para el buff de ATQ > Definitiva (Q). Normales sin prioridad.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/sara-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "sayu",
    "name": {
      "es": "Sayu",
      "en": "Sayu"
    },
    "element": "Anemo",
    "rarity": 4,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Sayu.png",
    "tier": "T3 (C) Sub-DPS",
    "role": "Ninja del Shuumatsuban • Rodadura Veloz Continua, Torbellino Elemental y Curación",
    "roleCategory": "healer_shielder",
    "scalingType": "ATK",
    "scalingLabel": "Curación escala con ATQ% y Maestría Elemental (EM en C6)",
    "bestWeapons": [
      {
        "name": "Lápida del Lobo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+ATQ% masivo.",
        "weaponId": "12502",
        "reviewedNote": false
      },
      {
        "name": "Gran Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería y fluidez de rotaciones.",
        "weaponId": "12401",
        "reviewedNote": false
      },
      {
        "name": "Májaira Aguamarina",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Convierte EM en ATQ para ella y aliados.",
        "weaponId": "12415",
        "reviewedNote": false
      },
      {
        "name": "Segadora de la Lluvia",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+165 EM.",
        "weaponId": "12405",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sombra Verde Esmeralda (4 piezas)",
        "note": "BiS Obligatorio: -40% Resistencia elemental enemiga.",
        "bonus": "BiS Obligatorio: -40% Resistencia elemental enemiga.",
        "reviewedBonus": false
      },
      {
        "set": "Doncella Amada (4 piezas)",
        "note": "Curación máxima.",
        "bonus": "Curación máxima.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía o Maestría Elemental",
      "goblet": "Maestría Elemental o ATQ%",
      "circlet": "Maestría Elemental o Bono de Curación",
      "substats": "Recarga de Energía% > Maestría Elemental > ATQ%"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750)",
      "em": "600+ EM",
      "er": "180% - 200% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Sayu Taser Roll",
        "members": [
          "Sayu",
          "Fischl",
          "Beidou",
          "Xingqiu"
        ],
        "comp": "Sayu • Fischl • Beidou • Xingqiu"
      },
      {
        "name": "Sayu Overworld Speed",
        "members": [
          "Sayu",
          "Yelan",
          "Kazuha",
          "Furina"
        ],
        "comp": "Sayu • Yelan • Kazuha • Furina"
      }
    ],
    "substatsPriority": [
      "1. Recarga de Energía%",
      "2. Maestría Elemental",
      "3. ATQ%"
    ],
    "mainStats": {
      "sands": "Recarga de Energía o Maestría Elemental",
      "goblet": "Maestría Elemental o ATQ%",
      "circlet": "Maestría Elemental o Bono de Curación"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750)",
      "em": "600+ EM",
      "er": "180% - 200% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Soporte: Definitiva (Q) > Habilidad (E). Driver: E > Q y nivel 90.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/sayu-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "tighnari",
    "name": {
      "es": "Tighnari",
      "en": "Tighnari"
    },
    "element": "Dendro",
    "rarity": 5,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Tighnari.png",
    "tier": "T3 (C) Main DPS",
    "role": "Guardabosques de Avidya • Flechas Guiadas de Alta Cadencia y Ráfagas de Propagación",
    "roleCategory": "main_dps",
    "scalingType": "EM",
    "scalingLabel": "Escala dualmente con ATQ% y Maestría Elemental (EM)",
    "bestWeapons": [
      {
        "name": "Senda de la Cazadora",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+44.1% Prob. Crítica y escala daño de flechas con 160% de su EM.",
        "weaponId": "15511",
        "reviewedNote": false
      },
      {
        "name": "El Primer Gran Número de Magia",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+66.2% Daño Crítico y +ATQ%.",
        "weaponId": "15512",
        "reviewedNote": false
      },
      {
        "name": "Aqua Simulacra",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+88.2% Daño Crítico y +20% daño universal.",
        "weaponId": "15508",
        "reviewedNote": false
      },
      {
        "name": "Tirachinas",
        "rarity": 3,
        "type": "Opción por rol",
        "note": "+31.2% Prob. Crítica y +60% Daño en corto alcance.",
        "weaponId": "11320",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sueños Áureos (4 piezas)",
        "note": "BiS: +230 EM y ATQ% tras activar reacciones de Propagación.",
        "bonus": "BiS: +230 EM y ATQ% tras activar reacciones de Propagación.",
        "reviewedBonus": false
      },
      {
        "set": "Orquesta del Errante (4 piezas)",
        "note": "+80 EM y +35% Daño a Flechas Cargadas.",
        "bonus": "+80 EM y +35% Daño a Flechas Cargadas.",
        "reviewedBonus": false
      },
      {
        "set": "Recuerdos del Bosque (4 piezas)",
        "note": "-30% Resistencia Dendro si ningún compañero lo lleva.",
        "bonus": "-30% Resistencia Dendro si ningún compañero lo lleva.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Maestría Elemental (EM)",
      "goblet": "Bono Daño Dendro%",
      "circlet": "Prob. Crítica o Daño Crítico",
      "substats": "Prob. Crítica > Daño Crítico > Maestría Elemental > ATQ% > Recarga"
    },
    "benchmarks": {
      "hp": "17,000 - 20,000",
      "atk": "1,400 - 1,600",
      "def": "Base (~750 - 850 DEF)",
      "em": "300 - 450 EM",
      "er": "120% ER",
      "crit": "75%+ CR / 180%+ CD"
    },
    "metaTeams": [
      {
        "name": "Tighnari Spread Quickswap",
        "members": [
          "Tighnari",
          "Yae Miko",
          "Nahida",
          "Zhongli"
        ],
        "comp": "Tighnari • Yae Miko • Nahida • Zhongli"
      },
      {
        "name": "Tighnari Fischl Core",
        "members": [
          "Tighnari",
          "Fischl",
          "Kazuha",
          "Kirara"
        ],
        "comp": "Tighnari • Fischl • Kazuha • Kirara"
      }
    ],
    "substatsPriority": [
      "1. Prob. Crítica",
      "2. Daño Crítico",
      "3. Maestría Elemental",
      "4. ATQ%",
      "5. Recarga"
    ],
    "mainStats": {
      "sands": "Maestría Elemental (EM)",
      "goblet": "Bono Daño Dendro%",
      "circlet": "Prob. Crítica o Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "17,000 - 20,000",
      "atk": "1,400 - 1,600",
      "def": "Base (~750 - 850 DEF)",
      "em": "300 - 450 EM",
      "er": "120% ER",
      "crit": "75%+ CR / 180%+ CD"
    },
    "talentPriority": "Normales (cargados) > Definitiva (Q) >> Habilidad (E). Nivel 90 para Propagación.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/tighnari-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "xinyan",
    "name": {
      "es": "Xinyan",
      "en": "Xinyan"
    },
    "element": "Pyro",
    "rarity": 4,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Xinyan.png",
    "tier": "T4 (D) Main DPS",
    "role": "Estrella de Rock de Liyue • Daño Físico Explosivo en Burst y Escudo Pyro",
    "roleCategory": "main_dps",
    "scalingType": "DEF",
    "scalingLabel": "Escudo escala con DEF, Daño Definitivo físico garantiza 100% Crítico en C2",
    "bestWeapons": [
      {
        "name": "Espadón Cornirrojo",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+88.2% Daño Crítico y bono por DEF.",
        "weaponId": "12510",
        "reviewedNote": false
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y daño.",
        "weaponId": "12409",
        "reviewedNote": false
      },
      {
        "name": "Orgullo Celestial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Recarga y ondas de vacío físicas.",
        "weaponId": "12501",
        "reviewedNote": false
      },
      {
        "name": "Sombra Blanca",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+DEF% para escudo y golpes.",
        "weaponId": "12407",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Llama Albina (4 piezas)",
        "note": "+50% Daño Físico y +18% ATQ.",
        "bonus": "+50% Daño Físico y +18% ATQ.",
        "reviewedBonus": false
      },
      {
        "set": "Caballería Sanguinaria (2 piezas) + Llama Albina (2 piezas)",
        "note": "+50% Daño Físico permanente.",
        "bonus": "+50% Daño Físico permanente.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "ATQ% o DEF%",
      "goblet": "Bono Daño Físico%",
      "circlet": "Daño Crítico (C2 garantiza 100% CR en Q)",
      "substats": "Daño Crítico > ATQ% > DEF% > Recarga de Energía%"
    },
    "benchmarks": {
      "hp": "16,000",
      "atk": "2,000",
      "def": "1,800",
      "em": "0",
      "er": "120% ER",
      "crit": "170%+ CD"
    },
    "metaTeams": [
      {
        "name": "Xinyan Physical Rock",
        "members": [
          "Xinyan",
          "Fischl",
          "Rosaria",
          "Bennett"
        ],
        "comp": "Xinyan • Fischl • Rosaria • Bennett"
      },
      {
        "name": "Xinyan Spin-to-Win",
        "members": [
          "Xinyan",
          "Furina",
          "Mika",
          "Zhongli"
        ],
        "comp": "Xinyan • Furina • Mika • Zhongli"
      }
    ],
    "substatsPriority": [
      "1. Daño Crítico",
      "2. ATQ%",
      "3. DEF%",
      "4. Recarga de Energía%"
    ],
    "mainStats": {
      "sands": "ATQ% o DEF%",
      "goblet": "Bono Daño Físico%",
      "circlet": "Daño Crítico (C2 garantiza 100% CR en Q)"
    },
    "recommendedPanel": {
      "hp": "16,000",
      "atk": "2,000",
      "def": "1,800",
      "em": "0",
      "er": "120% ER",
      "crit": "170%+ CD"
    },
    "talentPriority": "Físico: Normales ≥ Definitiva (Q) ≥ Habilidad (E). Escudo: E; Q opcional.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/xinyan/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "yun_jin",
    "name": {
      "es": "Yun Jin",
      "en": "Yun Jin"
    },
    "element": "Geo",
    "rarity": 4,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Yunjin.png",
    "tier": "T2 (B) Support",
    "role": "Directora de la Ópera Heyun • Aumento Masivo de Daño Plano a Ataques Normales basado en DEF",
    "roleCategory": "support",
    "scalingType": "DEF",
    "scalingLabel": "Buff de Ataques Normales escala puramente con su Defensa Total (DEF)",
    "bestWeapons": [
      {
        "name": "Lanza de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería para costear su Definitiva de 60 energía.",
        "weaponId": "13407",
        "reviewedNote": false
      },
      {
        "name": "Estela Iridiscente",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+DEF% colosal.",
        "weaponId": "13431",
        "reviewedNote": false
      },
      {
        "name": "La Captura",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Recarga.",
        "weaponId": "13415",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Cáscara de Sueños Opulentos (4 piezas)",
        "note": "BiS Indiscutible: Hasta +54% DEF total y +24% Bono Geo.",
        "bonus": "BiS Indiscutible: Hasta +54% DEF total y +24% Bono Geo.",
        "reviewedBonus": false
      },
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "+20% ATQ para aliados.",
        "bonus": "+20% ATQ para aliados.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "DEF% o Recarga de Energía",
      "goblet": "DEF%",
      "circlet": "DEF% o Prob. Crítica (Favonius)",
      "substats": "DEF% > Recarga de Energía% > Prob. Crítica > DEF Plana"
    },
    "benchmarks": {
      "hp": "16,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "2,400 - 2,800 DEF",
      "em": "0",
      "er": "200% - 220% ER",
      "crit": "50%+ CR"
    },
    "metaTeams": [
      {
        "name": "Yoimiya Normal Attack Hyper",
        "members": [
          "Yoimiya",
          "Yun Jin",
          "Yelan",
          "Zhongli"
        ],
        "comp": "Yoimiya • Yun Jin • Yelan • Zhongli"
      },
      {
        "name": "Ayato Normal Slash",
        "members": [
          "Ayato",
          "Yun Jin",
          "Kazuha",
          "Bennett"
        ],
        "comp": "Ayato • Yun Jin • Kazuha • Bennett"
      },
      {
        "name": "Noelle Spin & Sunder",
        "members": [
          "Noelle",
          "Yun Jin",
          "Gorou",
          "Furina"
        ],
        "comp": "Noelle • Yun Jin • Gorou • Furina"
      }
    ],
    "substatsPriority": [
      "1. DEF%",
      "2. Recarga de Energía%",
      "3. Prob. Crítica",
      "4. DEF Plana"
    ],
    "mainStats": {
      "sands": "DEF% o Recarga de Energía",
      "goblet": "DEF%",
      "circlet": "DEF% o Prob. Crítica (Favonius)"
    },
    "recommendedPanel": {
      "hp": "16,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "2,400 - 2,800 DEF",
      "em": "0",
      "er": "200% - 220% ER",
      "crit": "50%+ CR"
    },
    "talentPriority": "Nivel 90 > Definitiva (Q). Habilidad (E) opcional; normales sin prioridad.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/yunjin-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "aloy",
    "name": {
      "es": "Aloy",
      "en": "Aloy"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Aloy.png",
    "tier": "T4 (D) Main DPS",
    "role": "Cazadora Nora • Bombas Criogénicas y Daño Explosivo de Definitiva",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escala con ATQ% y Daño Cryo",
    "bestWeapons": [
      {
        "name": "Agitador del Relámpago",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Daño Crítico y ATQ.",
        "weaponId": "15509",
        "reviewedNote": false
      },
      {
        "name": "Último Acorde",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Daño a Burst.",
        "weaponId": "15402",
        "reviewedNote": false
      },
      {
        "name": "Arco del Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Doble uso de minibombas.",
        "weaponId": "15403",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Nómada del Invierno (2 piezas) + Ritual Nobleza (2 piezas)",
        "note": "+15% Cryo y +20% Burst.",
        "bonus": "+15% Cryo y +20% Burst.",
        "reviewedBonus": false
      },
      {
        "set": "Emblema del Destino (4 piezas)",
        "type": "Opción Nuke Burst",
        "bonus": "+20% Recarga de Energía y bono de daño colosal a su Definitiva Cryo.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Prob. Crítica o Daño Crítico",
      "substats": "Prob. Crítica > Daño Crítico > ATQ% > Recarga"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "1,800",
      "def": "Base (~750)",
      "em": "0",
      "er": "120% ER",
      "crit": "60%+ CR / 140%+ CD"
    },
    "metaTeams": [
      {
        "name": "Aloy Quick Burst",
        "members": [
          "Aloy",
          "Kazuha",
          "Xiangling",
          "Bennett"
        ],
        "comp": "Aloy • Kazuha • Xiangling • Bennett"
      },
      {
        "name": "Aloy Mono Cryo Strike",
        "members": [
          "Aloy",
          "Shenhe",
          "Kazuha",
          "Diona"
        ],
        "comp": "Aloy • Shenhe • Kazuha • Diona"
      }
    ],
    "substatsPriority": [
      "1. Prob. Crítica",
      "2. Daño Crítico",
      "3. ATQ%",
      "4. Recarga"
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Prob. Crítica o Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "1,800",
      "def": "Base (~750)",
      "em": "0",
      "er": "120% ER",
      "crit": "60%+ CR / 140%+ CD"
    },
    "talentPriority": "Definitiva (Q) > Habilidad (E) > Normales, para quickswap.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/aloy-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "amber",
    "name": {
      "es": "Amber",
      "en": "Amber"
    },
    "element": "Pyro",
    "rarity": 4,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Ambor.png",
    "tier": "T4 (D) Sub-DPS",
    "role": "Exploradora de los Caballeros de Favonius • Lluvia de Flechas de Rápida Aplicación y Señor Barón",
    "roleCategory": "support",
    "scalingType": "ATK",
    "scalingLabel": "Escala con Recarga y Maestría para Vaporizados/Derretidos",
    "bestWeapons": [
      {
        "name": "Elegía del Fin",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Aplica los 4 stacks en 1 segundo con su Definitiva para +100 EM y +20% ATQ.",
        "weaponId": "15503",
        "reviewedNote": false
      },
      {
        "name": "Arco de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Generación de energía.",
        "weaponId": "15401",
        "reviewedNote": false
      },
      {
        "name": "Último Acorde",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Daño en Habilidad y Burst.",
        "weaponId": "15402",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "BiS: +20% ATQ inmediato gracias a su Burst de 40 energía.",
        "bonus": "BiS: +20% ATQ inmediato gracias a su Burst de 40 energía.",
        "reviewedBonus": false
      },
      {
        "set": "Instructor (4 piezas)",
        "note": "+120 EM a todo el escuadrón.",
        "bonus": "+120 EM a todo el escuadrón.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía o Maestría Elemental",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Prob. Crítica",
      "substats": "Recarga de Energía% > Prob. Crítica > Maestría Elemental"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750)",
      "em": "0",
      "er": "180% - 200% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Hu Tao Amber VV Vape",
        "members": [
          "Hu Tao",
          "Xingqiu",
          "Amber",
          "Kazuha"
        ],
        "comp": "Hu Tao • Xingqiu • Amber • Kazuha"
      },
      {
        "name": "Amber Burgeon Bomber",
        "members": [
          "Amber",
          "Nahida",
          "Xingqiu",
          "Zhongli"
        ],
        "comp": "Amber • Nahida • Xingqiu • Zhongli"
      }
    ],
    "substatsPriority": [
      "1. Recarga de Energía%",
      "2. Prob. Crítica",
      "3. Maestría Elemental"
    ],
    "mainStats": {
      "sands": "Recarga de Energía o Maestría Elemental",
      "goblet": "Bono Daño Pyro%",
      "circlet": "Prob. Crítica"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750)",
      "em": "0",
      "er": "180% - 200% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Soporte: Definitiva (Q) >> Habilidad (E). Crepitar: nivel 90; talentos pueden quedar en 1.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/amber-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "collei",
    "name": {
      "es": "Collei",
      "en": "Collei"
    },
    "element": "Dendro",
    "rarity": 4,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Collei.png",
    "tier": "T2 (B) Sub-DPS",
    "role": "Guardabosques en Prácticas • Aplicación Dendro Rápida Frontal y Bumerán Floral",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escalado por ATQ% y Maestría Elemental (EM)",
    "bestWeapons": [
      {
        "name": "Elegía del Fin",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+100 EM y +20% ATQ al equipo.",
        "weaponId": "15503",
        "reviewedNote": false
      },
      {
        "name": "Arco de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería de energía constante.",
        "weaponId": "15401",
        "reviewedNote": false
      },
      {
        "name": "Arco del Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Doble bumerán floral.",
        "weaponId": "15403",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Recuerdos del Bosque (4 piezas)",
        "note": "BiS Indiscutible: -30% Resistencia Dendro enemiga.",
        "bonus": "BiS Indiscutible: -30% Resistencia Dendro enemiga.",
        "reviewedBonus": false
      },
      {
        "set": "Instructor (4 piezas)",
        "note": "+120 EM para aliados.",
        "bonus": "+120 EM para aliados.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía o ATQ%",
      "goblet": "Bono Daño Dendro%",
      "circlet": "Prob. Crítica",
      "substats": "Recarga de Energía% > Prob. Crítica > ATQ% > Maestría Elemental"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750)",
      "em": "0",
      "er": "180% - 210% ER",
      "crit": "55%+ CR"
    },
    "metaTeams": [
      {
        "name": "Nilou Bloom F2P",
        "members": [
          "Nilou",
          "Collei",
          "Viajero Dendro",
          "Kokomi"
        ],
        "comp": "Nilou • Collei • Viajero Dendro • Kokomi"
      },
      {
        "name": "Keqing Aggravate Collei",
        "members": [
          "Keqing",
          "Fischl",
          "Collei",
          "Zhongli"
        ],
        "comp": "Keqing • Fischl • Collei • Zhongli"
      }
    ],
    "substatsPriority": [
      "1. Recarga de Energía%",
      "2. Prob. Crítica",
      "3. ATQ%",
      "4. Maestría Elemental"
    ],
    "mainStats": {
      "sands": "Recarga de Energía o ATQ%",
      "goblet": "Bono Daño Dendro%",
      "circlet": "Prob. Crítica"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750)",
      "em": "0",
      "er": "180% - 210% ER",
      "crit": "55%+ CR"
    },
    "talentPriority": "Nivel 90 para reacciones > Definitiva (Q) > Habilidad (E). Normales sin prioridad.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/collei-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "freminet",
    "name": {
      "es": "Freminet",
      "en": "Freminet"
    },
    "element": "Cryo",
    "rarity": 4,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Freminet.png",
    "tier": "T4 (D) Main DPS",
    "role": "Buzo de Fontaine • Mandoble de Daño Físico y Reacción Rompehielo (Shatter)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Reloj de Pers escala con ATQ% y niveles de presión",
    "bestWeapons": [
      {
        "name": "Oda de los Pinos",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Daño Físico colosal y velocidad de ataque.",
        "weaponId": "12503",
        "reviewedNote": false
      },
      {
        "name": "Médula de la Serpiente Marina",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Prob. Crítica y hasta +50% daño.",
        "weaponId": "12409",
        "reviewedNote": false
      },
      {
        "name": "Sombra de la Marea",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+48% ATQ al recibir curación.",
        "weaponId": "12425",
        "reviewedNote": false
      },
      {
        "name": "Gran Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Recarga fluida.",
        "weaponId": "12401",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Llama Albina (4 piezas)",
        "note": "BiS Físico: +50% Daño Físico y +18% ATQ.",
        "bonus": "BiS Físico: +50% Daño Físico y +18% ATQ.",
        "reviewedBonus": false
      },
      {
        "set": "Cazador Sombrío (4 piezas)",
        "note": "+36% Prob. Crítica si va con Furina.",
        "bonus": "+36% Prob. Crítica si va con Furina.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Físico%",
      "circlet": "Prob. Crítica o Daño Crítico",
      "substats": "Prob. Crítica > Daño Crítico > ATQ% > Recarga"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "2,100",
      "def": "Base (~750)",
      "em": "0",
      "er": "120% ER",
      "crit": "70%+ CR / 150%+ CD"
    },
    "metaTeams": [
      {
        "name": "Freminet Shatter Cryo",
        "members": [
          "Freminet",
          "Xingqiu",
          "Fischl",
          "Mika"
        ],
        "comp": "Freminet • Xingqiu • Fischl • Mika"
      },
      {
        "name": "Freminet Furina Core",
        "members": [
          "Freminet",
          "Furina",
          "Mika",
          "Kuki Shinobu"
        ],
        "comp": "Freminet • Furina • Mika • Kuki Shinobu"
      }
    ],
    "substatsPriority": [
      "1. Prob. Crítica",
      "2. Daño Crítico",
      "3. ATQ%",
      "4. Recarga"
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Físico%",
      "circlet": "Prob. Crítica o Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "2,100",
      "def": "Base (~750)",
      "em": "0",
      "er": "120% ER",
      "crit": "70%+ CR / 150%+ CD"
    },
    "talentPriority": "Habilidad (E) > Normales >>> Definitiva (Q). Descendentes: Normales > E.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/freminet-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "traveler_anemo",
    "name": {
      "es": "Viajero (Anemo)",
      "en": "Traveler (Anemo)"
    },
    "element": "Anemo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_PlayerBoy.png",
    "tier": "T4 (D) Sub-DPS",
    "role": "Viajero Elemental • Vórtice de Palma y Tornado con -20% Resistencia en C6",
    "roleCategory": "support",
    "scalingType": "EM",
    "scalingLabel": "Escalado por Maestría Elemental y Recarga",
    "bestWeapons": [
      {
        "name": "Juramento por la Libertad",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+EM y buff a todo el equipo.",
        "weaponId": "11503",
        "reviewedNote": false
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería de energía.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Espina de Hierro",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+165 EM.",
        "weaponId": "11407",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sombra Verde Esmeralda (4 piezas)",
        "note": "-40% Resistencia elemental enemiga.",
        "bonus": "-40% Resistencia elemental enemiga.",
        "reviewedBonus": false
      },
      {
        "set": "Instructor (4 piezas)",
        "type": "Soporte F2P",
        "bonus": "+120 de Maestría Elemental a todo el equipo al activar un Torbellino.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía o EM",
      "goblet": "Maestría Elemental o Bono Anemo%",
      "circlet": "Maestría Elemental",
      "substats": "Maestría Elemental > Recarga de Energía%"
    },
    "benchmarks": {
      "hp": "17,000 - 20,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "700+ EM",
      "er": "180%",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Anemo Swirl F2P",
        "members": [
          "Viajero",
          "Xiangling",
          "Xingqiu",
          "Bennett"
        ],
        "comp": "Viajero • Xiangling • Xingqiu • Bennett"
      },
      {
        "name": "Anemo VV Debuffer",
        "members": [
          "Keqing",
          "Fischl",
          "Viajero",
          "Yaoyao"
        ],
        "comp": "Keqing • Fischl • Viajero • Yaoyao"
      }
    ],
    "substatsPriority": [
      "1. Maestría Elemental",
      "2. Recarga de Energía%"
    ],
    "mainStats": {
      "sands": "Recarga de Energía o EM",
      "goblet": "Maestría Elemental o Bono Anemo%",
      "circlet": "Maestría Elemental"
    },
    "recommendedPanel": {
      "hp": "17,000 - 20,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "700+ EM",
      "er": "180%",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Habilidad (E) > Definitiva (Q) > Normales.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/anemo-traveler/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "traveler_geo",
    "name": {
      "es": "Viajero (Geo)",
      "en": "Traveler (Geo)"
    },
    "element": "Geo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_PlayerBoy.png",
    "tier": "T4 (D) Sub-DPS",
    "role": "Viajero Elemental • Construcciones Geo, Batería y +10% Prob. Crítica dentro de su muro en C1",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Espada de Estrellas Caídas escala con ATQ% puro",
    "bestWeapons": [
      {
        "name": "Cortador de Jade Primordial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+44.1% Prob. Crítica.",
        "weaponId": "11505",
        "reviewedNote": false
      },
      {
        "name": "Reflejo de las Tinieblas",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Daño Crítico.",
        "weaponId": "11509",
        "reviewedNote": false
      },
      {
        "name": "Deseo Ponzoñoso",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+32% Daño en E.",
        "weaponId": "11413",
        "reviewedNote": false
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería Geo excelente.",
        "weaponId": "11401",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Emblema del Destino (4 piezas)",
        "note": "+Daño masivo a la onda sísmica.",
        "bonus": "+Daño masivo a la onda sísmica.",
        "reviewedBonus": false
      },
      {
        "set": "Petra Arcaica (2 piezas) + Gladiador (2 piezas)",
        "note": "+15% Geo y +18% ATQ.",
        "bonus": "+15% Geo y +18% ATQ.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "ATQ% o Recarga",
      "goblet": "Bono Daño Geo%",
      "circlet": "Prob. Crítica o Daño Crítico",
      "substats": "Prob. Crítica > Daño Crítico > ATQ% > Recarga"
    },
    "benchmarks": {
      "hp": "17,000 - 19,000",
      "atk": "1,900",
      "def": "Base (~750)",
      "em": "0",
      "er": "120% ER",
      "crit": "65%+ CR / 140%+ CD"
    },
    "metaTeams": [
      {
        "name": "Geo Microwave Resonance",
        "members": [
          "Zhongli",
          "Viajero",
          "Bennett",
          "Xiangling"
        ],
        "comp": "Zhongli • Viajero • Bennett • Xiangling"
      },
      {
        "name": "Mono Geo F2P",
        "members": [
          "Itto",
          "Viajero",
          "Gorou",
          "Bennett"
        ],
        "comp": "Itto • Viajero • Gorou • Bennett"
      }
    ],
    "substatsPriority": [
      "1. Prob. Crítica",
      "2. Daño Crítico",
      "3. ATQ%",
      "4. Recarga"
    ],
    "mainStats": {
      "sands": "ATQ% o Recarga",
      "goblet": "Bono Daño Geo%",
      "circlet": "Prob. Crítica o Daño Crítico"
    },
    "recommendedPanel": {
      "hp": "17,000 - 19,000",
      "atk": "1,900",
      "def": "Base (~750)",
      "em": "0",
      "er": "120% ER",
      "crit": "65%+ CR / 140%+ CD"
    },
    "talentPriority": "Habilidad (E) ≥ Definitiva (Q) > Normales.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/geo-traveler/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "traveler_electro",
    "name": {
      "es": "Viajero (Electro)",
      "en": "Traveler (Electro)"
    },
    "element": "Electro",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_PlayerBoy.png",
    "tier": "T3 (C) Support",
    "role": "Viajero Elemental • Amuletos de Abundancia que recargan energía plana a cualquier personaje",
    "roleCategory": "support",
    "scalingType": "ER",
    "scalingLabel": "Recarga donada escala directamente con su propia Recarga de Energía",
    "bestWeapons": [
      {
        "name": "Hoja Afilada Celestial",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+Recarga elevada.",
        "weaponId": "11502",
        "reviewedNote": false
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería máxima de energía.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Espada de Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Doble generación de amuletos.",
        "weaponId": "11403",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Emblema del Destino (4 piezas)",
        "note": "+20% Recarga y daño según ER.",
        "bonus": "+20% Recarga y daño según ER.",
        "reviewedBonus": false
      },
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "+20% ATQ para aliados.",
        "bonus": "+20% ATQ para aliados.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía",
      "goblet": "Recarga de Energía o Bono Electro%",
      "circlet": "Prob. Crítica (Favonius)",
      "substats": "Recarga de Energía% > Prob. Crítica > ATQ%"
    },
    "benchmarks": {
      "hp": "16,000 - 19,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "250%+ ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Eula Electro Battery",
        "members": [
          "Eula",
          "Viajero",
          "Diona",
          "Rosaria"
        ],
        "comp": "Eula • Viajero • Diona • Rosaria"
      },
      {
        "name": "Hyperbloom Electro Trigger",
        "members": [
          "Viajero",
          "Nahida",
          "Xingqiu",
          "Baizhu"
        ],
        "comp": "Viajero • Nahida • Xingqiu • Baizhu"
      }
    ],
    "substatsPriority": [
      "1. Recarga de Energía%",
      "2. Prob. Crítica",
      "3. ATQ%"
    ],
    "mainStats": {
      "sands": "Recarga de Energía",
      "goblet": "Recarga de Energía o Bono Electro%",
      "circlet": "Prob. Crítica (Favonius)"
    },
    "recommendedPanel": {
      "hp": "16,000 - 19,000 HP",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "250%+ ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Habilidad (E) > Definitiva (Q) > Normales. E y Q al 7 maximizan la generación de energía.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/electro-traveler/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "traveler_dendro",
    "name": {
      "es": "Viajero (Dendro)",
      "en": "Traveler (Dendro)"
    },
    "element": "Dendro",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_PlayerBoy.png",
    "tier": "T2 (B) Sub-DPS",
    "role": "Viajero Elemental • Loto Luminiscente de Amplia Cobertura y Aplicación Dendro Continua",
    "roleCategory": "support",
    "scalingType": "EM",
    "scalingLabel": "Escalado dual por Recarga de Energía y Maestría Elemental (EM)",
    "bestWeapons": [
      {
        "name": "Juramento por la Libertad",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "+198 EM y buff al equipo.",
        "weaponId": "11503",
        "reviewedNote": false
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Indispensable para su costo de 80 energía.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Espada de Madera",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Recarga y suelta hoja de +120 EM.",
        "weaponId": "11417",
        "reviewedNote": false
      },
      {
        "name": "Espada de Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Doble uso de E para partículas.",
        "weaponId": "11403",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Recuerdos del Bosque (4 piezas)",
        "note": "BiS Indiscutible: -30% Resistencia Dendro enemiga.",
        "bonus": "BiS Indiscutible: -30% Resistencia Dendro enemiga.",
        "reviewedBonus": false
      },
      {
        "set": "Emblema del Destino (4 piezas)",
        "note": "Facilita rotaciones con +20% Recarga.",
        "bonus": "Facilita rotaciones con +20% Recarga.",
        "reviewedBonus": false
      },
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "+20% ATQ al equipo.",
        "bonus": "+20% ATQ al equipo.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía",
      "goblet": "Bono Daño Dendro% o EM",
      "circlet": "Prob. Crítica (Favonius)",
      "substats": "Recarga de Energía% > Prob. Crítica > Maestría Elemental > ATQ%"
    },
    "benchmarks": {
      "hp": "17,000 - 20,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "220% - 250% ER",
      "crit": "55%+ CR"
    },
    "metaTeams": [
      {
        "name": "Hyperbloom F2P Starter",
        "members": [
          "Viajero",
          "Kuki Shinobu",
          "Xingqiu",
          "Fischl"
        ],
        "comp": "Viajero • Kuki Shinobu • Xingqiu • Fischl"
      },
      {
        "name": "Nilou Bloom F2P",
        "members": [
          "Nilou",
          "Viajero",
          "Collei",
          "Kokomi"
        ],
        "comp": "Nilou • Viajero • Collei • Kokomi"
      }
    ],
    "substatsPriority": [
      "1. Recarga de Energía%",
      "2. Prob. Crítica",
      "3. Maestría Elemental",
      "4. ATQ%"
    ],
    "mainStats": {
      "sands": "Recarga de Energía",
      "goblet": "Bono Daño Dendro% o EM",
      "circlet": "Prob. Crítica (Favonius)"
    },
    "recommendedPanel": {
      "hp": "17,000 - 20,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "220% - 250% ER",
      "crit": "55%+ CR"
    },
    "talentPriority": "Definitiva (Q) > Habilidad (E). Normales sin subir.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/dendro-traveler-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "traveler_hydro",
    "name": {
      "es": "Viajero (Hydro)",
      "en": "Traveler (Hydro)"
    },
    "element": "Hydro",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_PlayerBoy.png",
    "tier": "T4 (D) Sub-DPS",
    "role": "Viajero Elemental • Disparos Torrenciales de Agua y Mareas de Fontaine",
    "roleCategory": "sub_dps",
    "scalingType": "HP",
    "scalingLabel": "Escalado por Vida Máxima y Fluctuación Arkhe",
    "bestWeapons": [
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Batería de energía.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Vado del Río Ceniciento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+Recarga y Prob. Crítica.",
        "weaponId": "11426",
        "reviewedNote": false
      },
      {
        "name": "Espada de Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Doble torrente.",
        "weaponId": "11403",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "note": "+20% ATQ para aliados.",
        "bonus": "+20% ATQ para aliados.",
        "reviewedBonus": false
      },
      {
        "set": "Emblema del Destino (4 piezas)",
        "note": "+Daño a su Definitiva de ola.",
        "bonus": "+Daño a su Definitiva de ola.",
        "reviewedBonus": false
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía o Vida%",
      "goblet": "Bono Daño Hydro%",
      "circlet": "Prob. Crítica",
      "substats": "Recarga de Energía% > Prob. Crítica > Vida%"
    },
    "benchmarks": {
      "hp": "22,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "190% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "metaTeams": [
      {
        "name": "Hydro Arkhe F2P",
        "members": [
          "Viajero",
          "Xiangling",
          "Bennett",
          "Kazuha"
        ],
        "comp": "Viajero • Xiangling • Bennett • Kazuha"
      },
      {
        "name": "Hydro Hyperbloom F2P",
        "members": [
          "Viajero",
          "Nahida",
          "Kuki Shinobu",
          "Kazuha"
        ],
        "comp": "Viajero • Nahida • Kuki Shinobu • Kazuha"
      }
    ],
    "substatsPriority": [
      "1. Recarga de Energía%",
      "2. Prob. Crítica",
      "3. Vida%"
    ],
    "mainStats": {
      "sands": "Recarga de Energía o Vida%",
      "goblet": "Bono Daño Hydro%",
      "circlet": "Prob. Crítica"
    },
    "recommendedPanel": {
      "hp": "22,000",
      "atk": "Base (~1,000 - 1,200 ATQ)",
      "def": "Base (~750 - 850 DEF)",
      "em": "0",
      "er": "190% ER",
      "crit": "60%+ CR / 120%+ CD"
    },
    "talentPriority": "Habilidad (E) > Definitiva (Q). Normales sin subir.",
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/hydro-traveler-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Prioridad de talentos específica del rol; eliminado el orden genérico."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "jahoda",
    "name": {
      "es": "Jahoda",
      "en": "Jahoda"
    },
    "element": "Anemo",
    "rarity": 4,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Jahoda.png",
    "tier": "T1.5 (A) Sub-DPS",
    "role": "Soporte Anemo, Reducción de RES (VV) y Curación / Buffer de ATQ",
    "roleCategory": "support",
    "scalingType": "ATK",
    "scalingLabel": "Escala con ATQ% y Recarga de Energía",
    "bestWeapons": [
      {
        "name": "Elegía del Fin",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "55.1% Recarga de Energía y otorga +100 EM y +20% ATQ a todo el equipo.",
        "weaponId": "15503",
        "reviewedNote": false
      },
      {
        "name": "Arco de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "61.3% Recarga de Energía y partículas blancas para el equipo.",
        "weaponId": "15401",
        "reviewedNote": false
      },
      {
        "name": "Arco del Sacrificio",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Doble uso de Habilidad Elemental para máxima generación de energía.",
        "weaponId": "15403",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Sombra Verde Esmeralda (4 piezas)",
        "type": "BiS",
        "bonus": "+15% Daño Anemo, +60% Daño Torbellino y -40% RES Elemental al enemigo.",
        "reviewedBonus": false
      },
      {
        "set": "Ritual Antiguo de la Nobleza (4 piezas)",
        "type": "Alternativa Buffer",
        "bonus": "+20% ATQ para todo el equipo al lanzar la Definitiva.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "Recarga de Energía o ATQ%",
      "goblet": "ATQ%",
      "circlet": "ATQ%, Bono Curación o Prob. Crítica"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (180% – 200% ER)",
      "2. ATQ%",
      "3. Prob. Crítica (si usa Favonius)",
      "4. Maestría Elemental"
    ],
    "talentPriority": "Definitiva (Q) >>> Habilidad Elemental (E) > Ataques Normales",
    "benchmarks": {
      "hp": "16,000+",
      "atk": "1,800 – 2,200 ATQ",
      "def": "700",
      "em": "150+ EM",
      "er": "180% – 200% ER",
      "crit": "50%+ CR (Favonius)"
    },
    "metaTeams": [
      {
        "name": "Varka / Durin Hexerei Core",
        "comp": "Varka • Durin • Jahoda • Bennett",
        "members": [
          "Varka",
          "Durin",
          "Jahoda",
          "Bennett"
        ]
      },
      {
        "name": "Aggravate / Electro-Charged Support",
        "comp": "Clorinde • Fischl • Furina • Jahoda",
        "members": [
          "Clorinde",
          "Fischl",
          "Furina",
          "Jahoda"
        ]
      }
    ],
    "statPriority": {
      "sands": "Recarga de Energía o ATQ%",
      "goblet": "ATQ%",
      "circlet": "ATQ%, Bono Curación o Prob. Crítica",
      "substats": "1. Recarga de Energía% (180% – 200% ER) > 2. ATQ% > 3. Prob. Crítica (si usa Favonius) > 4. Maestría Elemental"
    },
    "recommendedPanel": {
      "hp": "16,000+",
      "atk": "1,800 – 2,200 ATQ",
      "def": "700",
      "em": "150+ EM",
      "er": "180% – 200% ER",
      "crit": "50%+ CR (Favonius)"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/jahoda-quickguide/",
      "sourceConsulted": true,
      "changes": [],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "lohen",
    "name": {
      "es": "Lohen",
      "en": "Lohen"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Polearm",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Lohen.png",
    "tier": "T1 (A+) Main DPS",
    "role": "Main DPS Cryo de Brujería (Hexerei DPS) de Alto Daño Crítico",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escala con ATQ%, Bono Daño Cryo y Críticos",
    "bestWeapons": [
      {
        "name": "Desastre y Arrepentimiento",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Lanza firma de Lohen con Crítico masivo y bono de daño Hexerei.",
        "weaponId": "13517",
        "reviewedNote": false
      },
      {
        "name": "Báculo de Homa",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "66.2% Daño Crítico y gran bono de ATQ.",
        "weaponId": "13501",
        "reviewedNote": false
      },
      {
        "name": "Halcón de Jade",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "674 ATQ Base y 22.1% Prob. Crítica.",
        "weaponId": "13505",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Día de los Vientos Alzantes / A Day Carved from Rising Winds (4 piezas)",
        "type": "BiS",
        "bonus": "Potencia el daño de unidades Hexerei y otorga Prob. Crítica/ATQ.",
        "reviewedBonus": false
      },
      {
        "set": "Nómada del Invierno (4 piezas)",
        "type": "Alternativa Freeze",
        "bonus": "+15% Bono Cryo y hasta +40% Prob. Crítica contra enemigos congelados.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Daño Crítico o Prob. Crítica"
    },
    "substatsPriority": [
      "1. Daño Crítico / Prob. Crítica (Ratio 1:2)",
      "2. ATQ%",
      "3. Recarga de Energía% (120% – 130%)"
    ],
    "talentPriority": "Habilidad (E) > Definitiva (Q). Normales sin subir.",
    "benchmarks": {
      "hp": "18,000",
      "atk": "2,100 – 2,500+ ATQ",
      "def": "800",
      "em": "0 – 100 EM",
      "er": "120% – 130% ER",
      "crit": "75%+ CR / 210%+ CD"
    },
    "metaTeams": [
      {
        "name": "Lohen Hexerei Hypercarry",
        "comp": "Lohen • Nicole • Escoffier • Furina",
        "members": [
          "Lohen",
          "Nicole",
          "Escoffier",
          "Furina"
        ]
      },
      {
        "name": "Lohen Reverse Melt",
        "comp": "Lohen • Durin • Nicole • Bennett",
        "members": [
          "Lohen",
          "Durin",
          "Nicole",
          "Bennett"
        ]
      }
    ],
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "Bono Daño Cryo%",
      "circlet": "Daño Crítico o Prob. Crítica",
      "substats": "1. Daño Crítico / Prob. Crítica (Ratio 1:2) > 2. ATQ% > 3. Recarga de Energía% (120% – 130%)"
    },
    "recommendedPanel": {
      "hp": "18,000",
      "atk": "2,100 – 2,500+ ATQ",
      "def": "800",
      "em": "0 – 100 EM",
      "er": "120% – 130% ER",
      "crit": "75%+ CR / 210%+ CD"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/lohen-quickguide/",
      "sourceConsulted": true,
      "changes": [
        "Los ataques convertidos escalan con la habilidad."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "nicole",
    "name": {
      "es": "Nicole",
      "en": "Nicole"
    },
    "element": "Pyro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Nicole.png",
    "tier": "T0 (SS) Support",
    "role": "Soporte & Escudera Pyro Hexerei (Meta 3,000–4,000 ATQ)",
    "roleCategory": "support",
    "scalingType": "ATK",
    "scalingLabel": "Escudo y buff de ATQ escalan al máximo entre 3,000 y 4,000 ATQ",
    "bestWeapons": [
      {
        "name": "Heptadas de los Ángeles",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "741 ATQ base, 16.5% ATQ%; hasta +26% Daño al personaje activo y regenera 14 Energía al crear escudo.",
        "weaponId": "14523",
        "reviewedNote": true
      },
      {
        "name": "Vigía de las Estrellas",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "265 ME; al crear escudo otorga +28% Daño al personaje activo durante 15s.",
        "weaponId": "14517",
        "reviewedNote": true
      },
      {
        "name": "Pergamino Celestial",
        "rarity": 5,
        "type": "Alternativa 5★ ATQ",
        "note": "674 ATQ base y 33.1% ATQ% para maximizar su escudo y buff.",
        "weaponId": "14501",
        "reviewedNote": true
      },
      {
        "name": "Códice de Favonius",
        "rarity": 4,
        "type": "Opción 4★ Batería",
        "note": "45.9% ER; genera partículas blancas para el equipo (requiere 40–50% CR).",
        "weaponId": "14401",
        "reviewedNote": true
      },
      {
        "name": "Fluencia Impoluta",
        "rarity": 4,
        "type": "Opción F2P Forja",
        "note": "565 ATQ base y 27.6% ATQ% para acercarse a los 3,000+ ATQ.",
        "weaponId": "14425",
        "reviewedNote": true
      },
      {
        "name": "Cuentos de Cazadores de Dragones",
        "rarity": 3,
        "type": "Opción 3★ F2P Buff",
        "note": "Otorga +48% ATQ en R5 al siguiente personaje en campo; excelente alternativa económica cuando priorizas buff al carry.",
        "weaponId": "11316",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Celestial Gift (4 piezas)",
        "type": "BiS Hexerei",
        "bonus": "+20% ER (2p); en equipo Hexerei otorga +40% Bono Elemental a Pyro y al elemento activo.",
        "reviewedBonus": true
      },
      {
        "set": "Noblesse Oblige (4 piezas)",
        "type": "Alternativa",
        "bonus": "+20% ATQ para todo el equipo al usar Definitiva.",
        "reviewedBonus": true
      },
      {
        "set": "Scroll of the Hero of Cinder City (4 piezas)",
        "type": "Alternativa",
        "bonus": "+12% Bono Elemental tras reacción cuando no haya otro portador.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ% / Recarga de Energía",
      "goblet": "ATQ%",
      "circlet": "ATQ%"
    },
    "substatsPriority": [
      "ATQ% (3,000–4,000) > Recarga de Energía (150–170%) > ATQ plano."
    ],
    "talentPriority": "Habilidad Elemental (E) > Definitiva (Q) >>> Ataques Normales",
    "benchmarks": {
      "hp": "16,500",
      "atk": "3,000 – 4,000 ATQ",
      "def": "750",
      "em": "0",
      "er": "105% – 230% ER (150% Triple Pyro / 170% Doble)",
      "crit": "40–50% CR solo con Favonius"
    },
    "metaTeams": [
      {
        "name": "Hexerei con Varka",
        "members": [
          "Nicole",
          "Varka",
          "Durin",
          "Prune"
        ],
        "comp": "Nicole • Varka • Durin • Prune",
        "note": "Equipo Hexerei BiS donde Celestial Gift entrega su bono completo."
      },
      {
        "name": "Sobrecarga Hexerei",
        "members": [
          "Nicole",
          "Arlecchino",
          "Fischl",
          "Chevreuse"
        ],
        "comp": "Nicole • Arlecchino • Fischl • Chevreuse",
        "note": "Variante Sobrecarga activando Hexerei con Fischl."
      },
      {
        "name": "Doble Carry Hexerei",
        "members": [
          "Nicole",
          "Durin",
          "Varka",
          "Lohen"
        ],
        "comp": "Nicole • Durin • Varka • Lohen",
        "note": "Variante doble carry/Hexerei de alto techo en 7.3."
      }
    ],
    "statPriority": {
      "sands": "ATQ% / Recarga de Energía",
      "goblet": "ATQ%",
      "circlet": "ATQ%",
      "substats": "ATQ% (3,000–4,000) > Recarga de Energía (150–170%) > ATQ plano."
    },
    "recommendedPanel": {
      "hp": "16,500",
      "atk": "3,000 – 4,000 ATQ",
      "def": "750",
      "em": "0",
      "er": "105% – 230% ER (150% Triple Pyro / 170% Doble)",
      "crit": "40–50% CR solo con Favonius"
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-31",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/406932",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "https://keqingmains.com/q/nicole-quickguide/",
        "spirifly_builds MCP"
      ],
      "pending": []
    }
  },
  {
    "id": "traveler_cryo",
    "name": {
      "es": "Viajero (Cryo)",
      "en": "Traveler (Cryo)"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_PlayerGirl.png",
    "tier": "T0 (SS) Main DPS",
    "role": "Main DPS / Aplicador Cryo de Reacciones Estelares (Fulgor Estelar)",
    "roleCategory": "main_dps",
    "scalingType": "ATK",
    "scalingLabel": "Infusión Cryo y reacciones Estelares escalan con ATQ y Crítico",
    "bestWeapons": [
      {
        "name": "Hoja de Exáifanes",
        "rarity": 5,
        "type": "BiS F2P Historia",
        "note": "608 ATQ base, 33.1% Prob. Crítica; exclusiva para el Viajero con +16% ATQ y regeneración de 3 Energía cada 5s.",
        "weaponId": "11521",
        "reviewedNote": true
      },
      {
        "name": "Cortador de Jade Primordial",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "44.1% Prob. Crítica y bono de ATQ según Vida Máxima.",
        "weaponId": "11505",
        "reviewedNote": true
      },
      {
        "name": "Fuente de Ignición",
        "rarity": 4,
        "type": "Mejor 4★ Forja",
        "note": "110 ME; tras reacción aumenta +16% ATQ y +16% Daño de Fulgor Estelar (funciona off-field).",
        "weaponId": "11436",
        "reviewedNote": true
      },
      {
        "name": "Colmillo Lupino",
        "rarity": 4,
        "type": "Opción 4★ Pase",
        "note": "27.6% Prob. Crítica y +16% Daño de Habilidad y Definitiva.",
        "weaponId": "11424",
        "reviewedNote": true
      },
      {
        "name": "Espada del Alba",
        "rarity": 3,
        "type": "Opción 3★ F2P",
        "note": "46.9% Daño Crítico y +28% Prob. Crítica sobre 90% HP.",
        "weaponId": "11301",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Disenchantment in Deep Shadows (4 piezas)",
        "type": "BiS DPS",
        "bonus": "+18% ATQ (2p); +80% Superconductor, +40% Conducto Estelar y +16% Prob. Crítica.",
        "reviewedBonus": true
      },
      {
        "set": "Heart of the Furnace (4 piezas)",
        "type": "Alternativa Equipo",
        "bonus": "+18% ATQ (2p) y +50% Daño de Fulgor Estelar para todo el equipo.",
        "reviewedBonus": true
      },
      {
        "set": "Tenacity of the Millelith (4 piezas)",
        "type": "Variante Soporte",
        "bonus": "+20% ATQ al equipo tras golpear con la Habilidad Elemental.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "ATQ%",
      "circlet": "Daño Crítico / Prob. Crítica"
    },
    "substatsPriority": [
      "Daño Crítico > Prob. Crítica > ATQ% > Recarga de Energía > Maestría Elemental."
    ],
    "talentPriority": "Conducto Estelar: Normales > Definitiva (Q) > Habilidad (E) | Torbellino Estelar: Q > Normales > E",
    "benchmarks": {
      "hp": "16,500",
      "atk": "2,400+ ATQ",
      "def": "700",
      "em": "150 – 200 ME",
      "er": "125% – 145% ER",
      "crit": "70% CR / 140%+ CD"
    },
    "metaTeams": [
      {
        "name": "Conducto Estelar 7.3 (con Anastasia)",
        "members": [
          "Anastasia",
          "Viajero Cryo",
          "Odette",
          "Mitya"
        ],
        "comp": "Anastasia • Viajero Cryo • Odette • Mitya",
        "note": "Habilitación dual Estelar Cryo en v7.3 potenciando a Anastasia y Mitya en Conducto Estelar."
      },
      {
        "name": "Torbellino Estelar con Mizuki",
        "members": [
          "Viajero Cryo",
          "Mizuki",
          "Odette",
          "Qiqi"
        ],
        "comp": "Viajero Cryo • Mizuki • Odette • Qiqi",
        "note": "Aplicación Cryo estable para detonar Torbellino Estelar."
      },
      {
        "name": "Conducto Estelar con Odette",
        "members": [
          "Viajero Cryo",
          "Yae Miko",
          "Odette",
          "Alyosha"
        ],
        "comp": "Viajero Cryo • Yae Miko • Odette • Alyosha",
        "note": "Aprovecha la infusión Cryo en campo junto a Alyosha."
      }
    ],
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "ATQ%",
      "circlet": "Daño Crítico / Prob. Crítica",
      "substats": "Daño Crítico > Prob. Crítica > ATQ% > Recarga de Energía > Maestría Elemental."
    },
    "recommendedPanel": {
      "hp": "16,500",
      "atk": "2,400+ ATQ",
      "def": "700",
      "em": "150 – 200 ME",
      "er": "125% – 145% ER",
      "crit": "70% CR / 140%+ CD"
    },
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/613906",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Equipo 7.3 actualizado con Anastasia y Mitya."
      ]
    }
  },
  {
    "id": "traveler_pyro",
    "name": {
      "es": "Viajero (Pyro)",
      "en": "Traveler (Pyro)"
    },
    "element": "Pyro",
    "rarity": 5,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_PlayerBoy.png",
    "tier": "T2 (B) Sub-DPS",
    "role": "Sub-DPS Pyro Off-Field & Portador de Pergamino de Cinder City (Noctespíritu)",
    "roleCategory": "sub_dps",
    "scalingType": "ATK",
    "scalingLabel": "Escala con ATQ%, Bono Pyro y Bendición Noctespíritu",
    "bestWeapons": [
      {
        "name": "Reflejo de las Tinieblas",
        "rarity": 5,
        "type": "Opción por rol",
        "note": "Máximo daño personal Pyro y Daño Crítico.",
        "weaponId": "11509",
        "reviewedNote": false
      },
      {
        "name": "Espada de Favonius",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "Asegura la Definitiva en cada rotación y genera partículas.",
        "weaponId": "11401",
        "reviewedNote": false
      },
      {
        "name": "Vado del Río Ceniciento",
        "rarity": 4,
        "type": "Opción por rol",
        "note": "+45.9% ER y +16% Prob. Crítica en la Habilidad Elemental.",
        "weaponId": "11426",
        "reviewedNote": false
      }
    ],
    "bestArtifacts": [
      {
        "set": "Pergamino del Héroe de la Ciudad de las Cenizas (4 piezas)",
        "type": "BiS",
        "bonus": "+40% Bono de Daño Elemental para todo el equipo al activar reacciones en Noctespíritu.",
        "reviewedBonus": false
      },
      {
        "set": "Códice de Obsidiana (4 piezas)",
        "type": "Opción DPS en Campo",
        "bonus": "+15% Daño y +40% Prob. Crítica en estado Noctespíritu.",
        "reviewedBonus": false
      }
    ],
    "mainStats": {
      "sands": "ATQ% o Recarga de Energía",
      "goblet": "Bono Daño Pyro% o ATQ%",
      "circlet": "Prob. Crítica o Daño Crítico"
    },
    "substatsPriority": [
      "1. Recarga de Energía% (160%+ ER)",
      "2. Prob. Crítica / Daño Crítico",
      "3. ATQ%",
      "4. Maestría Elemental"
    ],
    "talentPriority": "Nivel 90 para reacciones > Definitiva (Q) ≥ Habilidad (E). Normales solo en campo con C6.",
    "benchmarks": {
      "hp": "16,500",
      "atk": "1,700 – 2,000 ATQ",
      "def": "750",
      "em": "100+ EM",
      "er": "160% – 180% ER",
      "crit": "65%+ CR / 140%+ CD"
    },
    "metaTeams": [
      {
        "name": "Kinich Burning / Burgeon",
        "comp": "Kinich • Viajero • Emilie • Bennett",
        "members": [
          "Kinich",
          "Viajero",
          "Emilie",
          "Bennett"
        ]
      },
      {
        "name": "Mualani Forward Vaporize",
        "comp": "Mualani • Viajero • Xilonen • Kazuha",
        "members": [
          "Mualani",
          "Viajero",
          "Xilonen",
          "Kazuha"
        ]
      }
    ],
    "statPriority": {
      "sands": "ATQ% o Recarga de Energía",
      "goblet": "Bono Daño Pyro% o ATQ%",
      "circlet": "Prob. Crítica o Daño Crítico",
      "substats": "1. Recarga de Energía% (160%+ ER) > 2. Prob. Crítica / Daño Crítico > 3. ATQ% > 4. Maestría Elemental"
    },
    "recommendedPanel": {
      "hp": "16,500",
      "atk": "1,700 – 2,000 ATQ",
      "def": "750",
      "em": "100+ EM",
      "er": "160% – 180% ER",
      "crit": "65%+ CR / 140%+ CD"
    },
    "review": {
      "date": "2026-10-23",
      "targetVersion": "7.1",
      "status": "partial",
      "sourceUrl": "https://keqingmains.com/q/pyro-traveler-quickguide/",
      "sourceConsulted": false,
      "changes": [
        "Separado el rol fuera de campo del rol C6."
      ],
      "pending": [
        "Comparativa completa de armas y refinamientos para cada variante.",
        "Objetivos numéricos y rotaciones de energía por equipo.",
        "Actualización de todas las variantes y equipos a 7.1."
      ],
      "hideUnverifiedBenchmarks": true,
      "tierCalibratedVersion": "7.2",
      "tierCalibratedDate": "2026-11-12"
    }
  },
  {
    "id": "mitya",
    "name": {
      "es": "Mitya",
      "en": "Mitya"
    },
    "element": "Electro",
    "rarity": 5,
    "weaponType": "Catalyst",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Mitya.png",
    "tier": "T0 (SS) Main DPS",
    "role": "Main DPS & Soporte Electro de Conducto Estelar (Baliza de Polestar)",
    "roleCategory": "main_dps",
    "scalingType": "EM",
    "scalingLabel": "Escala con Maestría Elemental (ME) + Crítico en Conducto Estelar",
    "bestWeapons": [
      {
        "name": "Edicto Selloastral",
        "rarity": 5,
        "type": "BiS Firma",
        "note": "Firma 5★ (88.2% Daño Crítico): otorga +24% Daño Crítico, hasta +120 ME por acumulaciones y +36% Daño Crítico a Conducto Estelar.",
        "weaponId": "14525",
        "reviewedNote": true
      },
      {
        "name": "Relicario de la Verdad",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "88.2% Daño Crítico, +8% Prob. Crítica y +80 ME al usar Habilidad Elemental.",
        "weaponId": "14521",
        "reviewedNote": true
      },
      {
        "name": "Oración Perdida a los Vientos Sagrados",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "33.1% Prob. Crítica y hasta +32% Bono Elemental en campo.",
        "weaponId": "14502",
        "reviewedNote": true
      },
      {
        "name": "Escarcha del Albor",
        "rarity": 4,
        "type": "Opción 4★",
        "note": "55.1% Daño Crítico; +72 ME tras Ataque Cargado y +48 ME tras Habilidad Elemental.",
        "weaponId": "14434",
        "reviewedNote": true
      },
      {
        "name": "Laúd de la Luz Celestial",
        "rarity": 4,
        "type": "Mejor F2P / Soporte",
        "note": "45.9% Recarga de Energía y +100 ME durante 20s tras usar la Habilidad Elemental.",
        "weaponId": "14432",
        "reviewedNote": true
      },
      {
        "name": "Memorias de Sacrificios",
        "rarity": 4,
        "type": "Opción 4★ Soporte",
        "note": "221 ME base; útil como stat-stick de Maestría en rol fuera de campo.",
        "weaponId": "14403",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Gilded Dreams (4 piezas)",
        "type": "Principal DPS",
        "bonus": "+80 ME (2p); tras reacción otorga hasta +150 ME según elementos distintos del equipo.",
        "reviewedBonus": true
      },
      {
        "set": "Disenchantment in Deep Shadows (4 piezas)",
        "type": "Alternativa DPS",
        "bonus": "+18% ATQ (2p); +80% Daño Superconductor, +40% Conducto Estelar y +16% Prob. Crítica contra afectados.",
        "reviewedBonus": true
      },
      {
        "set": "Tenacity of the Millelith (4 piezas)",
        "type": "Rol Soporte",
        "bonus": "+20% ATQ y +30% Fuerza de Escudo al equipo cuando la Habilidad golpea desde fuera de campo.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Prob. Crítica / Daño Crítico"
    },
    "substatsPriority": [
      "Daño Crítico ≥ Prob. Crítica > Maestría Elemental > Recarga de Energía (130–150%, 100% en C1)."
    ],
    "talentPriority": "Ataques Normales (Cargado) > Habilidad Elemental (E) > Definitiva (Q)",
    "metaTeams": [
      {
        "name": "Conducto Estelar Techo 7.3",
        "members": [
          "Mitya",
          "Anastasia",
          "Odette",
          "Dánica"
        ],
        "comp": "Mitya • Anastasia • Odette • Dánica",
        "note": "Techo actual en v7.3: sinergia completa de Conducto Estelar entre Anastasia, Dánica, Mitya y Odette."
      },
      {
        "name": "Mitya Carry + Anastasia Soporte (7.3)",
        "members": [
          "Mitya",
          "Anastasia",
          "Sucrose",
          "Valeri"
        ],
        "comp": "Mitya • Anastasia • Sucrose • Valeri",
        "note": "Variante de Mitya en campo con Anastasia en Modo Amor, reducción de RES Anemo y escudo Electro de Valeri."
      },
      {
        "name": "Conducto Estelar On-Field",
        "members": [
          "Mitya",
          "Yae Miko",
          "Odette",
          "Valeri"
        ],
        "comp": "Mitya • Yae Miko • Odette • Valeri",
        "note": "Equipo principal 7.2: Valeri aporta escudo y buff Electro; Odette sostiene Conducto Estelar."
      }
    ],
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/606906",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Equipos propagados al meta 7.3 con Anastasia y Dánica."
      ]
    },
    "statPriority": {
      "sands": "Maestría Elemental",
      "goblet": "Maestría Elemental",
      "circlet": "Prob. Crítica / Daño Crítico",
      "substats": "Daño Crítico ≥ Prob. Crítica > Maestría Elemental > Recarga de Energía (130–150%, 100% en C1)."
    },
    "benchmarks": {
      "hp": "16,500+",
      "atk": "1,200+",
      "def": "800",
      "em": "600 – 700+ ME",
      "er": "130% – 150% (100% C1)",
      "crit": "60% – 70% CR / 200%+ CD"
    },
    "recommendedPanel": {
      "hp": "16,500+",
      "atk": "1,200+",
      "def": "800",
      "em": "600 – 700+ ME",
      "er": "130% – 150% (100% C1)",
      "crit": "60% – 70% CR / 200%+ CD"
    }
  },
  {
    "id": "valeriy",
    "name": {
      "es": "Valeri",
      "en": "Valeriy"
    },
    "element": "Electro",
    "rarity": 4,
    "weaponType": "Sword",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Valeriy.png",
    "tier": "T0.5 (S) Support",
    "role": "Escudero y Buffer Electro de Conducto Estelar (Escala 100% con ATQ)",
    "roleCategory": "support",
    "scalingType": "ATK",
    "scalingLabel": "Escudo y buffs exclusivos Electro escalan 100% con ATQ total",
    "bestWeapons": [
      {
        "name": "Rompemontañas",
        "rarity": 5,
        "type": "BiS Firma / Escudo",
        "note": "608 ATQ base, 49.6% ATQ% y +20% Fuerza de Escudo; el escudo duplica sus acumulaciones de ATQ%.",
        "weaponId": "11504",
        "reviewedNote": true
      },
      {
        "name": "Aquila Favonia",
        "rarity": 5,
        "type": "Alternativa 5★",
        "note": "674 ATQ base (máximo ATQ base en espadas) y +20% ATQ pasivo para maximizar sus buffs.",
        "weaponId": "11501",
        "reviewedNote": true
      },
      {
        "name": "Hoja Afilada Celestial",
        "rarity": 5,
        "type": "Alternativa 5★ ER",
        "note": "608 ATQ base y 55.1% Recarga de Energía si priorizas lanzar Definitiva cada rotación.",
        "weaponId": "11502",
        "reviewedNote": true
      },
      {
        "name": "Calamidad de Eshu",
        "rarity": 4,
        "type": "Opción 4★ Evento",
        "note": "565 ATQ base y 27.6% ATQ%; refuerza sus Ataques Cargados bajo escudo.",
        "weaponId": "11432",
        "reviewedNote": true
      },
      {
        "name": "Réquiem Abisal",
        "rarity": 4,
        "type": "Mejor F2P Forja",
        "note": "565 ATQ base y 27.6% ATQ% (+12% ATQ tras E y bono plano al limpiar Pacto Vital).",
        "weaponId": "11425",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "A Day Carved from Rising Winds (4 piezas)",
        "type": "BiS Soporte",
        "bonus": "+18% ATQ (2p) y +25% ATQ adicional tras golpear (4p), activable fuera de campo.",
        "reviewedBonus": true
      },
      {
        "set": "Heart of the Furnace (4 piezas)",
        "type": "Alternativa Estelar",
        "bonus": "+18% ATQ (2p); aumenta +50% el Daño de reacciones Estelares de todo el equipo.",
        "reviewedBonus": true
      },
      {
        "set": "Gladiator's Finale (2 piezas) + Shimenawa's Reminiscence (2 piezas)",
        "type": "Alternativa 2p+2p",
        "bonus": "+36% ATQ total directo si buscas piezas con mejores subestadísticas de ATQ%.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ%",
      "goblet": "ATQ%",
      "circlet": "ATQ%"
    },
    "substatsPriority": [
      "ATQ% > ATQ plano > Recarga de Energía (160–180% solo si usas Q cada rotación)."
    ],
    "talentPriority": "Ataques Normales (Cargado Especial) > Habilidad Elemental (E - Escudo) > Definitiva (Q)",
    "metaTeams": [
      {
        "name": "Mitya + Anastasia Soporte (7.3)",
        "members": [
          "Mitya",
          "Anastasia",
          "Sucrose",
          "Valeri"
        ],
        "comp": "Mitya • Anastasia • Sucrose • Valeri",
        "note": "Valeri aporta escudo y buff Electro para Mitya en campo con Anastasia en Modo Amor."
      },
      {
        "name": "Conducto Estelar con Mitya",
        "members": [
          "Mitya",
          "Yae Miko",
          "Odette",
          "Valeri"
        ],
        "comp": "Mitya • Yae Miko • Odette • Valeri",
        "note": "Sinergia directa 7.2: protege a Mitya mientras carga ataques y potencia su daño Electro."
      },
      {
        "name": "Conducto Estelar con Cyno",
        "members": [
          "Cyno",
          "Viajero Cryo",
          "Valeri",
          "Qiqi"
        ],
        "comp": "Cyno • Viajero Cryo • Valeri • Qiqi",
        "note": "Alternativa centrada en Cyno con resonancia y escudo constante."
      }
    ],
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://game8.co/games/Genshin-Impact/archives/606889",
      "crossCheckedSources": [
        "https://game8.co/games/Genshin-Impact/archives/297465",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Equipo 7.3 actualizado con Mitya y Anastasia."
      ]
    },
    "statPriority": {
      "sands": "ATQ%",
      "goblet": "ATQ%",
      "circlet": "ATQ%",
      "substats": "ATQ% > ATQ plano > Recarga de Energía (160–180% solo si usas Q cada rotación)."
    },
    "benchmarks": {
      "hp": "15,000+",
      "atk": "2,800+ ATQ",
      "def": "700+",
      "em": "0",
      "er": "160% – 180% (opcional)",
      "crit": "No prioritario"
    },
    "recommendedPanel": {
      "hp": "15,000+",
      "atk": "2,800+ ATQ",
      "def": "700+",
      "em": "0",
      "er": "160% – 180% (opcional)",
      "crit": "No prioritario"
    }
  },
  {
    "id": "danica",
    "name": {
      "es": "Dánica",
      "en": "Danica"
    },
    "element": "Electro",
    "rarity": 5,
    "weaponType": "Claymore",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Danica.png",
    "tier": "T0 (SS) Support",
    "role": "Soporte Electro, Escudo & Reductor de RES Cryo/Electro de Conducto Estelar",
    "roleCategory": "support",
    "scalingType": "ATK",
    "scalingLabel": "ATQ% y Recarga de Energía",
    "bestWeapons": [
      {
        "weaponId": "12517",
        "name": "Marea de la Primavera",
        "rarity": 5,
        "type": "BiS 5★",
        "note": "Mandoble insignia de v7.3 (Torrents of Spring en EN). Alto ATQ base y ATQ% para maximizar escudo y buffs de Conducto Estelar.",
        "reviewedNote": true
      },
      {
        "weaponId": "12401",
        "name": "Gran Espada de Favonius",
        "rarity": 4,
        "type": "Mejor 4★ Soporte / Energía",
        "note": "Opción 4★ más consistente para cubrir Recarga de Energía y alimentar al resto del equipo.",
        "reviewedNote": true
      },
      {
        "weaponId": "12438",
        "name": "Colmillo Leoardiente",
        "rarity": 4,
        "type": "Mejor 4★ F2P (Evento 7.3)",
        "note": "Mandoble 4★ gratuito del evento principal 7.3 (Blazing Lionfang en EN) con Recarga y bono de ATQ fuera de campo.",
        "reviewedNote": true
      },
      {
        "weaponId": "12426",
        "name": "Superespada Mágica Suprema",
        "rarity": 4,
        "type": "Alternativa 4★ ATQ% y Recarga",
        "note": "Buena alternativa F2P de ATQ% y Recarga de Energía.",
        "reviewedNote": true
      },
      {
        "weaponId": "12502",
        "name": "Lápida del Lobo",
        "rarity": 5,
        "type": "Alternativa 5★ ATQ%",
        "note": "Ideal para alcanzar umbrales altos de ATQ si la Recarga queda cubierta mediante artefactos.",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Heart of the Furnace (4 piezas)",
        "type": "BiS Soporte Conducto Estelar",
        "bonus": "ATQ +18% (2p); +12% ATQ y +50% daño de Conducto/Torbellino Estelar al equipo fuera de campo (4p). Usar si ningún otro aliado lo porta.",
        "reviewedBonus": true
      },
      {
        "set": "Tenacidad de la Geoarmada (4 piezas)",
        "type": "BiS Alternativo Soporte (ATQ y Escudo)",
        "bonus": "+20% ATQ al equipo y +30% fuerza de escudo. Opción recomendada cuando Odette u otro aliado ya porta Heart of the Furnace.",
        "reviewedBonus": true
      },
      {
        "set": "Desencanto en las Sombras Profundas (4 piezas)",
        "type": "Variante Sub-DPS / Daño Personal",
        "bonus": "Alternativa orientada a maximizar el daño personal de Dánica en composiciones de Conducto Estelar.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ% / Recarga de Energía%",
      "goblet": "ATQ%",
      "circlet": "ATQ% (o Prob. Crítica con Favonius / Sub-DPS)"
    },
    "substatsPriority": [
      "Recarga de Energía%: 140%–180% (hasta 200%+ sin Favonius ni doble Electro)",
      "ATQ% (prioridad máxima para escalar escudo y buff de Conducto Estelar)",
      "Prob. Crítica / Daño Crítico (priorizar Prob. CRIT si usa Gran Espada de Favonius)"
    ],
    "talentPriority": "Habilidad Elemental (E) > Habilidad Definitiva (Q) > Ataques Normales",
    "metaTeams": [
      {
        "name": "Conducto Estelar Techo 7.3 (Anastasia)",
        "members": [
          "Anastasia",
          "Dánica",
          "Mitya",
          "Odette"
        ],
        "comp": "Anastasia • Dánica • Mitya • Odette",
        "note": "Equipo premium de Conducto Estelar v7.3: Dánica aporta escudo, aplicación Electro constante y reducción de RES Cryo/Electro."
      },
      {
        "name": "Conducto Estelar con Wriothesley (7.3)",
        "members": [
          "Wriothesley",
          "Dánica",
          "Yae Miko",
          "Odette"
        ],
        "comp": "Wriothesley • Dánica • Yae Miko • Odette",
        "note": "Excelente alternativa sin Anastasia aprovechando el escudo y los buffs de Conducto Estelar de Dánica."
      },
      {
        "name": "Conducto Estelar con Cyno (7.3)",
        "members": [
          "Cyno",
          "Anastasia",
          "Dánica",
          "Odette"
        ],
        "comp": "Cyno • Anastasia • Dánica • Odette",
        "note": "Maximiza la duración y supervivencia de Cyno en equipos de Conducto Estelar de v7.3."
      }
    ],
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://www.icy-veins.com/genshin-impact/danica-guide-best-builds",
      "crossCheckedSources": [
        "https://genshin.hoyoverse.com/es/news/detail/167656",
        "https://www.icy-veins.com/genshin-impact/danica-guide-best-builds",
        "https://mobalytics.gg/genshin-impact/characters/danica",
        "https://www.prydwen.gg/genshin-impact/tier-list",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Promovida a ficha definitiva v7.3 (T0 SS Soporte) tras el lanzamiento del 16 dic 2026.",
        "Travesía Empírea (Empyrean Sojourn, 15050) descartado para Dánica: su bono de 4p exige aliados Iluminados (Enlightened) de Liyue (sistema v7.4).",
        "Confirmado escalado triple ATQ% con 140%–180% ER% según equipo y arma (Marea de la Primavera / Favonius / Colmillo Leoardiente)."
      ]
    },
    "benchmarks": {
      "hp": "17,000+",
      "atk": "2,800 – 3,400+ ATQ",
      "def": "800",
      "em": "100 – 200 ME (opcional)",
      "er": "150% – 180% ER",
      "crit": "40% – 55% CR (con Favonius) / 100%+ CD"
    },
    "recommendedPanel": {
      "hp": "17,000+",
      "atk": "2,800 – 3,400+ ATQ",
      "def": "800",
      "em": "100 – 200 ME (opcional)",
      "er": "150% – 180% ER",
      "crit": "40% – 55% CR (con Favonius) / 100%+ CD"
    }
  },
  {
    "id": "anastasya",
    "name": {
      "es": "Anastasia",
      "en": "Anastasya"
    },
    "element": "Cryo",
    "rarity": 5,
    "weaponType": "Bow",
    "icon": "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_Anastasya.png",
    "tier": "T0 (SS) Main DPS",
    "role": "Main DPS en campo (Modo Honor) / Soporte & Sub-DPS Estelar fuera de campo (Modo Amor)",
    "roleCategory": "main_dps",
    "scalingType": "ATK_CRIT",
    "scalingLabel": "ATQ% y Daño Crítico (Reacciones Estelares)",
    "bestWeapons": [
      {
        "weaponId": "15517",
        "name": "Alba Argéntea",
        "rarity": 5,
        "type": "BiS 5★ (Modo Honor & Amor)",
        "note": "Arco 5★ insignia de v7.3 (Silverdawn en EN). Maximiza tanto su daño personal en campo como su aporte Estelar.",
        "reviewedNote": true
      },
      {
        "weaponId": "15503",
        "name": "Elegía del Fin",
        "rarity": 5,
        "type": "BiS 5★ Soporte (Modo Amor)",
        "note": "Opción 5★ óptima fuera de campo: cubre Recarga de Energía y aporta bono grupal de ATQ% y Maestría Elemental.",
        "reviewedNote": true
      },
      {
        "weaponId": "15508",
        "name": "Aqua Simulacra",
        "rarity": 5,
        "type": "Alternativa 5★ CRIT",
        "note": "Excelente opción de DPS en campo gracias a su alto Daño Crítico y bono de daño general.",
        "reviewedNote": true
      },
      {
        "weaponId": "15507",
        "name": "Estrella Invernal",
        "rarity": 5,
        "type": "Alternativa 5★ Prob. Crítica",
        "note": "Muy fuerte en Modo Honor; vigilar no sobrepasar 100% Prob. Crítica junto a Advenimiento de una Época (4p).",
        "reviewedNote": true
      },
      {
        "weaponId": "15435",
        "name": "Visión de Jade",
        "rarity": 4,
        "type": "Mejor 4★ F2P (DPS)",
        "note": "Mejor alternativa 4★ de daño (Jade Vista R5) para jugar a Anastasia en campo.",
        "reviewedNote": true
      },
      {
        "weaponId": "15401",
        "name": "Arco de Favonius",
        "rarity": 4,
        "type": "Mejor 4★ Soporte (Modo Amor)",
        "note": "Excelente fuera de campo para facilitar las rotaciones de energía en equipos Estelares exigentes.",
        "reviewedNote": true
      }
    ],
    "bestArtifacts": [
      {
        "set": "Advenimiento de una Época (4 piezas)",
        "type": "BiS On-Field DPS (Modo Honor · 7.3)",
        "bonus": "ATQ +18% (2p); +20% Prob. CRIT de Daño Cryo y +20% adicional en Destello Estelar (4p), permitiendo Tiara de Daño Crítico.",
        "reviewedBonus": true
      },
      {
        "set": "Heart of the Furnace (4 piezas)",
        "type": "BiS Soporte Off-Field (Modo Amor)",
        "bonus": "ATQ +18% (2p); +12% ATQ y +50% daño de Conducto/Torbellino Estelar para todo el equipo incluso fuera de campo (4p).",
        "reviewedBonus": true
      },
      {
        "set": "Desencanto en las Sombras Profundas (4 piezas)",
        "type": "Alternativa Sub-DPS / Conducto Estelar",
        "bonus": "Alternativa sólida cuando se prioriza daño personal en reacciones de Conducto Estelar.",
        "reviewedBonus": true
      }
    ],
    "mainStats": {
      "sands": "ATQ% (Honor) / Recarga de Energía% o ATQ% (Amor)",
      "goblet": "ATQ% / Bono de Daño Cryo",
      "circlet": "Daño Crítico (con Advenimiento 4p) / Prob. Crítica"
    },
    "substatsPriority": [
      "Recarga de Energía%: ~110% Modo Honor / ~140% Modo Amor",
      "Prob. Crítica (máx. ~60% base con Advenimiento 4p) / Daño Crítico",
      "ATQ% > Maestría Elemental"
    ],
    "talentPriority": "Habilidad Elemental (E) > Habilidad Definitiva (Q) > Ataques Normales",
    "metaTeams": [
      {
        "name": "Conducto Estelar Premium (Meta 7.3)",
        "members": [
          "Anastasia",
          "Dánica",
          "Mitya",
          "Odette"
        ],
        "comp": "Anastasia • Dánica • Mitya • Odette",
        "note": "Equipo techo de v7.3: Dánica aporta escudo y reducción de RES Cryo/Electro, mientras Odette y Mitya amplifican Conducto Estelar."
      },
      {
        "name": "Anastasia Hypercarry Flexible (7.3)",
        "members": [
          "Anastasia",
          "Dánica",
          "Alyosha",
          "Odette"
        ],
        "comp": "Anastasia • Dánica • Alyosha • Odette",
        "note": "Variante centrada en el daño personal de Anastasia en Modo Honor; Yae Miko es alternativa directa a Alyosha."
      },
      {
        "name": "Torbellino Estelar con Vesna (7.3)",
        "members": [
          "Anastasia",
          "Vesna",
          "Odette",
          "Vodyanitsa"
        ],
        "comp": "Anastasia • Vesna • Odette • Vodyanitsa",
        "note": "Anastasia opera como soporte/sub-DPS Estelar fuera de campo (Modo Amor) potenciando el Torbellino Estelar de Vesna."
      }
    ],
    "review": {
      "status": "verified",
      "targetVersion": "7.3",
      "date": "2026-12-30",
      "sourceConsulted": true,
      "hideUnverifiedBenchmarks": false,
      "sourceUrl": "https://www.icy-veins.com/genshin-impact/anastasya-guide-best-builds",
      "crossCheckedSources": [
        "https://genshin.hoyoverse.com/es/news/detail/167566",
        "https://www.icy-veins.com/genshin-impact/anastasya-guide-best-builds",
        "https://mobalytics.gg/genshin-impact/characters/anastasya",
        "https://www.prydwen.gg/genshin-impact/tier-list",
        "spirifly_builds MCP"
      ],
      "pending": [],
      "decisions": [
        "Promovida a ficha definitiva v7.3 (T0 SS) tras el lanzamiento del 16 dic 2026.",
        "Confirmados Advenimiento de una Época (4p) para Modo Honor (on-field) y Heart of the Furnace (4p) para Modo Amor (off-field).",
        "Confirmados Visión de Jade (15435) como mejor 4★ F2P de daño y Elegía del Fin (15503) / Arco de Favonius (15401) para Modo Amor."
      ]
    },
    "benchmarks": {
      "hp": "16,000+",
      "atk": "2,100 – 2,500+ ATQ",
      "def": "750",
      "em": "100 – 200 ME",
      "er": "110% (Honor) / 140% (Amor)",
      "crit": "55% – 60% CR (+40% set) / 210%+ CD"
    },
    "recommendedPanel": {
      "hp": "16,000+",
      "atk": "2,100 – 2,500+ ATQ",
      "def": "750",
      "em": "100 – 200 ME",
      "er": "110% (Honor) / 140% (Amor)",
      "crit": "55% – 60% CR (+40% set) / 210%+ CD"
    }
  }

];

// Completar fichas sin recurrir a estadísticas ni talentos genéricos.
if (typeof ORIGINAL_SIMULATOR_DATA !== "undefined") {
  CHARACTER_BUILDS_DB.forEach((build) => {
    const original = ORIGINAL_SIMULATOR_DATA.characters[build.id];
    if (!original) return;
    build.baseStats = original.baseStats;
    build.talentsData = original.talentsData;
    build.originalSource = original.source || ORIGINAL_SIMULATOR_DATA.source;
    build.originalSourceKey = original.sourceKey;
  });
}

// La identidad del personaje procede del catálogo; las recomendaciones son comunitarias.
if (typeof REAL_CHARACTERS_DB !== "undefined") {
  const avatarKey = (url) => String(url || "").split("/").pop();
  CHARACTER_BUILDS_DB.forEach((build) => {
    const character = REAL_CHARACTERS_DB.find((c) => c.id !== "custom" && avatarKey(c.icon) === avatarKey(build.icon));
    if (!character || /traveler|viajero/i.test(build.id)) return;
    build.element = character.element;
    build.rarity = character.rarity;
    build.weaponType = character.weapon;
    build.icon = character.icon;
  });
}

if (typeof window !== "undefined") { window.CHARACTER_BUILDS_DB = CHARACTER_BUILDS_DB; }
if (typeof module !== "undefined" && module.exports) { module.exports = { CHARACTER_BUILDS_DB }; }
