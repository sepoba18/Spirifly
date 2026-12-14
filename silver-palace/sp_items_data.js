// =====================================================================
// CATÁLOGO VISUAL DE ÍTEMS SILVER PALACE (CON DESCRIPCIONES ES / EN)
// =====================================================================
(function (global) {
  "use strict";
  const data = {
  "motives": [
    {
      "name": "The Aberrant Mystery",
      "rarity": 3,
      "identity": "Outlaw",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12033001_icon.webp",
      "description": "Aberrant: The character using this Motive gains 8% increased ATK. After unleashing a Tactical Assault, the character gains 10% increased DMG for 6s.",
      "descriptionEs": "Aberrant: El personaje obtiene +8% de ATK. Tras lanzar un Tactical Assault, gana +10% de Daño durante 6 s.",
      "descriptionEn": "Aberrant: The character using this Motive gains 8% increased ATK. After unleashing a Tactical Assault, the character gains 10% increased DMG for 6s."
    },
    {
      "name": "The Adolescence Mystery",
      "rarity": 4,
      "identity": "Victim",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12044002_icon.webp",
      "description": "Adolescence: The character using this Motive gains 14% ATK. Each time they consume stamina, their Ignis DMG increases by 3% for 16s, stacking up to 6 times.",
      "descriptionEs": "Adolescence: El personaje obtiene +14% de ATK. Cada vez que consume estamina, su Daño Ignis aumenta un 3% durante 16 s (máx. 6 acumulaciones).",
      "descriptionEn": "Adolescence: The character using this Motive gains 14% ATK. Each time they consume stamina, their Ignis DMG increases by 3% for 16s, stacking up to 6 times."
    },
    {
      "name": "The Bellowing Mystery",
      "rarity": 3,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12031002_icon.webp",
      "description": "Bellowing: The character using this Motive gains 8% increased ATK. When a Charged Attack hits, gain 10% increased DMG for 20s. Gaining another stack refreshes the duration.",
      "descriptionEs": "Bellowing: El personaje obtiene +8% de ATK. Al golpear con un Ataque Cargado, gana +10% de Daño durante 20 s. Obtener otra carga reinicia la duración.",
      "descriptionEn": "Bellowing: The character using this Motive gains 8% increased ATK. When a Charged Attack hits, gain 10% increased DMG for 20s. Gaining another stack refreshes the duration."
    },
    {
      "name": "The Blade Wind Mystery",
      "rarity": 3,
      "identity": "Saviour",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12035002_icon.webp",
      "description": "Blade Wind: The character using this Motive gains 8% increased ATK. While at full HP, gain 10% increased DMG.",
      "descriptionEs": "Blade Wind: El personaje obtiene +8% de ATK. Con HP al máximo, gana +10% de Daño.",
      "descriptionEn": "Blade Wind: The character using this Motive gains 8% increased ATK. While at full HP, gain 10% increased DMG."
    },
    {
      "name": "The Bloodbath Mystery",
      "rarity": 5,
      "identity": "Saviour",
      "isUpcoming": true,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12055001_icon.webp",
      "description": "Próximo lanzamiento (v1.0 Fase 2). Efecto R1 por confirmar en el juego.",
      "descriptionEs": "Próximo lanzamiento (v1.0 Fase 2). Efecto R1 por confirmar en el juego.",
      "descriptionEn": "Próximo lanzamiento (v1.0 Fase 2). Efecto R1 por confirmar en el juego."
    },
    {
      "name": "The Bullet Mystery",
      "rarity": 3,
      "identity": "Saviour",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12035001_icon.webp",
      "description": "Bullets: The character using this Motive gains 12% Ultimate Charge Efficiency. After unleashing a Tactical Assault, the character gains 10% increased DMG for 6s.",
      "descriptionEs": "Bullets: El personaje obtiene +12% de Eficiencia de Carga de Ultimate. Tras lanzar un Tactical Assault, gana +10% de Daño durante 6 s.",
      "descriptionEn": "Bullets: The character using this Motive gains 12% Ultimate Charge Efficiency. After unleashing a Tactical Assault, the character gains 10% increased DMG for 6s."
    },
    {
      "name": "The Buried Coffin Mystery",
      "rarity": 4,
      "identity": "Outlaw",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12043007_icon.webp",
      "description": "Buried Coffin: The character using this Motive gains 14% increased ATK. After unleashing an Ultimate, the character gains 18% increased ATK for 16s.",
      "descriptionEs": "Buried Coffin: El personaje obtiene +14% de ATK. Tras lanzar una Ultimate, su ATK aumenta un 18% durante 16 s.",
      "descriptionEn": "Buried Coffin: The character using this Motive gains 14% increased ATK. After unleashing an Ultimate, the character gains 18% increased ATK for 16s."
    },
    {
      "name": "The Burned to Cinders Mystery",
      "rarity": 4,
      "identity": "Outlaw",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12044008_icon.webp",
      "description": "Burned to Cinders: The character using this Motive gains 8% increased ATK. After unleashing a Tactical Assault, the character gains 10% increased Ignis DMG for 16s.",
      "descriptionEs": "Burned to Cinders: El personaje obtiene +8% de ATK. Tras lanzar un Tactical Assault, su Daño Ignis aumenta un 10% durante 16 s.",
      "descriptionEn": "Burned to Cinders: The character using this Motive gains 8% increased ATK. After unleashing a Tactical Assault, the character gains 10% increased Ignis DMG for 16s."
    },
    {
      "name": "The Burning Stone Mystery",
      "rarity": 5,
      "identity": "Outlaw",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12053001_icon.webp",
      "description": "Burning Stone: The character using this Motive gains 24% CRIT Rate. Using a Basic Attack increases their Ignis DMG by 2.4% for 5s, stacking up to 10 times. Gaining another stack refreshes the duration. After using an Ultimate, immediately gain 10 stacks. Upon reaching 10 stacks, gain an additional 33.6% CRIT DMG.",
      "descriptionEs": "Burning Stone: El personaje obtiene +24% de Prob. CRIT. Usar un Ataque Básico aumenta su Daño Ignis en 2.4% durante 5 s (máx. 10 cargas; reinicia duración). Tras usar una Ultimate, obtiene 10 cargas al instante. Al llegar a 10 cargas, gana +33.6% de Daño CRIT adicional.",
      "descriptionEn": "Burning Stone: The character using this Motive gains 24% CRIT Rate. Using a Basic Attack increases their Ignis DMG by 2.4% for 5s, stacking up to 10 times. Gaining another stack refreshes the duration. After using an Ultimate, immediately gain 10 stacks. Upon reaching 10 stacks, gain an additional 33.6% CRIT DMG."
    },
    {
      "name": "The Bygone Saint Mystery",
      "rarity": 4,
      "identity": "Victim",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12044003_icon.webp",
      "description": "Bygone Saint: The character using this Motive gains 21% Ultimate Charge Efficiency. Whenever the character provides healing, all characters on the team gain 5% increased ATK for 50s.",
      "descriptionEs": "Bygone Saint: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Cada vez que cura, todo el equipo gana +5% de ATK durante 50 s.",
      "descriptionEn": "Bygone Saint: The character using this Motive gains 21% Ultimate Charge Efficiency. Whenever the character provides healing, all characters on the team gain 5% increased ATK for 50s."
    },
    {
      "name": "The Cannon Fire Mystery",
      "rarity": 3,
      "identity": "Saviour",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12035003_icon.webp",
      "description": "Cannon Fire: The character using this Motive gains 8% ATK and 10% Radiatio DMG.",
      "descriptionEs": "Cannon Fire: El personaje obtiene +8% de ATK y +10% de Daño Radiatio.",
      "descriptionEn": "Cannon Fire: The character using this Motive gains 8% ATK and 10% Radiatio DMG."
    },
    {
      "name": "The Chivalry Mystery",
      "rarity": 5,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12052001_icon.webp",
      "description": "Chivalry: The character using this Motive gains 16% Max HP. Whenever they grant a Shield, the ATK of all characters on the team is increased by 5, the Ultimate Charge Efficiency is increased by 5% for 50s.",
      "descriptionEs": "Chivalry: El personaje obtiene +16% de HP Máximo. Cada vez que otorga un Escudo, el ATK de todo el equipo aumenta en 5% y su Eficiencia de Carga de Ultimate en 5% durante 50 s.",
      "descriptionEn": "Chivalry: The character using this Motive gains 16% Max HP. Whenever they grant a Shield, the ATK of all characters on the team is increased by 5, the Ultimate Charge Efficiency is increased by 5% for 50s."
    },
    {
      "name": "The Cinderella Mystery",
      "rarity": 5,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12052002_icon.webp",
      "description": "Cinderella: The character using this Motive gains 14% ATK. They deal 20% increased DMG to enemies whose current HP is below 50%.",
      "descriptionEs": "Cinderella: El personaje obtiene +14% de ATK. Inflige +20% de Daño a enemigos cuyo HP actual esté por debajo del 50%.",
      "descriptionEn": "Cinderella: The character using this Motive gains 14% ATK. They deal 20% increased DMG to enemies whose current HP is below 50%."
    },
    {
      "name": "The Clever Tricks Mystery",
      "rarity": 4,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12046004_icon.webp",
      "description": "Clever Tricks: The character using this Motive gains 14% DEF. After entering battle, all characters on the team gain 4% Ultimate Charge Efficiency. When the character using this Motive grants a shield, all characters on the team gain 3% ATK for 50s.",
      "descriptionEs": "Clever Tricks: El personaje obtiene +14% de DEF. Al entrar en combate, todo el equipo gana +4% de Eficiencia de Carga de Ultimate. Al otorgar un escudo, todo el equipo gana +3% de ATK durante 50 s.",
      "descriptionEn": "Clever Tricks: The character using this Motive gains 14% DEF. After entering battle, all characters on the team gain 4% Ultimate Charge Efficiency. When the character using this Motive grants a shield, all characters on the team gain 3% ATK for 50s."
    },
    {
      "name": "The Coin Mystery",
      "rarity": 3,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12031001_icon.webp",
      "description": "Coins: The character using this Motive gains 8% increased ATK. After unleashing a Tactical Assault, the character gains 10% increased DMG for 6s.",
      "descriptionEs": "Coins: El personaje obtiene +8% de ATK. Tras lanzar un Tactical Assault, gana +10% de Daño durante 6 s.",
      "descriptionEn": "Coins: The character using this Motive gains 8% increased ATK. After unleashing a Tactical Assault, the character gains 10% increased DMG for 6s."
    },
    {
      "name": "The Conjuring Mystery",
      "rarity": 4,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12042009_icon.webp",
      "description": "The Conjuring: The character using this Motive gains 21% Ultimate Charge Efficiency. After unleashing an Ultimate, the character gains 18% increased ATK for 16s.",
      "descriptionEs": "The Conjuring: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Tras lanzar una Ultimate, su ATK aumenta un 18% durante 16 s.",
      "descriptionEn": "The Conjuring: The character using this Motive gains 21% Ultimate Charge Efficiency. After unleashing an Ultimate, the character gains 18% increased ATK for 16s."
    },
    {
      "name": "The Curiosity Mystery",
      "rarity": 4,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12041001_icon.webp",
      "description": "Curiosity: The character using this Motive gains 14% ATK. Upon using a Skill, their Ignis DMG is increased by 18% for 16s.",
      "descriptionEs": "Curiosity: El personaje obtiene +14% de ATK. Al usar una Skill, su Daño Ignis aumenta un 18% durante 16 s.",
      "descriptionEn": "Curiosity: The character using this Motive gains 14% ATK. Upon using a Skill, their Ignis DMG is increased by 18% for 16s."
    },
    {
      "name": "The Daydream Mystery",
      "rarity": 5,
      "identity": "Witness",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12056001_icon.webp",
      "description": "Daydreaming: The character using this Motive gains 30% Ultimate Charge Efficiency. When the character unleashes a Tactical Assault, they gain 10% ATK for 16s. When the character unleashes their Ultimate, increases all team characters' ATK by 10% for 50s.",
      "descriptionEs": "Daydreaming: El personaje obtiene +30% de Eficiencia de Carga de Ultimate. Al lanzar un Tactical Assault, gana +10% de ATK durante 16 s. Al lanzar su Ultimate, aumenta el ATK de todo el equipo en 10% durante 50 s.",
      "descriptionEn": "Daydreaming: The character using this Motive gains 30% Ultimate Charge Efficiency. When the character unleashes a Tactical Assault, they gain 10% ATK for 16s. When the character unleashes their Ultimate, increases all team characters' ATK by 10% for 50s."
    },
    {
      "name": "The Doppelganger Mystery",
      "rarity": 5,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12051001_icon.webp",
      "description": "Doppelganger: The character using this Motive gains 16% ATK. Upon unleashing a Tactical Assault, their Gravitas DMG is increased by 10% for 16s. Upon unleashing a skill, their DMG is increased by 5% for 8s, stacking up to 4 times.",
      "descriptionEs": "Doppelganger: El personaje obtiene +16% de ATK. Al lanzar un Tactical Assault, su Daño Gravitas aumenta un 10% durante 16 s. Al usar una Skill, su Daño aumenta un 5% durante 8 s (máx. 4 acumulaciones).",
      "descriptionEn": "Doppelganger: The character using this Motive gains 16% ATK. Upon unleashing a Tactical Assault, their Gravitas DMG is increased by 10% for 16s. Upon unleashing a skill, their DMG is increased by 5% for 8s, stacking up to 4 times."
    },
    {
      "name": "The Duplicity Mystery",
      "rarity": 4,
      "identity": "Witness",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12046001_icon.webp",
      "description": "Duplicity: The character using this Motive gains 21% Ultimate Charge Efficiency. When they deal Ultimate DMG, the ATK of all characters on the team is increased by 3% for 50s, stacking up to 2 times.",
      "descriptionEs": "Duplicity: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Al infligir daño con su Ultimate, el ATK de todo el equipo aumenta un 3% durante 50 s (máx. 2 acumulaciones).",
      "descriptionEn": "Duplicity: The character using this Motive gains 21% Ultimate Charge Efficiency. When they deal Ultimate DMG, the ATK of all characters on the team is increased by 3% for 50s, stacking up to 2 times."
    },
    {
      "name": "The Empty Armour Mystery",
      "rarity": 4,
      "identity": "Saviour",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12045004_icon.webp",
      "description": "Empty Armour: The character using this Motive gains 21% Ultimate Charge Efficiency. After using a Tactical Assault, gain 4 stacks of Soulless and Heartless. Whenever a character uses a Tactical Assault, consume 1 stacks of Soulless and Heartless to increase that character's ATK by 5% for 20s.",
      "descriptionEs": "Empty Armour: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Tras usar un Tactical Assault, gana 4 cargas de Soulless and Heartless; cuando un aliado usa un Tactical Assault, consume 1 carga para darle +5% de ATK durante 20 s.",
      "descriptionEn": "Empty Armour: The character using this Motive gains 21% Ultimate Charge Efficiency. After using a Tactical Assault, gain 4 stacks of Soulless and Heartless. Whenever a character uses a Tactical Assault, consume 1 stacks of Soulless and Heartless to increase that character's ATK by 5% for 20s."
    },
    {
      "name": "The Entwined Fates Mystery",
      "rarity": 4,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12042006_icon.webp",
      "description": "Entwined Fates: The character using this Motive gains 14% increased ATK. After using a Tactical Assault, gain 18% increased DMG for 20s.",
      "descriptionEs": "Entwined Fates: El personaje obtiene +14% de ATK. Tras usar un Tactical Assault, gana +18% de Daño durante 20 s.",
      "descriptionEn": "Entwined Fates: The character using this Motive gains 14% increased ATK. After using a Tactical Assault, gain 18% increased DMG for 20s."
    },
    {
      "name": "The Evermore Enigma",
      "rarity": 4,
      "identity": "Saviour",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12045007_icon.webp",
      "description": "Evermore: The character using this Motive gains 14% ATK. After using a Basic Attack, their Charged Attack DMG increases by 25.2% for 16s.",
      "descriptionEs": "Evermore: El personaje obtiene +14% de ATK. Tras usar un Ataque Básico, su Daño de Ataque Cargado aumenta un 25.2% durante 16 s.",
      "descriptionEn": "Evermore: The character using this Motive gains 14% ATK. After using a Basic Attack, their Charged Attack DMG increases by 25.2% for 16s."
    },
    {
      "name": "The Fatuity Mystery",
      "rarity": 3,
      "identity": "Witness",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12036001_icon.webp",
      "description": "Fatuity: The character using this Motive gains 8% increased ATK. After unleashing a Tactical Assault, the character gains 10% increased DMG for 6s.",
      "descriptionEs": "Fatuity: El personaje obtiene +8% de ATK. Tras lanzar un Tactical Assault, gana +10% de Daño durante 6 s.",
      "descriptionEn": "Fatuity: The character using this Motive gains 8% increased ATK. After unleashing a Tactical Assault, the character gains 10% increased DMG for 6s."
    },
    {
      "name": "The Festival Drinks Mystery",
      "rarity": 4,
      "identity": "Witness",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12046003_icon.webp",
      "description": "Festival Drinks: The character using this Motive gains 21% Ultimate Charge Efficiency. When the character unleashes an Ultimate, all characters on the team gain 5% ATK for 50s.",
      "descriptionEs": "Festival Drinks: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Al lanzar una Ultimate, todo el equipo gana +5% de ATK durante 50 s.",
      "descriptionEn": "Festival Drinks: The character using this Motive gains 21% Ultimate Charge Efficiency. When the character unleashes an Ultimate, all characters on the team gain 5% ATK for 50s."
    },
    {
      "name": "The Fine Stitches Mystery",
      "rarity": 4,
      "identity": "Saviour",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12045003_icon.webp",
      "description": "Fine Stitches: The character using this Motive gains 21% Ultimate Charge Efficiency. When the character provides healing, all characters on the team gain 5% ATK for 50s.",
      "descriptionEs": "Fine Stitches: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Cuando cura, todo el equipo gana +5% de ATK durante 50 s.",
      "descriptionEn": "Fine Stitches: The character using this Motive gains 21% Ultimate Charge Efficiency. When the character provides healing, all characters on the team gain 5% ATK for 50s."
    },
    {
      "name": "The Flashbulb Mystery",
      "rarity": 4,
      "identity": "Witness",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12046002_icon.webp",
      "description": "Flashbulb: The character using this Motive gains 21% Ultimate Charge Efficiency. Upon unleashing a Skill, all characters on the team gain 3% Fulmen DMG for 50s, stacking up to 2 times.",
      "descriptionEs": "Flashbulb: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Al lanzar una Skill, todo el equipo gana +3% de Daño Fulmen durante 50 s (máx. 2 acumulaciones).",
      "descriptionEn": "Flashbulb: The character using this Motive gains 21% Ultimate Charge Efficiency. Upon unleashing a Skill, all characters on the team gain 3% Fulmen DMG for 50s, stacking up to 2 times."
    },
    {
      "name": "The Fledgling Hatches Enigma",
      "rarity": 4,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12041009_icon.webp",
      "description": "The Fledgling Hatches: The character using this Motive gains 14% increased ATK and 25% increased Skill DMG.",
      "descriptionEs": "The Fledgling Hatches: El personaje obtiene +14% de ATK y +25% de Daño de Skill.",
      "descriptionEn": "The Fledgling Hatches: The character using this Motive gains 14% increased ATK and 25% increased Skill DMG."
    },
    {
      "name": "The Formalism Mystery",
      "rarity": 4,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12042002_icon.webp",
      "description": "Formalism: The character using this Motive gains 14% Break DMG. After each dodge, Fulmen DMG increases by 9% for 5s, stacking up to 2 times.",
      "descriptionEs": "Formalism: El personaje obtiene +14% de Daño Break. Tras cada esquiva, su Daño Fulmen aumenta un 9% durante 5 s (máx. 2 acumulaciones).",
      "descriptionEn": "Formalism: The character using this Motive gains 14% Break DMG. After each dodge, Fulmen DMG increases by 9% for 5s, stacking up to 2 times."
    },
    {
      "name": "The Furious Speed Mystery",
      "rarity": 3,
      "identity": "Outlaw",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12033002_icon.webp",
      "description": "Furious Speed: The character using this Motive gains 8% increased ATK. After a successful dodge, gain 10% increased DMG for 20s. Gaining another stack refreshes the duration.",
      "descriptionEs": "Furious Speed: El personaje obtiene +8% de ATK. Tras una esquiva exitosa, gana +10% de Daño durante 20 s (reinicia duración).",
      "descriptionEn": "Furious Speed: The character using this Motive gains 8% increased ATK. After a successful dodge, gain 10% increased DMG for 20s. Gaining another stack refreshes the duration."
    },
    {
      "name": "The Heart Rate Mystery",
      "rarity": 4,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12042001_icon.webp",
      "description": "Heartbeat: The character using this Motive gains 14% ATK. When providing healing, all characters on the team gain 1% ATK and 1.6% Ultimate Charge Efficiency for 50s, stacking up to 3 times.",
      "descriptionEs": "Heartbeat: El personaje obtiene +14% de ATK. Al curar, todo el equipo gana +1% de ATK y +1.6% de Eficiencia de Carga de Ultimate durante 50 s (máx. 3 acumulaciones).",
      "descriptionEn": "Heartbeat: The character using this Motive gains 14% ATK. When providing healing, all characters on the team gain 1% ATK and 1.6% Ultimate Charge Efficiency for 50s, stacking up to 3 times."
    },
    {
      "name": "The Hunted Hunter Mystery",
      "rarity": 4,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12041007_icon.webp",
      "description": "Hunted Hunter: The character using this Motive gains 14% increased ATK. When a Basic Attack hits, gain 6% increased DMG for 5s. Gaining another stack refreshes the duration.",
      "descriptionEs": "Hunted Hunter: El personaje obtiene +14% de ATK. Al golpear con un Ataque Básico, gana +6% de Daño durante 5 s (reinicia duración).",
      "descriptionEn": "Hunted Hunter: The character using this Motive gains 14% increased ATK. When a Basic Attack hits, gain 6% increased DMG for 5s. Gaining another stack refreshes the duration."
    },
    {
      "name": "The Hunting Eye Mystery",
      "rarity": 4,
      "identity": "Witness",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12046008_icon.webp",
      "description": "Hunting Eye: The character using this Motive gains 14% increased ATK and 18% increased DMG.",
      "descriptionEs": "Hunting Eye: El personaje obtiene +14% de ATK y +18% de Daño.",
      "descriptionEn": "Hunting Eye: The character using this Motive gains 14% increased ATK and 18% increased DMG."
    },
    {
      "name": "The Ivory Tower Mystery",
      "rarity": 4,
      "identity": "Saviour",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12045001_icon.webp",
      "description": "The Ivory Tower: The character using this Motive gains 21% Ultimate Charge Efficiency. Upon unleashing a Tactical Assault or a skill, all characters on the team gain 1 stacks of Concentration. Each stack increases each character's ATK by 3% for 50s, stacking up to 2 times.",
      "descriptionEs": "The Ivory Tower: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Al lanzar un Tactical Assault o una Skill, todo el equipo gana 1 carga de Concentration (+3% de ATK c/u durante 50 s, máx. 2 cargas).",
      "descriptionEn": "The Ivory Tower: The character using this Motive gains 21% Ultimate Charge Efficiency. Upon unleashing a Tactical Assault or a skill, all characters on the team gain 1 stacks of Concentration. Each stack increases each character's ATK by 3% for 50s, stacking up to 2 times."
    },
    {
      "name": "The Little Mermaid Mystery",
      "rarity": 5,
      "identity": "Victim",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12054001_icon.webp",
      "description": "Little Mermaid: The character using this Motive gains +21% Ultimate Charge Efficiency. Upon unleashing a Tactical Assault or an Ultimate, they gain 1 stacks of Hopeless Love. Each stack increases the ATK of all characters on the team by 4% for 50s, stacking up to 2 times.",
      "descriptionEs": "Little Mermaid: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Al usar un Tactical Assault o Ultimate, gana 1 carga de Hopeless Love (+4% de ATK al equipo c/u durante 50 s, máx. 2 cargas).",
      "descriptionEn": "Little Mermaid: The character using this Motive gains +21% Ultimate Charge Efficiency. Upon unleashing a Tactical Assault or an Ultimate, they gain 1 stacks of Hopeless Love. Each stack increases the ATK of all characters on the team by 4% for 50s, stacking up to 2 times."
    },
    {
      "name": "The Little Red Riding Hood Mystery",
      "rarity": 5,
      "identity": "Outlaw",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12053002_icon.webp",
      "description": "Little Red Riding Hood: The character using this Motive gains 14% ATK. For 16s after unleashing their Ultimate, each time they deal damage, they gain 2% ATK, stacking up to 8 times.",
      "descriptionEs": "Little Red Riding Hood: El personaje obtiene +14% de ATK. Durante 16 s tras lanzar su Ultimate, cada vez que inflige daño gana +2% de ATK (máx. 8 acumulaciones).",
      "descriptionEn": "Little Red Riding Hood: The character using this Motive gains 14% ATK. For 16s after unleashing their Ultimate, each time they deal damage, they gain 2% ATK, stacking up to 8 times."
    },
    {
      "name": "The Love and Death Mystery",
      "rarity": 5,
      "identity": "Victim",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12055002_icon.webp",
      "description": "Love and Death: The character using this Motive gains 30% Ultimate Charge Efficiency. After using a Tactical Assault, their Ferrugo DMG is increased by 10% for 16s. Each time their Skill deals damage, all characters on the team gain 2% ATK for 50s, stacking up to 5 times.",
      "descriptionEs": "Love and Death: El personaje obtiene +30% de Eficiencia de Carga de Ultimate. Tras usar un Tactical Assault, su Daño Ferrugo aumenta un 10% durante 16 s. Cada vez que su Skill inflige daño, todo el equipo gana +2% de ATK durante 50 s (máx. 5 acumulaciones).",
      "descriptionEn": "Love and Death: The character using this Motive gains 30% Ultimate Charge Efficiency. After using a Tactical Assault, their Ferrugo DMG is increased by 10% for 16s. Each time their Skill deals damage, all characters on the team gain 2% ATK for 50s, stacking up to 5 times."
    },
    {
      "name": "The Lucidity Mystery",
      "rarity": 4,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12041002_icon.webp",
      "description": "Lucidity: The character using this Motive gains 15% Ultimate Charge Efficiency. When the character is on the field, they gain 15% ATK .",
      "descriptionEs": "Lucidity: El personaje obtiene +15% de Eficiencia de Carga de Ultimate. Mientras está en el campo de batalla, gana +15% de ATK.",
      "descriptionEn": "Lucidity: The character using this Motive gains 15% Ultimate Charge Efficiency. When the character is on the field, they gain 15% ATK ."
    },
    {
      "name": "The Lucidity Mystery",
      "rarity": 4,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12041003_icon.webp",
      "description": "Lucidity: The character using this Motive gains 15% Ultimate Charge Efficiency. When the character is on the field, they gain 15% ATK .",
      "descriptionEs": "Lucidity: El personaje obtiene +15% de Eficiencia de Carga de Ultimate. Mientras está en el campo de batalla, gana +15% de ATK.",
      "descriptionEn": "Lucidity: The character using this Motive gains 15% Ultimate Charge Efficiency. When the character is on the field, they gain 15% ATK ."
    },
    {
      "name": "The Mechanical Creations Mystery",
      "rarity": 4,
      "identity": "Outlaw",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12043002_icon.webp",
      "description": "Mechanical Creations: The character using this Motive gains 21% Ultimate Charge Efficiency. When the character unleashes a skill, all characters on the team gain 5% ATK for 50s.",
      "descriptionEs": "Mechanical Creations: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Al lanzar una Skill, todo el equipo gana +5% de ATK durante 50 s.",
      "descriptionEn": "Mechanical Creations: The character using this Motive gains 21% Ultimate Charge Efficiency. When the character unleashes a skill, all characters on the team gain 5% ATK for 50s."
    },
    {
      "name": "The Office Mystery",
      "rarity": 4,
      "identity": "Outlaw",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12043001_icon.webp",
      "description": "Office: The character using this Motive gains 14% ATK. Upon unleashing a skill, their Glacies damage is increased by 6%, stacking up to 3 times for 10s.",
      "descriptionEs": "Office: El personaje obtiene +14% de ATK. Al lanzar una Skill, su Daño Glacies aumenta un 6% durante 10 s (máx. 3 acumulaciones).",
      "descriptionEn": "Office: The character using this Motive gains 14% ATK. Upon unleashing a skill, their Glacies damage is increased by 6%, stacking up to 3 times for 10s."
    },
    {
      "name": "The Ordinance Mystery",
      "rarity": 5,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12051002_icon.webp",
      "description": "Ordinance: The character using this Motive gains 24% Resonance CRIT Rate. When unleashing their Tactical Assault, their Resonance CRIT Multiplier increases by 24% for 18s. If this character is on the field, their Resonance CRIT Multiplier is further increased by 48%.",
      "descriptionEs": "Ordinance: El personaje obtiene +24% de Prob. CRIT de Resonancia. Al lanzar su Tactical Assault, su Multiplicador CRIT de Resonancia aumenta un 24% durante 18 s; si está en campo, aumenta un 48% adicional.",
      "descriptionEn": "Ordinance: The character using this Motive gains 24% Resonance CRIT Rate. When unleashing their Tactical Assault, their Resonance CRIT Multiplier increases by 24% for 18s. If this character is on the field, their Resonance CRIT Multiplier is further increased by 48%."
    },
    {
      "name": "The Palace of Thought Enigma",
      "rarity": 4,
      "identity": "Saviour",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12045005_icon.webp",
      "description": "Palace of Thought: The character using this Motive gains 14% ATK. After using a Charged Attack, their Basic Attack DMG and Skill DMG increase by 18% for 6s.",
      "descriptionEs": "Palace of Thought: El personaje obtiene +14% de ATK. Tras usar un Ataque Cargado, su Daño de Ataque Básico y de Skill aumenta un 18% durante 6 s.",
      "descriptionEn": "Palace of Thought: The character using this Motive gains 14% ATK. After using a Charged Attack, their Basic Attack DMG and Skill DMG increase by 18% for 6s."
    },
    {
      "name": "The Peter Pan Mystery",
      "rarity": 5,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12051003_icon.webp",
      "description": "Peter Pan: The character using this Motive gains 14% ATK. Upon unleashing a Tactical Assault, they gain 4 stacks of Childlike Innocence. Each stack increases their Skill DMG by 6% for 16s. Lose 1 stacks every 4s.",
      "descriptionEs": "Peter Pan: El personaje obtiene +14% de ATK. Al lanzar un Tactical Assault, gana 4 cargas de Childlike Innocence (+6% de Daño de Skill c/u durante 16 s; pierde 1 carga cada 4 s).",
      "descriptionEn": "Peter Pan: The character using this Motive gains 14% ATK. Upon unleashing a Tactical Assault, they gain 4 stacks of Childlike Innocence. Each stack increases their Skill DMG by 6% for 16s. Lose 1 stacks every 4s."
    },
    {
      "name": "The Pincers Mystery",
      "rarity": 3,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12032002_icon.webp",
      "description": "Pincers: The character using this Motive gains 8% increased ATK. After defeating a monster, gain 2% increased DMG for 20s, stacking up to 5 times. Gaining another stack refreshes the duration.",
      "descriptionEs": "Pincers: El personaje obtiene +8% de ATK. Tras derrotar un enemigo, gana +2% de Daño durante 20 s (máx. 5 acumulaciones; reinicia duración).",
      "descriptionEn": "Pincers: The character using this Motive gains 8% increased ATK. After defeating a monster, gain 2% increased DMG for 20s, stacking up to 5 times. Gaining another stack refreshes the duration."
    },
    {
      "name": "The Progenitor Enigma",
      "rarity": 4,
      "identity": "Saviour",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12045006_icon.webp",
      "description": "The Progenitor: The character using this Motive gains 21% Ultimate Charge Efficiency and 25.2% increased Skill DMG.",
      "descriptionEs": "The Progenitor: El personaje obtiene +21% de Eficiencia de Carga de Ultimate y +25.2% de Daño de Skill.",
      "descriptionEn": "The Progenitor: The character using this Motive gains 21% Ultimate Charge Efficiency and 25.2% increased Skill DMG."
    },
    {
      "name": "The Prosperity Mystery",
      "rarity": 4,
      "identity": "Victim",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12044001_icon.webp",
      "description": "Prosperity: The character using this Motive gains 21% Ultimate Charge Efficiency. When the character deals DMG, all characters on the team gain 1% ATK for 50s, stacking up to 5 times.",
      "descriptionEs": "Prosperity: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Al infligir daño, todo el equipo gana +1% de ATK durante 50 s (máx. 5 acumulaciones).",
      "descriptionEn": "Prosperity: The character using this Motive gains 21% Ultimate Charge Efficiency. When the character deals DMG, all characters on the team gain 1% ATK for 50s, stacking up to 5 times."
    },
    {
      "name": "The Protection Mystery",
      "rarity": 3,
      "identity": "Victim",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12034001_icon.webp",
      "description": "Protection: The character using this Motive gains 12% Ultimate Charge Efficiency. After unleashing a Tactical Assault, the character gains 10% increased DMG for 6s.",
      "descriptionEs": "Protection: El personaje obtiene +12% de Eficiencia de Carga de Ultimate. Tras lanzar un Tactical Assault, gana +10% de Daño durante 6 s.",
      "descriptionEn": "Protection: The character using this Motive gains 12% Ultimate Charge Efficiency. After unleashing a Tactical Assault, the character gains 10% increased DMG for 6s."
    },
    {
      "name": "The Resurrection Mystery",
      "rarity": 4,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12042004_icon.webp",
      "description": "The Resurrection: The character using this Motive gains 12% Ultimate Charge Efficiency. At the start of battle, their Ultimate Charge Efficiency is increased by 15% for 60s.",
      "descriptionEs": "The Resurrection: El personaje obtiene +12% de Eficiencia de Carga de Ultimate. Al iniciar el combate, su Eficiencia de Carga de Ultimate aumenta un 15% durante 60 s.",
      "descriptionEn": "The Resurrection: The character using this Motive gains 12% Ultimate Charge Efficiency. At the start of battle, their Ultimate Charge Efficiency is increased by 15% for 60s."
    },
    {
      "name": "The Rich Fragrance Mystery",
      "rarity": 3,
      "identity": "Witness",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12036002_icon.webp",
      "description": "Rich Fragrance: The character using this Motive gains 8% increased ATK. Upon taking damage, gain 10% increased DMG for 20s. Gaining another stack refreshes the duration.",
      "descriptionEs": "Rich Fragrance: El personaje obtiene +8% de ATK. Al recibir daño, gana +10% de Daño durante 20 s (reinicia duración).",
      "descriptionEn": "Rich Fragrance: The character using this Motive gains 8% increased ATK. Upon taking damage, gain 10% increased DMG for 20s. Gaining another stack refreshes the duration."
    },
    {
      "name": "The Richness Mystery",
      "rarity": 3,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12032001_icon.webp",
      "description": "Richness: The character using this Motive gains 12% Ultimate Charge Efficiency. After unleashing a Tactical Assault, the character gains 10% increased DMG for 6s.",
      "descriptionEs": "Richness: El personaje obtiene +12% de Eficiencia de Carga de Ultimate. Tras lanzar un Tactical Assault, gana +10% de Daño durante 6 s.",
      "descriptionEn": "Richness: The character using this Motive gains 12% Ultimate Charge Efficiency. After unleashing a Tactical Assault, the character gains 10% increased DMG for 6s."
    },
    {
      "name": "The Rite of Awakening Mystery",
      "rarity": 4,
      "identity": "Victim",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12044006_icon.webp",
      "description": "Rite of Awakening: The character using this Motive gains 21% Ultimate Charge Efficiency and 18% increased DMG.",
      "descriptionEs": "Rite of Awakening: El personaje obtiene +21% de Eficiencia de Carga de Ultimate y +18% de Daño.",
      "descriptionEn": "Rite of Awakening: The character using this Motive gains 21% Ultimate Charge Efficiency and 18% increased DMG."
    },
    {
      "name": "The Scaled Sojourner Mystery",
      "rarity": 4,
      "identity": "Outlaw",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12043005_icon.webp",
      "description": "Scaled Sojourner: The character using this Motive gains 21% Ultimate Charge Efficiency. When the character unleashes an Ultimate, all characters on the team gain 6% increased Radiatio DMG for 50s.",
      "descriptionEs": "Scaled Sojourner: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Al lanzar una Ultimate, todo el equipo gana +6% de Daño Radiatio durante 50 s.",
      "descriptionEn": "Scaled Sojourner: The character using this Motive gains 21% Ultimate Charge Efficiency. When the character unleashes an Ultimate, all characters on the team gain 6% increased Radiatio DMG for 50s."
    },
    {
      "name": "The Sealed Fortune Mystery",
      "rarity": 3,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12032003_icon.webp",
      "description": "Sealed Fortune: The character using this Motive gains 8% ATK and 10% Alba DMG.",
      "descriptionEs": "Sealed Fortune: El personaje obtiene +8% de ATK y +10% de Daño Alba.",
      "descriptionEn": "Sealed Fortune: The character using this Motive gains 8% ATK and 10% Alba DMG."
    },
    {
      "name": "The Shadowed Cult Mystery",
      "rarity": 3,
      "identity": "Victim",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12034003_icon.webp",
      "description": "Shadowed Cult: The character using this Motive gains 8% ATK and 10% Ignis DMG.",
      "descriptionEs": "Shadowed Cult: El personaje obtiene +8% de ATK y +10% de Daño Ignis.",
      "descriptionEn": "Shadowed Cult: The character using this Motive gains 8% ATK and 10% Ignis DMG."
    },
    {
      "name": "The Shadows of Yesteryear Enigma",
      "rarity": 4,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12042008_icon.webp",
      "description": "Shadows of Yesteryear: The character using this Motive gains 14% ATK. If the character has been off-field for more than 10s, their next Tactical Assault deals 25.2% more Skill DMG for 20s.",
      "descriptionEs": "Shadows of Yesteryear: El personaje obtiene +14% de ATK. Si estuvo fuera de campo más de 10 s, su próximo Tactical Assault inflige +25.2% de Daño de Skill durante 20 s.",
      "descriptionEn": "Shadows of Yesteryear: The character using this Motive gains 14% ATK. If the character has been off-field for more than 10s, their next Tactical Assault deals 25.2% more Skill DMG for 20s."
    },
    {
      "name": "The Silent Rain Mystery",
      "rarity": 4,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12042005_icon.webp",
      "description": "Silent Rain: The character using this Motive gains 21% ATK. When the character applies a pulling effect to an enemy, all team characters' Gravitas DMG increases by 3% for 50s, stacking up to 2 times.",
      "descriptionEs": "Silent Rain: El personaje obtiene +21% de ATK. Cuando aplica un efecto de atracción (pull) a un enemigo, el Daño Gravitas de todo el equipo aumenta un 3% durante 50 s (máx. 2 acumulaciones).",
      "descriptionEn": "Silent Rain: The character using this Motive gains 21% ATK. When the character applies a pulling effect to an enemy, all team characters' Gravitas DMG increases by 3% for 50s, stacking up to 2 times."
    },
    {
      "name": "The Sleeping Beauty Mystery",
      "rarity": 5,
      "identity": "Witness",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12056002_icon.webp",
      "description": "Sleeping Beauty: The character using this Motive gains 21% Ultimate Charge Efficiency. Upon unleashing a Tactical Assault, the DMG of all other characters on the team is increased by 8% for 50s.",
      "descriptionEs": "Sleeping Beauty: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Al lanzar un Tactical Assault, el Daño de todos los demás aliados aumenta un 8% durante 50 s.",
      "descriptionEn": "Sleeping Beauty: The character using this Motive gains 21% Ultimate Charge Efficiency. Upon unleashing a Tactical Assault, the DMG of all other characters on the team is increased by 8% for 50s."
    },
    {
      "name": "The Snow White Mystery",
      "rarity": 5,
      "identity": "Saviour",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12055003_icon.webp",
      "description": "Snow White: The character using this Motive gains 21% Ultimate Charge Efficiency. Upon unleashing an Ultimate, the ATK of all characters on the team is increased by 8% for 50s.",
      "descriptionEs": "Snow White: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Al lanzar una Ultimate, el ATK de todo el equipo aumenta un 8% durante 50 s.",
      "descriptionEn": "Snow White: The character using this Motive gains 21% Ultimate Charge Efficiency. Upon unleashing an Ultimate, the ATK of all characters on the team is increased by 8% for 50s."
    },
    {
      "name": "The Soft Songs Mystery",
      "rarity": 3,
      "identity": "Victim",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12034002_icon.webp",
      "description": "Soft Songs: The character using this Motive gains 8% increased ATK. After a successful parry, gain 10% increased DMG for 20s. Gaining another stack refreshes the duration.",
      "descriptionEs": "Soft Songs: El personaje obtiene +8% de ATK. Tras un parry exitoso, gana +10% de Daño durante 20 s (reinicia duración).",
      "descriptionEn": "Soft Songs: The character using this Motive gains 8% increased ATK. After a successful parry, gain 10% increased DMG for 20s. Gaining another stack refreshes the duration."
    },
    {
      "name": "The Soulless Mystery",
      "rarity": 4,
      "identity": "Witness",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12046005_icon.webp",
      "description": "The Soulless: The character using this Motive gains 21% Ultimate Charge Efficiency. Other characters on the team gain 1% increased ATK after using a Tactical Assault. This increase grows by 1% per second, up to 5%. This effect lasts for 30s.",
      "descriptionEs": "The Soulless: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Otros aliados ganan +1% de ATK tras usar un Tactical Assault (crece +1%/s hasta 5% durante 30 s).",
      "descriptionEn": "The Soulless: The character using this Motive gains 21% Ultimate Charge Efficiency. Other characters on the team gain 1% increased ATK after using a Tactical Assault. This increase grows by 1% per second, up to 5%. This effect lasts for 30s."
    },
    {
      "name": "The Stolen Silver Mystery",
      "rarity": 4,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12041005_icon.webp",
      "description": "Stolen Silver: The character using this Motive gains 14% ATK. Upon dealing Resonance Effect DMG, their DMG dealt is increased by 18% for 10s.",
      "descriptionEs": "Stolen Silver: El personaje obtiene +14% de ATK. Al infligir daño de Efecto de Resonancia, su daño infligido aumenta un 18% durante 10 s.",
      "descriptionEn": "Stolen Silver: The character using this Motive gains 14% ATK. Upon dealing Resonance Effect DMG, their DMG dealt is increased by 18% for 10s."
    },
    {
      "name": "The Tailbreak Mystery",
      "rarity": 3,
      "identity": "Outlaw",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12033003_icon.webp",
      "description": "Tailbreak: The character using this Motive gains 8% ATK and 10% Glacies DMG.",
      "descriptionEs": "Tailbreak: El personaje obtiene +8% de ATK y +10% de Daño Glacies.",
      "descriptionEn": "Tailbreak: The character using this Motive gains 8% ATK and 10% Glacies DMG."
    },
    {
      "name": "The Treasure Casket Mystery",
      "rarity": 3,
      "identity": "Witness",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12036003_icon.webp",
      "description": "Treasure Casket: The character using this Motive gains 8% ATK and 10% Ferrugo DMG.",
      "descriptionEs": "Treasure Casket: El personaje obtiene +8% de ATK y +10% de Daño Ferrugo.",
      "descriptionEn": "Treasure Casket: The character using this Motive gains 8% ATK and 10% Ferrugo DMG."
    },
    {
      "name": "The Undying Flesh Mystery",
      "rarity": 4,
      "identity": "Outlaw",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12043003_icon.webp",
      "description": "Undying Flesh: The character using this Motive gains 14% increased ATK. After unleashing a skill, gain 18% increased DMG for 20s. Gaining another stack refreshes the duration.",
      "descriptionEs": "Undying Flesh: El personaje obtiene +14% de ATK. Tras lanzar una Skill, gana +18% de Daño durante 20 s (reinicia duración).",
      "descriptionEn": "Undying Flesh: The character using this Motive gains 14% increased ATK. After unleashing a skill, gain 18% increased DMG for 20s. Gaining another stack refreshes the duration."
    },
    {
      "name": "The Unrecognised Gear Mystery",
      "rarity": 5,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12053003_icon.webp",
      "description": "Unrecognised Gear: The character using this Motive gains 20% Break DMG. When a Charged Attack hits, their Break DMG increases by 10% for 20s. When a skill hits, Alba DMG increases by 3% for 5s, stacking up to 9 times.",
      "descriptionEs": "Unrecognised Gear: El personaje obtiene +20% de Daño Break. Al golpear con un Ataque Cargado, su Daño Break aumenta un 10% durante 20 s. Al golpear con una Skill, su Daño Alba aumenta un 3% durante 5 s (máx. 9 acumulaciones).",
      "descriptionEn": "Unrecognised Gear: The character using this Motive gains 20% Break DMG. When a Charged Attack hits, their Break DMG increases by 10% for 20s. When a skill hits, Alba DMG increases by 3% for 5s, stacking up to 9 times."
    },
    {
      "name": "The Unsung Merit Mystery",
      "rarity": 3,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12031003_icon.webp",
      "description": "Unsung Merit: The character using this Motive gains 8% ATK and 10% Fulmen DMG.",
      "descriptionEs": "Unsung Merit: El personaje obtiene +8% de ATK y +10% de Daño Fulmen.",
      "descriptionEn": "Unsung Merit: The character using this Motive gains 8% ATK and 10% Fulmen DMG."
    },
    {
      "name": "The Wild Trio Mystery",
      "rarity": 4,
      "identity": "Guardian",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12042003_icon.webp",
      "description": "The Wild Trio: The character using this Motive gains 21% Ultimate Charge Efficiency. When they grant a Shield for their team members, all characters on the team gain 5% ATK for 50s.",
      "descriptionEs": "The Wild Trio: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Cuando otorga un Escudo a sus aliados, todo el equipo gana +5% de ATK durante 50 s.",
      "descriptionEn": "The Wild Trio: The character using this Motive gains 21% Ultimate Charge Efficiency. When they grant a Shield for their team members, all characters on the team gain 5% ATK for 50s."
    },
    {
      "name": "The Wings Between Towers Enigma",
      "rarity": 4,
      "identity": "Victim",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12044005_icon.webp",
      "description": "Wings Between Towers: The character using this Motive gains 14% ATK. After their Skills deal damage 20 times, their Charged Attack DMG increases by 25.2% for 20s.",
      "descriptionEs": "Wings Between Towers: El personaje obtiene +14% de ATK. Tras infligir daño con Skills 20 veces, su Daño de Ataque Cargado aumenta un 25.2% durante 20 s.",
      "descriptionEn": "Wings Between Towers: The character using this Motive gains 14% ATK. After their Skills deal damage 20 times, their Charged Attack DMG increases by 25.2% for 20s."
    },
    {
      "name": "The Withering Violets Mystery",
      "rarity": 4,
      "identity": "Hero",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12041008_icon.webp",
      "description": "Withering Violets: The character using this Motive gains 21% Ultimate Charge Efficiency. When the character unleashes a Tactical Assault, all characters on the team gain 5% ATK for 50s.",
      "descriptionEs": "Withering Violets: El personaje obtiene +21% de Eficiencia de Carga de Ultimate. Al lanzar un Tactical Assault, todo el equipo gana +5% de ATK durante 50 s.",
      "descriptionEn": "Withering Violets: The character using this Motive gains 21% Ultimate Charge Efficiency. When the character unleashes a Tactical Assault, all characters on the team gain 5% ATK for 50s."
    },
    {
      "name": "The Working Swarm Enigma",
      "rarity": 4,
      "identity": "Outlaw",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12043004_icon.webp",
      "description": "The Working Swarm: The character using this Motive gains 14% ATK. After unleashing an Ultimate, their Basic Attack DMG increases by 25.2% for 16s.",
      "descriptionEs": "The Working Swarm: El personaje obtiene +14% de ATK. Tras lanzar una Ultimate, su Daño de Ataque Básico aumenta un 25.2% durante 16 s.",
      "descriptionEn": "The Working Swarm: The character using this Motive gains 14% ATK. After unleashing an Ultimate, their Basic Attack DMG increases by 25.2% for 16s."
    },
    {
      "name": "The Would-Be Adult Mystery",
      "rarity": 4,
      "identity": "Saviour",
      "isUpcoming": false,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/motives/12045002_icon.webp",
      "description": "The Would-Be Adult: The character using this Motive gains 14% Break DMG. When a Charged Attack hits, Radiatio DMG increases by 3% for 5s, stacking up to 6 times. Gaining another stack refreshes the duration.",
      "descriptionEs": "The Would-Be Adult: El personaje obtiene +14% de Daño Break. Al golpear con un Ataque Cargado, su Daño Radiatio aumenta un 3% durante 5 s (máx. 6 acumulaciones; reinicia duración).",
      "descriptionEn": "The Would-Be Adult: The character using this Motive gains 14% Break DMG. When a Charged Attack hits, Radiatio DMG increases by 3% for 5s, stacking up to 6 times. Gaining another stack refreshes the duration."
    }
  ],
  "implements": [
    {
      "name": "Born With a Silver Spoon",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/15_icon.webp",
      "description": "Increases the holder's Ultimate Charge Efficiency by 18%. When the holder unleashes their Ultimate, increases all team characters' ATK by 12% for 50s.",
      "descriptionEs": "Aumenta la Eficiencia de Carga de Ultimate del portador en 18%. Al lanzar su Ultimate, aumenta el ATK de todos los aliados en 12% durante 50 s.",
      "descriptionEn": "Increases the holder's Ultimate Charge Efficiency by 18%. When the holder unleashes their Ultimate, increases all team characters' ATK by 12% for 50s."
    },
    {
      "name": "Centuries of Wisdom",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/9_icon.webp",
      "description": "When the holder deals Alba Skill DMG, they gain 1 stacks of Precise Planning for 5s. Gaining additional stacks refreshes the duration. Upon reaching 9 stacks of Precise Planning, all Precise Planning stacks are consumed, granting a 24% Break DMG bonus for 20s.",
      "descriptionEs": "Al infligir daño de Skill Alba, gana 1 carga de Precise Planning por 5 s (reinicia duración). Al llegar a 9 cargas, se consumen para otorgar +24% de Daño Break durante 20 s.",
      "descriptionEn": "When the holder deals Alba Skill DMG, they gain 1 stacks of Precise Planning for 5s. Gaining additional stacks refreshes the duration. Upon reaching 9 stacks of Precise Planning, all Precise Planning stacks are consumed, granting a 24% Break DMG bonus for 20s."
    },
    {
      "name": "City Grime Alliance",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/16_icon.webp",
      "description": "When dealing Glacies DMG, gain 1 Floral Cluster, up to a maximum of 10. Upon granting a shield to a character in the team, consume all Floral Cluster. Each Floral Cluster increases the target's ATK by 1% and Ultimate Charge Efficiency by 1.5% for 50s.",
      "descriptionEs": "Al infligir daño Glacies, gana 1 Floral Cluster (máx. 10). Al otorgar un escudo a un aliado, consume todas las cargas; cada una aumenta el ATK del objetivo en 1% y su Eficiencia de Carga de Ultimate en 1.5% durante 50 s.",
      "descriptionEn": "When dealing Glacies DMG, gain 1 Floral Cluster, up to a maximum of 10. Upon granting a shield to a character in the team, consume all Floral Cluster. Each Floral Cluster increases the target's ATK by 1% and Ultimate Charge Efficiency by 1.5% for 50s."
    },
    {
      "name": "Cogs of the City",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/6_icon.webp",
      "description": "Increases the holder's Break Exploit by 220. When the holder's Break Exploit exceeds 500, their Break DMG increases by 8.4%.",
      "descriptionEs": "Aumenta el Break Exploit del portador en 220. Cuando supera 500 de Break Exploit, su Daño Break aumenta un 8.4%.",
      "descriptionEn": "Increases the holder's Break Exploit by 220. When the holder's Break Exploit exceeds 500, their Break DMG increases by 8.4%."
    },
    {
      "name": "Elitism",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/8_icon.webp",
      "description": "Whenever the holder unleashes a Skill, they gain 1 stacks of Lightning. Each stack of Lightning increases the holder's Break DMG by 12% for 20s. Stacks up to 2 times.",
      "descriptionEs": "Cada vez que el portador lanza una Skill, gana 1 carga de Lightning (+12% de Daño Break c/u durante 20 s, máx. 2 acumulaciones).",
      "descriptionEn": "Whenever the holder unleashes a Skill, they gain 1 stacks of Lightning. Each stack of Lightning increases the holder's Break DMG by 12% for 20s. Stacks up to 2 times."
    },
    {
      "name": "Embers and Flame",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/13_icon.webp",
      "description": "After unleashing an Ultimate, the holder's CRIT DMG is increased by 48% for 20s.",
      "descriptionEs": "Tras lanzar una Ultimate, el Daño CRIT del portador aumenta en 48% durante 20 s.",
      "descriptionEn": "After unleashing an Ultimate, the holder's CRIT DMG is increased by 48% for 20s."
    },
    {
      "name": "Flora and Fate",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/16_icon.webp",
      "description": "When dealing Ignis DMG, the holder increases the ATK of all other characters on the team who share the same Reactor Attribute by 12% for 50s.",
      "descriptionEs": "Al infligir daño Ignis, el portador aumenta en 12% durante 50 s el ATK de todos los aliados que compartan su mismo Atributo Reactor.",
      "descriptionEn": "When dealing Ignis DMG, the holder increases the ATK of all other characters on the team who share the same Reactor Attribute by 12% for 50s."
    },
    {
      "name": "Hey, Jack",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/10_icon.webp",
      "description": "Hitting an enemy with a Skill or successfully dodging an enemy's Red Flash Attack grants 1 or 3 stacks of All In respectively. Each stack of All In increases the character's Break DMG by 8% for 5s, stacking up to 3 times.",
      "descriptionEs": "Golpear con una Skill o esquivar un ataque Red Flash otorga 1 o 3 cargas de All In respectivamente. Cada carga aumenta el Daño Break en 8% durante 5 s (máx. 3 acumulaciones).",
      "descriptionEn": "Hitting an enemy with a Skill or successfully dodging an enemy's Red Flash Attack grants 1 or 3 stacks of All In respectively. Each stack of All In increases the character's Break DMG by 8% for 5s, stacking up to 3 times."
    },
    {
      "name": "Hippocratic Oath",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/5_icon.webp",
      "description": "When the holder restores HP, all team members' ATK increases by 7% for 50s. After the holder unleashes an Ultimate, all team members' Ultimate Charge Efficiency increases by 7% for 50s.",
      "descriptionEs": "Cuando el portador restaura HP, el ATK del equipo aumenta 7% durante 50 s. Tras lanzar una Ultimate, la Eficiencia de Carga de Ultimate del equipo aumenta 7% durante 50 s.",
      "descriptionEn": "When the holder restores HP, all team members' ATK increases by 7% for 50s. After the holder unleashes an Ultimate, all team members' Ultimate Charge Efficiency increases by 7% for 50s."
    },
    {
      "name": "Illusion of Life",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/7_icon.webp",
      "description": "Dealing DMG increases the character's Resonance CRIT Multiplier by 13.5% for 16s, stacking up to 3 times.",
      "descriptionEs": "Infligir daño aumenta el Multiplicador CRIT de Resonancia del personaje en 13.5% durante 16 s (máx. 3 acumulaciones).",
      "descriptionEn": "Dealing DMG increases the character's Resonance CRIT Multiplier by 13.5% for 16s, stacking up to 3 times."
    },
    {
      "name": "Queen's Divine Right",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/1_icon.webp",
      "description": "Unleashing a Tactical Assault increases the character's Skill DMG by 15%. If the character's CRIT Rate is above 50%, also increases the character's DMG by 12% for 16s.",
      "descriptionEs": "Lanzar un Tactical Assault aumenta el Daño de Skill en 15%. Si la Prob. CRIT del personaje supera el 50%, también aumenta su Daño en 12% durante 16 s.",
      "descriptionEn": "Unleashing a Tactical Assault increases the character's Skill DMG by 15%. If the character's CRIT Rate is above 50%, also increases the character's DMG by 12% for 16s."
    },
    {
      "name": "Retainer's Code",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/3_icon.webp",
      "description": "Unleashing a Tactical Assault grants Elegance to the entire team, increasing Ultimate Charge Efficiency by 10.5% for 50s. If the holder gains a Shield while Elegance is active, all team members gain 7% ATK for 50s.",
      "descriptionEs": "Lanzar un Tactical Assault otorga Elegance al equipo (+10.5% de Eficiencia de Carga de Ultimate durante 50 s). Si el portador recibe un Escudo con Elegance activo, el equipo gana +7% de ATK durante 50 s.",
      "descriptionEn": "Unleashing a Tactical Assault grants Elegance to the entire team, increasing Ultimate Charge Efficiency by 10.5% for 50s. If the holder gains a Shield while Elegance is active, all team members gain 7% ATK for 50s."
    },
    {
      "name": "Séance Whispers",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/12_icon.webp",
      "description": "If the holder's Ultimate Charge Efficiency is at least 125%, using a Tactical Assault increases all team characters' Resonance CRIT Multiplier by 20.2% for 50s.",
      "descriptionEs": "Si la Eficiencia de Carga de Ultimate del portador es de al menos 125%, usar un Tactical Assault aumenta el Multiplicador CRIT de Resonancia de todo el equipo en 20.2% durante 50 s.",
      "descriptionEn": "If the holder's Ultimate Charge Efficiency is at least 125%, using a Tactical Assault increases all team characters' Resonance CRIT Multiplier by 20.2% for 50s."
    },
    {
      "name": "The Hunter and the Hunted",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/11_icon.webp",
      "description": "When the holder's Ultimate Charge Efficiency is at least 150%, their ATK is further increased by 12%.",
      "descriptionEs": "Cuando la Eficiencia de Carga de Ultimate del portador es de al menos 150%, su ATK aumenta un 12% adicional.",
      "descriptionEn": "When the holder's Ultimate Charge Efficiency is at least 150%, their ATK is further increased by 12%."
    },
    {
      "name": "The Pre-Argent Light",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/4_icon.webp",
      "description": "If the holder's Ultimate Charge Efficiency is at least 125%, using a Tactical Assault increases all team characters' CRIT DMG by 20.2% for 50s.",
      "descriptionEs": "Si la Eficiencia de Carga de Ultimate del portador es de al menos 125%, usar un Tactical Assault aumenta el Daño CRIT de todo el equipo en 20.2% durante 50 s.",
      "descriptionEn": "If the holder's Ultimate Charge Efficiency is at least 125%, using a Tactical Assault increases all team characters' CRIT DMG by 20.2% for 50s."
    },
    {
      "name": "To Serve and Protect",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/implements/2_icon.webp",
      "description": "Increases the holder's Resonance CRIT Multiplier by 28.8%. When the holder's Resonance CRIT Rate is at least 50%, they also gain Thunderous Fury, further increasing their Resonance CRIT Multiplier by 28.8%.",
      "descriptionEs": "Aumenta el Multiplicador CRIT de Resonancia del portador en 28.8%. Si su Prob. CRIT de Resonancia es al menos 50%, gana Thunderous Fury, aumentando su Multiplicador CRIT de Resonancia en 28.8% adicional.",
      "descriptionEn": "Increases the holder's Resonance CRIT Multiplier by 28.8%. When the holder's Resonance CRIT Rate is at least 50%, they also gain Thunderous Fury, further increasing their Resonance CRIT Multiplier by 28.8%."
    }
  ],
  "epiphanies": [
    {
      "name": "Bloodline Feud",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72705135_icon.webp",
      "description": "Increases the holder's Break Exploit by 200. When their Break Exploit exceeds 300, each 1 points of Break Exploit over this threshold grant 0.24% Resonance CRIT Multiplier, up to a maximum of 19.2%.",
      "descriptionEs": "Aumenta el Break Exploit en 200. Al superar 300, cada punto extra otorga 0.24% de Multiplicador CRIT de Resonancia (máx. 19.2%).",
      "descriptionEn": "Increases the holder's Break Exploit by 200. When their Break Exploit exceeds 300, each 1 points of Break Exploit over this threshold grant 0.24% Resonance CRIT Multiplier, up to a maximum of 19.2%."
    },
    {
      "name": "Cinderella",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ignis DMG Bonus",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805175_icon.webp",
      "description": "When Ultimate DMG hits an enemy, it inflicts Miracle Fade on the target for 15s. Critical hits against enemies affected by Miracle Fade increase Ignis DMG by 24%.",
      "descriptionEs": "Cuando el daño de Ultimate golpea, aplica Miracle Fade por 15 s. Los golpes críticos contra enemigos con Miracle Fade aumentan el Daño Ignis en 24%.",
      "descriptionEn": "When Ultimate DMG hits an enemy, it inflicts Miracle Fade on the target for 15s. Critical hits against enemies affected by Miracle Fade increase Ignis DMG by 24%."
    },
    {
      "name": "Death of a Clerk",
      "rarity": 5,
      "mainStat": "HP %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805205_icon.webp",
      "description": "After the holder deals Fulmen DMG with their Ultimate, the ATK of all characters on the team increases by 12% for 50s.",
      "descriptionEs": "Tras infligir daño Fulmen con su Ultimate, el ATK de todo el equipo aumenta un 12% durante 50 s.",
      "descriptionEn": "After the holder deals Fulmen DMG with their Ultimate, the ATK of all characters on the team increases by 12% for 50s."
    },
    {
      "name": "Diamond Necklace",
      "rarity": 5,
      "mainStat": "DEF %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72205045_icon.webp",
      "description": "After using a Tactical Assault, increases the entire team's Ultimate Charge Efficiency by 10% for 50s. When the holder grants a shield to a teammate while on the battlefield, increases the ATK of all characters on the team by 10% for 50s.",
      "descriptionEs": "Tras usar un Tactical Assault, aumenta la Eficiencia de Carga de Ultimate de todo el equipo en 10% durante 50 s. Al otorgar un escudo estando en campo, aumenta el ATK del equipo en 10% durante 50 s.",
      "descriptionEn": "After using a Tactical Assault, increases the entire team's Ultimate Charge Efficiency by 10% for 50s. When the holder grants a shield to a teammate while on the battlefield, increases the ATK of all characters on the team by 10% for 50s."
    },
    {
      "name": "Farewell, Chivalrous Age",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805225_icon.webp",
      "description": "When the holder provides a Shield, increases all team members' ATK by 10% for 50s. Characters who receive the Shield also gain the Kite Shield effect. When a character with Kite Shield unleashes an Ultimate, the effect is consumed, restoring 5 Ultimate Energy.",
      "descriptionEs": "Al otorgar un Escudo, aumenta el ATK del equipo en 10% durante 50 s y aplica Kite Shield. Cuando un aliado con Kite Shield lanza su Ultimate, consume el efecto y recupera 5 de Energía Ultimate.",
      "descriptionEn": "When the holder provides a Shield, increases all team members' ATK by 10% for 50s. Characters who receive the Shield also gain the Kite Shield effect. When a character with Kite Shield unleashes an Ultimate, the effect is consumed, restoring 5 Ultimate Energy."
    },
    {
      "name": "Flattery and Honesty",
      "rarity": 5,
      "mainStat": "Break DMG",
      "subStat": "Ignis DMG Bonus",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805265_icon.webp",
      "description": "After consuming Stamina, the holder gains 24% Ignis DMG for 16s.",
      "descriptionEs": "Tras consumir Estamina, el portador gana +24% de Daño Ignis durante 16 s.",
      "descriptionEn": "After consuming Stamina, the holder gains 24% Ignis DMG for 16s."
    },
    {
      "name": "Killing That Which You Love",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805235_icon.webp",
      "description": "Grants 1 stacks of Veil Dance whenever the holder unleashes a Basic Attack or skill. Each stack increases their Glacies DMG dealt by 3% for 16s, stacking up to 5 times. Each time Veil Dance reaches 5 stacks, the holder gains Pomegranate Kiss, increasing their DMG dealt by 8% for 16s.",
      "descriptionEs": "Otorga 1 carga de Veil Dance al usar Ataque Básico o Skill (+3% Daño Glacies c/u por 16 s, máx. 5). Al llegar a 5 cargas, gana Pomegranate Kiss (+8% de Daño por 16 s).",
      "descriptionEn": "Grants 1 stacks of Veil Dance whenever the holder unleashes a Basic Attack or skill. Each stack increases their Glacies DMG dealt by 3% for 16s, stacking up to 5 times. Each time Veil Dance reaches 5 stacks, the holder gains Pomegranate Kiss, increasing their DMG dealt by 8% for 16s."
    },
    {
      "name": "Resurrected Monstrosity",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805295_icon.webp",
      "description": "Increases the holder's Break Exploit by 200. When their Break Exploit exceeds 180, each point of Break Exploit over this threshold grants 0.12% CRIT Rate, up to a maximum of 9.6%.",
      "descriptionEs": "Aumenta el Break Exploit en 200. Al superar 180, cada punto extra otorga 0.12% de Prob. CRIT (máx. 9.6%).",
      "descriptionEn": "Increases the holder's Break Exploit by 200. When their Break Exploit exceeds 180, each point of Break Exploit over this threshold grants 0.12% CRIT Rate, up to a maximum of 9.6%."
    },
    {
      "name": "Return From the Underworld",
      "rarity": 5,
      "mainStat": "HP %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805285_icon.webp",
      "description": "When the holder unleashes their Tactical Assault, increases all team characters' Ultimate Charge Efficiency by 15% for 50s. When the holder provides healing, they also grant the recipient 1 stacks of Heartfelt Elegy. Each stack increases the recipient's ATK by 2% for 50s, stacking up to 5 times.",
      "descriptionEs": "Al lanzar un Tactical Assault, aumenta la Eficiencia de Carga de Ultimate del equipo en 15% durante 50 s. Al curar, otorga 1 carga de Heartfelt Elegy (+2% de ATK al receptor por 50 s, máx. 5 cargas).",
      "descriptionEn": "When the holder unleashes their Tactical Assault, increases all team characters' Ultimate Charge Efficiency by 15% for 50s. When the holder provides healing, they also grant the recipient 1 stacks of Heartfelt Elegy. Each stack increases the recipient's ATK by 2% for 50s, stacking up to 5 times."
    },
    {
      "name": "Song of the Paladin",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Alba DMG Bonus",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805245_icon.webp",
      "description": "When a Charged Attack hits a target, it applies Anticipated Weakness for 20s. Each time a Skill hits a target with Anticipated Weakness, Alba DMG increases by 3% for 10s, stacking up to 8 times.",
      "descriptionEs": "Al golpear con un Ataque Cargado, aplica Anticipated Weakness por 20 s. Cada golpe de Skill contra ese objetivo aumenta el Daño Alba en 3% durante 10 s (máx. 8 acumulaciones).",
      "descriptionEn": "When a Charged Attack hits a target, it applies Anticipated Weakness for 20s. Each time a Skill hits a target with Anticipated Weakness, Alba DMG increases by 3% for 10s, stacking up to 8 times."
    },
    {
      "name": "Sorrows of Youth",
      "rarity": 5,
      "mainStat": "Ultimate Charge Efficiency",
      "subStat": "ATK %",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72205035_icon.webp",
      "description": "With every 100 ATK gained, the holder increases the Gravitas DMG of all Gravitas characters on the team by 1%, up to a maximum of 12%.",
      "descriptionEs": "Por cada 100 de ATK obtenidos, aumenta el Daño Gravitas de todos los aliados Gravitas en 1% (máx. 12%).",
      "descriptionEn": "With every 100 ATK gained, the holder increases the Gravitas DMG of all Gravitas characters on the team by 1%, up to a maximum of 12%."
    },
    {
      "name": "The Barber of Meadow",
      "rarity": 5,
      "mainStat": "HP %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805305_icon.webp",
      "description": "When the holder deals Glacies DMG while off-field, all characters on the team gain a stack of Aria. Each stack of Aria increases ATK by 4% for 50s, stacking up to 3 times.",
      "descriptionEs": "Cuando el portador inflige daño Glacies fuera del campo, todo el equipo gana 1 carga de Aria (+4% de ATK c/u por 50 s, máx. 3 acumulaciones).",
      "descriptionEn": "When the holder deals Glacies DMG while off-field, all characters on the team gain a stack of Aria. Each stack of Aria increases ATK by 4% for 50s, stacking up to 3 times."
    },
    {
      "name": "The Castaway's Tale",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Radiatio DMG Bonus",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72705165_icon.webp",
      "description": "When a Tactical Assault hits a target, it applies Fatal Shadow for 20s. Each time a Charged Attack hits a target with Fatal Shadow, Radiatio DMG increases by 4% for 5s, stacking up to 6 times.",
      "descriptionEs": "Al golpear con un Tactical Assault, aplica Fatal Shadow por 20 s. Cada golpe de Ataque Cargado contra ese objetivo aumenta el Daño Radiatio en 4% durante 5 s (máx. 6 acumulaciones).",
      "descriptionEn": "When a Tactical Assault hits a target, it applies Fatal Shadow for 20s. Each time a Charged Attack hits a target with Fatal Shadow, Radiatio DMG increases by 4% for 5s, stacking up to 6 times."
    },
    {
      "name": "The Count of the Cavern",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72205025_icon.webp",
      "description": "After using a Tactical Assault, gain 19.2% Resonance CRIT Rate for 16s.",
      "descriptionEs": "Tras usar un Tactical Assault, gana +19.2% de Prob. CRIT de Resonancia durante 16 s.",
      "descriptionEn": "After using a Tactical Assault, gain 19.2% Resonance CRIT Rate for 16s."
    },
    {
      "name": "The Cursed Hound",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Fulmen DMG Bonus",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72405065_icon.webp",
      "description": "Increases the holder's ATK by 12% and grants Thunderclap. Thunderclap increases their DMG as follows: for every 10 HP lost, DMG is increased by 0.012% up to a maximum of 12%; during Thunderous Fury, Thunderclap's DMG increase is calculated based on Max HP up to a maximum of 12%.",
      "descriptionEs": "Aumenta el ATK en 12% y otorga Thunderclap: aumenta el Daño en 0.012% por cada 10 de HP perdido (máx. 12%). Durante Thunderous Fury, calcula sobre el HP Máximo (máx. 12%).",
      "descriptionEn": "Increases the holder's ATK by 12% and grants Thunderclap. Thunderclap increases their DMG as follows: for every 10 HP lost, DMG is increased by 0.012% up to a maximum of 12%; during Thunderous Fury, Thunderclap's DMG increase is calculated based on Max HP up to a maximum of 12%."
    },
    {
      "name": "The Fall of the House of Rot",
      "rarity": 5,
      "mainStat": "HP %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72405055_icon.webp",
      "description": "Each time an Ultimate deals Ferrugo DMG, all characters on the team gain 2% ATK for 50s, stacking up to 6 times.",
      "descriptionEs": "Cada vez que una Ultimate inflige daño Ferrugo, todo el equipo gana +2% de ATK durante 50 s (máx. 6 acumulaciones).",
      "descriptionEn": "Each time an Ultimate deals Ferrugo DMG, all characters on the team gain 2% ATK for 50s, stacking up to 6 times."
    },
    {
      "name": "The Hero's Shoulder",
      "rarity": 5,
      "mainStat": "HP %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72605115_icon.webp",
      "description": "When the holder's Ultimate Charge Efficiency is at least 140%, providing healing grants all characters in the team 19.2% Resonance CRIT Multiplier for 50s.",
      "descriptionEs": "Si la Eficiencia de Carga de Ultimate es de al menos 140%, curar otorga a todo el equipo +19.2% de Multiplicador CRIT de Resonancia durante 50 s.",
      "descriptionEn": "When the holder's Ultimate Charge Efficiency is at least 140%, providing healing grants all characters in the team 19.2% Resonance CRIT Multiplier for 50s."
    },
    {
      "name": "The Last Leaf",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Gravitas DMG Bonus",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72405085_icon.webp",
      "description": "When a character's Skill hits an enemy, it inflicts Pessimism on the target for 8s. CRIT DMG dealt to enemies affected by Pessimism is increased by 57.6%.",
      "descriptionEs": "Cuando una Skill golpea, aplica Pessimism por 8 s. El Daño CRIT infligido contra enemigos con Pessimism aumenta en 57.6%.",
      "descriptionEn": "When a character's Skill hits an enemy, it inflicts Pessimism on the target for 8s. CRIT DMG dealt to enemies affected by Pessimism is increased by 57.6%."
    },
    {
      "name": "The Metamorphosis",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72405075_icon.webp",
      "description": "Upon unleashing their Skill, Tactical Assault, or Ultimate, the holder gains 1 Testing Records stacks, lasting 10s and stacking up to 3 times. When the holder deals Alba DMG, all Testing Records stacks are consumed, with each stack increasing all team characters' ATK by 4% for 50s.",
      "descriptionEs": "Al usar Skill, Tactical Assault o Ultimate, gana 1 carga de Testing Records por 10 s (máx. 3). Al infligir daño Alba, consume las cargas y cada una aumenta el ATK del equipo en 4% durante 50 s.",
      "descriptionEn": "Upon unleashing their Skill, Tactical Assault, or Ultimate, the holder gains 1 Testing Records stacks, lasting 10s and stacking up to 3 times. When the holder deals Alba DMG, all Testing Records stacks are consumed, with each stack increasing all team characters' ATK by 4% for 50s."
    },
    {
      "name": "The Morgue Street Murder",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Gravitas DMG Bonus",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805195_icon.webp",
      "description": "The holder gains Black Cat upon unleashing their Tactical Assault, increasing their Gravitas DMG by 10% for 16s. With every 3 skills used, they gain 1 stacks of Crimson Mask, increasing their Skill DMG by 7% for 16s and stacking up to 2 times. When the holder unleashes their Ultimate, each stack of Black Cat and Crimson Mask increases their Ultimate DMG by 5%, up to a maximum of 15%, lasting 5s.",
      "descriptionEs": "Gana Black Cat al usar Tactical Assault (+10% Daño Gravitas por 16 s). Cada 3 Skills usadas, gana Crimson Mask (+7% Daño de Skill por 16 s, máx. 2). Al lanzar Ultimate, cada carga aumenta el Daño de Ultimate en 5% (máx. 15%) por 5 s.",
      "descriptionEn": "The holder gains Black Cat upon unleashing their Tactical Assault, increasing their Gravitas DMG by 10% for 16s. With every 3 skills used, they gain 1 stacks of Crimson Mask, increasing their Skill DMG by 7% for 16s and stacking up to 2 times. When the holder unleashes their Ultimate, each stack of Black Cat and Crimson Mask increases their Ultimate DMG by 5%, up to a maximum of 15%, lasting 5s."
    },
    {
      "name": "The Price of Safe Passage",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72705155_icon.webp",
      "description": "When the holder's Ultimate Charge Efficiency is at least 140%, providing healing effects grants all characters on the team 19.2% CRIT DMG for 50s.",
      "descriptionEs": "Si la Eficiencia de Carga de Ultimate es de al menos 140%, aplicar curación otorga a todo el equipo +19.2% de Daño CRIT durante 50 s.",
      "descriptionEn": "When the holder's Ultimate Charge Efficiency is at least 140%, providing healing effects grants all characters on the team 19.2% CRIT DMG for 50s."
    },
    {
      "name": "The Priest and the Bread Thief",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72605125_icon.webp",
      "description": "All characters on the team who share the holder's Reactor Attribute gain 19.2% CRIT DMG.",
      "descriptionEs": "Todos los aliados que compartan el Atributo Reactor del portador ganan +19.2% de Daño CRIT.",
      "descriptionEn": "All characters on the team who share the holder's Reactor Attribute gain 19.2% CRIT DMG."
    },
    {
      "name": "The Red Shoes",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805255_icon.webp",
      "description": "When the holder deals Ignis DMG to an enemy with their Ultimate, all characters on the team gain a stack of Sanguine Step. Each stack of Sanguine Step increases Ignis DMG by 4% for 50s, stacking up to 3 times.",
      "descriptionEs": "Cuando el portador inflige daño Ignis con su Ultimate, todo el equipo gana 1 carga de Sanguine Step (+4% de Daño Ignis por 50 s, máx. 3 acumulaciones).",
      "descriptionEn": "When the holder deals Ignis DMG to an enemy with their Ultimate, all characters on the team gain a stack of Sanguine Step. Each stack of Sanguine Step increases Ignis DMG by 4% for 50s, stacking up to 3 times."
    },
    {
      "name": "The Sword in Silvernia",
      "rarity": 5,
      "mainStat": "Ultimate Charge Efficiency",
      "subStat": "DEF %",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72605095_icon.webp",
      "description": "When the holder deals Alba DMG to an enemy with an Ultimate, all characters in the team deal 12% more Alba DMG for 50s.",
      "descriptionEs": "Cuando el portador inflige daño Alba con una Ultimate, todo el equipo inflige +12% de Daño Alba durante 50 s.",
      "descriptionEn": "When the holder deals Alba DMG to an enemy with an Ultimate, all characters in the team deal 12% more Alba DMG for 50s."
    },
    {
      "name": "The Tragedy of Man",
      "rarity": 5,
      "mainStat": "Ultimate Charge Efficiency",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805275_icon.webp",
      "description": "All characters in the team who share the holder's Reactor Attribute gain 19.2% Resonance CRIT Multiplier.",
      "descriptionEs": "Todos los aliados que compartan el Atributo Reactor del portador ganan +19.2% de Multiplicador CRIT de Resonancia.",
      "descriptionEn": "All characters in the team who share the holder's Reactor Attribute gain 19.2% Resonance CRIT Multiplier."
    },
    {
      "name": "Thunderous Strike",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Fulmen DMG Bonus",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805215_icon.webp",
      "description": "Basic Attack hits grant 1 stacks of Chivalrous Dream. Upon accumulating 5 stacks, trigger Fearless Blade, increasing Fulmen DMG by 24% for 8s. A successful dodge or parry immediately grants 5 stacks of Chivalrous Dream.",
      "descriptionEs": "Los Ataques Básicos otorgan 1 carga de Chivalrous Dream; con 5 cargas activa Fearless Blade (+24% Daño Fulmen por 8 s). Esquivar o hacer parry otorga 5 cargas al instante.",
      "descriptionEn": "Basic Attack hits grant 1 stacks of Chivalrous Dream. Upon accumulating 5 stacks, trigger Fearless Blade, increasing Fulmen DMG by 24% for 8s. A successful dodge or parry immediately grants 5 stacks of Chivalrous Dream."
    },
    {
      "name": "Until Death Do Us Part",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ignis DMG Bonus",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72805185_icon.webp",
      "description": "Each time the holder unleashes a skill, their Ignis DMG increases by 8% for 16s, stacking up to 3 times.",
      "descriptionEs": "Cada vez que el portador lanza una Skill, su Daño Ignis aumenta un 8% durante 16 s (máx. 3 acumulaciones).",
      "descriptionEn": "Each time the holder unleashes a skill, their Ignis DMG increases by 8% for 16s, stacking up to 3 times."
    },
    {
      "name": "Villainous Crown",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72705145_icon.webp",
      "description": "For each Radiatio character on the team, all Radiatio characters on the team gain 3% increased Radiatio DMG.",
      "descriptionEs": "Por cada personaje Radiatio en el equipo, todos los personajes Radiatio ganan +3% de Daño Radiatio.",
      "descriptionEn": "For each Radiatio character on the team, all Radiatio characters on the team gain 3% increased Radiatio DMG."
    },
    {
      "name": "White Beast of the Deep",
      "rarity": 5,
      "mainStat": "ATK %",
      "subStat": "Ultimate Charge Efficiency",
      "icon": "https://cdn.prydwen.gg/images/silver-palace/epiphanies/72605105_icon.webp",
      "description": "Upon unleashing an Ultimate, increases the character's ATK by 1% for every 1% CRIT Rate, up to 16%, lasting 16s.",
      "descriptionEs": "Al lanzar una Ultimate, aumenta el ATK del personaje en 1% por cada 1% de Prob. CRIT (máx. 16%) durante 16 s.",
      "descriptionEn": "Upon unleashing an Ultimate, increases the character's ATK by 1% for every 1% CRIT Rate, up to 16%, lasting 16s."
    }
  ],
  "catalysts": [
    {
      "name": "Asphaltnium",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501001_icon.webp",
      "description": "When the Tactical Assault hits a target, it inflicts Trauma. Trauma: Increases DMG taken by 3% for 20s.",
      "descriptionEs": "Al golpear con Tactical Assault, aplica Trauma: aumenta el daño recibido en 3% durante 20 s.",
      "descriptionEn": "When the Tactical Assault hits a target, it inflicts Trauma. Trauma: Increases DMG taken by 3% for 20s."
    },
    {
      "name": "Aurum Sand",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501033_icon.webp",
      "description": "Triggers after using a Tactical Assault. For the rest of the battle, whenever a character on the team triggers Lightning Strike, all characters on the team gain a 3% DMG Bonus for 50s.",
      "descriptionEs": "Se activa tras usar un Tactical Assault. Durante el resto del combate, cuando un aliado activa Lightning Strike, todo el equipo gana +3% de Bono de Daño durante 50 s.",
      "descriptionEn": "Triggers after using a Tactical Assault. For the rest of the battle, whenever a character on the team triggers Lightning Strike, all characters on the team gain a 3% DMG Bonus for 50s."
    },
    {
      "name": "Blaze Salts",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501034_icon.webp",
      "description": "After using a Tactical Assault, the holder gains Scorch for 20s. While Scorch is active, a successful parry or dodge grants 1 stacks of Anticipation. The first time the holder accumulates 8 stacks of Anticipation, 8 stacks of Anticipation are consumed to trigger Flame Burst, granting a 12% Ignis DMG Bonus for 10s.",
      "descriptionEs": "Tras usar un Tactical Assault, gana Scorch por 20 s. Con Scorch activo, un parry o esquiva otorga 1 carga de Anticipation; al llegar a 8 cargas se consumen para activar Flame Burst (+12% Bono de Daño Ignis por 10 s).",
      "descriptionEn": "After using a Tactical Assault, the holder gains Scorch for 20s. While Scorch is active, a successful parry or dodge grants 1 stacks of Anticipation. The first time the holder accumulates 8 stacks of Anticipation, 8 stacks of Anticipation are consumed to trigger Flame Burst, granting a 12% Ignis DMG Bonus for 10s."
    },
    {
      "name": "Concentrated Nitric Acid",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501023_icon.webp",
      "description": "Gain Nitric Acid for 20s after using a Tactical Assault. During this time, it changes to Volatilisation if your current HP falls below 80%. Nitric Acid: Increases your Resonance CRIT by 7.2%. Volatilisation: Reduces your DEF by 15%.",
      "descriptionEs": "Otorga Nitric Acid por 20 s tras usar Tactical Assault (+7.2% CRIT de Resonancia). Cambia a Volatilisation (-15% DEF) si tu HP actual cae bajo el 80%.",
      "descriptionEn": "Gain Nitric Acid for 20s after using a Tactical Assault. During this time, it changes to Volatilisation if your current HP falls below 80%. Nitric Acid: Increases your Resonance CRIT by 7.2%. Volatilisation: Reduces your DEF by 15%."
    },
    {
      "name": "Fluorescent Uranium",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501038_icon.webp",
      "description": "When equipped alongside Trauma, increases Trauma's duration to 50s.",
      "descriptionEs": "Al equiparse junto con Trauma, extiende la duración de Trauma a 50 s.",
      "descriptionEn": "When equipped alongside Trauma, increases Trauma's duration to 50s."
    },
    {
      "name": "Galena",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501002_icon.webp",
      "description": "For 20s after using a Tactical Assault, gain 1 stacks of Anticipation on a Perfect Dodge. The first time you accumulate 6 stacks of Anticipation during this period, increase all team characters' Resonance CRIT Multiplier by 14.4% for 50s.",
      "descriptionEs": "Durante 20 s tras usar Tactical Assault, un Perfect Dodge otorga 1 carga de Anticipation. Al juntar 6 cargas por primera vez, todo el equipo gana +14.4% de Multiplicador CRIT de Resonancia por 50 s.",
      "descriptionEn": "For 20s after using a Tactical Assault, gain 1 stacks of Anticipation on a Perfect Dodge. The first time you accumulate 6 stacks of Anticipation during this period, increase all team characters' Resonance CRIT Multiplier by 14.4% for 50s."
    },
    {
      "name": "Galmei",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501035_icon.webp",
      "description": "When equipped alongside Scorch, doubles the rate at which Anticipation is gained. Triggering Flame Burst resets Scorch's duration.",
      "descriptionEs": "Al equiparse junto con Scorch, duplica la velocidad a la que se gana Anticipation. Activar Flame Burst reinicia la duración de Scorch.",
      "descriptionEn": "When equipped alongside Scorch, doubles the rate at which Anticipation is gained. Triggering Flame Burst resets Scorch's duration."
    },
    {
      "name": "Golden Topaz",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501028_icon.webp",
      "description": "After using a Tactical Assault, the holder gains Jupiter for 12s. While Jupiter is active, the holder gains a stack of Stardust every second. Jupiter expires when the holder is attacked or Stardust reaches 12 stacks, triggering Comet Impact and consuming all Stardust to grant a Gravitas DMG Bonus equal to the number of Stardust stacks consumed × 1% for 10s.",
      "descriptionEs": "Tras usar Tactical Assault, gana Jupiter por 12 s y obtiene 1 carga de Stardust por segundo. Al ser golpeado o llegar a 12 cargas, detona Comet Impact y otorga 1% de Daño Gravitas por cada carga consumida durante 10 s.",
      "descriptionEn": "After using a Tactical Assault, the holder gains Jupiter for 12s. While Jupiter is active, the holder gains a stack of Stardust every second. Jupiter expires when the holder is attacked or Stardust reaches 12 stacks, triggering Comet Impact and consuming all Stardust to grant a Gravitas DMG Bonus equal to the number of Stardust stacks consumed × 1% for 10s."
    },
    {
      "name": "Green Vitriol",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501026_icon.webp",
      "description": "When gaining Bleed, converts it to Blood Sacrifice. Blood Sacrifice: All characters on the team lose 2% HP per second. Whenever the holder gains Devotion, they gain 1 additional stacks.",
      "descriptionEs": "Al obtener Bleed, lo convierte en Blood Sacrifice (todo el equipo pierde 2% HP/s). Cada vez que el portador gana Devotion, obtiene 1 carga adicional.",
      "descriptionEn": "When gaining Bleed, converts it to Blood Sacrifice. Blood Sacrifice: All characters on the team lose 2% HP per second. Whenever the holder gains Devotion, they gain 1 additional stacks."
    },
    {
      "name": "Heavy Black Lead",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501022_icon.webp",
      "description": "For 20s after using a Tactical Assault, gain 1 stacks of Anticipation on a successful parry. The first time you accumulate 6 stacks of Anticipation during this period, increase all team characters' CRIT DMG by 14.4% for 50s.",
      "descriptionEs": "Durante 20 s tras usar Tactical Assault, un parry exitoso otorga 1 carga de Anticipation. Al juntar 6 cargas por primera vez, todo el equipo gana +14.4% de Daño CRIT por 50 s.",
      "descriptionEn": "For 20s after using a Tactical Assault, gain 1 stacks of Anticipation on a successful parry. The first time you accumulate 6 stacks of Anticipation during this period, increase all team characters' CRIT DMG by 14.4% for 50s."
    },
    {
      "name": "Hexogen",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501010_icon.webp",
      "description": "Gain Detonator for 20s after using a Tactical Assault. During this time, it changes to Misfire if your current HP falls below 80%. Detonator: Increases your CRIT Rate by 7.2%. Misfire: Reduces your DEF by 15%.",
      "descriptionEs": "Otorga Detonator por 20 s tras usar Tactical Assault (+7.2% Prob. CRIT). Cambia a Misfire (-15% DEF) si tu HP actual cae bajo el 80%.",
      "descriptionEn": "Gain Detonator for 20s after using a Tactical Assault. During this time, it changes to Misfire if your current HP falls below 80%. Detonator: Increases your CRIT Rate by 7.2%. Misfire: Reduces your DEF by 15%."
    },
    {
      "name": "Limestone",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501020_icon.webp",
      "description": "Gain Compression for 20s after using a Tactical Assault. After using the E Skill 8 times in total, Compression transforms into Internal Combustion. Compression: Reduces ATK by 10% and increases Skill DMG by 17.2%. Internal Combustion: Reduces ATK by 10% and increases Ultimate DMG by 17.2%.",
      "descriptionEs": "Gana Compression por 20 s tras usar Tactical Assault (-10% ATK, +17.2% Daño de Skill). Tras usar la Skill E 8 veces en total, se transforma en Internal Combustion (-10% ATK, +17.2% Daño de Ultimate).",
      "descriptionEn": "Gain Compression for 20s after using a Tactical Assault. After using the E Skill 8 times in total, Compression transforms into Internal Combustion. Compression: Reduces ATK by 10% and increases Skill DMG by 17.2%. Internal Combustion: Reduces ATK by 10% and increases Ultimate DMG by 17.2%."
    },
    {
      "name": "Lotus Agate",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501027_icon.webp",
      "description": "Triggers after using a Tactical Assault, granting Baptism to all characters on the team for 50s. Baptism: Converts HP loss from Bleed/Blood Sacrifice into HP restoration. Grants 1 additional stacks whenever Baptism is applied.",
      "descriptionEs": "Tras usar Tactical Assault, otorga Baptism a todo el equipo por 50 s: convierte la pérdida de HP de Bleed/Blood Sacrifice en curación y otorga 1 carga adicional al aplicarse.",
      "descriptionEn": "Triggers after using a Tactical Assault, granting Baptism to all characters on the team for 50s. Baptism: Converts HP loss from Bleed/Blood Sacrifice into HP restoration. Grants 1 additional stacks whenever Baptism is applied."
    },
    {
      "name": "Nightshine Pearl",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501019_icon.webp",
      "description": "For 20s after using a Tactical Assault, immediately gain a stack each of Polymorphic State, Composite State, and Mimetic State. When all stacks of Polymorphic State, Composite State, and Mimetic State have been consumed, regain a stack of each. Polymorphic State: Consumed when unleashing a skill, increasing the Resonance CRIT Multiplier of that skill's DMG by 7.2%. Composite State: Consumed when unleashing a Basic Attack, increasing the Resonance CRIT Multiplier of that Basic Attack's DMG by 7.2%. Mimetic State: Consumed when unleashing a Charged Basic Attack, increasing the Resonance CRIT Multiplier of that Charged Basic Attack's DMG by 7.2%.",
      "descriptionEs": "Durante 20 s tras usar Tactical Assault, gana 1 carga de Polymorphic, Composite y Mimetic State (se recargan al consumir las tres): aumentan en 7.2% el Multiplicador CRIT de Resonancia de Skill, Ataque Básico y Básico Cargado respectivamente.",
      "descriptionEn": "For 20s after using a Tactical Assault, immediately gain a stack each of Polymorphic State, Composite State, and Mimetic State. When all stacks of Polymorphic State, Composite State, and Mimetic State have been consumed, regain a stack of each. Polymorphic State: Consumed when unleashing a skill, increasing the Resonance CRIT Multiplier of that skill's DMG by 7.2%. Composite State: Consumed when unleashing a Basic Attack, increasing the Resonance CRIT Multiplier of that Basic Attack's DMG by 7.2%. Mimetic State: Consumed when unleashing a Charged Basic Attack, increasing the Resonance CRIT Multiplier of that Charged Basic Attack's DMG by 7.2%."
    },
    {
      "name": "Refined Tourmaline",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501032_icon.webp",
      "description": "When equipped alongside Thundercall, halves the number of Conductivity stacks required to trigger Lightning Strike. Triggering Lightning Strike resets Thundercall's duration.",
      "descriptionEs": "Al equiparse junto con Thundercall, reduce a la mitad las cargas de Conductivity necesarias para activar Lightning Strike y reinicia la duración de Thundercall.",
      "descriptionEn": "When equipped alongside Thundercall, halves the number of Conductivity stacks required to trigger Lightning Strike. Triggering Lightning Strike resets Thundercall's duration."
    },
    {
      "name": "Rhodonite",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501036_icon.webp",
      "description": "Triggers after using a Tactical Assault. For the rest of the battle, whenever a character on the team triggers Flame Burst, all characters on the team gain a 3% DMG Bonus for 50s.",
      "descriptionEs": "Tras usar Tactical Assault, durante el resto del combate, cuando un aliado activa Flame Burst, todo el equipo gana +3% de Bono de Daño durante 50 s.",
      "descriptionEn": "Triggers after using a Tactical Assault. For the rest of the battle, whenever a character on the team triggers Flame Burst, all characters on the team gain a 3% DMG Bonus for 50s."
    },
    {
      "name": "Starbrite",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501030_icon.webp",
      "description": "Triggers after using a Tactical Assault. For the rest of the battle, whenever a character on the team triggers Comet Impact while having 12 stacks of Stardust, all characters on the team gains a 3% DMG Bonus for 50s.",
      "descriptionEs": "Tras usar Tactical Assault, durante el resto del combate, cuando un aliado activa Comet Impact con 12 cargas de Stardust, todo el equipo gana +3% de Bono de Daño durante 50 s.",
      "descriptionEn": "Triggers after using a Tactical Assault. For the rest of the battle, whenever a character on the team triggers Comet Impact while having 12 stacks of Stardust, all characters on the team gains a 3% DMG Bonus for 50s."
    },
    {
      "name": "Tiger's Eye",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501018_icon.webp",
      "description": "For 20s after using a Tactical Assault, gain 1 stacks of Predation whenever a skill hits, up to 20 stacks. Each stack of Predation increases Charged Attack CRIT DMG by 0.72%.",
      "descriptionEs": "Durante 20 s tras usar Tactical Assault, cada impacto de Skill otorga 1 carga de Predation (máx. 20; +0.72% Daño CRIT de Ataque Cargado por carga).",
      "descriptionEn": "For 20s after using a Tactical Assault, gain 1 stacks of Predation whenever a skill hits, up to 20 stacks. Each stack of Predation increases Charged Attack CRIT DMG by 0.72%."
    },
    {
      "name": "Titanite",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501029_icon.webp",
      "description": "When equipped alongside Jupiter, gain an additional 1 stacks of Stardust per second. If you have 12 stacks of Stardust when this effect triggers, regain 1 stacks of Jupiter afterwards.",
      "descriptionEs": "Al equiparse junto con Jupiter, gana 1 carga adicional de Stardust por segundo. Si ya tiene 12 cargas al activarse, recupera 1 carga de Jupiter.",
      "descriptionEn": "When equipped alongside Jupiter, gain an additional 1 stacks of Stardust per second. If you have 12 stacks of Stardust when this effect triggers, regain 1 stacks of Jupiter afterwards."
    },
    {
      "name": "Tourmaline",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501031_icon.webp",
      "description": "After using a Tactical Assault, the holder gains Thundercall for 20s. While Thundercall is active, Basic Attacks grant 1 stacks of Conductivity on hit, with a cooldown of 1s. When Conductivity reaches 16 stacks, all Conductivity is consumed to trigger Lightning Strike, granting a 12% Fulmen DMG Bonus for 10s.",
      "descriptionEs": "Tras usar Tactical Assault, gana Thundercall por 20 s: los Ataques Básicos otorgan 1 carga de Conductivity al golpear (CD 1 s). Con 16 cargas detona Lightning Strike (+12% Daño Fulmen por 10 s).",
      "descriptionEn": "After using a Tactical Assault, the holder gains Thundercall for 20s. While Thundercall is active, Basic Attacks grant 1 stacks of Conductivity on hit, with a cooldown of 1s. When Conductivity reaches 16 stacks, all Conductivity is consumed to trigger Lightning Strike, granting a 12% Fulmen DMG Bonus for 10s."
    },
    {
      "name": "Wolframite",
      "rarity": 5,
      "icon": "https://cdn.prydwen.gg/images/silver-palace/catalysts/21501005_icon.webp",
      "description": "Gain Bleed for 10s after using a Tactical Assault. Bleed: Lose 1% HP and gain 1 stacks of Devotion every second. Upon leaving the battlefield, each stack of Devotion grants all characters on the team a 0.3% ATK Bonus for 50s.",
      "descriptionEs": "Gana Bleed por 10 s tras usar Tactical Assault (pierde 1% HP y gana 1 carga de Devotion por segundo). Al salir del campo, cada carga otorga +0.3% de ATK a todo el equipo durante 50 s.",
      "descriptionEn": "Gain Bleed for 10s after using a Tactical Assault. Bleed: Lose 1% HP and gain 1 stacks of Devotion every second. Upon leaving the battlefield, each stack of Devotion grants all characters on the team a 0.3% ATK Bonus for 50s."
    }
  ],
  "categoryIcons": {
    "characters": "https://cdn.prydwen.gg/images/silver-palace/categories/category_char.webp",
    "implements": "https://cdn.prydwen.gg/images/silver-palace/categories/category_implements.webp",
    "epiphanies": "https://cdn.prydwen.gg/images/silver-palace/categories/category_epiphanies.webp",
    "catalysts": "https://cdn.prydwen.gg/images/silver-palace/categories/category_catalysts.webp"
  }
};
  global.SP_ITEMS_DATA = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(typeof window !== "undefined" ? window : globalThis);
