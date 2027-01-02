/* =====================================================================
   PLANIFICADOR DE PERSONAJES (REPLICA DE SEELIE.ME) - DATOS 100% OFICIALES
   Depende de data_real_genshin.js (se carga antes que app.js).
   - Personajes, armas, talentos, costos y materiales: oficiales (gi.yatta.moe, es).
   - Niveles: 14 estados (1, 20, 20+asc, 40, 40+asc, ... 80+asc, 90).
   ===================================================================== */

const ELEMENT_BANNERS = {
  Anemo: "linear-gradient(135deg, #1b4d44 0%, #172a3a 65%, #243b4a 100%)",
  Cryo: "linear-gradient(135deg, #244b6b 0%, #1b283d 65%, #283a52 100%)",
  Dendro: "linear-gradient(135deg, #2d4f25 0%, #1a2c24 65%, #263d29 100%)",
  Electro: "linear-gradient(135deg, #432863 0%, #211d3a 65%, #342652 100%)",
  Geo: "linear-gradient(135deg, #5c451c 0%, #29231e 65%, #423522 100%)",
  Hydro: "linear-gradient(135deg, #1e426e 0%, #19263c 65%, #243957 100%)",
  Pyro: "linear-gradient(135deg, #632923 0%, #2b1d24 65%, #472524 100%)"
};

const WEAPON_TYPE_LABELS = {
  Sword: "Espada ligera",
  Claymore: "Mandoble",
  Polearm: "Lanza",
  Bow: "Arco",
  Catalyst: "Catalizador"
};

const WEAPON_TYPE_I18N = {
  es: { Sword: "Espada ligera", Claymore: "Mandoble", Polearm: "Lanza", Bow: "Arco", Catalyst: "Catalizador" },
  en: { Sword: "Sword", Claymore: "Claymore", Polearm: "Polearm", Bow: "Bow", Catalyst: "Catalyst" },
  pt: { Sword: "Espada", Claymore: "Espadão", Polearm: "Lança", Bow: "Arco", Catalyst: "Catalisador" },
  ja: { Sword: "片手剣", Claymore: "両手剣", Polearm: "長柄武器", Bow: "弓", Catalyst: "法器" },
  ko: { Sword: "한손검", Claymore: "양손검", Polearm: "장병기", Bow: "활", Catalyst: "법구" }
};

const TALENT_ROLE_I18N = {
  es: ["Ataque normal", "Habilidad elemental", "Habilidad definitiva"],
  en: ["Normal Attack", "Elemental Skill", "Elemental Burst"],
  pt: ["Ataque Normal", "Habilidade Elemental", "Supremo"],
  ja: ["通常攻撃", "元素スキル", "元素爆発"],
  ko: ["일반 공격", "원소전투 스킬", "원소폭발"]
};

const PLANNER_MODAL_I18N = {
  es: {
    filter: "FILTRAR",
    filterWeapons: "FILTRAR ARMAS",
    search: "Buscar...",
    searchWeapon: "Buscar arma...",
    noCharMatch: "Ningún personaje coincide con los filtros.",
    noWeapMatch: "Ninguna arma coincide con los filtros.",
    emptyPlanner: 'Aún no tienes personajes ni armas. Pulsa "+ Personaje" o "+ Arma" para elegir del catálogo oficial.',
    notesPlaceholder: "Notas (ej. DPS principal, build EM...)",
    weapNotesPlaceholder: "Notas (ej. Equipada en Furina, subir a R5...)",
    tabLevel: "NIVEL",
    tabTalents: "TALENTOS",
    tabWeapon: "ARMA",
    incLevel: "Incluir mejora de Nivel",
    curLabel: "Actual",
    tarLabel: "Objetivo",
    talHeader: "TALENTOS DEL PERSONAJE (ACTUAL » OBJETIVO)",
    presets: "Presets rápidos:",
    weapHeader: "ARMA EQUIPADA Y SUBIDA DE NIVEL",
    incWeapon: "Incluir mejora de Arma",
    curWeapLvl: "Nivel Actual del Arma",
    tarWeapLvl: "Nivel Objetivo del Arma",
    charLabel: "PERSONAJE",
    weapLabel: "ARMA",
    totalLabel: "TOTAL",
    soloWeapHeader: "MEJORA DE NIVEL Y ASCENSIÓN (1 A 90)",
    starHint: "Estrella tenue = Sin ascender • Estrella blanca brillante = Ascendido (✦)",
    crown: "Corona",
    lvPrefix: "Nv.",
    noWeaponEquipped: "Sin arma equipada · elige un icono",
    pickWeaponHint: "Elige un arma para ver sus materiales de subida.",
    weapSameLvl: "el nivel objetivo es igual al actual",
    noMatsNeeded: "No necesitas materiales.",
    weapUpMats: "materiales de subida",
    lvlMatsTitle: "Materiales de nivel y ascensión (lo que tienes / lo que necesitas). Puedes editar lo que tienes.",
    lvlDisabledMsg: "La mejora de nivel está desactivada.",
    lvlPickHigherMsg: "Elige un nivel objetivo superior al actual para ver los materiales de ascensión.",
    talMatsTitle: "Materiales de talentos (lo que tienes / lo que necesitas). Puedes editar lo que tienes.",
    talPickHigherMsg: "Sube el nivel objetivo de algún talento para ver sus materiales.",
    soloSameLvl: "El nivel objetivo es igual al actual",
    soloMatsTitle: "Materiales de ascensión y minerales",
    canEditOwned: "Puedes editar lo que tienes.",
    popCharCur: "Seleccionar nivel actual",
    popCharTar: "Seleccionar nivel objetivo",
    popWeapCur: "Seleccionar nivel actual del arma",
    popWeapTar: "Seleccionar nivel objetivo del arma",
    ascendedWord: "ascendido",
    unascendedWord: "sin ascender",
    lvlUpTitle: "Registrar subida en el juego",
    lvlUpSubtitle: "Elige hasta dónde subiste para descontar solo esos materiales.",
    lvlUpMatchAll: "Todo al objetivo",
    lvlUpReset: "Sin cambios",
    lvlUpCharLevel: "NIVEL DEL PERSONAJE",
    lvlUpWeapLevel: "NIVEL DEL ARMA",
    lvlUpTalents: "TALENTOS",
    lvlUpPreviewTitle: "MATERIALES A DESCONTAR",
    lvlUpSynthTitle: "Síntesis automática aplicada (3:1)",
    lvlUpPickHint: "Elige un nivel, talento o arma superior al actual para ver qué materiales se descontarán.",
    lvlUpNothingPending: "Todas las metas incluidas ya están completas.",
    lvlUpUnmetWarn: "Algunos materiales no estaban completos en tu inventario; quedarán en 0.",
    lvlUpSharedWarn: "Prioridad aplicada: se sintetizaron materiales que también usa otro plan activo.",
    lvlUpConfirm: "Confirmar y descontar",
    lvlUpCancel: "Cancelar",
    lvlUpDoneToast: "Subida registrada y materiales descontados del inventario.",
    lvlUpSynthToastLabel: "síntesis 3:1",
    lvlUpAlreadyDone: "Ya está en el nivel objetivo",
    lvlUpMaxBtn: "Al objetivo"
  },
  en: {
    filter: "FILTER",
    filterWeapons: "FILTER WEAPONS",
    search: "Search...",
    searchWeapon: "Search weapon...",
    noCharMatch: "No characters match the filters.",
    noWeapMatch: "No weapons match the filters.",
    emptyPlanner: 'You have no characters or weapons yet. Click "+ Character" or "+ Weapon" to choose from the official catalog.',
    notesPlaceholder: "Notes (e.g. Main DPS, EM build...)",
    weapNotesPlaceholder: "Notes (e.g. Equipped on Furina, refine to R5...)",
    tabLevel: "LEVEL",
    tabTalents: "TALENTS",
    tabWeapon: "WEAPON",
    incLevel: "Include Level upgrade",
    curLabel: "Current",
    tarLabel: "Target",
    talHeader: "CHARACTER TALENTS (CURRENT » TARGET)",
    presets: "Quick presets:",
    weapHeader: "EQUIPPED WEAPON & LEVEL UP",
    incWeapon: "Include Weapon upgrade",
    curWeapLvl: "Current Weapon Level",
    tarWeapLvl: "Target Weapon Level",
    charLabel: "CHARACTER",
    weapLabel: "WEAPON",
    totalLabel: "TOTAL",
    soloWeapHeader: "LEVEL & ASCENSION UPGRADE (1 TO 90)",
    starHint: "Dim star = Unascended • Bright white star = Ascended (✦)",
    crown: "Crown",
    lvPrefix: "Lv.",
    noWeaponEquipped: "No weapon equipped · pick an icon",
    pickWeaponHint: "Pick a weapon to see its upgrade materials.",
    weapSameLvl: "target level equals current level",
    noMatsNeeded: "No materials needed.",
    weapUpMats: "upgrade materials",
    lvlMatsTitle: "Level & ascension materials (owned / needed). Click to edit owned amounts.",
    lvlDisabledMsg: "Level upgrade is disabled.",
    lvlPickHigherMsg: "Choose a target level higher than current to see ascension materials.",
    talMatsTitle: "Talent materials (owned / needed). Click to edit owned amounts.",
    talPickHigherMsg: "Raise a talent's target level to see its required materials.",
    soloSameLvl: "Target level equals current level",
    soloMatsTitle: "Ascension materials & enhancement ores",
    canEditOwned: "Click to edit owned amounts.",
    popCharCur: "Select current level",
    popCharTar: "Select target level",
    popWeapCur: "Select current weapon level",
    popWeapTar: "Select target weapon level",
    ascendedWord: "ascended",
    unascendedWord: "unascended",
    lvlUpTitle: "Record in-game upgrade",
    lvlUpSubtitle: "Choose how far you leveled up to deduct only those materials.",
    lvlUpMatchAll: "All to target",
    lvlUpReset: "No changes",
    lvlUpCharLevel: "CHARACTER LEVEL",
    lvlUpWeapLevel: "WEAPON LEVEL",
    lvlUpTalents: "TALENTS",
    lvlUpPreviewTitle: "MATERIALS TO DEDUCT",
    lvlUpSynthTitle: "Automatic synthesis applied (3:1)",
    lvlUpPickHint: "Select a level, talent, or weapon higher than current to preview material deductions.",
    lvlUpNothingPending: "All included goals are already complete.",
    lvlUpUnmetWarn: "Some materials were missing from your inventory; they will be set to 0.",
    lvlUpSharedWarn: "Priority applied: materials shared with another active plan were synthesized.",
    lvlUpConfirm: "Confirm & deduct",
    lvlUpCancel: "Cancel",
    lvlUpDoneToast: "Upgrade recorded and materials deducted from inventory.",
    lvlUpSynthToastLabel: "3:1 syntheses",
    lvlUpAlreadyDone: "Already at target level",
    lvlUpMaxBtn: "To target"
  },
  pt: {
    filter: "FILTRAR",
    filterWeapons: "FILTRAR ARMAS",
    search: "Buscar...",
    searchWeapon: "Buscar arma...",
    noCharMatch: "Nenhum personagem corresponde aos filtros.",
    noWeapMatch: "Nenhuma arma corresponde aos filtros.",
    emptyPlanner: 'Você ainda não tem personagens nem armas. Clique em "+ Personagem" ou "+ Arma" para escolher do catálogo oficial.',
    notesPlaceholder: "Notas (ex. DPS principal, build Proficiência...)",
    weapNotesPlaceholder: "Notas (ex. Equipada na Furina, subir para R5...)",
    tabLevel: "NÍVEL",
    tabTalents: "TALENTOS",
    tabWeapon: "ARMA",
    incLevel: "Incluir melhoria de Nível",
    curLabel: "Atual",
    tarLabel: "Alvo",
    talHeader: "TALENTOS DO PERSONAGEM (ATUAL » ALVO)",
    presets: "Predefinições rápidas:",
    weapHeader: "ARMA EQUIPADA E ELEVAÇÃO DE NÍVEL",
    incWeapon: "Incluir melhoria de Arma",
    curWeapLvl: "Nível Atual da Arma",
    tarWeapLvl: "Nível Alvo da Arma",
    charLabel: "PERSONAGEM",
    weapLabel: "ARMA",
    totalLabel: "TOTAL",
    soloWeapHeader: "MELHORIA DE NÍVEL E ASCENSÃO (1 A 90)",
    starHint: "Estrela apagada = Sem ascensão • Estrela brilhante = Ascendido (✦)",
    crown: "Coroa",
    lvPrefix: "Nv.",
    noWeaponEquipped: "Sem arma equipada · escolha um ícone",
    pickWeaponHint: "Escolha uma arma para ver seus materiais de elevação.",
    weapSameLvl: "o nível alvo é igual ao atual",
    noMatsNeeded: "Nenhum material necessário.",
    weapUpMats: "materiais de elevação",
    lvlMatsTitle: "Materiais de nível e ascensão (possuídos / necessários). Você pode editar o que tem.",
    lvlDisabledMsg: "A melhoria de nível está desativada.",
    lvlPickHigherMsg: "Escolha um nível alvo superior ao atual para ver os materiais de ascensão.",
    talMatsTitle: "Materiais de talentos (possuídos / necessários). Você pode editar o que tem.",
    talPickHigherMsg: "Aumente o nível alvo de algum talento para ver seus materiais.",
    soloSameLvl: "O nível alvo é igual ao atual",
    soloMatsTitle: "Materiais de ascensão e minérios",
    canEditOwned: "Você pode editar o que tem.",
    popCharCur: "Selecionar nível atual",
    popCharTar: "Selecionar nível alvo",
    popWeapCur: "Selecionar nível atual da arma",
    popWeapTar: "Selecionar nível alvo da arma",
    ascendedWord: "ascendido",
    unascendedWord: "sem ascensão",
    lvlUpTitle: "Registrar elevação no jogo",
    lvlUpSubtitle: "Escolha até onde você subiu para descontar apenas esses materiais.",
    lvlUpMatchAll: "Tudo ao alvo",
    lvlUpReset: "Sem alterações",
    lvlUpCharLevel: "NÍVEL DO PERSONAGEM",
    lvlUpWeapLevel: "NÍVEL DA ARMA",
    lvlUpTalents: "TALENTOS",
    lvlUpPreviewTitle: "MATERIAIS A DESCONTAR",
    lvlUpSynthTitle: "Síntese automática aplicada (3:1)",
    lvlUpPickHint: "Escolha um nível, talento ou arma acima do atual para ver os materiais.",
    lvlUpNothingPending: "Todas as metas incluídas já estão concluídas.",
    lvlUpUnmetWarn: "Alguns materiais não estavam completos no inventário; ficarão em 0.",
    lvlUpSharedWarn: "Prioridade aplicada: materiais usados por outro plano ativo foram sintetizados.",
    lvlUpConfirm: "Confirmar e descontar",
    lvlUpCancel: "Cancelar",
    lvlUpDoneToast: "Elevação registrada e materiais descontados do inventário.",
    lvlUpSynthToastLabel: "sínteses 3:1",
    lvlUpAlreadyDone: "Já está no nível alvo",
    lvlUpMaxBtn: "Ao alvo"
  },
  ja: {
    filter: "フィルター",
    filterWeapons: "武器フィルター",
    search: "検索...",
    searchWeapon: "武器を検索...",
    noCharMatch: "条件に一致するキャラクターがいません。",
    noWeapMatch: "条件に一致する武器がありません。",
    emptyPlanner: "キャラクターや武器がまだ登録されていません。「+ キャラ」または「+ 武器」から追加してください。",
    notesPlaceholder: "メモ (例: メインアタッカー、熟知ビルド...)",
    weapNotesPlaceholder: "メモ (例: フリーナ装備、完凸目標...)",
    tabLevel: "レベル",
    tabTalents: "天賦",
    tabWeapon: "武器",
    incLevel: "レベル強化を含める",
    curLabel: "現在",
    tarLabel: "目標",
    talHeader: "キャラクター天賦 (現在 » 目標)",
    presets: "クイック設定:",
    weapHeader: "装備武器・レベル強化",
    incWeapon: "武器強化を含める",
    curWeapLvl: "現在の武器レベル",
    tarWeapLvl: "目標の武器レベル",
    charLabel: "キャラクター",
    weapLabel: "武器",
    totalLabel: "合計",
    soloWeapHeader: "レベル＆突破強化 (1〜90)",
    starHint: "暗い星 = 未突破 • 輝く白い星 = 突破済み (✦)",
    crown: "知恵の冠",
    lvPrefix: "Lv.",
    noWeaponEquipped: "武器未装備 · アイコンを選択",
    pickWeaponHint: "武器を選択すると強化素材が表示されます。",
    weapSameLvl: "目標レベルが現在と同じです",
    noMatsNeeded: "素材は必要ありません。",
    weapUpMats: "強化素材",
    lvlMatsTitle: "レベル・突破素材 (所持数 / 必要数)。クリックして所持数を編集できます。",
    lvlDisabledMsg: "レベル強化は無効になっています。",
    lvlPickHigherMsg: "現在より高い目標レベルを選択すると突破素材が表示されます。",
    talMatsTitle: "天賦素材 (所持数 / 必要数)。クリックして所持数を編集できます。",
    talPickHigherMsg: "天賦の目標レベルを上げると必要素材が表示されます。",
    soloSameLvl: "目標レベルが現在と同じです",
    soloMatsTitle: "突破素材＆仕上げ用魔鉱",
    canEditOwned: "所持数を直接編集できます。",
    popCharCur: "現在のレベルを選択",
    popCharTar: "目標レベルを選択",
    popWeapCur: "現在の武器レベルを選択",
    popWeapTar: "目標の武器レベルを選択",
    ascendedWord: "突破済み",
    unascendedWord: "未突破",
    lvlUpTitle: "ゲーム内の強化を記録",
    lvlUpSubtitle: "どこまで強化したかを選ぶと、使用した素材だけを差し引きます。",
    lvlUpMatchAll: "すべて目標へ",
    lvlUpReset: "変更なし",
    lvlUpCharLevel: "キャラレベル",
    lvlUpWeapLevel: "武器レベル",
    lvlUpTalents: "天賦",
    lvlUpPreviewTitle: "消費する素材",
    lvlUpSynthTitle: "自動合成を適用 (3:1)",
    lvlUpPickHint: "現在より高いレベル・天賦・武器を選ぶと消費素材が表示されます。",
    lvlUpNothingPending: "含まれている目標はすべて達成済みです。",
    lvlUpUnmetWarn: "所持数が不足している素材は 0 になります。",
    lvlUpSharedWarn: "優先適用：他の有効な計画と共有する素材を合成しました。",
    lvlUpConfirm: "確定して差し引く",
    lvlUpCancel: "キャンセル",
    lvlUpDoneToast: "強化を記録し、素材を差し引きました。",
    lvlUpSynthToastLabel: "件の 3:1 合成",
    lvlUpAlreadyDone: "目標レベルに到達済み",
    lvlUpMaxBtn: "目標まで"
  },
  ko: {
    filter: "필터",
    filterWeapons: "무기 필터",
    search: "검색...",
    searchWeapon: "무기 검색...",
    noCharMatch: "필터와 일치하는 캐릭터가 없습니다.",
    noWeapMatch: "필터와 일치하는 무기가 없습니다.",
    emptyPlanner: '아직 등록된 캐릭터나 무기가 없습니다. "+ 캐릭터" 또는 "+ 무기" 버튼을 눌러 추가하세요.',
    notesPlaceholder: "메모 (예: 메인 딜러, 원소 마스터리 빌드...)",
    weapNotesPlaceholder: "메모 (예: 푸리나 장착, 5재련 목표...)",
    tabLevel: "레벨",
    tabTalents: "특성",
    tabWeapon: "무기",
    incLevel: "레벨 육성 포함",
    curLabel: "현재",
    tarLabel: "목표",
    talHeader: "캐릭터 특성 (현재 » 목표)",
    presets: "빠른 프리셋:",
    weapHeader: "장착 무기 및 레벨 육성",
    incWeapon: "무기 육성 포함",
    curWeapLvl: "현재 무기 레벨",
    tarWeapLvl: "목표 무기 레벨",
    charLabel: "캐릭터",
    weapLabel: "무기",
    totalLabel: "합계",
    soloWeapHeader: "레벨 및 돌파 육성 (1 ~ 90)",
    starHint: "어두운 별 = 미돌파 • 밝은 하얀 별 = 돌파 완료 (✦)",
    crown: "지식의 왕관",
    lvPrefix: "Lv.",
    noWeaponEquipped: "장착된 무기 없음 · 아이콘 선택",
    pickWeaponHint: "무기를 선택하면 육성 재료가 표시됩니다.",
    weapSameLvl: "목표 레벨이 현재 레벨과 같습니다",
    noMatsNeeded: "필요한 재료가 없습니다.",
    weapUpMats: "육성 재료",
    lvlMatsTitle: "레벨 및 돌파 재료 (보유량 / 필요량). 클릭하여 보유량을 수정할 수 있습니다.",
    lvlDisabledMsg: "레벨 육성이 비활성화되어 있습니다.",
    lvlPickHigherMsg: "현재보다 높은 목표 레벨을 선택하면 돌파 재료가 표시됩니다.",
    talMatsTitle: "특성 재료 (보유량 / 필요량). 클릭하여 보유량을 수정할 수 있습니다.",
    talPickHigherMsg: "특성의 목표 레벨을 올리면 필요한 재료가 표시됩니다.",
    soloSameLvl: "목표 레벨이 현재 레벨과 같습니다",
    soloMatsTitle: "돌파 재료 및 정제용 마법 광물",
    canEditOwned: "보유량을 직접 수정할 수 있습니다.",
    popCharCur: "현재 레벨 선택",
    popCharTar: "목표 레벨 선택",
    popWeapCur: "현재 무기 레벨 선택",
    popWeapTar: "목표 무기 레벨 선택",
    ascendedWord: "돌파 완료",
    unascendedWord: "미돌파",
    lvlUpTitle: "게임 내 육성 기록",
    lvlUpSubtitle: "어디까지 올렸는지 선택하면 사용한 재료만 차감됩니다.",
    lvlUpMatchAll: "모두 목표까지",
    lvlUpReset: "변경 없음",
    lvlUpCharLevel: "캐릭터 레벨",
    lvlUpWeapLevel: "무기 레벨",
    lvlUpTalents: "특성",
    lvlUpPreviewTitle: "차감할 재료",
    lvlUpSynthTitle: "자동 합성 적용 (3:1)",
    lvlUpPickHint: "현재보다 높은 레벨, 특성 또는 무기를 선택하면 차감될 재료가 표시됩니다.",
    lvlUpNothingPending: "포함된 목표가 모두 완료되었습니다.",
    lvlUpUnmetWarn: "인벤토리에 부족한 재료는 0으로 설정됩니다.",
    lvlUpSharedWarn: "우선 적용: 다른 활성 계획과 공유된 재료를 합성했습니다.",
    lvlUpConfirm: "확인 및 차감",
    lvlUpCancel: "취소",
    lvlUpDoneToast: "육성이 기록되었고 재료가 인벤토리에서 차감되었습니다.",
    lvlUpSynthToastLabel: "건 3:1 합성",
    lvlUpAlreadyDone: "목표 레벨 도달",
    lvlUpMaxBtn: "목표까지"
  }
};

const PLANNER_EXTRA_COPY = {
  es: {
    partialCalc: "CÁLCULO PARCIAL",
    partialShort: "PARCIAL",
    partialTitle: "Cálculo parcial: hay materiales por confirmar",
    customBaseTitle: "Personaje base / personalizado",
    arCapExceed: "⚠️ Meta supera tope AR {ar} (Nv. {maxLv}) — no se recortará",
    arCapInfo: "Tope AR {ar}: Nivel Máx {maxLv}",
    arCapShort: "⚠️ Tope AR {ar}: Nv. {maxLv}",
    arCapCharTooltip: "Para ascender a personajes sobre Nivel {maxLv} se requiere alcanzar AR {reqNextAr}. Tus metas guardadas se conservan intactas.",
    arCapWeapTooltip: "Para ascender armas sobre Nivel {maxLv} se requiere alcanzar AR {reqNextAr}. Tus metas guardadas se conservan intactas.",
    arCapExceedsBadgeTitle: "Supera tu Rango de Aventura actual",
    talIncludeAria: "Incluir talento: {name}",
    talCurAria: "Nivel actual de {name}",
    talTarAria: "Nivel objetivo de {name}"
  },
  en: {
    partialCalc: "PARTIAL CALC",
    partialShort: "PARTIAL",
    partialTitle: "Partial calculation: some materials are unconfirmed",
    customBaseTitle: "Custom / base character",
    arCapExceed: "⚠️ Target exceeds AR {ar} cap (Lv. {maxLv}) — won't be trimmed",
    arCapInfo: "AR {ar} cap: Max Lv. {maxLv}",
    arCapShort: "⚠️ AR {ar} cap: Lv. {maxLv}",
    arCapCharTooltip: "Ascending characters past Lv. {maxLv} requires AR {reqNextAr}. Your saved goals remain intact.",
    arCapWeapTooltip: "Ascending weapons past Lv. {maxLv} requires AR {reqNextAr}. Your saved goals remain intact.",
    arCapExceedsBadgeTitle: "Exceeds your current Adventure Rank",
    talIncludeAria: "Include talent: {name}",
    talCurAria: "Current level for {name}",
    talTarAria: "Target level for {name}"
  },
  pt: {
    partialCalc: "CÁLCULO PARCIAL",
    partialShort: "PARCIAL",
    partialTitle: "Cálculo parcial: há materiais por confirmar",
    customBaseTitle: "Personagem base / personalizado",
    arCapExceed: "⚠️ Meta supera limite AR {ar} (Nv. {maxLv}) — não será cortada",
    arCapInfo: "Limite AR {ar}: Nível Máx {maxLv}",
    arCapShort: "⚠️ Limite AR {ar}: Nv. {maxLv}",
    arCapCharTooltip: "Para ascender personagens acima do Nível {maxLv} é necessário AR {reqNextAr}. Suas metas salvas permanecem intactas.",
    arCapWeapTooltip: "Para ascender armas acima do Nível {maxLv} é necessário AR {reqNextAr}. Suas metas salvas permanecem intactas.",
    arCapExceedsBadgeTitle: "Supera seu Rank de Aventura atual",
    talIncludeAria: "Incluir talento: {name}",
    talCurAria: "Nível atual de {name}",
    talTarAria: "Nível alvo de {name}"
  },
  ja: {
    partialCalc: "暫定計算",
    partialShort: "暫定",
    partialTitle: "暫定計算：未確認の素材があります",
    customBaseTitle: "カスタム・仮登録キャラ",
    arCapExceed: "⚠️ 目標がAR {ar} 上限（Lv.{maxLv}）を超過 — 自動削減されません",
    arCapInfo: "AR {ar} 上限：最大 Lv.{maxLv}",
    arCapShort: "⚠️ AR {ar} 上限：Lv.{maxLv}",
    arCapCharTooltip: "キャラをLv.{maxLv}以上に突破するにはAR {reqNextAr}が必要です。保存した目標は維持されます。",
    arCapWeapTooltip: "武器をLv.{maxLv}以上に突破するにはAR {reqNextAr}が必要です。保存した目標は維持されます。",
    arCapExceedsBadgeTitle: "現在の冒険ランク上限を超えています",
    talIncludeAria: "天賦を含める: {name}",
    talCurAria: "{name}の現在レベル",
    talTarAria: "{name}の目標レベル"
  },
  ko: {
    partialCalc: "부분 계산",
    partialShort: "부분",
    partialTitle: "부분 계산: 확인 대기 중인 재료가 있습니다",
    customBaseTitle: "커스텀 / 기본 캐릭터",
    arCapExceed: "⚠️ 목표가 AR {ar} 상한(Lv.{maxLv}) 초과 — 자동 축소되지 않음",
    arCapInfo: "AR {ar} 상한: 최대 Lv.{maxLv}",
    arCapShort: "⚠️ AR {ar} 상한: Lv.{maxLv}",
    arCapCharTooltip: "캐릭터를 Lv.{maxLv} 이상 돌파하려면 AR {reqNextAr}이 필요합니다. 저장된 목표는 그대로 유지됩니다.",
    arCapWeapTooltip: "무기를 Lv.{maxLv} 이상 돌파하려면 AR {reqNextAr}이 필요합니다. 저장된 목표는 그대로 유지됩니다.",
    arCapExceedsBadgeTitle: "현재 모험 등급 상한을 초과했습니다",
    talIncludeAria: "특성 포함: {name}",
    talCurAria: "{name} 현재 레벨",
    talTarAria: "{name} 목표 레벨"
  }
};

function getPlannerExtraCopy(langOverride) {
  const raw = langOverride || (typeof state !== "undefined" && state && state.lang) || "es";
  const lang = String(raw).toLowerCase().slice(0, 2);
  return PLANNER_EXTRA_COPY[lang] || PLANNER_EXTRA_COPY.en || PLANNER_EXTRA_COPY.es;
}

function formatPlannerText(template, vars) {
  return String(template || "").replace(/\{(\w+)\}/g, (_, k) => (vars && vars[k] !== undefined ? String(vars[k]) : ""));
}

function getPlannerModalI18n() {
  const lang = (typeof state !== "undefined" && state.lang) || "es";
  return PLANNER_MODAL_I18N[lang] || PLANNER_MODAL_I18N.es;
}

function getWeaponTypeLabel(type) {
  const lang = (typeof state !== "undefined" && state.lang) || "es";
  const dict = WEAPON_TYPE_I18N[lang] || WEAPON_TYPE_I18N.es;
  return dict[type] || type;
}

function getTalentRoleLabel(idx) {
  const lang = (typeof state !== "undefined" && state.lang) || "es";
  const arr = TALENT_ROLE_I18N[lang] || TALENT_ROLE_I18N.es;
  return arr[idx] || arr[0];
}

function setLastTextNode(el, text) {
  if (!el) return;
  for (let i = el.childNodes.length - 1; i >= 0; i--) {
    if (el.childNodes[i].nodeType === 3 && el.childNodes[i].textContent.trim().length > 0) {
      el.childNodes[i].textContent = " " + text;
      return;
    }
  }
  el.appendChild(document.createTextNode(" " + text));
}

function applyPlannerModalStaticTranslations() {
  const pm = getPlannerModalI18n();
  const rosterTitle = document.querySelector("#seelieRosterModal .seelie-filter-lbl");
  if (rosterTitle) rosterTitle.textContent = pm.filter;
  const weapRosterTitle = document.querySelector("#seelieWeaponRosterModal .seelie-filter-lbl");
  if (weapRosterTitle) weapRosterTitle.textContent = pm.filterWeapons;
  const rSearch = document.getElementById("rosterModalSearch");
  if (rSearch) rSearch.placeholder = pm.search;
  const wSearch = document.getElementById("weaponRosterModalSearch");
  if (wSearch) wSearch.placeholder = pm.searchWeapon;
  const cNotes = document.getElementById("cfgModalNotes");
  if (cNotes) cNotes.placeholder = pm.notesPlaceholder;
  const wNotes = document.getElementById("soloWeapNotes");
  if (wNotes) wNotes.placeholder = pm.weapNotesPlaceholder;

  setLastTextNode(document.querySelector('[data-cfgtab="level"]'), pm.tabLevel);
  setLastTextNode(document.querySelector('[data-cfgtab="talents"]'), pm.tabTalents);
  setLastTextNode(document.querySelector('[data-cfgtab="weapon"]'), pm.tabWeapon);

  const lvBar = document.querySelector("#cfgTabPane-level .seelie-blue-section-bar");
  if (lvBar) lvBar.textContent = pm.tabLevel;
  const talBar = document.querySelector("#cfgTabPane-talents .seelie-blue-section-bar");
  if (talBar) talBar.textContent = pm.talHeader;
  const weapBar = document.querySelector("#cfgTabPane-weapon .seelie-blue-section-bar");
  if (weapBar) weapBar.textContent = pm.weapHeader;
  const soloWeapBar = document.querySelector("#seelieSoloWeaponConfigModal .seelie-blue-section-bar");
  if (soloWeapBar) soloWeapBar.textContent = pm.soloWeapHeader || pm.weapHeader;

  const incLvCheck = document.getElementById("cfgIncludeLevelCheck");
  if (incLvCheck && incLvCheck.parentElement) {
    setLastTextNode(incLvCheck.parentElement, pm.incLevel);
  }
  const incWeapCheck = document.getElementById("cfgIncludeWeaponCheck");
  if (incWeapCheck && incWeapCheck.parentElement) {
    setLastTextNode(incWeapCheck.parentElement, pm.incWeapon);
  }

  const curCharLbl = document.querySelector("#btnOpenCurCharLvlPopover .seelie-level-trigger-lbl");
  if (curCharLbl) curCharLbl.textContent = pm.curLabel;
  const tarCharLbl = document.querySelector("#btnOpenTarCharLvlPopover .seelie-level-trigger-lbl");
  if (tarCharLbl) tarCharLbl.textContent = pm.tarLabel;

  const curWeapLbl = document.querySelector("#btnOpenCurWeapLvlPopover .seelie-level-trigger-lbl");
  if (curWeapLbl) curWeapLbl.textContent = pm.curWeapLvl;
  const tarWeapLbl = document.querySelector("#btnOpenTarWeapLvlPopover .seelie-level-trigger-lbl");
  if (tarWeapLbl) tarWeapLbl.textContent = pm.tarWeapLvl;

  const curSoloLbl = document.querySelector("#btnOpenCurSoloWeapLvlPopover .seelie-level-trigger-lbl");
  if (curSoloLbl) curSoloLbl.textContent = pm.curWeapLvl;
  const tarSoloLbl = document.querySelector("#btnOpenTarSoloWeapLvlPopover .seelie-level-trigger-lbl");
  if (tarSoloLbl) tarSoloLbl.textContent = pm.tarWeapLvl;

  const presetSpan = document.querySelector("#cfgTabPane-talents > div:nth-child(3) > span");
  if (presetSpan) presetSpan.textContent = pm.presets;

  const charResinPill = document.getElementById("cfgModalCharResinPill");
  if (charResinPill && charResinPill.previousElementSibling) charResinPill.previousElementSibling.textContent = pm.charLabel;
  const totResinPill = document.getElementById("cfgModalTotalResinPill");
  if (totResinPill && totResinPill.previousElementSibling) totResinPill.previousElementSibling.textContent = pm.totalLabel;

  const soloCharResinPill = document.getElementById("soloWeapModalCharResinPill");
  if (soloCharResinPill && soloCharResinPill.previousElementSibling) soloCharResinPill.previousElementSibling.textContent = pm.weapLabel;
  const soloTotResinPill = document.getElementById("soloWeapModalTotalResinPill");
  if (soloTotResinPill && soloTotResinPill.previousElementSibling) soloTotResinPill.previousElementSibling.textContent = pm.totalLabel;
}

const TALENT_ROLE_LABELS = ["Ataque normal", "Habilidad elemental", "Habilidad definitiva"];
const MAX_LEVEL_STATE = 13;
const ASC_STAR_PATH = "M12 1.5 L14.8 9.2 L22.5 12 L14.8 14.8 L12 22.5 L9.2 14.8 L1.5 12 L9.2 9.2 Z";
const MORA_ID = "202";
const EXP_BOOK_IDS = ["104001", "104002", "104003"];
const EXP_BOOK_VALUE = { "104001": 1000, "104002": 5000, "104003": 20000 };

/* ---------- Pequeños generadores de HTML con iconos reales ---------- */
function escapeHtml(text) {
  return String(text == null ? "" : text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function ascStarSvg(bright, size) {
  const px = size || 18;
  return `<svg class="asc-star-svg ${bright ? "asc-star-bright" : "asc-star-dim"}" style="width:${px}px;height:${px}px;" viewBox="0 0 24 24"><path d="${ASC_STAR_PATH}"/></svg>`;
}

function elementImgHtml(element, size) {
  const px = size || 20;
  if (!element) return "";
  return `<img src="assets/elements/${element.toLowerCase()}.png" alt="${element}" style="width:${px}px;height:${px}px;object-fit:contain;" />`;
}

function weaponTypeImgHtml(type, size) {
  const px = size || 18;
  if (!type) return "";
  return `<img src="assets/weapon_types/${type.toLowerCase()}.png" alt="${getWeaponTypeLabel(type)}" style="width:${px}px;height:${px}px;object-fit:contain;" />`;
}

function resinImgHtml(condensed, size) {
  const px = size || 16;
  return `<img src="assets/ui/${condensed ? "condensed_resin" : "resin"}.png" alt="Resina" style="width:${px}px;height:${px}px;object-fit:contain;" />`;
}

/**
 * Requisitos oficiales de Rango de Aventura (AR) para cada uno de los 14 estados de nivel:
 * idx 0: Lv. 1 (AR 1)
 * idx 1: Lv. 20 (AR 1)
 * idx 2: Lv. 20 ✦ (Ascensión 1 -> AR 15)
 * idx 3: Lv. 40 (AR 15)
 * idx 4: Lv. 40 ✦ (Ascensión 2 -> AR 25)
 * idx 5: Lv. 50 (AR 25)
 * idx 6: Lv. 50 ✦ (Ascensión 3 -> AR 30)
 * idx 7: Lv. 60 (AR 30)
 * idx 8: Lv. 60 ✦ (Ascensión 4 -> AR 35)
 * idx 9: Lv. 70 (AR 35)
 * idx 10: Lv. 70 ✦ (Ascensión 5 -> AR 40)
 * idx 11: Lv. 80 (AR 40)
 * idx 12: Lv. 80 ✦ (Ascensión 6 -> AR 50)
 * idx 13: Lv. 90 (AR 50)
 */
const STATE_REQ_AR = [1, 1, 15, 15, 25, 25, 30, 30, 35, 35, 40, 40, 50, 50];

// Requisitos oficiales de AR para los 10 niveles base de talentos:
const TALENT_REQ_AR = [1, 25, 30, 30, 35, 35, 40, 40, 50, 50];

function getArProgressionLimits() {
  let ar = 60;
  try {
    if (typeof getActiveAccountSettings === "function") {
      const s = getActiveAccountSettings();
      if (s && s.ar) ar = Number(s.ar);
    } else {
      const input = document.getElementById("inputAccountAR");
      if (input && input.value) ar = Number(input.value);
    }
  } catch (e) {
    ar = 60;
  }
  if (isNaN(ar) || ar < 1) ar = 60;

  if (ar >= 50) return { ar, maxAsc: 6, maxLv: 90, maxStateIdx: 13, maxTalent: 10, reqNextAr: null };
  if (ar >= 40) return { ar, maxAsc: 5, maxLv: 80, maxStateIdx: 11, maxTalent: 8, reqNextAr: 50 };
  if (ar >= 35) return { ar, maxAsc: 4, maxLv: 70, maxStateIdx: 9, maxTalent: 6, reqNextAr: 40 };
  if (ar >= 30) return { ar, maxAsc: 3, maxLv: 60, maxStateIdx: 7, maxTalent: 4, reqNextAr: 35 };
  if (ar >= 25) return { ar, maxAsc: 2, maxLv: 50, maxStateIdx: 5, maxTalent: 2, reqNextAr: 30 };
  if (ar >= 15) return { ar, maxAsc: 1, maxLv: 40, maxStateIdx: 3, maxTalent: 1, reqNextAr: 25 };
  return { ar, maxAsc: 0, maxLv: 20, maxStateIdx: 1, maxTalent: 1, reqNextAr: 15 };
}

function levelStateInline(idx) {
  const s = REAL_LEVEL_14_STATES[idx] || REAL_LEVEL_14_STATES[0];
  return `<span style="display:inline-flex;align-items:center;gap:2px;">${s.lv}${s.ascended ? ascStarSvg(true, 12) : ""}</span>`;
}

function levelCircleInnerHtml(idx) {
  const s = REAL_LEVEL_14_STATES[idx] || REAL_LEVEL_14_STATES[0];
  return `<span>${s.lv}</span>${ascStarSvg(s.ascended, 18)}`;
}

/**
 * Avatar SVG de respaldo: solo se usa si la imagen oficial no carga (sin conexión).
 */
function makeAvatarSvgDataUri(name, element, rarity) {
  const bg = rarity === 5 ? "%23b88235" : "%237452a8";
  const bg2 = rarity === 5 ? "%23734d1d" : "%2346306b";
  const initials = (name || "PJ").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='${bg}'/><stop offset='100%' stop-color='${bg2}'/></linearGradient></defs><rect width='120' height='120' rx='18' fill='url(%23g)'/><circle cx='60' cy='46' r='22' fill='rgba(255,255,255,0.22)'/><path d='M24 112 C24 84 96 84 96 112 Z' fill='rgba(255,255,255,0.22)'/><text x='60' y='54' text-anchor='middle' fill='%23ffffff' font-family='Segoe UI, sans-serif' font-weight='900' font-size='22'>${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${svg}`;
}

/* ---------- Acceso a la base de datos oficial ---------- */
const REAL_CHAR_LIST = REAL_CHARACTERS_DB.filter((c) => c.id !== "custom");
const REAL_CHAR_BY_NAME = {};
REAL_CHAR_LIST.forEach((c) => { REAL_CHAR_BY_NAME[c.name] = c; });
const REAL_WEAP_BY_NAME = {};
REAL_WEAPONS_DB.forEach((w) => { REAL_WEAP_BY_NAME[w.name] = w; });

/**
 * Armas que realmente se suben con materiales: descarta skins/variantes (IDs 3xxxxx sin ascensión)
 * y armas sin coste de ascensión real (ej. armas de misión).
 */
function isUpgradableWeapon(w) {
  const asc6 = w.ascensionCosts && w.ascensionCosts["6"];
  return !!asc6 && Object.keys(asc6.costItems || {}).length > 0;
}
const REAL_UPGRADABLE_WEAPONS = REAL_WEAPONS_DB.filter(isUpgradableWeapon);

/* =====================================================================
   MÓDULO DE PERSONAJES PERSONALIZADOS / BASE (SEELIE ENGINE COMPATIBLE)
   ===================================================================== */
const ELEMENT_GEMS_MAP = {
  Pyro: ["104111", "104112", "104113", "104114"],
  Hydro: ["104121", "104122", "104123", "104124"],
  Anemo: ["104151", "104152", "104153", "104154"],
  Electro: ["104141", "104142", "104143", "104144"],
  Dendro: ["104131", "104132", "104133", "104134"],
  Cryo: ["104161", "104162", "104163", "104164"],
  Geo: ["104171", "104172", "104173", "104174"]
};

const COMMON_DROP_BASE_IDS = [
  "112002", "112005", "112008", "112011", "112032",
  "112035", "112038", "112044", "112053", "112059",
  "112065", "112080", "112083", "112101", "112104",
  "112122", "112125", "112146", "112149"
];

const TALENT_BOOK_BASE_IDS = [
  "104301", "104304", "104307", "104310", "104313",
  "104316", "104320", "104323", "104326", "104329",
  "104332", "104335", "104338", "104341", "104344",
  "104347", "104350", "104353", "104356", "104359",
  "104362", "104365", "104368", "104371"
];

function getAllWorldBossMaterials() {
  if (typeof REAL_MASTER_MATERIALS === "undefined") return [];
  const regions = new Map();
  if (typeof FARMING_DOMAINS_REGISTRY !== "undefined") {
    FARMING_DOMAINS_REGISTRY.filter((source) => source.type === "boss").forEach((source) => {
      const region = REGION_ORDER.find((name) => source.region === name || source.region?.startsWith(`${name} (`)) || "Otras";
      (source.matIds || []).forEach((id) => regions.set(String(id), region));
    });
  }
  return Object.values(REAL_MASTER_MATERIALS)
    .filter((m) => String(m.id).startsWith("113") && m.rank === 4 && String(m.id) !== "113021")
    .map((m) => ({ ...m, region: regions.get(String(m.id)) || "Otras" }))
    .sort((a, b) => {
      const orderA = REGION_ORDER.indexOf(a.region);
      const orderB = REGION_ORDER.indexOf(b.region);
      return (orderA === -1 ? 999 : orderA) - (orderB === -1 ? 999 : orderB)
        || a.name.localeCompare(b.name, "es");
    });
}

function getAllWeeklyBossMaterials() {
  if (typeof REAL_MASTER_MATERIALS === "undefined") return [];
  const weeklyMeta = new Map();
  if (typeof FARMING_DOMAINS_REGISTRY !== "undefined") {
    FARMING_DOMAINS_REGISTRY.filter((source) => source.type === "weekly" || source.type === "quest").forEach((source) => {
      const region = REGION_ORDER.find((name) => source.region === name || source.region?.startsWith(`${name} (`)) || "Otras";
      (source.matIds || []).forEach((id) => weeklyMeta.set(String(id), { region, bossName: source.name || "" }));
    });
  }
  return Object.values(REAL_MASTER_MATERIALS)
    .filter((m) => String(m.id).startsWith("113") && m.rank === 5)
    .map((m) => {
      const meta = weeklyMeta.get(String(m.id)) || { region: "Otras", bossName: "" };
      return { ...m, region: meta.region, bossName: meta.bossName };
    })
    .sort((a, b) => Number(a.id === "113063") - Number(b.id === "113063") || Number(a.id) - Number(b.id));
}

const LOCAL_SPECIALTY_REGIONS = {
  // 1. Mondstadt (8 oficiales)
  "100021": "Mondstadt", "100022": "Mondstadt", "100023": "Mondstadt", "100024": "Mondstadt",
  "100025": "Mondstadt", "100055": "Mondstadt", "100056": "Mondstadt", "100057": "Mondstadt",

  // 2. Liyue (9 oficiales)
  "100027": "Liyue", "100028": "Liyue", "100029": "Liyue", "100030": "Liyue",
  "100031": "Liyue", "100033": "Liyue", "100034": "Liyue", "100058": "Liyue",
  "101241": "Liyue",

  // 3. Inazuma (9 oficiales)
  "101201": "Inazuma", "101202": "Inazuma", "101203": "Inazuma", "101204": "Inazuma",
  "101205": "Inazuma", "101206": "Inazuma", "101207": "Inazuma", "101208": "Inazuma",
  "101209": "Inazuma",

  // 4. Sumeru (9 oficiales)
  "101213": "Sumeru", "101214": "Sumeru", "101215": "Sumeru", "101217": "Sumeru",
  "101220": "Sumeru", "101222": "Sumeru", "101223": "Sumeru", "101224": "Sumeru",
  "101225": "Sumeru",

  // 5. Fontaine (8 oficiales)
  "101232": "Fontaine", "101233": "Fontaine", "101235": "Fontaine", "101236": "Fontaine",
  "101237": "Fontaine", "101238": "Fontaine", "101239": "Fontaine", "101240": "Fontaine",

  // 6. Natlan (8 oficiales)
  "101247": "Natlan", "101248": "Natlan", "101249": "Natlan", "101250": "Natlan",
  "101252": "Natlan", "101253": "Natlan", "101254": "Natlan", "101255": "Natlan",

  // 7. Nod-Krai (6 especialidades del catálogo local)
  "101257": "Nod-Krai", // Rodamiento portátil
  "101261": "Nod-Krai", // Flor velaescarcha
  "101263": "Nod-Krai", // Plata lunacaída
  "101268": "Nod-Krai", // Hierba invernal (Colombina)
  "101269": "Nod-Krai", // Ámbar de pino (Illuga, Nicole)
  "101272": "Nod-Krai", // Polilla alaetérea (Linnéa)

  // 8. Snezhnaya (6 especialidades)
  "101273": "Snezhnaya", // Artemisia feérica
  "101274": "Snezhnaya", // Sombrillarrugada cristalina
  "101275": "Snezhnaya", // Flor frigifeérica
  "101276": "Snezhnaya", // Hierbalana
  "101277": "Snezhnaya", // Helecho áureo
  "101285": "Snezhnaya"  // Alquequenje luminoso
};

const REGION_ORDER = [
  "Mondstadt",
  "Liyue",
  "Inazuma",
  "Sumeru",
  "Fontaine",
  "Natlan",
  "Nod-Krai",
  "Snezhnaya"
];

function getAllLocalSpecialties() {
  if (typeof REAL_MASTER_MATERIALS === "undefined") return [];
  const list = Object.values(REAL_MASTER_MATERIALS)
    .filter((m) => Object.hasOwn(LOCAL_SPECIALTY_REGIONS, String(m.id)))
    .map((m) => {
      const region = LOCAL_SPECIALTY_REGIONS[String(m.id)] || "Otras";
      return { ...m, region };
    });

  return list.sort((a, b) => {
    const regIdxA = REGION_ORDER.indexOf(a.region);
    const regIdxB = REGION_ORDER.indexOf(b.region);
    const orderA = regIdxA === -1 ? 999 : regIdxA;
    const orderB = regIdxB === -1 ? 999 : regIdxB;
    if (orderA !== orderB) return orderA - orderB;
    return a.name.localeCompare(b.name, "es");
  });
}

function getAllCommonDropFamilies() {
  return COMMON_DROP_BASE_IDS.map((baseId) => {
    const id1 = baseId;
    const id2 = String(Number(baseId) + 1);
    const id3 = String(Number(baseId) + 2);
    const m1 = getMat(id1);
    const m2 = getMat(id2);
    const m3 = getMat(id3);
    const fullName = m1 && m3 ? `${m1.name} / ${m3.name}` : (m1 ? m1.name : baseId);
    return {
      baseId,
      name: fullName,
      shortName: m3 ? m3.name : (m1 ? m1.name : baseId),
      items: [m1, m2, m3].filter(Boolean)
    };
  });
}

function getAllTalentBookFamilies() {
  return TALENT_BOOK_BASE_IDS.map((baseId) => {
    const id1 = baseId;
    const id2 = String(Number(baseId) + 1);
    const id3 = String(Number(baseId) + 2);
    const m1 = getMat(id1);
    const m2 = getMat(id2);
    const m3 = getMat(id3);
    const rawFam = m3 ? m3.name.replace(/^(Filosofía|Filosofías)\s+de(l|\s+la|\s+las)?\s+/i, "") : (m1 ? m1.name : baseId);
    const familyName = rawFam.charAt(0).toUpperCase() + rawFam.slice(1);
    return {
      baseId,
      familyName,
      fullName: m3 ? m3.name : (m1 ? m1.name : baseId),
      items: [m1, m2, m3].filter(Boolean)
    };
  });
}

function buildCustomCharacterObject(cfg) {
  if (!cfg) return null;
  const name = cfg.name || "Personalizado";
  const rarity = Number(cfg.rarity) || 5;
  const element = cfg.element || "Pyro";
  const weapon = cfg.weapon || "Sword";
  const gems = ELEMENT_GEMS_MAP[element] || ELEMENT_GEMS_MAP.Pyro;
  const g1 = gems[0], g2 = gems[1], g3 = gems[2], g4 = gems[3];

  const c1 = cfg.commonMatId === "unknown" ? null : (cfg.commonMatId || "112005");
  const c2 = c1 ? String(Number(c1) + 1) : null;
  const c3 = c1 ? String(Number(c1) + 2) : null;

  const b1 = cfg.talentBookId === "unknown" ? null : (cfg.talentBookId || "104301");
  const b2 = b1 ? String(Number(b1) + 1) : null;
  const b3 = b1 ? String(Number(b1) + 2) : null;

  const boss = cfg.bossMatId === "unknown" ? null : (cfg.bossMatId || "113011");
  const local = cfg.localMatId === "unknown" ? null : (cfg.localMatId || "100025");
  const weekly = cfg.weeklyMatId === "unknown" ? null : (cfg.weeklyMatId || "113003");
  const crown = "104319";

  const fallbackSvg = makeAvatarSvgDataUri(name, element, rarity);
  let icon = fallbackSvg;
  if (cfg.avatarChoice === "lumine") icon = "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_PlayerGirl.png";
  else if (cfg.avatarChoice === "aether") icon = "https://gi.yatta.moe/assets/UI/UI_AvatarIcon_PlayerBoy.png";

  const ascensionCosts = {
    "1": { coinCost: 20000, costItems: { [local]: 3, [g1]: 1, [c1]: 3 } },
    "2": { coinCost: 40000, costItems: { [local]: 10, [g2]: 3, [c1]: 15, [boss]: 2 } },
    "3": { coinCost: 60000, costItems: { [local]: 20, [g2]: 6, [c2]: 12, [boss]: 4 } },
    "4": { coinCost: 80000, costItems: { [local]: 30, [g3]: 3, [c2]: 18, [boss]: 8 } },
    "5": { coinCost: 100000, costItems: { [local]: 45, [g3]: 6, [c3]: 12, [boss]: 12 } },
    "6": { coinCost: 120000, costItems: { [local]: 60, [g4]: 6, [c3]: 24, [boss]: 20 } }
  };

  const singleTalentCosts = {
    "2": { coinCost: 12500, costItems: { [b1]: 3, [c1]: 6 } },
    "3": { coinCost: 17500, costItems: { [b2]: 2, [c2]: 3 } },
    "4": { coinCost: 25000, costItems: { [b2]: 4, [c2]: 4 } },
    "5": { coinCost: 30000, costItems: { [b2]: 6, [c2]: 6 } },
    "6": { coinCost: 37500, costItems: { [b2]: 9, [c2]: 9 } },
    "7": { coinCost: 120000, costItems: { [b3]: 4, [c3]: 4, [weekly]: 1 } },
    "8": { coinCost: 260000, costItems: { [b3]: 6, [c3]: 6, [weekly]: 1 } },
    "9": { coinCost: 450000, costItems: { [b3]: 12, [c3]: 9, [weekly]: 2 } },
    "10": { coinCost: 700000, costItems: { [crown]: 1, [b3]: 16, [c3]: 12, [weekly]: 2 } }
  };

  // Los materiales pendientes no deben convertirse en recursos ficticios del plan.
  for (const step of [...Object.values(ascensionCosts), ...Object.values(singleTalentCosts)]) {
    step.costItems = Object.fromEntries(Object.entries(step.costItems).filter(([id]) => getMat(id)));
  }

  const talents = [
    { name: "Ataque Normal", icon: "assets/ui/talent-normal.svg", costs: singleTalentCosts },
    { name: "Habilidad Elemental", icon: "assets/ui/talent-elemental.svg", costs: singleTalentCosts },
    { name: "Habilidad Definitiva", icon: "assets/ui/talent-burst.svg", costs: singleTalentCosts }
  ];

  const items = { "202": { id: "202", name: "Mora", rank: 3, icon: "https://gi.yatta.moe/assets/UI/UI_ItemIcon_202.png" } };
  [g1, g2, g3, g4, c1, c2, c3, b1, b2, b3, boss, local, weekly, crown].forEach((mid) => {
    const m = getMat(mid);
    if (m) items[mid] = m;
  });

  return {
    id: cfg.id || `custom_${name.toLowerCase().replace(/[^a-z0-9]/g, "_")}`,
    name,
    rarity,
    element,
    weapon,
    region: "BASE",
    icon,
    fallbackAvatar: fallbackSvg,
    namecard: "",
    isCustom: true,
    customConfig: cfg,
    talents,
    ascensionCosts,
    items
  };
}

function getRosterCharInfo(charName) {
  if (state && Array.isArray(state.activePlans)) {
    const customPlan = state.activePlans.find(
      (p) => p.kind === "character" && p.isCustom && (p.key === charName || (p.customConfig && p.customConfig.name === charName))
    );
    if (customPlan && customPlan.customConfig) {
      return buildCustomCharacterObject(customPlan.customConfig);
    }
  }
  if (state && state.cfgDraft && state.cfgDraft.isCustom && (state.cfgDraft.key === charName || (state.cfgDraft.customConfig && state.cfgDraft.customConfig.name === charName))) {
    return buildCustomCharacterObject(state.cfgDraft.customConfig);
  }
  const c = REAL_CHAR_BY_NAME[charName];
  if (!c) return null;
  if (!c.fallbackAvatar) c.fallbackAvatar = makeAvatarSvgDataUri(c.name, c.element, c.rarity);
  return c;
}

function getCustomPendingCount(cfg) {
  return ["bossMatId", "localMatId", "commonMatId", "talentBookId", "weeklyMatId"]
    .filter((field) => cfg && cfg[field] === "unknown").length;
}

function getWeaponInfo(weaponName) {
  if (!weaponName || weaponName === "none") return null;
  const custom = [...state.activePlans, state.soloWeapDraft].find((p) => p && p.kind === "weapon" && p.isCustom && p.key === weaponName);
  if (custom && typeof buildCustomWeaponObject === "function") return buildCustomWeaponObject(custom.customConfig);
  return REAL_WEAP_BY_NAME[weaponName] || null;
}

function getMat(matId) {
  return REAL_MASTER_MATERIALS[String(matId)] || null;
}

/* ---------- Planes por defecto (inicialmente vacío para usuarios nuevos) ---------- */
const REAL_DEFAULT_PLANS = [];

/* =====================================================================
   MOTOR DE CALCULO (COSTOS REALES POR PASO DE NIVEL, TALENTO Y ARMA)
   ===================================================================== */
function addLevelStepsToReq(addReq, curState, tarState, expSteps, ascCosts) {
  for (let s = curState; s < tarState; s++) {
    if (s % 2 === 0) {
      // Subida de nivel con libros de EXP / minerales + Mora
      const step = expSteps[String(s)];
      if (!step) continue;
      Object.entries(step).forEach(([key, qty]) => {
        const id = key === "mora" ? MORA_ID : key.replace(/^(exp|ore)_/, "");
        addReq(id, qty);
      });
    } else {
      // Ascension (estrella): fase = (s + 1) / 2
      const c = ascCosts && ascCosts[String((s + 1) / 2)];
      if (!c) continue;
      addReq(MORA_ID, c.coinCost);
      Object.entries(c.costItems || {}).forEach(([id, qty]) => addReq(id, qty));
    }
  }
}

/**
 * Retorna el bono de niveles (+3) que otorga la constelación configurada para este talento.
 * Si el personaje tiene C3 o C5 y dicha constelación potencia este talento (0, 1 o 2), retorna 3; de lo contrario 0.
 */
function getTalentConstBonus(charName, talentIdx, constellation) {
  const cNum = constellation || 0;
  const boosts = (typeof REAL_CHAR_TALENT_BOOSTS !== "undefined" && REAL_CHAR_TALENT_BOOSTS[charName]) || null;
  if (!boosts) return 0;
  let bonus = 0;
  if (cNum >= 3 && boosts.C3 === talentIdx) bonus += 3;
  if (cNum >= 5 && boosts.C5 === talentIdx) bonus += 3;
  return bonus;
}

/**
 * Retorna qué constelación desbloquea el +3 para este talento (3 o 5), o null si no aplica.
 */
function getTalentRequiredConstellation(charName, talentIdx) {
  const boosts = (typeof REAL_CHAR_TALENT_BOOSTS !== "undefined" && REAL_CHAR_TALENT_BOOSTS[charName]) || null;
  if (!boosts) return null;
  if (boosts.C3 === talentIdx) return 3;
  if (boosts.C5 === talentIdx) return 5;
  return null;
}

/**
 * Convierte un nivel seleccionado (1 a 13) a nivel base de costos (1 a 10).
 * Con bono de constelación activo (+3), Nv. 1..4 corresponden a nivel base 1,
 * y Nv. 13 equivale a Nivel Base 10 con Corona.
 */
function talentLevelToBase(lv, bonus) {
  if (!bonus || bonus <= 0) return Math.max(1, Math.min(10, lv || 1));
  if (lv <= bonus + 1) return 1;
  return Math.max(1, Math.min(10, lv - bonus));
}

/**
 * Calcula materiales de un plan. `parts` (opcional) limita el calculo a
 * "level", "talents" y/o "weapon"; sin `parts` suma todo.
 */
// La ascensión del Viajero pertenece a un solo personaje; los talentos no.
function isTravelerPlan(plan) {
  return plan && plan.kind === "character" && getRosterCharInfo(plan.key)?.sharedProgression === "traveler";
}

function travelerPlansWithDraft(plan) {
  const plans = (state.activePlans || []).filter(isTravelerPlan).map(p =>
    p.key === plan.key ? plan : p);
  if (!plans.some(p => p.key === plan.key)) plans.push(plan);
  return plans;
}

function addTravelerLevelRequirements(plan, addReq, ascensionCosts) {
  const all = travelerPlansWithDraft(plan);
  // El nivel actual es compartido incluso si una variante está pausada.
  const current = Math.max(...all.map(p => p.curState || 0));
  const active = all.filter(p => p.active !== false && p.incLevel !== false);
  for (let step = current; step < (plan.tarState || 0); step++) {
    // Cada salto se asigna una sola vez, también con objetivos diferentes.
    const owner = active.find(p => (p.tarState || 0) > step);
    if (plan.travelerFullLevel || owner?.key === plan.key) {
      addLevelStepsToReq(addReq, step, step + 1, REAL_CHAR_EXP_STEPS, ascensionCosts);
    }
  }
}

function syncTravelerLevel(plan) {
  if (!isTravelerPlan(plan)) return;
  (state.activePlans || []).filter(isTravelerPlan).forEach(p => {
    p.curState = plan.curState;
    p.tarState = plan.tarState;
    p.incLevel = plan.incLevel;
  });
}

function computePlanRequirements(plan, parts) {
  const req = {};
  if (plan.active === false) return req;
  const want = (p) => !parts || parts.includes(p);
  const addReq = (id, qty) => {
    if (!id || !qty || qty <= 0) return;
    req[id] = (req[id] || 0) + qty;
  };

  // 0. Arma independiente (sin personaje asignado)
  if (plan.kind === "weapon") {
    const wp = getWeaponInfo(plan.key || plan.weaponKey);
    if (wp) {
      const steps = wp.rarity >= 5 ? REAL_WEAP5_ORE_STEPS : (wp.rarity === 3 && typeof REAL_WEAP3_ORE_STEPS !== "undefined" ? REAL_WEAP3_ORE_STEPS : REAL_WEAP4_ORE_STEPS);
      addLevelStepsToReq(addReq, plan.curState || 0, plan.tarState || 0, steps, wp.ascensionCosts);
    }
    return req;
  }

  if (plan.kind !== "character") return req;
  const ch = getRosterCharInfo(plan.key);
  if (!ch) return req;

  // 1. Nivel y ascension del personaje
  if (want("level") && plan.incLevel !== false) {
    if (isTravelerPlan(plan)) addTravelerLevelRequirements(plan, addReq, ch.ascensionCosts);
    else addLevelStepsToReq(addReq, plan.curState || 0, plan.tarState || 0, REAL_CHAR_EXP_STEPS, ch.ascensionCosts);
  }

  // 2. Cada talento por separado (con soporte de constelaciones C3/C5 para niveles 1..13)
  for (let t = 0; t < 3 && want("talents"); t++) {
    if (plan.talInc && plan.talInc[t] === false) continue;
    const talent = ch.talents[t];
    if (!talent) continue;
    const bonus = getTalentConstBonus(plan.key, t, plan.constellation);
    const rawCur = (plan.talCur && plan.talCur[t]) || (bonus > 0 ? 1 + bonus : 1);
    const rawTar = (plan.talTar && plan.talTar[t]) || (bonus > 0 ? 1 + bonus : 1);
    const from = talentLevelToBase(rawCur, bonus);
    const to = talentLevelToBase(rawTar, bonus);

    for (let lv = from + 1; lv <= to; lv++) {
      const c = talent.costs[String(lv)];
      if (!c) continue;
      addReq(MORA_ID, c.coinCost);
      Object.entries(c.costItems || {}).forEach(([id, qty]) => addReq(id, qty));
    }
  }

  // 3. Arma equipada
  if (want("weapon") && plan.incWeapon !== false && plan.weaponKey && plan.weaponKey !== "none") {
    const wp = getWeaponInfo(plan.weaponKey);
    if (wp) {
      const steps = wp.rarity >= 5 ? REAL_WEAP5_ORE_STEPS : (wp.rarity === 3 && typeof REAL_WEAP3_ORE_STEPS !== "undefined" ? REAL_WEAP3_ORE_STEPS : REAL_WEAP4_ORE_STEPS);
      addLevelStepsToReq(addReq, plan.weapCurState || 0, plan.weapTarState || 0, steps, wp.ascensionCosts);
    }
  }
  return req;
}

function getRealOwned(matId) {
  return state.realOwned[matId] || 0;
}

function saveRealOwned() {
  const activeAcc = (typeof AccountManager !== "undefined") ? AccountManager.getActiveAccountId() : "main";
  localStorage.setItem(`${activeAcc}-inventory`, JSON.stringify(state.realOwned));
  if (activeAcc === "main") {
    localStorage.setItem("teyvat_real_owned_v1", JSON.stringify(state.realOwned));
  }
  if (typeof triggerDriveSyncStamp === "function") {
    triggerDriveSyncStamp();
  }
}

/**
 * Clasifica un material oficial para estimar la resina necesaria (estimacion aproximada).
 */
function getMatKind(matId) {
  const id = String(matId);
  const mat = getMat(id);
  const rank = mat ? mat.rank : 1;
  if (id === MORA_ID) return "mora";
  if (EXP_BOOK_IDS.includes(id)) return "exp";
  if (id === "104319") return "crown";
  if (id === "113063") return "other";
  if (id.startsWith("1043")) return "book";
  if (id.startsWith("114")) return "wdomain";
  if (id.startsWith("113")) return rank >= 5 ? "weekly" : "boss";
  return "other";
}

let _globalCondResinCache = { sig: null, value: 0 };

function getGlobalCondResinSignature() {
  let wl = 9;
  try {
    if (typeof getActiveAccountSettings === "function") {
      const s = getActiveAccountSettings();
      if (s && Number.isFinite(Number(s.wl))) wl = Number(s.wl);
    } else if (typeof state !== "undefined" && state && state.accountSettings && Number.isFinite(Number(state.accountSettings.wl))) {
      wl = Number(state.accountSettings.wl);
    }
  } catch (_) {}
  const plans = (typeof state !== "undefined" && state && Array.isArray(state.activePlans)) ? state.activePlans : [];
  const owned = (typeof state !== "undefined" && state && state.realOwned && typeof state.realOwned === "object") ? state.realOwned : {};
  const ownedKeys = Object.keys(owned).sort();
  const ownedSig = ownedKeys.map((k) => `${k}:${owned[k]}`).join(",");
  return `${wl}|${JSON.stringify(plans)}|${ownedSig}`;
}

function getCachedGlobalCondResin() {
  const sig = getGlobalCondResinSignature();
  if (_globalCondResinCache.sig === sig) {
    return _globalCondResinCache.value;
  }
  const value = (typeof FarmingEngine !== "undefined" && typeof FarmingEngine.getSeelieFarmingData === "function")
    ? (FarmingEngine.getSeelieFarmingData("all").totals.condResin || 0)
    : 0;
  _globalCondResinCache = { sig, value };
  return value;
}

function computeMissingResinForReqs(reqs) {
  return FarmingEngine.getSeelieFarmingData("all", reqs).totals.totalResin;
}

function computeGlobalMissingResin() {
  return computeMissingResinForReqs(getRequiredMaterialsMap());
}

function resinPillHtml(resin, extraCondensed) {
  const tp = (typeof I18N !== "undefined" && I18N[state.lang] && I18N[state.lang].planner) || {};
  if (resin <= 0) return `${resinImgHtml(false, 16)} ${tp.nothingPending || "Nada pendiente"}`;
  const days = Math.max(1, Math.ceil(resin / 180));
  const dWord = tp.daysWord || (days === 1 ? "día" : "días");
  let html = `${resinImgHtml(false, 16)} ${resin.toLocaleString()} • ${days} ${dWord}`;
  if (extraCondensed) html += ` &nbsp;${resinImgHtml(true, 16)} ${Math.ceil(resin / 60)}`;
  return html;
}

/* =====================================================================
   PILDORAS DE MATERIALES (ICONOS OFICIALES)
   ===================================================================== */
const MAT_KIND_ORDER = ["mora", "exp", "boss", "other", "book", "wdomain", "weekly", "crown"];

function getReqGroupAndFamily(matId) {
  const idStr = String(matId);
  const n = Number(idStr) || 0;
  const kindIdx = MAT_KIND_ORDER.indexOf(getMatKind(idStr));
  if (idStr.startsWith("1041")) return { kindIdx, sub: 0, fam: Math.floor(n / 10) };
  if (idStr.startsWith("101") || idStr === "113063") return { kindIdx, sub: 1, fam: n };
  if (idStr.startsWith("112")) return { kindIdx, sub: 2, fam: Math.floor((n - 112002) / 3) };
  if (idStr.startsWith("1043") && idStr !== "104319") {
    const fam = n < 104319 ? Math.floor((n - 104301) / 3) : 100 + Math.floor((n - 104320) / 3);
    return { kindIdx, sub: 0, fam };
  }
  if (idStr.startsWith("114")) return { kindIdx, sub: 0, fam: Math.floor((n - 114001) / 4) };
  return { kindIdx, sub: 0, fam: idStr.startsWith("10400") ? 104000 : n };
}

function sortedReqEntries(reqs) {
  return Object.entries(reqs).sort((a, b) => {
    const ga = getReqGroupAndFamily(a[0]);
    const gb = getReqGroupAndFamily(b[0]);
    if (ga.kindIdx !== gb.kindIdx) return ga.kindIdx - gb.kindIdx;
    if (ga.sub !== gb.sub) return ga.sub - gb.sub;
    if (ga.fam !== gb.fam) return ga.fam - gb.fam;
    const ra = (getMat(a[0]) && getMat(a[0]).rank) || 0;
    const rb = (getMat(b[0]) && getMat(b[0]).rank) || 0;
    if (rb !== ra) return rb - ra;
    return Number(b[0]) - Number(a[0]);
  });
}

function buildMatPillsHtml(reqs, editable) {
  const canPool = typeof computeExpPoolSummary === "function" && typeof state !== "undefined";
  const hasBooks = canPool && ["104001", "104002", "104003"].some((id) => (reqs && reqs[id]) > 0);
  const hasOres = canPool && ["104011", "104012", "104013"].some((id) => (reqs && reqs[id]) > 0);
  const expPool = hasBooks ? computeExpPoolSummary("exp_books", reqs, state.realOwned) : null;
  const orePool = hasOres ? computeExpPoolSummary("weapon_ores", reqs, state.realOwned) : null;

  return sortedReqEntries(reqs)
    .map(([matId, reqQty]) => {
      const idStr = String(matId);
      const mat = getMat(idStr);
      const owned = getRealOwned(idStr);
      const pool = ["104001", "104002", "104003"].includes(idStr)
        ? expPool
        : (["104011", "104012", "104013"].includes(idStr) ? orePool : null);
      const equivCovered = !!(pool && reqQty > 0 && pool.deficits[idStr] <= 0 && owned < reqQty);
      const done = owned >= reqQty || equivCovered;
      const equivAdd = (pool && idStr === pool.topId && pool.craftable[idStr] > 0 && owned < reqQty)
        ? pool.craftable[idStr]
        : 0;
      const name = escapeHtml(mat ? mat.name : idStr);
      const title = equivCovered
        ? `${name} — Cubierto por equivalencia de EXP`
        : (equivAdd > 0 ? `${name} (+${equivAdd.toLocaleString()} equiv. de menores)` : name);
      const ownedHtml = editable
        ? `<input type="number" min="0" class="mat-owned-input" data-matid="${idStr}" value="${owned}" title="Cantidad que tienes de ${name}" />`
        : `<span>${owned.toLocaleString()}</span>`;
      const eqTag = (!editable && equivAdd > 0)
        ? `<span class="lvlup-synth-tag" title="Equivalente de niveles menores">+${equivAdd.toLocaleString()} eq.</span>`
        : "";
      return `
        <div class="mat-pill ${done ? "done" : "missing"}" title="${title}">
          <img src="${mat ? mat.icon : ""}" alt="${name}" onerror="this.style.visibility='hidden'" />
          ${ownedHtml}
          <span class="mat-pill-req">/ ${reqQty.toLocaleString()}</span>
          ${eqTag}
        </div>`;
    })
    .join("");
}

/* ---------- Pestana ARMA: iconos de las armas mejorables y materiales completos ---------- */
function selectDraftWeapon(weaponKey) {
  const d = state.cfgDraft;
  if (!d) return;
  d.weaponKey = weaponKey;
  if (weaponKey !== "none" && (d.weapTarState || 0) === 0) d.weapTarState = MAX_LEVEL_STATE;
  updateCharConfigModalUI();
}

function renderWeaponIconGrid(weapons, selectedKey) {
  const grid = document.getElementById("cfgWeaponGrid");
  const info = state.cfgDraft ? getRosterCharInfo(state.cfgDraft.key) : null;
  const typeIcon = info ? `assets/weapon_types/${info.weapon.toLowerCase()}.png` : "";
  const noneSelected = !selectedKey || selectedKey === "none";
  grid.innerHTML =
    `<button type="button" class="weapon-icon-btn none ${noneSelected ? "selected" : ""}" data-weapname="none" title="Sin arma equipada">
       <img src="${typeIcon}" alt="Sin arma" style="opacity:0.35;" onerror="this.style.visibility='hidden'" />
     </button>` +
    weapons
      .map((w) => {
        const curLang = (typeof state !== "undefined" && state.lang) || "es";
        const dispWName = (typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(w.name, curLang) : w.name;
        return `
        <button type="button" class="weapon-icon-btn r${w.rarity} ${selectedKey === w.name ? "selected" : ""}" data-weapname="${escapeHtml(w.name)}" title="${escapeHtml(dispWName)} (${w.rarity}★)">
          <img src="${w.icon}" alt="${escapeHtml(dispWName)}" loading="lazy" onerror="this.style.visibility='hidden'" />
        </button>`;
      })
      .join("");
  grid.querySelectorAll(".weapon-icon-btn").forEach((btn) => {
    btn.addEventListener("click", () => selectDraftWeapon(btn.dataset.weapname));
  });
}

function weaponLevelLabel(stateIdx) {
  const s = REAL_LEVEL_14_STATES[stateIdx] || REAL_LEVEL_14_STATES[0];
  return `${s.lv}${s.ascended ? "✦" : ""}`;
}

function renderWeaponFullMats(weapon) {
  const el = document.getElementById("cfgWeaponFullMats");
  const d = state.cfgDraft;
  const pm = getPlannerModalI18n();
  if (!weapon || !d) {
    el.innerHTML = `<div class="weapon-full-mats-title">${escapeHtml(pm.pickWeaponHint)}</div>`;
    return;
  }
  const from = d.weapCurState || 0;
  const to = Math.max(from, d.weapTarState || 0);
  const range = `${pm.lvPrefix} ${weaponLevelLabel(from)} → ${weaponLevelLabel(to)}`;
  const curLang = (typeof state !== "undefined" && state.lang) || "es";
  const dispWeapName = (typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(weapon.name, curLang) : weapon.name;
  if (to <= from) {
    el.innerHTML = `<div class="weapon-full-mats-title">${escapeHtml(dispWeapName)}: ${escapeHtml(pm.weapSameLvl)} (${range}). ${escapeHtml(pm.noMatsNeeded)}</div>`;
    return;
  }
  const req = {};
  const steps = weapon.rarity >= 5 ? REAL_WEAP5_ORE_STEPS : (weapon.rarity === 3 && typeof REAL_WEAP3_ORE_STEPS !== "undefined" ? REAL_WEAP3_ORE_STEPS : REAL_WEAP4_ORE_STEPS);
  addLevelStepsToReq((id, qty) => { if (id && qty > 0) req[id] = (req[id] || 0) + qty; }, from, to, steps, weapon.ascensionCosts);
  el.innerHTML = `
    <div class="weapon-full-mats-title">${escapeHtml(dispWeapName)}: ${escapeHtml(pm.weapUpMats)} (${range})</div>
    <div class="mat-pill-wrap">${buildMatPillsHtml(req, true)}</div>`;
  el.querySelectorAll(".mat-owned-input").forEach((inp) => {
    inp.addEventListener("change", () => {
      state.realOwned[inp.dataset.matid] = Math.max(0, parseInt(inp.value || "0", 10) || 0);
      saveRealOwned();
      updateCharConfigModalUI();
    });
  });
}

/* =====================================================================
   MODAL 1: CATALOGO OFICIAL
   ===================================================================== */
function renderRosterModalGrid() {
  applyPlannerModalStaticTranslations();
  const gridEl = document.getElementById("rosterModalGrid");
  gridEl.innerHTML = "";

  const addedKeys = new Set(state.activePlans.filter((p) => p.kind === "character").map((p) => p.key));
  const f = state.rosterModalFilter;
  const search = f.search ? f.search.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : "";

  // Botón/Tile especial para crear personaje personalizado

  if (!f.hideAdded || !addedKeys.size) {

    const customTile = document.createElement("div");

    customTile.className = "seelie-roster-tile seelie-roster-custom-tile";

    customTile.title = "Crear un personaje base / personalizado";

    customTile.innerHTML = `

      <div class="seelie-roster-portrait seelie-custom-portrait-card">

        <div class="seelie-custom-plus-badge">

          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>

        </div>

        <span class="seelie-custom-tag-badge">BASE</span>

      </div>

      <div class="seelie-roster-name" style="color:#34d399;font-weight:800;">+ Personalizado</div>

    `;

    customTile.addEventListener("click", () => {

      closeRosterModal();

      openCustomTypeModal();

    });

    gridEl.appendChild(customTile);

  }



  // Incluir personajes personalizados del usuario en la búsqueda y catálogo

  const userCustomChars = (state.activePlans || [])

    .filter((p) => p.kind === "character" && p.isCustom && p.customConfig)

    .map((p) => buildCustomCharacterObject(p.customConfig))

    .filter(Boolean);



  const allAvailableChars = [...userCustomChars, ...REAL_CHAR_LIST];



function matchesPlannerCharAlias(search, plain) {
  if (!search || !plain) return false;
  const s = search.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  const p = plain.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (p.includes(s)) return true;
  const aliasPairs = [
    [["columbina", "damselette"], ["colombina", "columbina"]],
    [["anastasya", "anastasia", "tsaritsa", "zarina"], ["anastasia", "anastasya"]],
    [["danica"], ["danica"]],
    [["valeriy", "valeri"], ["valeri", "valeriy"]],
    [["sucrose", "sacarosa"], ["sacarosa", "sucrose"]],
    [["arlechino", "arlecchino"], ["arlecchino"]],
    [["scaramouche", "wanderer"], ["trotamundos", "wanderer"]],
    [["childe", "tartaglia"], ["tartaglia"]],
    [["baal", "ei", "raiden"], ["raiden"]],
    [["alhaitham", "alhacen"], ["alhacen", "alhaitham"]],
    [["marionette", "sandrone"], ["sandrone"]],
    [["traveler", "traveller", "aether", "lumine", "viajera", "viajero"], ["viajero"]]
  ];
  for (let i = 0; i < aliasPairs.length; i++) {
    const [queries, targets] = aliasPairs[i];
    if (queries.some(q => q.includes(s) || s.includes(q)) && targets.some(t => p.includes(t))) {
      return true;
    }
  }
  return false;
}

  const filtered = allAvailableChars.filter((ch) => {
    if (f.element && ch.element !== f.element) return false;
    if (f.weapon && ch.weapon !== f.weapon) return false;
    if (f.rarity && ch.rarity !== f.rarity) return false;
    if (f.hideAdded && addedKeys.has(ch.name)) return false;
    if (search) {
      const curLang = (typeof state !== "undefined" && state.lang) || "es";
      const plain = ch.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const trans = (typeof getCharacterTranslatedName === "function") ? getCharacterTranslatedName(ch.name, curLang).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : "";
      let matches = plain.includes(search) || trans.includes(search) || matchesPlannerCharAlias(search, plain) || (ch.sharedProgression === "traveler" && ["traveler", "traveller", "aether", "lumine", "viajera"].some(alias => alias.includes(search)));
      if (!matches) return false;
    }
    return true;
  });

  filtered.forEach((ch) => {
    const info = getRosterCharInfo(ch.name);
    const existingPlan = state.activePlans.find((p) => p.kind === "character" && p.key === ch.name);
    const tile = document.createElement("div");
    tile.className = "seelie-roster-tile";
    const curLang = (typeof state !== "undefined" && state.lang) || "es";
    const dispName = (typeof getCharacterTranslatedName === "function") ? getCharacterTranslatedName(ch.name, curLang) : ch.name;
    tile.title = `${dispName} (${ch.element}, ${ch.rarity}★, ${getWeaponTypeLabel(ch.weapon)})`;
    const addedBadgeHtml = existingPlan ? `<span class="seelie-roster-added-tag">C${existingPlan.constellation || 0}</span>` : "";
    tile.innerHTML = `
      <div class="seelie-roster-portrait rar-bg-${info.rarity}">
        ${addedBadgeHtml}
        <img src="${info.icon}" alt="${escapeHtml(dispName)}" loading="lazy" onerror="this.onerror=null;this.src='${info.fallbackAvatar}';" />
        <span class="seelie-roster-el-badge" title="${info.element}">${elementImgHtml(info.element, 18)}</span>
      </div>
      <div class="seelie-roster-name">${escapeHtml(dispName)}</div>
    `;
    tile.addEventListener("click", () => {
      closeRosterModal();
      openCharConfigModal(ch.name, true);
    });
    gridEl.appendChild(tile);
  });

  if (filtered.length === 0) {
    const pm = getPlannerModalI18n();
    gridEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:#94a3b8;padding:1.5rem;">${escapeHtml(pm.noCharMatch)}</div>`;
  }
}

/* =====================================================================
   MODAL 2: CONFIGURACION DEL PERSONAJE
   ===================================================================== */
function openCharConfigModal(charName, openedFromRoster) {
  applyPlannerModalStaticTranslations();
  state.cfgOpenedFromRoster = !!openedFromRoster;
  const existing = state.activePlans.find((p) => p.kind === "character" && p.key === charName);
  const limits = getArProgressionLimits();

  if (existing) {
    state.cfgDraft = JSON.parse(JSON.stringify(existing));
    if (!state.cfgDraft.talInc) state.cfgDraft.talInc = [true, true, true];
  } else {
    state.cfgDraft = {
      uid: `plan_${Date.now()}`, kind: "character", key: charName, active: true,
      constellation: 0, notes: "", curState: 0, tarState: limits.maxStateIdx, incLevel: true,
      talCur: [1, 1, 1], talTar: [Math.min(1, limits.maxTalent), Math.min(8, limits.maxTalent), Math.min(8, limits.maxTalent)], talInc: [true, true, true],
      weaponKey: "none", weapRefine: 1, weapCurState: 0, weapTarState: limits.maxStateIdx, incWeapon: true
    };
  }

  if (isTravelerPlan(state.cfgDraft)) {
    const shared = state.activePlans.find(isTravelerPlan);
    if (shared) {
      state.cfgDraft.curState = shared.curState;
      state.cfgDraft.tarState = shared.tarState;
      state.cfgDraft.incLevel = shared.incLevel;
    }
  }
  state.cfgOriginalSnapshot = JSON.stringify(state.cfgDraft);
  closeAllLevelPopovers();
  state.cfgActiveTab = "level";
  document.querySelectorAll("[data-cfgtab]").forEach((b) => b.classList.toggle("active", b.dataset.cfgtab === "level"));
  ["level", "talents", "weapon"].forEach((paneKey) => {
    const pane = document.getElementById(`cfgTabPane-${paneKey}`);
    if (pane) pane.style.display = paneKey === "level" ? "block" : "none";
  });

  document.getElementById("seelieCharConfigModal").classList.add("open");
  updateCharConfigModalUI();
}

function closeCharConfigModal(autoSave = true, forceSave = false) {
  closeAllLevelPopovers();
  const modalEl = document.getElementById("seelieCharConfigModal");
  if (modalEl) modalEl.classList.remove("open");
  const d = state.cfgDraft;
  const origSnap = state.cfgOriginalSnapshot;
  state.cfgDraft = null;
  state.cfgOriginalSnapshot = null;
  const hasChanges = !origSnap || (d && JSON.stringify(d) !== origSnap);
  if (autoSave && d && (forceSave || hasChanges)) {
    syncTravelerLevel(d);
    const idx = state.activePlans.findIndex((p) => p.kind === "character" && p.key === d.key);
    if (idx !== -1) {
      state.activePlans[idx] = JSON.parse(JSON.stringify(d));
    } else {
      state.activePlans.unshift(JSON.parse(JSON.stringify(d)));
    }
    try {
      savePlansToStorage();
    } catch (err) {
      console.error("Error al guardar planes de personaje:", err);
    }
  }
}

function updateCharConfigModalUI() {
  applyPlannerModalStaticTranslations();
  const d = state.cfgDraft;
  if (!d) return;
  const info = getRosterCharInfo(d.key);
  if (!info) return;
  const pm = getPlannerModalI18n();

  // 1. Cabecera: Namecard oficial + avatar + elemento real
  const bannerGradient = ELEMENT_BANNERS[info.element] || ELEMENT_BANNERS.Hydro;
  document.getElementById("cfgModalBanner").style.background = info.namecard
    ? `linear-gradient(90deg, rgba(10,14,25,0.82) 0%, rgba(10,14,25,0.35) 100%), url('${info.namecard}') center/cover no-repeat, ${bannerGradient}`
    : bannerGradient;

  document.getElementById("cfgModalAvatarWrap").className = `seelie-config-avatar rar-bg-${info.rarity}`;
  const avatarImg = document.getElementById("cfgModalAvatarImg");
  avatarImg.src = info.icon;
  avatarImg.onerror = () => { avatarImg.onerror = null; avatarImg.src = info.fallbackAvatar; };
  document.getElementById("cfgModalElBadge").innerHTML = elementImgHtml(info.element, 18);
  const curLang = (typeof state !== "undefined" && state.lang) || "es";
  const pExtra = getPlannerExtraCopy(curLang);
  const dispCharName = (typeof getCharacterTranslatedName === "function") ? getCharacterTranslatedName(d.key, curLang) : d.key;
  const pendingCount = d.isCustom ? getCustomPendingCount(d.customConfig) : 0;
  document.getElementById("cfgModalCharName").textContent = `${dispCharName.toUpperCase()}${pendingCount ? ` · ${pExtra.partialCalc}` : ""}`;
  document.getElementById("btnCfgToggleActive").classList.toggle("off", d.active === false);

  const editBaseBtn = document.getElementById("btnCfgEditCustomBase");
  if (editBaseBtn) {
    if (d.isCustom) {
      editBaseBtn.style.display = "inline-flex";
      editBaseBtn.onclick = (e) => {
        e.stopPropagation();
        closeCharConfigModal(true);
        openCustomCharModal(d.key);
      };
    } else {
      editBaseBtn.style.display = "none";
      editBaseBtn.onclick = null;
    }
  }
  const promoteBtn = document.getElementById("btnCfgPromoteOfficial");
  if (promoteBtn) {
    if (d.isCustom) {
      promoteBtn.style.display = "inline-flex";
      promoteBtn.onclick = (e) => {
        e.stopPropagation();
        const key = d.key;
        closeCharConfigModal(true);
        openPromoteOfficialModal(key);
      };
    } else {
      promoteBtn.style.display = "none";
      promoteBtn.onclick = null;
    }
  }

  // 2. Notas, constelacion y favorito
  document.getElementById("cfgModalNotes").value = d.notes || "";
  document.getElementById("cfgModalConstVal").textContent = `C${d.constellation || 0}`;
  const starBtn = document.getElementById("btnCfgToggleStar");
  const isStarred = state.starredChars.includes(d.key);
  starBtn.classList.toggle("active", isStarred);
  starBtn.style.color = isStarred ? "#fbbf24" : "#cbd5e1";

  // 3. Pestana NIVEL (sin recorte silencioso: advertir inline si alguna meta supera el AR actual)
  const limits = getArProgressionLimits();
  const talExceedsAr = Array.isArray(d.talTar) && d.talTar.some((lvl, idx) => {
    const bonus = getTalentConstBonus(d.key, idx, d.constellation);
    return Math.max(1, (lvl || 1) - bonus) > limits.maxTalent;
  });
  const exceedsArLimit = limits.ar < 50 && (
    (d.tarState || 0) > limits.maxStateIdx ||
    (d.weapTarState || 0) > limits.maxStateIdx ||
    talExceedsAr
  );

  const arBadge = document.getElementById("cfgModalArLimitBadge");
  if (arBadge) {
    if (limits.ar < 50) {
      arBadge.style.display = "inline-block";
      arBadge.textContent = formatPlannerText(exceedsArLimit ? pExtra.arCapExceed : pExtra.arCapInfo, limits);
      arBadge.title = formatPlannerText(pExtra.arCapCharTooltip, limits);
    } else {
      arBadge.style.display = "none";
    }
  }

  document.getElementById("cfgIncludeLevelCheck").checked = d.incLevel !== false;
  document.getElementById("previewCurCharLvlCircle").innerHTML = levelCircleInnerHtml(d.curState);
  document.getElementById("previewTarCharLvlCircle").innerHTML = levelCircleInnerHtml(d.tarState);
  document.getElementById("cfgTabPane-level").style.setProperty("opacity", "1");
  document.getElementById("btnOpenCurCharLvlPopover").style.opacity = d.incLevel === false ? "0.45" : "1";
  document.getElementById("btnOpenTarCharLvlPopover").style.opacity = d.incLevel === false ? "0.45" : "1";

  // 4. Pestana TALENTOS: los 3 talentos oficiales, con soporte de constelaciones (+3 hasta Nv. 13)
  const talContainer = document.getElementById("cfgTalentsRowsContainer");
  const makeTalentLevelOptions = (selected, bonus) => {
    const maxLv = bonus > 0 ? 13 : 10;
    const maxAllowedByAr = limits.maxTalent;
    const opts = [];
    for (let n = 1; n <= maxLv; n++) {
      const baseLv = Math.max(1, n - bonus);
      const reqAr = TALENT_REQ_AR[baseLv - 1] || 1;
      const exceedsAr = baseLv > maxAllowedByAr;
      let label = `${pm.lvPrefix} ${n}`;
      if (exceedsAr) {
        label += ` (Req. AR ${reqAr})`;
      } else if (bonus > 0 && n === 13) {
        label = `${pm.lvPrefix} 13 (${pm.crown})`;
      } else if (n === 10) {
        label = `${pm.lvPrefix} 10 (${pm.crown})`;
      }
      opts.push(`<option value="${n}" ${selected === n ? "selected" : ""} ${exceedsAr ? 'disabled style="color:#64748b;background:#1e293b;"' : ""}>${label}</option>`);
    }
    return opts.join("");
  };

  talContainer.innerHTML = info.talents
    .slice(0, 3)
    .map((tal, t) => {
      const included = !d.talInc || d.talInc[t] !== false;
      const bonus = getTalentConstBonus(d.key, t, d.constellation);
      const reqC = getTalentRequiredConstellation(d.key, t);
      const maxAllowed = bonus > 0 ? 13 : 10;
      // No recortar silenciosamente si la meta supera el AR actual; solo acotar al tope físico de constelación
      if (d.talCur[t] > maxAllowed) d.talCur[t] = maxAllowed;
      if (d.talTar[t] > maxAllowed) d.talTar[t] = maxAllowed;

      // Solo mostrar badge cuando la constelación realmente está activa
      const tagHtml = (bonus > 0 && reqC !== null)
        ? `<span class="seelie-const-talent-tag active" title="C${reqC} (+3)">C${reqC} (+3)</span>`
        : "";

      const incAria = escapeHtml(formatPlannerText(pExtra.talIncludeAria, { name: tal.name }));
      const curAria = escapeHtml(formatPlannerText(pExtra.talCurAria, { name: tal.name }));
      const tarAria = escapeHtml(formatPlannerText(pExtra.talTarAria, { name: tal.name }));
      return `
        <div class="seelie-talent-real-row ${included ? "" : "disabled-part"}" style="grid-template-columns:auto auto 1fr 88px auto 88px;gap:0.45rem;">
          <label class="cfg-tal-inc-wrap" style="display:inline-flex;align-items:center;justify-content:center;min-width:38px;min-height:38px;margin:-4px;border-radius:8px;cursor:pointer;" title="${incAria}">
            <input type="checkbox" class="cfg-tal-inc" data-tidx="${t}" aria-label="${incAria}" ${included ? "checked" : ""} style="accent-color:#3b82f6;width:18px;height:18px;cursor:pointer;" />
          </label>
          <div class="seelie-talent-icon-circle"><img src="${tal.icon}" alt="${escapeHtml(tal.name)}" onerror="this.style.visibility='hidden'" /></div>
          <div style="min-width:0;overflow:hidden;">
            <div style="font-size:0.83rem;font-weight:800;color:#e2e8f0;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${escapeHtml(tal.name)}">
              ${escapeHtml(tal.name)}
            </div>
            <div style="font-size:0.7rem;color:#94a3b8;display:flex;align-items:center;gap:0.35rem;margin-top:1px;">
              <span>${escapeHtml(getTalentRoleLabel(t))}</span>
              ${tagHtml}
            </div>
          </div>
          <select class="seelie-big-level-select cfg-tal-cur" data-tidx="${t}" aria-label="${curAria}" style="padding:0.35rem 0.2rem;font-size:0.82rem;text-align:center;width:100%;">${makeTalentLevelOptions(d.talCur[t] || 1, bonus)}</select>
          <span style="font-weight:900;color:#94a3b8;padding:0 1px;">»</span>
          <select class="seelie-big-level-select cfg-tal-tar" data-tidx="${t}" aria-label="${tarAria}" style="padding:0.35rem 0.2rem;font-size:0.82rem;text-align:center;width:100%;">${makeTalentLevelOptions(d.talTar[t] || 1, bonus)}</select>
        </div>`;
    })
    .join("");

  talContainer.querySelectorAll(".cfg-tal-inc").forEach((chk) => {
    chk.addEventListener("change", () => {
      const t = parseInt(chk.dataset.tidx, 10);
      if (!d.talInc) d.talInc = [true, true, true];
      d.talInc[t] = chk.checked;
      updateCharConfigModalUI();
    });
  });
  talContainer.querySelectorAll(".cfg-tal-cur").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const t = parseInt(sel.dataset.tidx, 10);
      d.talCur[t] = parseInt(e.target.value, 10);
      if (d.talTar[t] < d.talCur[t]) d.talTar[t] = d.talCur[t];
      updateCharConfigModalUI();
    });
  });
  talContainer.querySelectorAll(".cfg-tal-tar").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const t = parseInt(sel.dataset.tidx, 10);
      d.talTar[t] = Math.max(d.talCur[t], parseInt(e.target.value, 10));
      updateCharConfigModalUI();
    });
  });

  // 5. Pestana ARMA: solo armas mejorables del tipo del personaje (seleccion por icono)
  const typeWeapons = getPlannerWeapons()
    .filter((w) => w.type === info.weapon)
    .sort((a, b) => b.rarity - a.rarity || a.name.localeCompare(b.name, "es"));

  const curWeapon = getWeaponInfo(d.weaponKey);
  const weapIcon = document.getElementById("cfgWeaponIconPreview");
  weapIcon.src = curWeapon ? curWeapon.icon : `assets/weapon_types/${info.weapon.toLowerCase()}.png`;
  const dispWpName = curWeapon ? ((typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(curWeapon.name, curLang) : curWeapon.name) : "";
  document.getElementById("cfgWeaponNameLabel").innerHTML = curWeapon
    ? `${escapeHtml(dispWpName)} <span class="weapon-name-rarity r${curWeapon.rarity}">${curWeapon.rarity}★</span>`
    : `<span style="color:#94a3b8;">${escapeHtml(pm.noWeaponEquipped)} (${escapeHtml(getWeaponTypeLabel(info.weapon))})</span>`;
  renderWeaponIconGrid(typeWeapons, d.weaponKey);
  renderWeaponFullMats(curWeapon);
  document.getElementById("cfgWeapRefVal").textContent = `R${d.weapRefine || 1}`;
  document.getElementById("cfgIncludeWeaponCheck").checked = d.incWeapon !== false;
  document.getElementById("previewCurWeapLvlCircle").innerHTML = levelCircleInnerHtml(d.weapCurState || 0);
  document.getElementById("previewTarWeapLvlCircle").innerHTML = levelCircleInnerHtml(d.weapTarState || 0);
  const weapOpacity = d.incWeapon === false || !curWeapon ? "0.45" : "1";
  document.getElementById("btnOpenCurWeapLvlPopover").style.opacity = weapOpacity;
  document.getElementById("btnOpenTarWeapLvlPopover").style.opacity = weapOpacity;

  // 6. Resina PERSONAJE vs TOTAL + vista previa de materiales (con cantidades editables)
  const charReqs = computePlanRequirements(d);
  const charResin = computeMissingResinForReqs(charReqs);
  document.getElementById("cfgModalCharResinPill").innerHTML = resinPillHtml(charResin, false);

  const totalReqs = { ...charReqs };
  state.activePlans.forEach((p) => {
    if (p.active === false) return;
    if (p.kind === "character" && p.key === d.key) return;
    Object.entries(computePlanRequirements(p)).forEach(([m, q]) => { totalReqs[m] = (totalReqs[m] || 0) + q; });
  });
  document.getElementById("cfgModalTotalResinPill").innerHTML = resinPillHtml(computeMissingResinForReqs(totalReqs), true);

  renderMatSection(
    document.getElementById("cfgModalMaterialsPreview"),
    computePlanRequirements(d, ["level"]),
    pm.lvlMatsTitle,
    d.incLevel === false ? pm.lvlDisabledMsg : pm.lvlPickHigherMsg
  );
  renderMatSection(
    document.getElementById("cfgTalentMaterialsPreview"),
    computePlanRequirements(d, ["talents"]),
    pm.talMatsTitle,
    pm.talPickHigherMsg
  );
}

/** Pinta un bloque de pildoras de materiales editables, o un mensaje si no hay nada pendiente. */
function renderMatSection(el, reqs, title, emptyMsg) {
  if (!el) return;
  if (Object.keys(reqs).length === 0) {
    el.innerHTML = `<div style="text-align:center;color:#94a3b8;font-size:0.8rem;padding:0.4rem;">${emptyMsg}</div>`;
    return;
  }
  el.innerHTML = `
    <div style="font-size:0.78rem;color:#94a3b8;font-weight:700;margin-bottom:0.4rem;text-align:center;">${title}</div>
    <div class="mat-pill-wrap" style="max-height:300px;overflow-y:auto;">${buildMatPillsHtml(reqs, true)}</div>`;
  el.querySelectorAll(".mat-owned-input").forEach((inp) => {
    inp.addEventListener("change", () => {
      state.realOwned[inp.dataset.matid] = Math.max(0, parseInt(inp.value || "0", 10) || 0);
      saveRealOwned();
      updateCharConfigModalUI();
    });
  });
}

/* ---------- Popover de 14 circulos (con y sin ascension) ---------- */
const LEVEL_POPOVERS = {
  charCur: { pop: "charLevel14Popover", grid: "charLevel14Grid", title: "charLevel14PopoverTitle", trigger: "btnOpenCurCharLvlPopover", pane: "cfgTabPane-level", field: "curState", other: "tarState", isCur: true, labelKey: "popCharCur" },
  charTar: { pop: "charLevel14Popover", grid: "charLevel14Grid", title: "charLevel14PopoverTitle", trigger: "btnOpenTarCharLvlPopover", pane: "cfgTabPane-level", field: "tarState", other: "curState", isCur: false, labelKey: "popCharTar" },
  weapCur: { pop: "weapLevel14Popover", grid: "weapLevel14Grid", title: "weapLevel14PopoverTitle", trigger: "btnOpenCurWeapLvlPopover", pane: "cfgTabPane-weapon", field: "weapCurState", other: "weapTarState", isCur: true, labelKey: "popWeapCur" },
  weapTar: { pop: "weapLevel14Popover", grid: "weapLevel14Grid", title: "weapLevel14PopoverTitle", trigger: "btnOpenTarWeapLvlPopover", pane: "cfgTabPane-weapon", field: "weapTarState", other: "weapCurState", isCur: false, labelKey: "popWeapTar" },
  soloWeapCur: { pop: "soloWeapLevel14Popover", grid: "soloWeapLevel14Grid", title: "soloWeapLevel14PopoverTitle", trigger: "btnOpenCurSoloWeapLvlPopover", pane: "soloWeapModalMaterialsPreview", field: "curState", other: "tarState", isCur: true, isSolo: true, labelKey: "popWeapCur" },
  soloWeapTar: { pop: "soloWeapLevel14Popover", grid: "soloWeapLevel14Grid", title: "soloWeapLevel14PopoverTitle", trigger: "btnOpenTarSoloWeapLvlPopover", pane: "soloWeapModalMaterialsPreview", field: "tarState", other: "curState", isCur: false, isSolo: true, labelKey: "popWeapTar" }
};
let openLevelPopoverKey = null;

function closeAllLevelPopovers() {
  ["charLevel14Popover", "weapLevel14Popover", "soloWeapLevel14Popover"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("open");
  });
  document.querySelectorAll(".seelie-level-trigger-box").forEach((b) => b.classList.remove("active-open"));
  openLevelPopoverKey = null;
}

function openLevelPopover(key) {
  const cfg = LEVEL_POPOVERS[key];
  if (!cfg) return;
  const d = cfg.isSolo ? state.soloWeapDraft : state.cfgDraft;
  if (!d) return;
  if (openLevelPopoverKey === key) { closeAllLevelPopovers(); return; }
  closeAllLevelPopovers();
  if (!cfg.isSolo && cfg.field.startsWith("weap") && (!getWeaponInfo(d.weaponKey))) return; // sin arma no hay nivel que elegir

  const pop = document.getElementById(cfg.pop);
  const grid = document.getElementById(cfg.grid);
  const triggerEl = document.getElementById(cfg.trigger);
  const paneEl = document.getElementById(cfg.pane);
  if (!pop || !grid || !triggerEl || !paneEl) return;
  const pm = getPlannerModalI18n();
  document.getElementById(cfg.title).textContent = pm[cfg.labelKey] || cfg.labelKey;

  const current = d[cfg.field] || 0;
  const minAllowed = cfg.isCur ? 0 : d[cfg.other] || 0;
  const limits = getArProgressionLimits();

  grid.innerHTML = REAL_LEVEL_14_STATES.map((s) => {
    const exceedsAr = s.idx > limits.maxStateIdx;
    const belowMin = s.idx < minAllowed;
    const disabled = belowMin || exceedsAr;
    const reqAr = STATE_REQ_AR[s.idx] || 1;
    let title = `${pm.lvPrefix} ${s.lv} (${s.ascended ? pm.ascendedWord : pm.unascendedWord})`;
    if (exceedsAr) {
      title += ` — Bloqueado por AR (Requiere AR ${reqAr}, tu AR actual es ${limits.ar})`;
    }
    const extraStyle = exceedsAr
      ? "opacity:0.22;cursor:not-allowed;filter:grayscale(1);"
      : (belowMin ? "opacity:0.3;cursor:not-allowed;" : "");
    return `<button type="button" class="seelie-14-circle-btn ${s.idx === current ? "selected" : ""} ${s.idx === 12 ? "col-start-2" : ""}" data-lvidx="${s.idx}" ${disabled ? `disabled style="${extraStyle}"` : ""} title="${title}">${levelCircleInnerHtml(s.idx)}</button>`;
  }).join("");

  grid.querySelectorAll("[data-lvidx]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.lvidx, 10);
      d[cfg.field] = idx;
      if (cfg.isCur && (d[cfg.other] || 0) < idx) d[cfg.other] = idx;
      closeAllLevelPopovers();
      if (cfg.isSolo) {
        updateSoloWeaponConfigModalUI();
      } else {
        updateCharConfigModalUI();
      }
    });
  });

  pop.classList.add("open");
  triggerEl.classList.add("active-open");
  openLevelPopoverKey = key;
  positionFloatingPopover(pop, triggerEl, paneEl);
}

/**
 * Coloca el popover flotante al costado del modal (derecha, luego izquierda) alineado con el boton.
 * Si no hay espacio lateral, lo pone arriba o abajo del boton. Siempre queda dentro de la pantalla.
 */
function positionFloatingPopover(pop, triggerEl, paneEl) {
  if (pop.parentElement !== document.body) document.body.appendChild(pop);
  pop.classList.add("floating");
  const margin = 10;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const tr = triggerEl.getBoundingClientRect();
  const modalEl = paneEl.closest(".modal-content, .modal-box, [role='dialog']") || paneEl;
  const mr = modalEl.getBoundingClientRect();
  const pw = pop.offsetWidth;
  const ph = pop.offsetHeight;
  const clampTop = (t) => Math.max(margin, Math.min(t, vh - ph - margin));
  const clampLeft = (l) => Math.max(margin, Math.min(l, vw - pw - margin));

  let left;
  let top = clampTop(tr.top + tr.height / 2 - ph / 2);
  if (mr.right + margin + pw <= vw - margin) {
    left = mr.right + margin;
  } else if (mr.left - margin - pw >= margin) {
    left = mr.left - margin - pw;
  } else {
    left = clampLeft(tr.left + tr.width / 2 - pw / 2);
    top = tr.bottom + 6 + ph <= vh - margin ? tr.bottom + 6 : clampTop(tr.top - 6 - ph);
  }
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

/* ---------- Eventos propios del modal de configuracion ---------- */
function initCfgModalExtras() {
  const bindPopover = (btnId, key) => {
    document.getElementById(btnId).addEventListener("click", (e) => {
      e.stopPropagation();
      openLevelPopover(key);
    });
  };
  bindPopover("btnOpenCurCharLvlPopover", "charCur");
  bindPopover("btnOpenTarCharLvlPopover", "charTar");
  bindPopover("btnOpenCurWeapLvlPopover", "weapCur");
  bindPopover("btnOpenTarWeapLvlPopover", "weapTar");
  document.getElementById("btnCloseCharLvlPopover").addEventListener("click", closeAllLevelPopovers);
  document.getElementById("btnCloseWeapLvlPopover").addEventListener("click", closeAllLevelPopovers);
  document.addEventListener("click", (e) => {
    if (openLevelPopoverKey && !e.target.closest(".seelie-14-popover")) closeAllLevelPopovers();
  });
  const repositionOpenPopover = (e) => {
    if (!openLevelPopoverKey) return;
    if (e && e.target && e.target.closest && e.target.closest(".seelie-14-popover")) return;
    const cfg = LEVEL_POPOVERS[openLevelPopoverKey];
    positionFloatingPopover(document.getElementById(cfg.pop), document.getElementById(cfg.trigger), document.getElementById(cfg.pane));
  };
  window.addEventListener("resize", repositionOpenPopover);
  document.addEventListener("scroll", repositionOpenPopover, true);

  document.querySelectorAll("[data-cfgtab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", closeAllLevelPopovers);
  });

  document.getElementById("cfgIncludeLevelCheck").addEventListener("change", (e) => {
    if (!state.cfgDraft) return;
    state.cfgDraft.incLevel = e.target.checked;
    updateCharConfigModalUI();
  });
  document.getElementById("cfgIncludeWeaponCheck").addEventListener("change", (e) => {
    if (!state.cfgDraft) return;
    state.cfgDraft.incWeapon = e.target.checked;
    updateCharConfigModalUI();
  });

  document.querySelectorAll("[data-talpreset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = state.cfgDraft;
      if (!d) return;
      const limits = getArProgressionLimits();
      const parts = btn.dataset.talpreset.split(",").map((n) => parseInt(n, 10));
      d.talTar = [0, 1, 2].map((i) => {
        const bonus = getTalentConstBonus(d.key, i, d.constellation);
        const baseTarget = parts[i];
        const effectiveTarget = bonus > 0 && baseTarget > 1 ? Math.min(13, baseTarget + bonus) : baseTarget;
        const maxAllowedByAr = limits.maxTalent + (bonus > 0 ? bonus : 0);
        return Math.min(maxAllowedByAr, Math.max(d.talCur[i], effectiveTarget));
      });
      d.talInc = [true, true, true];
      updateCharConfigModalUI();
    });
  });

  document.getElementById("btnConstPrev").addEventListener("click", () => {
    if (!state.cfgDraft) return;
    const cur = state.cfgDraft.constellation || 0;
    if (cur > 0) {
      state.cfgDraft.constellation = cur - 1;
      updateCharConfigModalUI();
    }
  });
  document.getElementById("btnConstNext").addEventListener("click", () => {
    if (!state.cfgDraft) return;
    const cur = state.cfgDraft.constellation || 0;
    if (cur < 6) {
      state.cfgDraft.constellation = cur + 1;
      updateCharConfigModalUI();
    }
  });
  document.getElementById("cfgModalNotes").addEventListener("input", (e) => {
    if (state.cfgDraft) state.cfgDraft.notes = e.target.value;
  });

  document.getElementById("btnWeapRefPrev").addEventListener("click", () => {
    if (!state.cfgDraft) return;
    state.cfgDraft.weapRefine = Math.max(1, (state.cfgDraft.weapRefine || 1) - 1);
    updateCharConfigModalUI();
  });
  document.getElementById("btnWeapRefNext").addEventListener("click", () => {
    if (!state.cfgDraft) return;
    state.cfgDraft.weapRefine = Math.min(5, (state.cfgDraft.weapRefine || 1) + 1);
    updateCharConfigModalUI();
  });

  document.getElementById("btnCfgHelp").addEventListener("click", () => {
    alert(
      "Guía rápida:\n\n" +
      "• NIVEL: toca el círculo Actual u Objetivo y elige entre los 14 niveles. La estrella blanca brillante indica que el personaje ya está ascendido en ese nivel.\n" +
      "• TALENTOS: cada talento se calcula por separado (marca o desmarca su casilla) con su nivel actual y objetivo.\n" +
      "• ARMA: elige el arma equipada, su refinamiento y su nivel actual y objetivo.\n" +
      "• Botón verde: guarda el personaje en tu planificador.\n" +
      "• Botón morado (flecha): elige hasta qué nivel, talento o arma subiste en el juego y descuenta esos materiales (con síntesis 3:1 automática)."
    );
  });
  document.getElementById("btnCfgSaveChar").addEventListener("click", () => saveDraftCharacterToPlans(false));
  document.getElementById("btnCfgConsumeLevelUp").addEventListener("click", () => openLevelUpProgressModalForCharDraft());
  initLevelUpProgressModalEvents();
}

/* =====================================================================
   GUARDAR / CONSUMIR (CON SUBIDA PROGRESIVA Y SÍNTESIS AUTOMÁTICA 3:1)
   ===================================================================== */
function consumeRequirementsFromOwned(reqs) {
  Object.entries(reqs).forEach(([matId, qty]) => {
    state.realOwned[matId] = Math.max(0, getRealOwned(matId) - qty);
  });
  saveRealOwned();
}

function markPlanAsCompleted(plan) {
  if (plan.kind === "weapon") {
    plan.curState = plan.tarState;
    return;
  }
  if (plan.incLevel !== false) {
    plan.curState = plan.tarState;
    syncTravelerLevel(plan);
  }
  for (let t = 0; t < 3; t++) {
    if (!plan.talInc || plan.talInc[t] !== false) plan.talCur[t] = plan.talTar[t];
  }
  if (plan.incWeapon !== false && plan.weaponKey && plan.weaponKey !== "none") {
    plan.weapCurState = plan.weapTarState;
  }
}

/**
 * Calcula los materiales requeridos solo para el tramo seleccionado en la subida progresiva.
 */
function computePartialUpgradeRequirements(plan, selection) {
  if (!plan || !selection) return {};
  if (plan.kind === "weapon") {
    const cur = plan.curState || 0;
    const next = Math.max(cur, Math.min(plan.tarState || 0, selection.newCurState ?? cur));
    if (next <= cur) return {};
    return computePlanRequirements({
      ...plan,
      active: true,
      curState: cur,
      tarState: next
    });
  }
  if (plan.kind !== "character") return {};

  const curLv = plan.curState || 0;
  const nextLv = Math.max(curLv, Math.min(plan.tarState || 0, selection.newCurState ?? curLv));
  const curTal = plan.talCur || [1, 1, 1];
  const tarTal = plan.talTar || [1, 1, 1];
  const nextTal = [0, 1, 2].map((t) => {
    const sel = selection.newTalCur && selection.newTalCur[t] != null ? selection.newTalCur[t] : curTal[t];
    return Math.max(curTal[t] || 1, Math.min(tarTal[t] || 1, sel));
  });
  const curWeap = plan.weapCurState || 0;
  const nextWeap = Math.max(curWeap, Math.min(plan.weapTarState || 0, selection.newWeapCurState ?? curWeap));

  return computePlanRequirements({
    ...plan,
    active: true,
    travelerFullLevel: true,
    incLevel: plan.incLevel !== false && nextLv > curLv,
    curState: curLv,
    tarState: nextLv,
    talCur: [...curTal],
    talTar: nextTal,
    talInc: [0, 1, 2].map((t) => (!plan.talInc || plan.talInc[t] !== false) && nextTal[t] > (curTal[t] || 1)),
    incWeapon: plan.incWeapon !== false && !!plan.weaponKey && plan.weaponKey !== "none" && nextWeap > curWeap,
    weapCurState: curWeap,
    weapTarState: nextWeap
  });
}

function getOtherPlansRequirementsMap(excludePlan) {
  const reqMap = {};
  (state.activePlans || []).forEach((p) => {
    if (!p || p.active === false) return;
    if (excludePlan && (p === excludePlan || (p.uid && p.uid === excludePlan.uid) || (p.kind === excludePlan.kind && p.key === excludePlan.key))) {
      return;
    }
    const r = computePlanRequirements(p);
    Object.entries(r).forEach(([matId, qty]) => {
      reqMap[matId] = (reqMap[matId] || 0) + qty;
    });
  });
  return reqMap;
}

/**
 * Simula el descuento de materiales requeridos intentando cubrir faltantes
 * mediante síntesis 3:1 en cascada desde los tiers inferiores de la misma familia.
 */
function planInventoryConsumptionWithSynthesis(reqs, ownedMap, inventoryItems, otherReqs) {
  const invList = Array.isArray(inventoryItems)
    ? inventoryItems
    : (typeof REAL_INVENTORY_ITEMS !== "undefined" ? REAL_INVENTORY_ITEMS : []);
  const owned = ownedMap || state.realOwned || {};
  const other = otherReqs || {};

  const byId = {};
  const byFamily = {};
  invList.forEach((item) => {
    if (!item || !item.id) return;
    const id = String(item.id);
    byId[id] = item;
    if (item.family && !item.nonCraftable) {
      if (!byFamily[item.family]) byFamily[item.family] = [];
      byFamily[item.family].push(item);
    }
  });
  Object.values(byFamily).forEach((fam) => fam.sort((a, b) => a.tier - b.tier));

  const nextOwned = {};
  const deductions = [];
  const stepAgg = {};
  const unmetItems = [];
  const handledIds = new Set();
  let sharedPriorityUsed = false;

  const activeFamilies = new Set();
  Object.entries(reqs || {}).forEach(([matId, need]) => {
    if (!need || need <= 0) return;
    const item = byId[String(matId)];
    if (item && item.family && !item.nonCraftable && (byFamily[item.family] || []).length >= 2) {
      activeFamilies.add(item.family);
    }
  });

  activeFamilies.forEach((famId) => {
    const fam = byFamily[famId];
    const tierMap = {};
    const origByTier = {};
    const bal = {};
    const needByTier = {};
    const directUsed = {};
    const craftedUsed = {};
    const shortfall = {};

    fam.forEach((it) => {
      handledIds.add(String(it.id));
      tierMap[it.tier] = it;
      const curOwned = Math.max(0, Number(owned[it.id]) || 0);
      origByTier[it.tier] = curOwned;
      bal[it.tier] = curOwned;
      const need = Math.max(0, Number(reqs[it.id]) || 0);
      needByTier[it.tier] = need;
      const direct = Math.min(curOwned, need);
      directUsed[it.tier] = direct;
      bal[it.tier] -= direct;
      shortfall[it.tier] = need - direct;
      craftedUsed[it.tier] = 0;
    });

    fam.forEach((it) => {
      const needCraft = shortfall[it.tier] || 0;
      if (it.tier <= 1 || needCraft <= 0) return;

      let availPool = 0;
      for (const lower of fam) {
        if (lower.tier >= it.tier) break;
        availPool = Math.floor(((bal[lower.tier] || 0) + availPool) / 3);
      }
      const craftQty = Math.min(needCraft, availPool);
      if (craftQty <= 0) return;

      const transferUp = {};
      fam.forEach((x) => { transferUp[x.tier] = 0; });
      transferUp[it.tier - 1] = craftQty * 3;
      for (let i = it.tier - 1; i >= 2; i--) {
        const needed_i = transferUp[i] || 0;
        const have_i = bal[i] || 0;
        const short_i = Math.max(0, needed_i - have_i);
        transferUp[i - 1] = short_i * 3;
      }

      for (let i = 1; i < it.tier; i++) {
        const consumed = transferUp[i] || 0;
        if (consumed <= 0) continue;
        const produced = Math.floor(consumed / 3);
        const fromIt = tierMap[i];
        const toIt = tierMap[i + 1];
        bal[i] = Math.max(0, (bal[i] || 0) - consumed);
        if (i + 1 < it.tier) {
          bal[i + 1] = (bal[i + 1] || 0) + produced;
        }
        if (fromIt && toIt) {
          const key = `${fromIt.id}->${toIt.id}`;
          if (!stepAgg[key]) {
            stepAgg[key] = { fromId: String(fromIt.id), toId: String(toIt.id), consumed: 0, produced: 0 };
          }
          stepAgg[key].consumed += consumed;
          stepAgg[key].produced += produced;
        }
      }

      craftedUsed[it.tier] += craftQty;
      shortfall[it.tier] -= craftQty;
    });

    fam.forEach((it) => {
      const id = String(it.id);
      const after = Math.max(0, bal[it.tier] || 0);
      if (after !== origByTier[it.tier]) {
        nextOwned[id] = after;
      }
      const synthSpent = (origByTier[it.tier] - directUsed[it.tier]) - after;
      if (synthSpent > 0 && (other[id] || 0) > 0 && after < other[id]) {
        sharedPriorityUsed = true;
      }
      const need = needByTier[it.tier];
      if (need > 0) {
        const unmet = shortfall[it.tier];
        deductions.push({
          matId: id,
          need,
          owned: origByTier[it.tier],
          directUsed: directUsed[it.tier],
          craftedUsed: craftedUsed[it.tier],
          unmet,
          after
        });
        if (unmet > 0) unmetItems.push({ matId: id, unmet });
      }
    });
  });

  Object.entries(reqs || {}).forEach(([matId, rawNeed]) => {
    const id = String(matId);
    const need = Math.max(0, Number(rawNeed) || 0);
    if (need <= 0 || handledIds.has(id)) return;
    const curOwned = Math.max(0, Number(owned[id]) || 0);
    const direct = Math.min(curOwned, need);
    const unmet = need - direct;
    const after = Math.max(0, curOwned - need);
    if (after !== curOwned) {
      nextOwned[id] = after;
    }
    deductions.push({
      matId: id,
      need,
      owned: curOwned,
      directUsed: direct,
      craftedUsed: 0,
      unmet,
      after
    });
    if (unmet > 0) unmetItems.push({ matId: id, unmet });
  });

  return {
    hasChanges: Object.keys(nextOwned).length > 0 || deductions.length > 0,
    nextOwned,
    deductions,
    synthConversions: Object.values(stepAgg),
    unmetItems,
    sharedPriorityUsed
  };
}

function applyInventoryConsumptionPlan(consumptionPlan) {
  if (!consumptionPlan || !consumptionPlan.nextOwned) return;
  Object.entries(consumptionPlan.nextOwned).forEach(([matId, qty]) => {
    state.realOwned[matId] = Math.max(0, Number(qty) || 0);
  });
  saveRealOwned();
}

function applyPartialPlanUpgrade(plan, selection) {
  if (!plan || !selection) return;
  if (plan.kind === "weapon") {
    plan.curState = Math.max(plan.curState || 0, Math.min(plan.tarState || 0, selection.newCurState ?? (plan.curState || 0)));
    return;
  }
  if (plan.kind !== "character") return;
  if (plan.incLevel !== false && selection.newCurState != null) {
    const nextLv = Math.max(plan.curState || 0, Math.min(plan.tarState || 0, selection.newCurState));
    if (nextLv > (plan.curState || 0)) {
      plan.curState = nextLv;
      syncTravelerLevel(plan);
    }
  }
  for (let t = 0; t < 3; t++) {
    if ((!plan.talInc || plan.talInc[t] !== false) && selection.newTalCur && selection.newTalCur[t] != null) {
      const curT = (plan.talCur && plan.talCur[t]) || 1;
      const tarT = (plan.talTar && plan.talTar[t]) || 1;
      plan.talCur[t] = Math.max(curT, Math.min(tarT, selection.newTalCur[t]));
    }
  }
  if (plan.incWeapon !== false && plan.weaponKey && plan.weaponKey !== "none" && selection.newWeapCurState != null) {
    plan.weapCurState = Math.max(plan.weapCurState || 0, Math.min(plan.weapTarState || 0, selection.newWeapCurState));
  }
}

/* =====================================================================
   MODAL DE SUBIDA PROGRESIVA (NIVEL / TALENTOS / ARMA + SÍNTESIS 3:1)
   ===================================================================== */
let levelUpModalState = null;

function openLevelUpProgressModalForPlanIdx(idx) {
  const plan = state.activePlans[idx];
  if (!plan) return;
  openLevelUpProgressModal(plan, { mode: "plan", idx });
}

function openLevelUpProgressModalForCharDraft() {
  if (!state.cfgDraft) return;
  openLevelUpProgressModal(state.cfgDraft, { mode: "charDraft" });
}

function openLevelUpProgressModalForSoloWeapDraft() {
  if (!state.soloWeapDraft) return;
  openLevelUpProgressModal(state.soloWeapDraft, { mode: "soloWeapDraft" });
}

function openLevelUpProgressModal(plan, meta) {
  const modal = document.getElementById("seelieLevelUpProgressModal");
  if (!modal) return;
  closeAllLevelPopovers();

  const curTal = plan.kind === "character" ? [...(plan.talCur || [1, 1, 1])] : [1, 1, 1];
  levelUpModalState = {
    plan,
    meta: meta || { mode: "plan" },
    selection: {
      newCurState: plan.curState || 0,
      newTalCur: curTal,
      newWeapCurState: plan.weapCurState || 0
    }
  };
  modal.classList.add("open");
  updateLevelUpProgressModalUI();
}

function closeLevelUpProgressModal() {
  const modal = document.getElementById("seelieLevelUpProgressModal");
  if (modal) modal.classList.remove("open");
  levelUpModalState = null;
}

function buildCompact14LevelGridHtml(minIdx, maxIdx, selectedIdx, roleAttr) {
  const pm = getPlannerModalI18n();
  return REAL_LEVEL_14_STATES.map((s) => {
    const outOfRange = s.idx < minIdx || s.idx > maxIdx;
    const isCurrent = s.idx === minIdx;
    const isSelected = s.idx === selectedIdx;
    const title = `${pm.lvPrefix} ${s.lv} (${s.ascended ? pm.ascendedWord : pm.unascendedWord})`;
    const classes = [
      "seelie-14-circle-btn",
      "compact",
      isSelected ? "selected" : "",
      isCurrent && !isSelected ? "current-marker" : ""
    ].filter(Boolean).join(" ");
    return `<button type="button" class="${classes}" ${roleAttr}="${s.idx}" ${outOfRange ? "disabled" : ""} title="${escapeHtml(title)}">${levelCircleInnerHtml(s.idx)}</button>`;
  }).join("");
}

function updateLevelUpProgressModalUI() {
  if (!levelUpModalState) return;
  const { plan, selection } = levelUpModalState;
  const pm = getPlannerModalI18n();
  const curLang = (typeof state !== "undefined" && state.lang) || "es";

  const titleEl = document.getElementById("lvlUpModalTitle");
  const subEl = document.getElementById("lvlUpModalSubtitle");
  const avatarImg = document.getElementById("lvlUpModalAvatar");
  const avatarWrap = document.getElementById("lvlUpModalAvatarWrap");
  const banner = document.getElementById("lvlUpModalBanner");
  const matchAllBtn = document.getElementById("btnLvlUpMatchAll");
  const resetBtn = document.getElementById("btnLvlUpReset");
  const cancelBtn = document.getElementById("btnLvlUpCancel");
  const confirmBtn = document.getElementById("btnLvlUpConfirm");

  if (subEl) subEl.textContent = pm.lvlUpSubtitle;
  if (matchAllBtn) matchAllBtn.textContent = pm.lvlUpMatchAll;
  if (resetBtn) resetBtn.textContent = pm.lvlUpReset;
  if (cancelBtn) cancelBtn.textContent = pm.lvlUpCancel;
  if (confirmBtn) confirmBtn.textContent = pm.lvlUpConfirm;

  if (plan.kind === "weapon") {
    const wp = getWeaponInfo(plan.key || plan.weaponKey);
    const dispWp = wp ? ((typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(wp.name, curLang) : wp.name) : plan.key;
    if (titleEl) titleEl.textContent = `${pm.lvlUpTitle} · ${dispWp}`;
    if (avatarImg && wp) avatarImg.src = wp.icon;
    if (avatarWrap && wp) avatarWrap.className = `seelie-config-avatar rar-bg-${wp.rarity}`;
    if (banner && wp) {
      banner.className = `seelie-config-banner ${wp.rarity >= 5 ? "weap-card-banner-5" : (wp.rarity === 4 ? "weap-card-banner-4" : "weap-card-banner-3")}`;
      banner.style.background = "";
    }
  } else {
    const info = getRosterCharInfo(plan.key);
    const dispCh = (typeof getCharacterTranslatedName === "function") ? getCharacterTranslatedName(plan.key, curLang) : plan.key;
    if (titleEl) titleEl.textContent = `${pm.lvlUpTitle} · ${dispCh}`;
    if (avatarImg && info) {
      avatarImg.src = info.icon;
      avatarImg.onerror = () => { avatarImg.onerror = null; avatarImg.src = info.fallbackAvatar; };
    }
    if (avatarWrap && info) avatarWrap.className = `seelie-config-avatar rar-bg-${info.rarity}`;
    if (banner && info) {
      banner.className = "seelie-config-banner";
      const grad = ELEMENT_BANNERS[info.element] || ELEMENT_BANNERS.Hydro;
      banner.style.background = info.namecard
        ? `linear-gradient(90deg, rgba(10,14,25,0.85) 0%, rgba(10,14,25,0.45) 100%), url('${info.namecard}') center/cover no-repeat, ${grad}`
        : grad;
    }
  }

  const bodyEl = document.getElementById("lvlUpModalSections");
  if (!bodyEl) return;

  const sections = [];
  let hasAnyPending = false;

  // 1. Nivel del personaje o del arma independiente
  const lvInc = plan.kind === "weapon" || plan.incLevel !== false;
  const minLv = plan.curState || 0;
  const maxLv = plan.tarState || 0;
  if (lvInc && minLv < maxLv) {
    hasAnyPending = true;
    const lvTitle = plan.kind === "weapon" ? pm.lvlUpWeapLevel : pm.lvlUpCharLevel;
    sections.push(`
      <div class="seelie-lvlup-section">
        <div class="seelie-lvlup-section-head">
          <span>${escapeHtml(lvTitle)}</span>
          <span class="seelie-lvlup-range">${levelStateInline(minLv)} <span style="color:#94a3b8;">»</span> ${levelStateInline(selection.newCurState)} <span style="color:#64748b;font-weight:600;">(${escapeHtml(pm.tarLabel)}: ${weaponLevelLabel(maxLv)})</span></span>
        </div>
        <div class="seelie-14-legend" style="margin-bottom:0.45rem;">${escapeHtml(pm.starHint)}</div>
        <div class="seelie-14-grid compact-7">${buildCompact14LevelGridHtml(minLv, maxLv, selection.newCurState, "data-lvlup-char")}</div>
      </div>`);
  }

  // 2. Talentos del personaje
  if (plan.kind === "character") {
    const info = getRosterCharInfo(plan.key);
    const pendingTalents = [];
    if (info && info.talents) {
      info.talents.slice(0, 3).forEach((tal, t) => {
        const included = !plan.talInc || plan.talInc[t] !== false;
        const curT = (plan.talCur && plan.talCur[t]) || 1;
        const tarT = (plan.talTar && plan.talTar[t]) || 1;
        if (!included || curT >= tarT) return;
        hasAnyPending = true;
        const opts = [];
        for (let lv = curT; lv <= tarT; lv++) {
          const isCrown = lv === 10 || (getTalentConstBonus(plan.key, t, plan.constellation) > 0 && lv === 13);
          const lbl = isCrown ? `${pm.lvPrefix} ${lv} (${pm.crown})` : `${pm.lvPrefix} ${lv}`;
          opts.push(`<option value="${lv}" ${selection.newTalCur[t] === lv ? "selected" : ""}>${escapeHtml(lbl)}</option>`);
        }
        pendingTalents.push(`
          <div class="seelie-lvlup-talent-row">
            <div class="seelie-talent-icon-circle" style="width:32px;height:32px;padding:3px;"><img src="${tal.icon}" alt="" onerror="this.style.visibility='hidden'" /></div>
            <div style="min-width:0;">
              <div style="font-size:0.82rem;font-weight:800;color:#e2e8f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(tal.name)}</div>
              <div style="font-size:0.7rem;color:#94a3b8;">${escapeHtml(pm.lvPrefix)} ${curT} » ${escapeHtml(pm.tarLabel)} ${tarT}</div>
            </div>
            <select class="seelie-big-level-select" data-lvlup-tal="${t}" style="padding:0.3rem 0.45rem;font-size:0.82rem;">${opts.join("")}</select>
            <button type="button" class="chip-btn" data-lvlup-talmax="${t}" style="padding:0.28rem 0.55rem;font-size:0.72rem;">${escapeHtml(pm.lvlUpMaxBtn)}</button>
          </div>`);
      });
    }
    if (pendingTalents.length) {
      sections.push(`
        <div class="seelie-lvlup-section">
          <div class="seelie-lvlup-section-head"><span>${escapeHtml(pm.lvlUpTalents)}</span></div>
          <div style="display:flex;flex-direction:column;gap:0.45rem;">${pendingTalents.join("")}</div>
        </div>`);
    }

    // 3. Arma equipada del personaje
    const wp = plan.incWeapon !== false && plan.weaponKey && plan.weaponKey !== "none" ? getWeaponInfo(plan.weaponKey) : null;
    const minW = plan.weapCurState || 0;
    const maxW = plan.weapTarState || 0;
    if (wp && minW < maxW) {
      hasAnyPending = true;
      const dispWp = (typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(wp.name, curLang) : wp.name;
      sections.push(`
        <div class="seelie-lvlup-section">
          <div class="seelie-lvlup-section-head">
            <span style="display:inline-flex;align-items:center;gap:0.4rem;">
              <img src="${wp.icon}" alt="" style="width:20px;height:20px;object-fit:contain;" onerror="this.style.visibility='hidden'" />
              ${escapeHtml(pm.lvlUpWeapLevel)} · ${escapeHtml(dispWp)}
            </span>
            <span class="seelie-lvlup-range">${levelStateInline(minW)} <span style="color:#94a3b8;">»</span> ${levelStateInline(selection.newWeapCurState)} <span style="color:#64748b;font-weight:600;">(${escapeHtml(pm.tarLabel)}: ${weaponLevelLabel(maxW)})</span></span>
          </div>
          <div class="seelie-14-grid compact-7">${buildCompact14LevelGridHtml(minW, maxW, selection.newWeapCurState, "data-lvlup-weap")}</div>
        </div>`);
    }
  }

  if (!hasAnyPending) {
    sections.push(`<div class="seelie-lvlup-empty">${escapeHtml(pm.lvlUpNothingPending)}</div>`);
  }
  bodyEl.innerHTML = sections.join("");

  bodyEl.querySelectorAll("[data-lvlup-char]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selection.newCurState = parseInt(btn.dataset.lvlupChar, 10);
      updateLevelUpProgressModalUI();
    });
  });
  bodyEl.querySelectorAll("[data-lvlup-weap]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selection.newWeapCurState = parseInt(btn.dataset.lvlupWeap, 10);
      updateLevelUpProgressModalUI();
    });
  });
  bodyEl.querySelectorAll("[data-lvlup-tal]").forEach((sel) => {
    sel.addEventListener("change", () => {
      const t = parseInt(sel.dataset.lvlupTal, 10);
      selection.newTalCur[t] = parseInt(sel.value, 10);
      updateLevelUpProgressModalUI();
    });
  });
  bodyEl.querySelectorAll("[data-lvlup-talmax]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = parseInt(btn.dataset.lvlupTalmax, 10);
      selection.newTalCur[t] = (plan.talTar && plan.talTar[t]) || selection.newTalCur[t];
      updateLevelUpProgressModalUI();
    });
  });

  // 4. Vista previa de materiales + síntesis 3:1
  const previewEl = document.getElementById("lvlUpModalPreview");
  const deltaReqs = computePartialUpgradeRequirements(plan, selection);
  const reqKeys = Object.keys(deltaReqs);
  const hasUpgradeSelected = hasAnyPending && (
    (plan.kind === "weapon" && selection.newCurState > (plan.curState || 0)) ||
    (plan.kind === "character" && (
      (plan.incLevel !== false && selection.newCurState > (plan.curState || 0)) ||
      [0, 1, 2].some((t) => (!plan.talInc || plan.talInc[t] !== false) && selection.newTalCur[t] > ((plan.talCur && plan.talCur[t]) || 1)) ||
      (plan.incWeapon !== false && !!plan.weaponKey && plan.weaponKey !== "none" && selection.newWeapCurState > (plan.weapCurState || 0))
    ))
  );

  if (confirmBtn) confirmBtn.disabled = !hasUpgradeSelected;
  if (matchAllBtn) matchAllBtn.disabled = !hasAnyPending;
  if (resetBtn) resetBtn.disabled = !hasUpgradeSelected;

  if (!previewEl) return;
  if (!hasUpgradeSelected || reqKeys.length === 0) {
    previewEl.innerHTML = hasAnyPending
      ? `<div class="seelie-lvlup-hint">${escapeHtml(pm.lvlUpPickHint)}</div>`
      : "";
    return;
  }

  const invItems = typeof REAL_INVENTORY_ITEMS !== "undefined" ? REAL_INVENTORY_ITEMS : [];
  const otherReqs = getOtherPlansRequirementsMap(plan);
  const consumption = planInventoryConsumptionWithSynthesis(deltaReqs, state.realOwned, invItems, otherReqs);
  const deductionById = {};
  consumption.deductions.forEach((d) => { deductionById[d.matId] = d; });

  const pillsHtml = sortedReqEntries(deltaReqs).map(([matId, reqQty]) => {
    const mat = getMat(matId);
    const ded = deductionById[String(matId)] || { owned: getRealOwned(matId), craftedUsed: 0, unmet: 0 };
    const name = escapeHtml(mat ? mat.name : matId);
    const covered = ded.unmet === 0;
    const pillClass = covered ? (ded.craftedUsed > 0 ? "done synth-covered" : "done") : "missing";
    const synthTag = ded.craftedUsed > 0 ? `<span class="lvlup-synth-tag" title="Cubierto con síntesis 3:1">+${ded.craftedUsed} 3:1</span>` : "";
    return `
      <div class="mat-pill ${pillClass}" title="${name}">
        <img src="${mat ? mat.icon : ""}" alt="${name}" onerror="this.style.visibility='hidden'" />
        <span>${ded.owned.toLocaleString()}</span>
        <span class="mat-pill-req">− ${reqQty.toLocaleString()}</span>
        ${synthTag}
      </div>`;
  }).join("");

  const synthBoxHtml = consumption.synthConversions.length
    ? `<div class="seelie-lvlup-synth-box">
        <div class="seelie-lvlup-box-title"><img src="assets/ui/sparkle.svg" alt="" style="width:14px;height:14px;" /> ${escapeHtml(pm.lvlUpSynthTitle)}</div>
        <div class="seelie-lvlup-synth-list">
          ${consumption.synthConversions.map((conv) => {
            const fromMat = getMat(conv.fromId);
            const toMat = getMat(conv.toId);
            return `<div class="seelie-lvlup-synth-row">
              <span class="seelie-lvlup-synth-item"><img src="${fromMat ? fromMat.icon : ""}" alt="" /> <strong>−${conv.consumed}</strong> ${escapeHtml(fromMat ? fromMat.name : conv.fromId)}</span>
              <span style="color:#94a3b8;font-weight:900;">→</span>
              <span class="seelie-lvlup-synth-item"><img src="${toMat ? toMat.icon : ""}" alt="" /> <strong>+${conv.produced}</strong> ${escapeHtml(toMat ? toMat.name : conv.toId)}</span>
            </div>`;
          }).join("")}
        </div>
      </div>`
    : "";

  const sharedWarnHtml = consumption.sharedPriorityUsed
    ? `<div class="seelie-lvlup-info-box">${escapeHtml(pm.lvlUpSharedWarn)}</div>`
    : "";

  const unmetWarnHtml = consumption.unmetItems.length
    ? `<div class="seelie-lvlup-warn-box">${escapeHtml(pm.lvlUpUnmetWarn)}</div>`
    : "";

  previewEl.innerHTML = `
    <div style="font-size:0.76rem;color:#94a3b8;font-weight:800;margin-bottom:0.45rem;letter-spacing:0.4px;">${escapeHtml(pm.lvlUpPreviewTitle)}</div>
    <div class="mat-pill-wrap" style="max-height:190px;overflow-y:auto;">${pillsHtml}</div>
    ${synthBoxHtml}
    ${sharedWarnHtml}
    ${unmetWarnHtml}`;
}

function confirmLevelUpProgressModal() {
  if (!levelUpModalState) return;
  const { plan, meta, selection } = levelUpModalState;
  const pm = getPlannerModalI18n();
  const deltaReqs = computePartialUpgradeRequirements(plan, selection);
  if (!Object.keys(deltaReqs).length) {
    closeLevelUpProgressModal();
    return;
  }

  const invItems = typeof REAL_INVENTORY_ITEMS !== "undefined" ? REAL_INVENTORY_ITEMS : [];
  const otherReqs = getOtherPlansRequirementsMap(plan);
  const consumption = planInventoryConsumptionWithSynthesis(deltaReqs, state.realOwned, invItems, otherReqs);

  applyInventoryConsumptionPlan(consumption);
  applyPartialPlanUpgrade(plan, selection);
  closeLevelUpProgressModal();

  if (meta && meta.mode === "charDraft") {
    closeCharConfigModal(true);
  } else if (meta && meta.mode === "soloWeapDraft") {
    closeSoloWeaponConfigModal(true);
  } else {
    savePlansToStorage();
  }

  if (typeof showSynthToast === "function") {
    const synthCount = consumption.synthConversions.reduce((acc, s) => acc + s.produced, 0);
    const suffix = synthCount > 0 ? ` (${synthCount} ${escapeHtml(pm.lvlUpSynthToastLabel)})` : "";
    showSynthToast(`<img src="assets/ui/check.svg" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px;" alt="" /> ${escapeHtml(pm.lvlUpDoneToast)}${suffix}`);
  }
}

function initLevelUpProgressModalEvents() {
  const modal = document.getElementById("seelieLevelUpProgressModal");
  if (!modal || modal.dataset.bound === "1") return;
  modal.dataset.bound = "1";

  modal.addEventListener("click", (e) => {
    if (e.target.id === "seelieLevelUpProgressModal") closeLevelUpProgressModal();
  });

  const closeBtn = document.getElementById("btnLvlUpClose");
  if (closeBtn) closeBtn.addEventListener("click", closeLevelUpProgressModal);
  const cancelBtn = document.getElementById("btnLvlUpCancel");
  if (cancelBtn) cancelBtn.addEventListener("click", closeLevelUpProgressModal);

  const matchAllBtn = document.getElementById("btnLvlUpMatchAll");
  if (matchAllBtn) matchAllBtn.addEventListener("click", () => {
    if (!levelUpModalState) return;
    const { plan, selection } = levelUpModalState;
    if (plan.kind === "weapon") {
      selection.newCurState = plan.tarState || 0;
    } else {
      if (plan.incLevel !== false) selection.newCurState = plan.tarState || 0;
      for (let t = 0; t < 3; t++) {
        if (!plan.talInc || plan.talInc[t] !== false) {
          selection.newTalCur[t] = (plan.talTar && plan.talTar[t]) || selection.newTalCur[t];
        }
      }
      if (plan.incWeapon !== false && plan.weaponKey && plan.weaponKey !== "none") {
        selection.newWeapCurState = plan.weapTarState || 0;
      }
    }
    updateLevelUpProgressModalUI();
  });

  const resetBtn = document.getElementById("btnLvlUpReset");
  if (resetBtn) resetBtn.addEventListener("click", () => {
    if (!levelUpModalState) return;
    const { plan, selection } = levelUpModalState;
    selection.newCurState = plan.curState || 0;
    selection.newTalCur = plan.kind === "character" ? [...(plan.talCur || [1, 1, 1])] : [1, 1, 1];
    selection.newWeapCurState = plan.weapCurState || 0;
    updateLevelUpProgressModalUI();
  });

  const confirmBtn = document.getElementById("btnLvlUpConfirm");
  if (confirmBtn) confirmBtn.addEventListener("click", confirmLevelUpProgressModal);
}

function saveDraftCharacterToPlans(consumeMaterialsNow) {
  const d = state.cfgDraft;
  if (!d) return;
  if (consumeMaterialsNow) {
    openLevelUpProgressModalForCharDraft();
    return;
  }
  closeCharConfigModal(true, true);
}

function completeAndConsumePlan(idx) {
  openLevelUpProgressModalForPlanIdx(idx);
}

/* =====================================================================
   CATÁLOGO OFICIAL DE ARMAS INDEPENDIENTES (MODAL 1B)
   ===================================================================== */
function openWeaponRosterModal() {
  applyPlannerModalStaticTranslations();
  closeAllLevelPopovers();
  document.getElementById("seelieWeaponRosterModal").classList.add("open");
  renderWeaponRosterModalGrid();
}

function closeWeaponRosterModal() {
  document.getElementById("seelieWeaponRosterModal").classList.remove("open");
}

function renderWeaponRosterModalGrid() {
  applyPlannerModalStaticTranslations();
  const gridEl = document.getElementById("weaponRosterModalGrid");
  if (!gridEl) return;
  gridEl.innerHTML = "";

  const f = state.weaponRosterFilter || { rarity: null, weapon: null, search: "" };
  const search = f.search ? f.search.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : "";

  const filtered = getPlannerWeapons().filter((w) => {
    if (f.rarity && w.rarity !== f.rarity) return false;
    if (f.weapon && w.type !== f.weapon) return false;
    if (search) {
      const curLang = (typeof state !== "undefined" && state.lang) || "es";
      const plain = w.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const trans = (typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(w.name, curLang).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : "";
      if (!plain.includes(search) && !trans.includes(search)) return false;
    }
    return true;
  });

  filtered.forEach((w) => {
    const existingPlan = state.activePlans.find((p) => p.kind === "weapon" && (p.key === w.name || p.weaponKey === w.name));
    const tile = document.createElement("div");
    tile.className = "seelie-roster-tile";
    const curLang = (typeof state !== "undefined" && state.lang) || "es";
    const dispWpName = (typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(w.name, curLang) : w.name;
    tile.title = `${dispWpName} (${w.rarity}★, ${getWeaponTypeLabel(w.type)})`;
    const addedBadgeHtml = existingPlan ? `<span class="seelie-roster-added-tag" style="background:#4338ca;">R${existingPlan.weapRefine || 1}</span>` : "";
    tile.innerHTML = `
      <div class="seelie-roster-portrait rar-bg-${w.rarity}">
        ${addedBadgeHtml}
        <img src="${w.icon}" alt="${escapeHtml(dispWpName)}" loading="lazy" onerror="this.style.visibility='hidden';" />
        <span class="seelie-roster-el-badge" title="${getWeaponTypeLabel(w.type)}" style="padding:2px;">
          ${weaponTypeImgHtml(w.type, 16)}
        </span>
      </div>
      <div class="seelie-roster-name">${escapeHtml(dispWpName)}</div>
    `;
    tile.addEventListener("click", () => {
      closeWeaponRosterModal();
      openSoloWeaponConfigModal(w.name, true);
    });
    gridEl.appendChild(tile);
  });

  if (filtered.length === 0) {
    const pm = getPlannerModalI18n();
    const empty = document.createElement("div");
    empty.textContent = pm.noWeapMatch;
    gridEl.appendChild(empty);
  }
}

/* =====================================================================
   CONFIGURACIÓN DE ARMA INDEPENDIENTE (MODAL 2B)
   ===================================================================== */
function openSoloWeaponConfigModal(weaponName, openedFromRoster) {
  applyPlannerModalStaticTranslations();
  state.soloWeapOpenedFromRoster = !!openedFromRoster;
  const existing = state.activePlans.find((p) => p.kind === "weapon" && (p.key === weaponName || p.weaponKey === weaponName));
  const limits = getArProgressionLimits();

  if (existing) {
    state.soloWeapDraft = JSON.parse(JSON.stringify(existing));
  } else {
    state.soloWeapDraft = {
      uid: `plan_weap_${Date.now()}`,
      kind: "weapon",
      key: weaponName,
      weaponKey: weaponName,
      active: true,
      notes: "",
      weapRefine: 1,
      curState: 0,
      tarState: limits.maxStateIdx
    };
  }

  state.soloWeapOriginalSnapshot = JSON.stringify(state.soloWeapDraft);
  closeAllLevelPopovers();
  document.getElementById("seelieSoloWeaponConfigModal").classList.add("open");
  updateSoloWeaponConfigModalUI();
}

function closeSoloWeaponConfigModal(autoSave = true, forceSave = false) {
  closeAllLevelPopovers();
  const modalEl = document.getElementById("seelieSoloWeaponConfigModal");
  if (modalEl) modalEl.classList.remove("open");
  const d = state.soloWeapDraft;
  const origSnap = state.soloWeapOriginalSnapshot;
  state.soloWeapDraft = null;
  state.soloWeapOriginalSnapshot = null;
  const hasChanges = !origSnap || (d && JSON.stringify(d) !== origSnap);
  if (autoSave && d && (forceSave || hasChanges)) {
    const idx = state.activePlans.findIndex((p) => p.kind === "weapon" && (p.key === d.key || p.weaponKey === d.key));
    if (idx !== -1) {
      state.activePlans[idx] = JSON.parse(JSON.stringify(d));
    } else {
      state.activePlans.unshift(JSON.parse(JSON.stringify(d)));
    }
    try {
      savePlansToStorage();
    } catch (err) {
      console.error("Error al guardar planes de arma:", err);
    }
  }
}

function updateSoloWeaponConfigModalUI() {
  applyPlannerModalStaticTranslations();
  const d = state.soloWeapDraft;
  if (!d) return;
  const wp = getWeaponInfo(d.key || d.weaponKey);
  if (!wp) return;
  const editBase = document.getElementById("btnEditCustomWeapon");
  if (editBase) {
    editBase.hidden = !d.isCustom;
    editBase.onclick = () => { closeSoloWeaponConfigModal(true); openCustomWeaponModal(d.key); };
  }
  const promoteWeapon = document.getElementById("btnPromoteCustomWeapon");
  if (promoteWeapon) {
    promoteWeapon.hidden = !d.isCustom;
    promoteWeapon.onclick = () => {
      const key = d.key;
      closeSoloWeaponConfigModal(true);
      openPromoteOfficialModal(key, "weapon");
    };
  }
  const pm = getPlannerModalI18n();

  const limits = getArProgressionLimits();
  const weapExceedsAr = limits.ar < 50 && (d.tarState || 0) > limits.maxStateIdx;

  const weapArBadge = document.getElementById("soloWeapArLimitBadge");
  if (weapArBadge) {
    const pExtra = getPlannerExtraCopy();
    if (limits.ar < 50) {
      weapArBadge.style.display = "inline-block";
      weapArBadge.textContent = formatPlannerText(weapExceedsAr ? pExtra.arCapExceed : pExtra.arCapInfo, limits);
      weapArBadge.title = formatPlannerText(pExtra.arCapWeapTooltip, limits);
    } else {
      weapArBadge.style.display = "none";
    }
  }

  // Cabecera
  const banner = document.getElementById("soloWeapModalBanner");
  banner.className = `seelie-config-banner ${wp.rarity >= 5 ? "weap-card-banner-5" : (wp.rarity === 4 ? "weap-card-banner-4" : "weap-card-banner-3")}`;
  document.getElementById("soloWeapModalAvatarWrap").className = `seelie-config-avatar rar-bg-${wp.rarity}`;
  const avatarImg = document.getElementById("soloWeapModalAvatarImg");
  avatarImg.src = wp.icon;
  avatarImg.onerror = () => { avatarImg.style.visibility = "hidden"; };

  const curLang = (typeof state !== "undefined" && state.lang) || "es";
  const dispWpName = (typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(d.key, curLang) : d.key;
  document.getElementById("soloWeapModalName").textContent = dispWpName.toUpperCase();
  document.getElementById("soloWeapModalRarityBadge").innerHTML = `${wp.rarity}★ • ${weaponTypeImgHtml(wp.type, 14)} ${getWeaponTypeLabel(wp.type)}`;
  document.getElementById("btnSoloWeapToggleActive").classList.toggle("off", d.active === false);

  // Notas y refinamiento
  document.getElementById("soloWeapNotes").value = d.notes || "";
  document.getElementById("soloWeapRefVal").textContent = `R${d.weapRefine || 1}`;

  // Círculos de 14 niveles
  document.getElementById("previewCurSoloWeapLvlCircle").innerHTML = levelCircleInnerHtml(d.curState);
  document.getElementById("previewTarSoloWeapLvlCircle").innerHTML = levelCircleInnerHtml(d.tarState);

  // Materiales en vivo
  const reqs = computePlanRequirements(d);
  const weapResin = computeMissingResinForReqs(reqs);
  document.getElementById("soloWeapModalCharResinPill").innerHTML = resinPillHtml(weapResin, false);

  const totalReqs = { ...reqs };
  state.activePlans.forEach((p) => {
    if (p.kind === "weapon" && (p.key === d.key || p.weaponKey === d.key)) return;
    Object.entries(computePlanRequirements(p)).forEach(([m, q]) => { totalReqs[m] = (totalReqs[m] || 0) + q; });
  });
  document.getElementById("soloWeapModalTotalResinPill").innerHTML = resinPillHtml(computeMissingResinForReqs(totalReqs), true);

  const from = d.curState || 0;
  const to = Math.max(from, d.tarState || 0);
  const range = `${pm.lvPrefix} ${weaponLevelLabel(from)} → ${weaponLevelLabel(to)}`;
  const subtitle = to <= from
    ? `${pm.soloSameLvl} (${range}). ${pm.noMatsNeeded}`
    : `${pm.soloMatsTitle} (${range}). ${pm.canEditOwned}`;

  renderMatSection(
    document.getElementById("soloWeapModalMaterialsPreview"),
    reqs,
    subtitle,
    pm.lvlPickHigherMsg
  );
}

function saveDraftWeaponToPlans(consumeMaterialsNow) {
  const d = state.soloWeapDraft;
  if (!d) return;
  if (consumeMaterialsNow) {
    openLevelUpProgressModalForSoloWeapDraft();
    return;
  }
  closeSoloWeaponConfigModal(true, true);
}

function initSoloWeaponConfigEvents() {
  const bindPopover = (btnId, key) => {
    const el = document.getElementById(btnId);
    if (!el) return;
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openLevelPopover(key);
    });
  };
  bindPopover("btnOpenCurSoloWeapLvlPopover", "soloWeapCur");
  bindPopover("btnOpenTarSoloWeapLvlPopover", "soloWeapTar");

  const closeBtn = document.getElementById("btnCloseSoloWeapLvlPopover");
  if (closeBtn) closeBtn.addEventListener("click", closeAllLevelPopovers);

  const refPrev = document.getElementById("btnSoloWeapRefPrev");
  if (refPrev) refPrev.addEventListener("click", () => {
    if (!state.soloWeapDraft) return;
    state.soloWeapDraft.weapRefine = Math.max(1, (state.soloWeapDraft.weapRefine || 1) - 1);
    updateSoloWeaponConfigModalUI();
  });
  const refNext = document.getElementById("btnSoloWeapRefNext");
  if (refNext) refNext.addEventListener("click", () => {
    if (!state.soloWeapDraft) return;
    state.soloWeapDraft.weapRefine = Math.min(5, (state.soloWeapDraft.weapRefine || 1) + 1);
    updateSoloWeaponConfigModalUI();
  });

  const notesInp = document.getElementById("soloWeapNotes");
  if (notesInp) notesInp.addEventListener("input", (e) => {
    if (state.soloWeapDraft) state.soloWeapDraft.notes = e.target.value;
  });

  const actBtn = document.getElementById("btnSoloWeapToggleActive");
  if (actBtn) actBtn.addEventListener("click", () => {
    if (!state.soloWeapDraft) return;
    state.soloWeapDraft.active = !state.soloWeapDraft.active;
    updateSoloWeaponConfigModalUI();
  });

  const delBtn = document.getElementById("btnSoloWeapDelete");
  if (delBtn) delBtn.addEventListener("click", () => {
    if (!state.soloWeapDraft) return;
    const targetKey = state.soloWeapDraft.key;
    const existingIdx = state.activePlans.findIndex(
      (p) => p.kind === "weapon" && (p.key === targetKey || p.weaponKey === targetKey)
    );
    let removedPlan = null;
    if (existingIdx !== -1) {
      removedPlan = JSON.parse(JSON.stringify(state.activePlans[existingIdx]));
      state.activePlans.splice(existingIdx, 1);
      savePlansToStorage();
    }
    closeSoloWeaponConfigModal(false);
    if (removedPlan && typeof window !== "undefined" && typeof window.showPlanUndoToast === "function") {
      const curLang = (typeof state !== "undefined" && state.lang) || "es";
      const dispName = (typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(removedPlan.key, curLang) : removedPlan.key;
      const msgMap = {
        es: `Plan eliminado: ${dispName}`,
        en: `Plan removed: ${dispName}`,
        pt: `Plano removido: ${dispName}`,
        ja: `計画を削除しました: ${dispName}`,
        ko: `계획이 삭제되었습니다: ${dispName}`
      };
      window.showPlanUndoToast(msgMap[curLang] || msgMap.es, () => {
        const already = state.activePlans.some((p) => p.kind === "weapon" && (p.key === removedPlan.key || p.weaponKey === removedPlan.key));
        if (!already) {
          state.activePlans.splice(Math.min(existingIdx, state.activePlans.length), 0, removedPlan);
          savePlansToStorage();
        }
      });
    }
  });

  const backBtn = document.getElementById("btnSoloWeapBackToRoster");
  if (backBtn) backBtn.addEventListener("click", () => {
    closeSoloWeaponConfigModal(true);
    openWeaponRosterModal();
  });

  const closeModalBtn = document.getElementById("btnSoloWeapClose");
  if (closeModalBtn) closeModalBtn.addEventListener("click", () => closeSoloWeaponConfigModal(true));

  const backdrop = document.getElementById("seelieSoloWeaponConfigModal");
  if (backdrop) backdrop.addEventListener("click", (e) => {
    if (e.target.id === "seelieSoloWeaponConfigModal") closeSoloWeaponConfigModal(true);
  });

  const saveBtn = document.getElementById("btnSoloWeapSave");
  if (saveBtn) saveBtn.addEventListener("click", () => saveDraftWeaponToPlans(false));

  const consumeBtn = document.getElementById("btnSoloWeapConsumeLevelUp");
  if (consumeBtn) consumeBtn.addEventListener("click", () => openLevelUpProgressModalForSoloWeapDraft());
}

/* =====================================================================
   TARJETAS DE PERSONAJES EN LA VISTA PRINCIPAL
   ===================================================================== */
function renderCharacterWeaponPlanner() {
  applyPlannerModalStaticTranslations();
  const gridEl = document.getElementById("plannerCardsGrid");
  if (!gridEl) return;
  gridEl.innerHTML = "";
  const curLang = (typeof state !== "undefined" && state.lang) || "es";
  const tp = (typeof I18N !== "undefined" && I18N[curLang] && I18N[curLang].planner) || {};
  const pm = getPlannerModalI18n();
  const noMatsTxt = tp.noMatsPending || "Sin materiales pendientes";
  const cfgCharTxt = tp.cfgCharBtn || "Configurar nivel, constelación, talentos y arma";
  const cfgWeapTxt = tp.cfgWeapBtn || "Configurar nivel y refinamiento";
  const f = state.mainCharFilter;
  const search = (f.search || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  state.activePlans.forEach((plan, idx) => {
    // -------------------------------------------------------------
    // CASO A: ARMA INDEPENDIENTE (plan.kind === "weapon")
    // -------------------------------------------------------------
    if (plan.kind === "weapon") {
      const wp = getWeaponInfo(plan.key || plan.weaponKey);
      if (!wp) return;
      if (f.rarity && wp.rarity !== f.rarity) return;
      if (f.weapon && wp.type !== f.weapon) return;
      if (f.element) return; // Las armas no tienen elemento; si hay filtro elemental, se ocultan
      const dispWpPlanKey = (typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(plan.key, curLang) : plan.key;
      if (search) {
        const plain = `${plan.key} ${dispWpPlanKey} ${plan.notes || ""}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        if (!plain.includes(search)) return;
      }

      // Mostrar las metas incluso cuando el plan está pausado.
    const reqs = computePlanRequirements({ ...plan, active: true });
      const weapResin = computeMissingResinForReqs(reqs);
      const bannerClass = wp.rarity >= 5 ? "weap-card-banner-5" : (wp.rarity === 4 ? "weap-card-banner-4" : "weap-card-banner-3");

      const notesHtml = plan.notes
        ? `<div style="font-size:0.75rem;color:#c084fc;background:rgba(192,132,252,0.1);padding:0.28rem 0.55rem;border-radius:6px;">${escapeHtml(plan.notes)}</div>`
        : "";

      const card = document.createElement("div");
      card.className = `seelie-char-card ${plan.active === false ? "inactive-plan" : ""}`;
      card.innerHTML = `
        <div class="seelie-char-card-banner ${bannerClass}" data-open-solo-weap="1" title="${escapeHtml(dispWpPlanKey)}">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <div class="seelie-avatar-wrap rar-bg-${wp.rarity}">
              <span class="seelie-const-badge" style="background:#4338ca;">R${plan.weapRefine || 1}</span>
              <img class="seelie-avatar-img" src="${wp.icon}" alt="${escapeHtml(dispWpPlanKey)}" onerror="this.style.visibility='hidden'" />
            </div>
            <div>
              <div style="display:flex;align-items:center;gap:0.4rem;">
                <strong style="font-size:1.05rem;color:#ffffff;text-transform:uppercase;letter-spacing:0.3px;">${escapeHtml(dispWpPlanKey)}</strong>
                ${plan.isCustom ? `<span class="seelie-custom-base-pill">BASE${["domainMatId", "commonMatId", "eliteMatId"].some((field) => plan.customConfig[field] === "unknown") ? " · PARCIAL" : ""}</span>` : ""}
                <span style="display:inline-flex;align-items:center;gap:0.25rem;font-size:0.72rem;color:#cbd5e1;background:rgba(0,0,0,0.35);padding:1px 6px;border-radius:4px;">
                  ${weaponTypeImgHtml(wp.type, 14)} ${escapeHtml(getWeaponTypeLabel(wp.type))}
                </span>
              </div>
              <div style="font-size:0.82rem;color:#fbbf24;font-weight:800;margin-top:0.2rem;display:flex;align-items:center;gap:0.35rem;">
                ${levelStateInline(plan.curState || 0)} <span style="color:#cbd5e1;">»</span> ${levelStateInline(plan.tarState || 0)}
                <span style="font-size:0.72rem;color:#e9d5ff;margin-left:0.25rem;">(R${plan.weapRefine || 1})</span>
              </div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.38rem;">
            <span class="seelie-resin-pill" style="font-size:0.7rem;padding:0.22rem 0.55rem;">${resinPillHtml(weapResin, false)}</span>
          </div>
        </div>

        <div class="seelie-char-card-body">
          ${notesHtml}
          <div class="mat-pill-wrap">
            ${Object.keys(reqs).length ? buildMatPillsHtml(reqs, false) : `<span style="color:#4ade80;font-size:0.78rem;font-weight:700;">${escapeHtml(noMatsTxt)}</span>`}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.45rem;margin-top:auto;padding-top:0.55rem;border-top:1px solid rgba(255,255,255,0.06);">
            <button type="button" class="chip-btn" data-edit-solo-weap="1" style="flex:1;text-align:center;">${escapeHtml(cfgWeapTxt)}</button>
            <button type="button" class="chip-btn seelie-card-pause-btn" data-toggle-pause="1" aria-pressed="${plan.active === false ? "true" : "false"}" aria-label="${escapeHtml(getPlannerPauseLabel(plan, curLang))}" title="${escapeHtml(getPlannerPauseLabel(plan, curLang))}">${plan.active === false ? "▶" : "⏸"}</button>
            <button type="button" class="seelie-fab-levelup" data-consume-idx="${idx}" aria-label="${escapeHtml(getPlannerLevelUpLabel(curLang))}" title="${escapeHtml(getPlannerLevelUpLabel(curLang))}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
            </button>
          </div>
        </div>`;

      bindPlannerCardPause(card, plan);
      card.querySelector("[data-open-solo-weap]").addEventListener("click", () => openSoloWeaponConfigModal(plan.key, false));
      card.querySelector("[data-edit-solo-weap]").addEventListener("click", () => openSoloWeaponConfigModal(plan.key, false));
      const soloPauseBtn = card.querySelector("[data-toggle-pause]");
      if (soloPauseBtn) soloPauseBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePlannerCardPause(plan);
      });
      card.querySelector("[data-consume-idx]").addEventListener("click", (e) => {
        e.stopPropagation();
        completeAndConsumePlan(idx);
      });
      gridEl.appendChild(card);
      return;
    }

    // -------------------------------------------------------------
    // CASO B: PERSONAJE (plan.kind === "character")
    // -------------------------------------------------------------
    if (plan.kind !== "character") return;
    const info = getRosterCharInfo(plan.key);
    if (!info) return;
    if (f.rarity && info.rarity !== f.rarity) return;
    if (f.element && info.element !== f.element) return;
    if (f.weapon && info.weapon !== f.weapon) return;
    const dispCharPlanKey = (typeof getCharacterTranslatedName === "function") ? getCharacterTranslatedName(plan.key, curLang) : plan.key;
    if (search) {
      const plain = `${plan.key} ${dispCharPlanKey} ${plan.notes || ""}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const aliasHit = typeof matchesPlannerCharAlias === "function" ? matchesPlannerCharAlias(search, plain) : false;
      if (!plain.includes(search) && !aliasHit) return;
    }

    // Mostrar las metas incluso cuando el plan está pausado.
    const reqs = computePlanRequirements({ ...plan, active: true });
    const charResin = computeMissingResinForReqs(reqs);
    const bannerGradient = ELEMENT_BANNERS[info.element] || ELEMENT_BANNERS.Hydro;
    const bannerBg = info.namecard
      ? `linear-gradient(90deg, rgba(10,14,25,0.82) 0%, rgba(10,14,25,0.3) 100%), url('${info.namecard}') center/cover no-repeat, ${bannerGradient}`
      : bannerGradient;

    const talentsHtml = info.talents.slice(0, 3).map((tal, t) => {
      const off = plan.talInc && plan.talInc[t] === false;
      return `<span style="display:inline-flex;align-items:center;gap:0.3rem;${off ? "opacity:0.4;" : ""}" title="${escapeHtml(tal.name)}">
        <span class="seelie-talent-icon-circle" style="width:26px;height:26px;padding:2px;"><img src="${tal.icon}" alt="" onerror="this.style.visibility='hidden'" /></span>
        <strong style="color:var(--gold-bright);font-size:0.8rem;">${plan.talCur[t]}»${plan.talTar[t]}</strong>
      </span>`;
    }).join("");

    const curWeapon = plan.weaponKey ? getWeaponInfo(plan.weaponKey) : null;
    const dispCurWp = curWeapon ? ((typeof getWeaponTranslatedName === "function") ? getWeaponTranslatedName(curWeapon.name, curLang) : curWeapon.name) : "";
    const weapSummaryHtml = curWeapon
      ? `<div class="seelie-prog-row" style="${plan.incWeapon === false ? "opacity:0.45;" : ""}">
          <span style="display:inline-flex;align-items:center;gap:0.4rem;color:#cbd5e1;font-weight:700;">
            <img src="${curWeapon.icon}" alt="" style="width:26px;height:26px;object-fit:contain;" onerror="this.style.visibility='hidden'" />
            ${escapeHtml(dispCurWp)} <strong style="color:#fbbf24;">R${plan.weapRefine || 1}</strong>
          </span>
          <strong style="color:#e2e8f0;display:inline-flex;align-items:center;gap:0.3rem;">${levelStateInline(plan.weapCurState || 0)} » ${levelStateInline(plan.weapTarState || 0)}</strong>
        </div>`
      : "";

    const notesHtml = plan.notes
      ? `<div style="font-size:0.75rem;color:#93c5fd;background:rgba(59,130,246,0.1);padding:0.28rem 0.55rem;border-radius:6px;">${escapeHtml(plan.notes)}</div>`
      : "";

    const card = document.createElement("div");
    card.className = `seelie-char-card ${plan.active === false ? "inactive-plan" : ""}`;
    card.innerHTML = `
      <div class="seelie-char-card-banner" style="background:${bannerBg};" data-open-cfg="1" title="${escapeHtml(dispCharPlanKey)}">
        <div style="display:flex;align-items:center;gap:0.75rem;">
          <div class="seelie-avatar-wrap rar-bg-${info.rarity}">
            <span class="seelie-const-badge">C${plan.constellation || 0}</span>
            <img class="seelie-avatar-img" src="${info.icon}" alt="${escapeHtml(dispCharPlanKey)}" onerror="this.onerror=null;this.src='${info.fallbackAvatar}';" />
            <span class="seelie-el-corner">${elementImgHtml(info.element, 18)}</span>
          </div>
          <div>
            <div style="display:flex;align-items:center;gap:0.4rem;">
              <strong style="font-size:1.1rem;color:#ffffff;text-transform:uppercase;letter-spacing:0.3px;">${escapeHtml(dispCharPlanKey)}</strong>
              ${plan.isCustom ? `<span class="seelie-custom-base-pill" title="${escapeHtml(getCustomPendingCount(plan.customConfig) ? getPlannerExtraCopy(curLang).partialTitle : getPlannerExtraCopy(curLang).customBaseTitle)}">BASE${getCustomPendingCount(plan.customConfig) ? ` · ${escapeHtml(getPlannerExtraCopy(curLang).partialShort)}` : ""}</span>` : ""}
              <span style="display:inline-flex;align-items:center;gap:0.25rem;font-size:0.72rem;color:#cbd5e1;background:rgba(0,0,0,0.35);padding:1px 6px;border-radius:4px;">
                ${weaponTypeImgHtml(info.weapon, 14)} ${escapeHtml(getWeaponTypeLabel(info.weapon))}
              </span>
            </div>
            <div style="font-size:0.82rem;color:#fbbf24;font-weight:800;margin-top:0.2rem;display:flex;align-items:center;gap:0.35rem;flex-wrap:wrap;${plan.incLevel === false ? "opacity:0.45;" : ""}">
              ${levelStateInline(plan.curState || 0)} <span style="color:#cbd5e1;">»</span> ${levelStateInline(plan.tarState || 0)}
              ${(plan.tarState > getArProgressionLimits().maxStateIdx && getArProgressionLimits().ar < 50) ? `<span style="font-size:0.68rem;color:#f59e0b;background:rgba(245,158,11,0.15);border:1px solid rgba(245,158,11,0.35);padding:1px 5px;border-radius:4px;" title="${escapeHtml(getPlannerExtraCopy(curLang).arCapExceedsBadgeTitle)}">${escapeHtml(formatPlannerText(getPlannerExtraCopy(curLang).arCapShort, getArProgressionLimits()))}</span>` : ""}
            </div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:0.38rem;">
          <span class="seelie-resin-pill" style="font-size:0.7rem;padding:0.22rem 0.55rem;">${resinPillHtml(charResin, false)}</span>
        </div>
      </div>

      <div class="seelie-char-card-body">
        ${notesHtml}
        <div class="seelie-prog-row" style="gap:0.4rem;flex-wrap:wrap;justify-content:space-between;">${talentsHtml}</div>
        ${weapSummaryHtml}
        <div class="mat-pill-wrap">
          ${Object.keys(reqs).length ? buildMatPillsHtml(reqs, false) : `<span style="color:#4ade80;font-size:0.78rem;font-weight:700;">${escapeHtml(noMatsTxt)}</span>`}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.45rem;margin-top:auto;padding-top:0.55rem;border-top:1px solid rgba(255,255,255,0.06);">
          <button type="button" class="chip-btn" data-edit-char="1" style="flex:1;text-align:center;">${escapeHtml(cfgCharTxt)}</button>
          <button type="button" class="chip-btn seelie-card-pause-btn" data-toggle-pause="1" aria-pressed="${plan.active === false ? "true" : "false"}" aria-label="${escapeHtml(getPlannerPauseLabel(plan, curLang))}" title="${escapeHtml(getPlannerPauseLabel(plan, curLang))}">${plan.active === false ? "▶" : "⏸"}</button>
          <button type="button" class="seelie-fab-levelup" data-consume-idx="${idx}" aria-label="${escapeHtml(getPlannerLevelUpLabel(curLang))}" title="${escapeHtml(getPlannerLevelUpLabel(curLang))}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
          </button>
        </div>
      </div>`;

    bindPlannerCardPause(card, plan);
    card.querySelector("[data-open-cfg]").addEventListener("click", () => openCharConfigModal(plan.key, false));
    card.querySelector("[data-edit-char]").addEventListener("click", () => openCharConfigModal(plan.key, false));
    const charPauseBtn = card.querySelector("[data-toggle-pause]");
    if (charPauseBtn) charPauseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlannerCardPause(plan);
    });
    card.querySelector("[data-consume-idx]").addEventListener("click", (e) => {
      e.stopPropagation();
      completeAndConsumePlan(idx);
    });
    gridEl.appendChild(card);
  });

  if (!gridEl.children.length) {
    const hasPlans = Array.isArray(state.activePlans) && state.activePlans.length > 0;
    if (hasPlans) {
      const noMatchMap = {
        es: ["Ningún personaje o arma coincide con los filtros activos.", "Limpiar filtros"],
        en: ["No character or weapon matches the active filters.", "Clear filters"],
        pt: ["Nenhum personagem ou arma corresponde aos filtros ativos.", "Limpar filtros"],
        ja: ["現在のフィルターに一致するキャラや武器がありません。", "フィルターを解除"],
        ko: ["현재 필터와 일치하는 캐릭터나 무기가 없습니다.", "필터 초기화"]
      };
      const [msg, clearLbl] = noMatchMap[curLang] || noMatchMap.es;
      gridEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:#94a3b8;padding:2rem;background:#141a29;border-radius:14px;border:1px dashed rgba(255,255,255,0.14);">
        <p style="margin:0 0 0.85rem 0;">${escapeHtml(msg)}</p>
        <button type="button" class="onb-btn primary" id="btnOnbClearFilters">${escapeHtml(clearLbl)}</button>
      </div>`;
      const clearBtn = gridEl.querySelector("#btnOnbClearFilters");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          const resetBtn = document.getElementById("btnResetMainCharFilters");
          if (resetBtn) resetBtn.click();
          else {
            state.mainCharFilter = { rarity: null, element: null, weapon: null, search: "" };
            renderCharacterWeaponPlanner();
          }
        });
      }
    } else {
      const ONB_I18N = {
        es: {
          title: "Empieza a planificar en 3 pasos",
          sub: "Sin crear cuenta ni contraseña: todo se guarda en tu navegador (y puedes respaldar en Google Drive cuando quieras).",
          s1Title: "Elige tus objetivos",
          s1Desc: "Agrega los personajes o armas que quieres subir y define sus niveles y talentos meta.",
          s1BtnChar: "+ Agregar Personaje",
          s1BtnWeap: "+ Agregar Arma",
          s2Title: "Farmea sin cambiar de pestaña",
          s2Desc: "En Farmeo ves los dominios abiertos hoy. Toca cualquier icono de material ahí mismo para sumar tus drops.",
          s2BtnFarm: "Ir a Farmeo",
          s3Title: "Controla inventario, deseos y builds",
          s3Desc: "Descuenta materiales con síntesis 3:1, calcula tu pity y revisa builds recomendadas.",
          s3BtnInv: "Inventario",
          s3BtnWish: "Deseos",
          s3BtnTut: "Guía Rápida",
          todayTitle: "Dominios de talentos y armas abiertos hoy (20 Resina)",
          todayMore: "Ver calendario completo →"
        },
        en: {
          title: "Start planning in 3 simple steps",
          sub: "No sign-up or password required: everything stays in your browser (with optional Google Drive backup).",
          s1Title: "Pick your goals",
          s1Desc: "Add the characters or weapons you want to level up and set their target levels and talents.",
          s1BtnChar: "+ Add Character",
          s1BtnWeap: "+ Add Weapon",
          s2Title: "Farm without switching tabs",
          s2Desc: "In Farming you see domains open today. Click any material icon right there to update your inventory.",
          s2BtnFarm: "Go to Farming",
          s3Title: "Track inventory, wishes & builds",
          s3Desc: "Subtract owned materials with 3:1 crafting, track your pity and check recommended builds.",
          s3BtnInv: "Inventory",
          s3BtnWish: "Wishes",
          s3BtnTut: "Quick Guide",
          todayTitle: "Talent & weapon domains open today (20 Resin)",
          todayMore: "View full schedule →"
        },
        pt: {
          title: "Comece a planejar em 3 passos",
          sub: "Sem criar conta ou senha: tudo fica salvo no navegador (com backup opcional no Google Drive).",
          s1Title: "Escolha suas metas",
          s1Desc: "Adicione personagens ou armas que deseja evoluir e defina níveis e talentos alvo.",
          s1BtnChar: "+ Adicionar Personagem",
          s1BtnWeap: "+ Adicionar Arma",
          s2Title: "Farme sem trocar de aba",
          s2Desc: "Em Farmeo você vê os domínios abertos hoje. Clique em qualquer material ali mesmo para atualizar seu inventário.",
          s2BtnFarm: "Ir para Farmeo",
          s3Title: "Controle inventário, orações e builds",
          s3Desc: "Desconte materiais com síntese 3:1, acompanhe seu pity e veja builds recomendadas.",
          s3BtnInv: "Inventário",
          s3BtnWish: "Orações",
          s3BtnTut: "Guia Rápido",
          todayTitle: "Domínios de talentos e armas abertos hoje (20 Resina)",
          todayMore: "Ver calendário completo →"
        },
        ja: {
          title: "3ステップで育成計画を始めよう",
          sub: "登録不要：すべてブラウザに保存され、必要に応じてGoogle Driveへバックアップできます。",
          s1Title: "目標を選ぶ",
          s1Desc: "育成したいキャラや武器を追加し、目標レベルと天賦を設定します。",
          s1BtnChar: "+ キャラを追加",
          s1BtnWeap: "+ 武器を追加",
          s2Title: "画面を切り替えずに周回管理",
          s2Desc: "周回タブで本日開放中の秘境を確認し、素材アイコンをクリックしてその場で所持数を更新できます。",
          s2BtnFarm: "周回タブへ",
          s3Title: "素材・祈願・ビルドを一括管理",
          s3Desc: "3:1合成を考慮した不足数、天井カウント、おすすめビルドを確認できます。",
          s3BtnInv: "所持素材",
          s3BtnWish: "祈願",
          s3BtnTut: "クイックガイド",
          todayTitle: "本日開放中の天賦・武器秘境（樹脂20）",
          todayMore: "週間スケジュールを見る →"
        },
        ko: {
          title: "3단계로 육성 계획 시작하기",
          sub: "회원가입 없이 브라우저에 바로 저장되며, 원할 때 Google Drive로 백업할 수 있습니다.",
          s1Title: "목표 선택하기",
          s1Desc: "키울 캐릭터나 무기를 추가하고 목표 레벨과 특성을 설정하세요.",
          s1BtnChar: "+ 캐릭터 추가",
          s1BtnWeap: "+ 무기 추가",
          s2Title: "탭 이동 없이 바로 파밍 기록",
          s2Desc: "파밍 탭에서 오늘 열린 비경을 보고, 재료 아이콘을 눌러 즉시 보유 수량을 수정하세요.",
          s2BtnFarm: "파밍으로 이동",
          s3Title: "재료, 기원, 빌드 한눈에 보기",
          s3Desc: "3:1 합성을 반영한 부족 수량, 천장 계산, 추천 빌드를 확인하세요.",
          s3BtnInv: "보유 재료",
          s3BtnWish: "기원",
          s3BtnTut: "빠른 가이드",
          todayTitle: "오늘 개방된 특성 · 무기 비경 (레진 20)",
          todayMore: "전체 일정 보기 →"
        }
      };
      const ob = ONB_I18N[curLang] || ONB_I18N.es;

      let todayDomainsHtml = "";
      if (typeof FarmingEngine !== "undefined" && typeof FarmingEngine.getDomainsForDay === "function" && typeof getActiveServerDay === "function") {
        const todayDoms = FarmingEngine.getDomainsForDay(getActiveServerDay(), "20").slice(0, 8);
        if (todayDoms.length > 0) {
          todayDomainsHtml = `
            <div class="onb-today-domains">
              <div class="onb-today-head">
                <strong>${escapeHtml(ob.todayTitle)}</strong>
                <button type="button" class="onb-btn" id="btnOnbViewSchedule">${escapeHtml(ob.todayMore)}</button>
              </div>
              <div class="onb-today-grid">
                ${todayDoms.map((dom) => `
                  <div class="onb-domain-pill" title="${escapeHtml(`${dom.name} — ${dom.matName}`)}">
                    <img src="${escapeHtml(dom.icon)}" alt="${escapeHtml(dom.matName)}" loading="lazy" onerror="this.style.display='none'" />
                    <div class="onb-domain-pill-meta">
                      <div class="onb-domain-pill-name">${escapeHtml(dom.matName)}</div>
                      <div class="onb-domain-pill-mat">${escapeHtml(dom.name)}</div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          `;
        }
      }

      gridEl.innerHTML = `
        <div class="spirifly-onboarding-card">
          <div class="onb-header">
            <h3>${escapeHtml(ob.title)}</h3>
            <p>${escapeHtml(ob.sub)}</p>
          </div>
          <div class="onb-steps-grid">
            <div class="onb-step-box">
              <div class="onb-step-title"><span class="onb-step-num">1</span> ${escapeHtml(ob.s1Title)}</div>
              <p class="onb-step-desc">${escapeHtml(ob.s1Desc)}</p>
              <div class="onb-step-actions">
                <button type="button" class="onb-btn primary" id="btnOnbAddChar">${escapeHtml(ob.s1BtnChar)}</button>
                <button type="button" class="onb-btn" id="btnOnbAddWeapon">${escapeHtml(ob.s1BtnWeap)}</button>
              </div>
            </div>
            <div class="onb-step-box">
              <div class="onb-step-title"><span class="onb-step-num">2</span> ${escapeHtml(ob.s2Title)}</div>
              <p class="onb-step-desc">${escapeHtml(ob.s2Desc)}</p>
              <div class="onb-step-actions">
                <button type="button" class="onb-btn" id="btnOnbGoFarm">${escapeHtml(ob.s2BtnFarm)}</button>
              </div>
            </div>
            <div class="onb-step-box">
              <div class="onb-step-title"><span class="onb-step-num">3</span> ${escapeHtml(ob.s3Title)}</div>
              <p class="onb-step-desc">${escapeHtml(ob.s3Desc)}</p>
              <div class="onb-step-actions">
                <button type="button" class="onb-btn" id="btnOnbGoInv">${escapeHtml(ob.s3BtnInv)}</button>
                <button type="button" class="onb-btn" id="btnOnbGoWish">${escapeHtml(ob.s3BtnWish)}</button>
                <button type="button" class="onb-btn" id="btnOnbTutorial">${escapeHtml(ob.s3BtnTut)}</button>
              </div>
            </div>
          </div>
          ${todayDomainsHtml}
        </div>
      `;

      const bindClick = (sel, fn) => {
        const el = gridEl.querySelector(sel);
        if (el) el.addEventListener("click", fn);
      };
      bindClick("#btnOnbAddChar", () => { if (typeof openRosterModal === "function") openRosterModal(); });
      bindClick("#btnOnbAddWeapon", () => { if (typeof openWeaponRosterModal === "function") openWeaponRosterModal(); });
      bindClick("#btnOnbGoFarm", () => { document.querySelector('[data-tab="farming"]')?.click(); });
      bindClick("#btnOnbGoInv", () => { document.querySelector('[data-tab="inventory"]')?.click(); });
      bindClick("#btnOnbGoWish", () => { document.querySelector('[data-tab="wishes"]')?.click(); });
      bindClick("#btnOnbTutorial", () => { document.getElementById("btnOpenTutorialModal")?.click(); });
      bindClick("#btnOnbViewSchedule", () => {
        document.querySelector('[data-tab="farming"]')?.click();
        document.querySelector('#seelieCostTabs [data-seelie-tab="schedule"]')?.click();
      });
    }
  }

  const totalMissing = computeGlobalMissingResin();
  document.getElementById("valPlannerResin").innerHTML = resinPillHtml(totalMissing, false);
  document.getElementById("valPlannerDays").innerHTML = `${resinImgHtml(true, 18)} ${getCachedGlobalCondResin()} ${escapeHtml(tp.condensedWord || "Concentradas")}`;
}

function getPlannerPauseLabel(plan, lang) {
  const curLang = lang || (typeof state !== "undefined" && state.lang) || "es";
  const labels = {
    es: ["Pausar farmeo de este objetivo", "Reanudar farmeo de este objetivo"],
    en: ["Pause farming for this goal", "Resume farming for this goal"],
    pt: ["Pausar farm deste objetivo", "Retomar farm deste objetivo"],
    ja: ["この目標の周回を一時停止", "この目標の周回を再開"],
    ko: ["이 목표 파밍 일시 중지", "이 목표 파밍 재개"]
  };
  return (labels[curLang] || labels.es)[plan.active === false ? 1 : 0];
}

function getPlannerLevelUpLabel(lang) {
  const curLang = lang || (typeof state !== "undefined" && state.lang) || "es";
  const labels = {
    es: "Subir nivel y descontar materiales",
    en: "Level up and consume materials",
    pt: "Subir nível e descontar materiais",
    ja: "レベルアップして素材を消費",
    ko: "레벨 업 및 재료 차감"
  };
  return labels[curLang] || labels.es;
}

function togglePlannerCardPause(plan) {
  const key = plan.key || plan.name;
  const plans = (state.activePlans || []).filter((p) => (p.key || p.name) === key);
  const active = !plans.some((p) => p.active !== false);
  plans.forEach((p) => { p.active = active; });
  if (!active && state.farmingCharFilter === key) state.farmingCharFilter = "all";
  savePlansToStorage();
}

function showPlanUndoToast(label, onUndo) {
  if (typeof document === "undefined" || !document.body) return;
  const curLang = (typeof state !== "undefined" && state.lang) || "es";
  const undoLabels = { es: "Deshacer", en: "Undo", pt: "Desfazer", ja: "元に戻す", ko: "실행 취소" };
  let toast = document.getElementById("spiriflyPlanUndoToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "spiriflyPlanUndoToast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:var(--z-toast,1400);display:flex;align-items:center;gap:0.85rem;padding:0.7rem 1rem;border-radius:12px;background:#1e293b;border:1px solid rgba(148,163,184,0.35);color:#f8fafc;box-shadow:0 12px 32px rgba(0,0,0,0.45);max-width:min(92vw,480px);font-size:0.9rem;";
    document.body.appendChild(toast);
  }
  toast.innerHTML = "";
  const msgSpan = document.createElement("span");
  msgSpan.textContent = String(label || "");
  msgSpan.style.cssText = "flex:1;min-width:0;";

  const undoBtn = document.createElement("button");
  undoBtn.type = "button";
  undoBtn.textContent = undoLabels[curLang] || undoLabels.es;
  undoBtn.style.cssText = "background:#3b82f6;color:#fff;border:none;border-radius:8px;padding:0.38rem 0.8rem;font-weight:700;cursor:pointer;white-space:nowrap;min-height:36px;";

  const hideToast = () => {
    clearTimeout(showPlanUndoToast._timer);
    if (toast && toast.parentNode) toast.parentNode.removeChild(toast);
  };

  undoBtn.addEventListener("click", () => {
    hideToast();
    if (typeof onUndo === "function") onUndo();
  });

  toast.append(msgSpan, undoBtn);
  clearTimeout(showPlanUndoToast._timer);
  showPlanUndoToast._timer = setTimeout(hideToast, 7000);
}

if (typeof window !== "undefined") {
  window.showPlanUndoToast = showPlanUndoToast;
}

function bindPlannerCardPause(card, plan) {
  const labels = {
    es: ["Clic derecho o botón pausa para pausar el farmeo", "Pausado: clic derecho o botón reanudar para reactivar"],
    en: ["Right-click or pause button to pause farming", "Paused: right-click or resume button to resume"],
    pt: ["Clique direito ou botão pausar para pausar o farm", "Pausado: clique direito ou botão retomar para reativar"],
    ja: ["右クリックまたは停止ボタンで一時停止", "一時停止中: 右クリックまたは再開ボタンで再開"],
    ko: ["우클릭 또는 일시 정지 버튼으로 파밍 중지", "일시 중지됨: 우클릭 또는 재개 버튼으로 재개"]
  };
  card.title = (labels[state.lang] || labels.es)[plan.active === false ? 1 : 0];
  card.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    event.stopPropagation();
    togglePlannerCardPause(plan);
  });
}




/* =====================================================================

   CONTROLADOR Y EVENTOS DEL CREADOR DE PERSONAJE BASE / PERSONALIZADO

   ===================================================================== */

let customCharDraft = null;

let currentPickerType = null;



function getDefaultCustomConfig() {

  return {

    name: "Personalizado",

    weapon: "Sword",

    rarity: 5,

    element: "Pyro",

    bossMatId: "unknown",

    localMatId: "unknown",

    commonMatId: "unknown",

    talentBookId: "unknown",

    weeklyMatId: "unknown",

    avatarChoice: "custom"

  };

}



function openCustomCharModal(editKey) {

  closeMaterialPicker();

  if (editKey) {

    const existing = state.activePlans.find((p) => p.kind === "character" && p.isCustom && p.key === editKey);

    if (existing && existing.customConfig) {

      customCharDraft = JSON.parse(JSON.stringify(existing.customConfig));

      customCharDraft.originalKey = editKey;

    } else {

      customCharDraft = getDefaultCustomConfig();

    }

    const titleEl = document.getElementById("customModalTitle");

    if (titleEl) titleEl.textContent = `Editar ${customCharDraft.name || "Personaje"}`;

  } else {

    customCharDraft = getDefaultCustomConfig();

    const titleEl = document.getElementById("customModalTitle");

    if (titleEl) titleEl.textContent = "Crear Personaje Personalizado";

  }



  const nameInput = document.getElementById("customCharNameInput");

  if (nameInput) nameInput.value = customCharDraft.name || "Personalizado";



  const modal = document.getElementById("seelieCustomCharModal");

  if (modal) modal.classList.add("open");

  updateCustomCharModalUI();

}



function closeCustomCharModal() {

  closeMaterialPicker();

  const modal = document.getElementById("seelieCustomCharModal");

  if (modal) modal.classList.remove("open");

  customCharDraft = null;

}



function updateCustomCharModalUI() {

  if (!customCharDraft) return;

  const cfg = customCharDraft;

  const nameInput = document.getElementById("customCharNameInput");

  if (nameInput && nameInput.value.trim() !== cfg.name) {

    cfg.name = nameInput.value.trim() || "Personalizado";

  }



  const promoteFooterBtn = document.getElementById("btnPromoteCustomToOfficial");
  if (promoteFooterBtn) {
    promoteFooterBtn.style.display = cfg.originalKey ? "inline-flex" : "none";
  }

  // 1. Previsualización en banner

  const namePreview = document.getElementById("customPreviewName");

  if (namePreview) namePreview.textContent = (cfg.name || "PERSONALIZADO").toUpperCase();



  const elBadge = document.getElementById("customPreviewElBadge");

  if (elBadge) elBadge.innerHTML = `<img src="assets/elements/${cfg.element.toLowerCase()}.png" alt="${cfg.element}" style="width:18px;height:18px;object-fit:contain;" />`;



  const banner = document.getElementById("customCharPreviewBanner");

  if (banner) {

    const bannerGrad = ELEMENT_BANNERS[cfg.element] || ELEMENT_BANNERS.Pyro;

    banner.style.background = bannerGrad;

  }



  const avatarWrap = document.getElementById("customPreviewAvatarWrap");

  if (avatarWrap) avatarWrap.className = `seelie-avatar-wrap rar-bg-${cfg.rarity}`;



  const avatarImg = document.getElementById("customPreviewAvatarImg");

  if (avatarImg) {

    const svg = makeAvatarSvgDataUri(cfg.name, cfg.element, cfg.rarity);

    avatarImg.src = svg;

  }



  const weaponTag = document.getElementById("customPreviewWeaponTag");

  if (weaponTag) {

    weaponTag.innerHTML = `<img src="assets/weapon_types/${cfg.weapon.toLowerCase()}.png" alt="" style="width:14px;height:14px;object-fit:contain;" /> ${escapeHtml(getWeaponTypeLabel(cfg.weapon))}`;

  }



  const rarityStars = document.getElementById("customPreviewRarityStars");

  if (rarityStars) {

    rarityStars.textContent = cfg.rarity === 5 ? "★★★★★" : "★★★★";

    rarityStars.style.color = cfg.rarity === 5 ? "#fcd34d" : "#c084fc";

  }



  // 2. Selectores de Arma, Rareza y Elemento

  document.querySelectorAll("#customCharWeaponSelector .seelie-custom-choice-btn").forEach((btn) => {

    btn.classList.toggle("active", btn.dataset.wp === cfg.weapon);

  });



  document.querySelectorAll("#customCharRaritySelector .seelie-custom-rarity-btn").forEach((btn) => {

    btn.classList.toggle("active", Number(btn.dataset.rar) === Number(cfg.rarity));

  });



  document.querySelectorAll("#customCharElementSelector .seelie-custom-el-btn").forEach((btn) => {

    btn.classList.toggle("active", btn.dataset.el === cfg.element);

  });



  // 3. Gema elemental automática

  const gems = ELEMENT_GEMS_MAP[cfg.element] || ELEMENT_GEMS_MAP.Pyro;

  const gemObjs = gems.map((gid) => getMat(gid)).filter(Boolean);

  const gemLastName = gemObjs.length ? gemObjs[gemObjs.length - 1].name : "Gema Elemental";

  const gemIconsHtml = gemObjs

    .map((g) => `<div class="seelie-custom-autogem-mini" title="${escapeHtml(g.name)}"><img src="${g.icon}" alt="${escapeHtml(g.name)}" /></div>`)

    .join("");



  const autoGemTextEl = document.getElementById("customPreviewAutoGemText");

  if (autoGemTextEl) {

    autoGemTextEl.innerHTML = `<span style="color:#fbbf24;font-weight:700;">💎 Gema automática:</span> ${escapeHtml(gemLastName)} <div style="display:inline-flex;align-items:center;gap:0.3rem;margin-left:0.4rem;">${gemIconsHtml}</div>`;

  }



  const autoGemCard = document.getElementById("customCharAutoGemCard");

  if (autoGemCard) {

    autoGemCard.innerHTML = `

      <div class="seelie-custom-autogem-info">

        <span style="font-size:1.15rem;">💎</span>

        <div>

          <strong style="font-size:0.86rem;color:#ffffff;display:block;">Gema de Ascensión: ${escapeHtml(gemLastName)}</strong>

          <small style="color:#94a3b8;font-size:0.73rem;">Asignada automáticamente según el elemento ${escapeHtml(cfg.element)} (Pedacito, Fragmento, Trozo, Gema)</small>

        </div>

      </div>

      <div class="seelie-custom-autogem-icons">${gemIconsHtml}</div>

    `;

  }



  // 4. Slots de materiales (Jefe, Especialidad, Común, Talento, Semanal)
  renderMaterialSlot("btnPickBossMat", getMat(cfg.bossMatId), "Jefe de Mundo", "46 necesarios", 4);
  const localMat = getMat(cfg.localMatId);
  const localRegion = LOCAL_SPECIALTY_REGIONS[String(cfg.localMatId)] || "";
  const localSub = localRegion ? `${localRegion} • 168 necesarias` : "168 necesarias";
  renderMaterialSlot("btnPickLocalMat", localMat, "Especialidad Local", localSub, 1);
  // Material común (3 tiers)
  const cFam = getAllCommonDropFamilies().find((f) => f.baseId === cfg.commonMatId);
  if (cFam) renderFamilySlot("btnPickCommonMat", cFam, "Material Común");
  else renderMaterialSlot("btnPickCommonMat", null, "Material Común", "", 1);
  // Libros de talento (Foto grande y nombre)
  const tFam = getAllTalentBookFamilies().find((f) => f.baseId === cfg.talentBookId);
  if (tFam) renderTalentSlot("btnPickTalentBook", tFam);
  else renderMaterialSlot("btnPickTalentBook", null, "Libros de talento", "", 2);
  // Jefe semanal
  renderMaterialSlot("btnPickWeeklyMat", getMat(cfg.weeklyMatId), "Jefe Semanal", "18 necesarios", 5);

}



function renderMaterialSlot(elId, mat, fallbackLabel, subText, rank) {

  const el = document.getElementById(elId);

  if (!el) return;

  const name = mat ? mat.name : `${fallbackLabel}: por confirmar`;

  const icon = mat ? mat.icon : "";

  const rankClass = rank ? `rar-bg-${rank}` : "";

  el.innerHTML = `

    <div class="seelie-custom-slot-left">

      <div class="seelie-custom-slot-icon-wrap ${rankClass}">

        ${mat ? `<img src="${icon}" alt="${escapeHtml(name)}" onerror="this.style.visibility='hidden'" />` : '<span aria-hidden="true">?</span>'}

      </div>

      <div class="seelie-custom-slot-details">

        <span class="seelie-custom-slot-title" title="${escapeHtml(name)}">${escapeHtml(name)}</span>

        <span class="seelie-custom-slot-sub">${escapeHtml(mat ? subText : "Sin incluir en el cálculo")}</span>

      </div>

    </div>

    <span class="chip-btn" style="font-size:0.75rem;padding:0.25rem 0.65rem;">Cambiar</span>

  `;

}



function renderTalentSlot(elId, fam) {
  const el = document.getElementById(elId);
  if (!el || !fam) return;

  const bookItem = fam.items[2] || fam.items[fam.items.length - 1] || fam.items[0];
  const bookIcon = bookItem ? bookItem.icon : "";
  const title = fam.familyName || fam.name;

  el.innerHTML = `
    <div class="seelie-custom-slot-left">
      <div class="seelie-custom-slot-icon-wrap rar-bg-4" style="width:48px;height:48px;display:flex;align-items:center;justify-content:center;">
        <img src="${bookIcon}" alt="${escapeHtml(title)}" style="width:40px;height:40px;object-fit:contain;" onerror="this.style.visibility='hidden'" />
      </div>
      <div class="seelie-custom-slot-details" style="min-width:0;">
        <span class="seelie-custom-slot-title" title="${escapeHtml(fam.fullName || title)}">${escapeHtml(title)}</span>
        <span class="seelie-custom-slot-sub">Libro de Talento</span>
      </div>
    </div>
    <span class="chip-btn" style="font-size:0.75rem;padding:0.25rem 0.65rem;">Cambiar</span>
  `;
}

function renderFamilySlot(elId, fam, typeLabel) {

  const el = document.getElementById(elId);

  if (!el || !fam) return;

  const iconsHtml = (fam.items || [])

    .map((item) => `<img src="${item.icon}" alt="" style="width:28px;height:28px;object-fit:contain;" />`)

    .join("");

  const title = fam.familyName || fam.shortName || fam.name;

  el.innerHTML = `

    <div class="seelie-custom-slot-left">

      <div class="seelie-custom-slot-icon-wrap" style="width:auto;padding:0 4px;gap:2px;">

        ${iconsHtml}

      </div>

      <div class="seelie-custom-slot-details">

        <span class="seelie-custom-slot-title" title="${escapeHtml(fam.fullName || fam.name)}">${escapeHtml(title)}</span>

        <span class="seelie-custom-slot-sub">${escapeHtml(typeLabel)} (3 rangos)</span>

      </div>

    </div>

    <span class="chip-btn" style="font-size:0.75rem;padding:0.25rem 0.65rem;">Cambiar</span>

  `;

}



function openMaterialPicker(type) {

  currentPickerType = type;

  const sheet = document.getElementById("seelieMaterialPickerSheet");

  if (!sheet) return;

  const searchInput = document.getElementById("pickerSheetSearch");

  if (searchInput) searchInput.value = "";



  const titleEl = document.getElementById("pickerSheetTitle");

  const iconEl = document.getElementById("pickerSheetIcon");

  const titles = {

    boss: ["Material de Jefe de Mundo (Boss)", "⚔️"],

    local: ["Especialidad Local Regional", "🌱"],

    common: ["Material Común de Enemigos", "🛡️"],

    talent: ["Serie de Libros de Talento", "📖"],

    weekly: ["Material de Jefe Semanal", "👑"]

  };

  const [tName, tIcon] = titles[type] || ["Seleccionar Material", "📦"];

  if (titleEl) titleEl.textContent = tName;

  if (iconEl) iconEl.textContent = tIcon;



  sheet.style.display = "flex";

  renderMaterialPickerGrid(type, "");

  if (searchInput) searchInput.focus();

}



function closeMaterialPicker() {

  currentPickerType = null;

  const sheet = document.getElementById("seelieMaterialPickerSheet");

  if (sheet) sheet.style.display = "none";

}



function normalizeMaterialSearch(value) {
  return String(value || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function renderMaterialPickerGrid(type, filterText) {
  const grid = document.getElementById("pickerSheetGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const search = (filterText || "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  grid.classList.toggle("seelie-picker-grid-talents", type === "talent");

  const field = { boss: "bossMatId", local: "localMatId", common: "commonMatId", talent: "talentBookId", weekly: "weeklyMatId" }[type];
  if (!field) return;
  if (!search || normalizeMaterialSearch("Por confirmar desconocido sin material").includes(search)) {
    const pending = document.createElement("button");
    pending.type = "button";
    pending.className = "chip-btn";
    pending.style.gridColumn = "1 / -1";
    pending.textContent = "Por confirmar · no incluir este material";
    pending.addEventListener("click", () => {
      if (customCharDraft) customCharDraft[field] = "unknown";
      closeMaterialPicker();
      updateCustomCharModalUI();
    });
    grid.appendChild(pending);
  }

  if (type === "boss") {
    const list = getAllWorldBossMaterials().filter((m) => {
      return !search || normalizeMaterialSearch(`${m.name} ${m.region}`).includes(search);
    });
    let currentRegion = null;
    list.forEach((m) => {
      if (m.region !== currentRegion && !search) {
        currentRegion = m.region;
        const header = document.createElement("div");
        header.className = "seelie-picker-section-header";
        header.textContent = m.region;
        grid.appendChild(header);
      }
      const card = document.createElement("div");
      const isSelected = customCharDraft && String(customCharDraft.bossMatId) === String(m.id);
      card.className = `seelie-picker-item-card ${isSelected ? "selected" : ""}`;
      card.innerHTML = `
        <img class="seelie-picker-item-img rar-bg-${m.rank || 4}" src="${m.icon}" alt="${escapeHtml(m.name)}" loading="lazy" />
        <div style="display:flex;flex-direction:column;min-width:0;">
          <span class="seelie-picker-item-name">${escapeHtml(m.name)}</span>
          <small style="color:#94a3b8;font-size:0.7rem;">${escapeHtml(m.region)}</small>
        </div>
      `;
      card.addEventListener("click", () => {
        if (customCharDraft) customCharDraft.bossMatId = String(m.id);
        closeMaterialPicker();
        updateCustomCharModalUI();
      });
      grid.appendChild(card);
    });
  } else if (type === "local") {
    const list = getAllLocalSpecialties().filter((m) => {
      if (!search) return true;
      const plain = `${m.name} ${m.region || ""}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      return plain.includes(search);
    });

    let currentRegion = null;
    list.forEach((m) => {
      const reg = m.region || "Otras";
      if (reg !== currentRegion && !search) {
        currentRegion = reg;
        const header = document.createElement("div");
        header.className = "seelie-picker-section-header";
        header.innerHTML = `<span>📍 ${escapeHtml(reg)}</span>`;
        grid.appendChild(header);
      }

      const card = document.createElement("div");
      const isSelected = customCharDraft && String(customCharDraft.localMatId) === String(m.id);
      card.className = `seelie-picker-item-card ${isSelected ? "selected" : ""}`;
      card.innerHTML = `
        <img class="seelie-picker-item-img rar-bg-1" src="${m.icon}" alt="${escapeHtml(m.name)}" loading="lazy" />
        <div style="display:flex;flex-direction:column;min-width:0;">
          <span class="seelie-picker-item-name" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(m.name)}</span>
          <small style="color:#94a3b8;font-size:0.7rem;">${escapeHtml(reg)}</small>
        </div>
      `;
      card.addEventListener("click", () => {
        if (customCharDraft) customCharDraft.localMatId = String(m.id);
        closeMaterialPicker();
        updateCustomCharModalUI();
      });
      grid.appendChild(card);
    });
  } else if (type === "common") {
    const list = getAllCommonDropFamilies().filter((f) => {
      if (!search) return true;
      const plain = `${f.name} ${f.shortName || ""}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      return plain.includes(search);
    });
    list.forEach((f) => {
      const card = document.createElement("div");
      const isSelected = customCharDraft && String(customCharDraft.commonMatId) === String(f.baseId);
      card.className = `seelie-picker-item-card ${isSelected ? "selected" : ""}`;
      const imgsHtml = (f.items || [])
        .map((it) => `<img src="${it.icon}" alt="" style="width:28px;height:28px;object-fit:contain;" />`)
        .join("");
      card.innerHTML = `
        <div style="display:flex;align-items:center;gap:2px;flex-shrink:0;">${imgsHtml}</div>
        <div style="display:flex;flex-direction:column;min-width:0;">
          <strong class="seelie-picker-item-name">${escapeHtml(f.shortName || f.name)}</strong>
          <small style="color:#94a3b8;font-size:0.7rem;">${escapeHtml(f.items[0]?.name || "")}</small>
        </div>
      `;
      card.addEventListener("click", () => {
        if (customCharDraft) customCharDraft.commonMatId = String(f.baseId);
        closeMaterialPicker();
        updateCustomCharModalUI();
      });
      grid.appendChild(card);
    });
  } else if (type === "talent") {
    const list = getAllTalentBookFamilies().filter((f) => {
      if (!search) return true;
      const plain = `${f.familyName} ${f.fullName}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      return plain.includes(search);
    });
    list.forEach((f) => {
      const card = document.createElement("div");
      const isSelected = customCharDraft && String(customCharDraft.talentBookId) === String(f.baseId);
      card.className = `seelie-picker-talent-card ${isSelected ? "selected" : ""}`;

      // Libro de rango 3 (filosofías) con el emblema más nítido y visible
      const bookItem = f.items[2] || f.items[f.items.length - 1] || f.items[0];
      const bookIcon = bookItem ? bookItem.icon : "";

      card.innerHTML = `
        <div class="seelie-picker-talent-img-wrap rar-bg-4">
          <img class="seelie-picker-talent-img" src="${bookIcon}" alt="${escapeHtml(f.familyName)}" loading="lazy" />
        </div>
        <strong class="seelie-picker-talent-name">${escapeHtml(f.familyName)}</strong>
      `;
      card.addEventListener("click", () => {
        if (customCharDraft) customCharDraft.talentBookId = String(f.baseId);
        closeMaterialPicker();
        updateCustomCharModalUI();
      });
      grid.appendChild(card);
    });
  } else if (type === "weekly") {
    const list = getAllWeeklyBossMaterials().filter((m) => {
      if (!search) return true;
      return normalizeMaterialSearch(`${m.name} ${m.region} ${m.bossName || ""}`).includes(search);
    });
    list.forEach((m) => {
      const card = document.createElement("div");
      const isSelected = customCharDraft && String(customCharDraft.weeklyMatId) === String(m.id);
      card.className = `seelie-picker-item-card ${isSelected ? "selected" : ""}`;
      card.innerHTML = `
        <img class="seelie-picker-item-img rar-bg-5" src="${m.icon}" alt="${escapeHtml(m.name)}" loading="lazy" />
        <span class="seelie-picker-item-name">${escapeHtml(m.name)}</span>
      `;
      card.addEventListener("click", () => {
        if (customCharDraft) customCharDraft.weeklyMatId = String(m.id);
        closeMaterialPicker();
        updateCustomCharModalUI();
      });
      grid.appendChild(card);
    });
  }

  if (!grid.children.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:#94a3b8;padding:2rem;">No se encontraron materiales que coincidan con "${escapeHtml(filterText)}"</div>`;
  }
}

function saveCustomCharModal() {

  if (!customCharDraft) return;

  const nameInput = document.getElementById("customCharNameInput");

  let finalName = (nameInput ? nameInput.value.trim() : "") || customCharDraft.name || "Personalizado";



  // Prevenir colisión con personajes oficiales

  if (REAL_CHAR_LIST.some((ch) => ch.name.toLowerCase() === finalName.toLowerCase())) {

    alert(`El nombre "${finalName}" ya pertenece a un personaje oficial del juego. Por favor elige otro nombre (ej. "${finalName} Base").`);

    return;

  }



  customCharDraft.name = finalName;

  if (customCharDraft.originalKey && state.activePlans.some((p) =>
    p.kind === "character" && p.key !== customCharDraft.originalKey && p.key.toLowerCase() === finalName.toLowerCase()
  )) {
    alert(`Ya existe un personaje llamado "${finalName}". Elige otro nombre.`);
    return;
  }

  const limits = getArProgressionLimits();



  // Si estamos editando un personaje existente

  if (customCharDraft.originalKey) {

    const existingIdx = state.activePlans.findIndex((p) => p.kind === "character" && p.key === customCharDraft.originalKey);

    if (existingIdx !== -1) {

      const p = state.activePlans[existingIdx];

      const oldWeapon = p.customConfig ? p.customConfig.weapon : null;

      p.key = finalName;

      p.isCustom = true;

      p.customConfig = JSON.parse(JSON.stringify(customCharDraft));

      // Si cambió el tipo de arma, desequipar arma incompatible

      if (oldWeapon && oldWeapon !== customCharDraft.weapon) {

        p.weaponKey = "none";

      }

      // Actualizar favoritos si estaba en favoritos

      if (state.starredChars.includes(customCharDraft.originalKey)) {

        state.starredChars = state.starredChars.map((k) => (k === customCharDraft.originalKey ? finalName : k));

        setSpiriflyStorage("starred", JSON.stringify(state.starredChars));

      }

    }

  } else {

    // Si ya existe un plan con ese mismo nombre

    const duplicate = state.activePlans.find((p) => p.kind === "character" && p.key.toLowerCase() === finalName.toLowerCase());

    if (duplicate) {

      finalName = `${finalName} (${Date.now().toString().slice(-4)})`;

      customCharDraft.name = finalName;

    }



    const newPlan = {

      uid: `plan_custom_${Date.now()}`,

      kind: "character",

      key: finalName,

      isCustom: true,

      customConfig: JSON.parse(JSON.stringify(customCharDraft)),

      active: true,

      constellation: 0,

      notes: "",

      curState: 0,

      tarState: limits.maxStateIdx,

      incLevel: true,

      talCur: [1, 1, 1],

      talTar: [Math.min(1, limits.maxTalent), Math.min(8, limits.maxTalent), Math.min(8, limits.maxTalent)],

      talInc: [true, true, true],

      weaponKey: "none",

      weapRefine: 1,

      weapCurState: 0,

      weapTarState: limits.maxStateIdx,

      incWeapon: true

    };

    state.activePlans.unshift(newPlan);

  }



  savePlansToStorage();

  closeCustomCharModal();

  openCharConfigModal(finalName, false);

}



function initCustomCharEvents() {

  const openBtn = document.getElementById("btnOpenCustomCharModal");

  if (openBtn) {

    openBtn.addEventListener("click", openCustomTypeModal);

  }



  const closeBtn = document.getElementById("btnCloseCustomCharModal");

  if (closeBtn) closeBtn.addEventListener("click", closeCustomCharModal);

  const cancelBtn = document.getElementById("btnCancelCustomChar");

  if (cancelBtn) cancelBtn.addEventListener("click", closeCustomCharModal);



  const saveBtn = document.getElementById("btnSaveCustomChar");

  if (saveBtn) saveBtn.addEventListener("click", saveCustomCharModal);



  const nameInput = document.getElementById("customCharNameInput");

  if (nameInput) {

    nameInput.addEventListener("input", (e) => {

      if (customCharDraft) {

        customCharDraft.name = e.target.value.trim() || "Personalizado";

        updateCustomCharModalUI();

      }

    });

  }



  document.querySelectorAll("#customCharWeaponSelector .seelie-custom-choice-btn").forEach((btn) => {

    btn.addEventListener("click", () => {

      if (!customCharDraft) return;

      customCharDraft.weapon = btn.dataset.wp;

      updateCustomCharModalUI();

    });

  });



  document.querySelectorAll("#customCharRaritySelector .seelie-custom-rarity-btn").forEach((btn) => {

    btn.addEventListener("click", () => {

      if (!customCharDraft) return;

      customCharDraft.rarity = parseInt(btn.dataset.rar, 10);

      updateCustomCharModalUI();

    });

  });



  document.querySelectorAll("#customCharElementSelector .seelie-custom-el-btn").forEach((btn) => {

    btn.addEventListener("click", () => {

      if (!customCharDraft) return;

      customCharDraft.element = btn.dataset.el;

      updateCustomCharModalUI();

    });

  });



  const bossBtn = document.getElementById("btnPickBossMat");

  if (bossBtn) bossBtn.addEventListener("click", () => openMaterialPicker("boss"));



  const localBtn = document.getElementById("btnPickLocalMat");

  if (localBtn) localBtn.addEventListener("click", () => openMaterialPicker("local"));



  const commonBtn = document.getElementById("btnPickCommonMat");

  if (commonBtn) commonBtn.addEventListener("click", () => openMaterialPicker("common"));



  const talentBtn = document.getElementById("btnPickTalentBook");

  if (talentBtn) talentBtn.addEventListener("click", () => openMaterialPicker("talent"));



  const weeklyBtn = document.getElementById("btnPickWeeklyMat");

  if (weeklyBtn) weeklyBtn.addEventListener("click", () => openMaterialPicker("weekly"));



  const closeSheetBtn = document.getElementById("btnClosePickerSheet");

  if (closeSheetBtn) closeSheetBtn.addEventListener("click", closeMaterialPicker);



  const sheetSearch = document.getElementById("pickerSheetSearch");

  if (sheetSearch) {

    sheetSearch.addEventListener("input", (e) => {

      if (currentPickerType) {

        renderMaterialPickerGrid(currentPickerType, e.target.value);

      }

    });

  }



  const modal = document.getElementById("seelieCustomCharModal");

  if (modal) {

    modal.addEventListener("click", (e) => {

      if (e.target.id === "seelieCustomCharModal") closeCustomCharModal();

    });

  }

  const promoteFromBaseBtn = document.getElementById("btnPromoteCustomToOfficial");
  if (promoteFromBaseBtn) {
    promoteFromBaseBtn.addEventListener("click", () => {
      if (!customCharDraft || !customCharDraft.originalKey) return;
      const key = customCharDraft.originalKey;
      openPromoteOfficialModal(key);
    });
  }

  initPromoteOfficialEvents();

}

let promoteOfficialTargetState = { kind: "character", customKey: null, selectedOfficial: null };

function extractOfficialMaterialProfile(ch) {
  if (!ch) return {};
  const ascIds = new Set();
  Object.values(ch.ascensionCosts || {}).forEach((step) => {
    Object.keys(step.costItems || {}).forEach((id) => ascIds.add(String(id)));
  });
  const talIds = new Set();
  (ch.talents || []).forEach((talent) => {
    Object.values(talent.costs || {}).forEach((step) => {
      Object.keys(step.costItems || {}).forEach((id) => talIds.add(String(id)));
    });
  });
  const allIds = new Set([...ascIds, ...talIds]);
  const bossMatId = [...ascIds].find((id) => {
    const m = getMat(id);
    return id.startsWith("113") && m && m.rank === 4;
  }) || null;
  const localMatId = [...ascIds].find((id) => Object.hasOwn(LOCAL_SPECIALTY_REGIONS, id)) || null;
  const commonMatId = COMMON_DROP_BASE_IDS.find((baseId) => {
    const n = Number(baseId);
    return allIds.has(baseId) || allIds.has(String(n + 1)) || allIds.has(String(n + 2));
  }) || null;
  const talentBookId = TALENT_BOOK_BASE_IDS.find((baseId) => {
    const n = Number(baseId);
    return talIds.has(baseId) || talIds.has(String(n + 1)) || talIds.has(String(n + 2));
  }) || null;
  const weeklyMatId = [...talIds].find((id) => {
    const m = getMat(id);
    return id.startsWith("113") && m && m.rank === 5;
  }) || null;
  return { bossMatId, localMatId, commonMatId, talentBookId, weeklyMatId };
}

function getOwnedMaterialCountForSlot(field, id) {
  if (!id || id === "unknown" || typeof state === "undefined" || !state.realOwned) return 0;
  if (field === "domainMatId") {
    const base = Number(id);
    return [base, base + 1, base + 2, base + 3].reduce((sum, cur) => sum + (Number(state.realOwned[String(cur)]) || 0), 0);
  }
  if (field === "commonMatId" || field === "eliteMatId" || field === "talentBookId") {
    const base = Number(id);
    return [base, base + 1, base + 2].reduce((sum, cur) => sum + (Number(state.realOwned[String(cur)]) || 0), 0);
  }
  return Number(state.realOwned[String(id)]) || 0;
}

function getSlotDisplayName(field, id) {
  if (!id || id === "unknown") return "Por confirmar";
  if (field === "domainMatId") {
    const m1 = getMat(id);
    const m4 = getMat(String(Number(id) + 3));
    return m4 ? m4.name : (m1 ? m1.name : String(id));
  }
  if (field === "commonMatId" || field === "eliteMatId" || field === "talentBookId") {
    const m1 = getMat(id);
    const m3 = getMat(String(Number(id) + 2));
    return m3 ? m3.name : (m1 ? m1.name : String(id));
  }
  const m = getMat(id);
  return m ? m.name : String(id);
}

function compareCustomWithOfficial(customCfg, officialChar) {
  const officialProfile = extractOfficialMaterialProfile(officialChar);
  const fields = [
    ["bossMatId", "Jefe de mundo"],
    ["localMatId", "Especialidad local"],
    ["commonMatId", "Enemigo común"],
    ["talentBookId", "Libros de talento"],
    ["weeklyMatId", "Jefe semanal"]
  ];
  let matches = 0;
  let configured = 0;
  const rows = fields.map(([field, label]) => {
    const customId = customCfg && customCfg[field] ? String(customCfg[field]) : "unknown";
    const officialId = officialProfile[field];
    const isUnknown = !customId || customId === "unknown";
    if (!isUnknown) configured++;
    const isSame = !isUnknown && officialId && customId === String(officialId);
    if (isSame) matches++;
    return {
      field,
      label,
      customId,
      officialId,
      status: isSame ? "same" : (isUnknown ? "pending" : "changed"),
      customName: getSlotDisplayName(field, customId),
      officialName: getSlotDisplayName(field, officialId),
      ownedCount: getOwnedMaterialCountForSlot(field, officialId)
    };
  });
  const sameElement = !!(customCfg && customCfg.element === officialChar.element);
  const sameWeapon = !!(customCfg && customCfg.weapon === officialChar.weapon);
  return { matches, configured, totalComparable: fields.length, rows, sameElement, sameWeapon };
}

function promoteCustomPlanToOfficial(customKey, officialName) {
  const planIdx = (state.activePlans || []).findIndex(
    (p) => p && p.kind === "character" && p.isCustom && p.key === customKey
  );
  if (planIdx === -1) return { ok: false, reason: "not-found" };
  const officialChar = REAL_CHAR_BY_NAME[officialName];
  if (!officialChar) return { ok: false, reason: "official-not-found" };
  if (state.activePlans.some((p, i) => i !== planIdx && p.kind === "character" && !p.isCustom && p.key === officialChar.name)) {
    return { ok: false, reason: "already-in-plans" };
  }

  const plan = state.activePlans[planIdx];
  const oldCfg = plan.customConfig || {};
  const comparison = compareCustomWithOfficial(oldCfg, officialChar);
  const oldWeapon = oldCfg.weapon || null;

  plan.key = officialChar.name;
  delete plan.isCustom;
  delete plan.customConfig;
  if (oldWeapon && oldWeapon !== officialChar.weapon) {
    plan.weaponKey = "none";
  }

  if (Array.isArray(state.starredChars) && state.starredChars.includes(customKey)) {
    state.starredChars = [...new Set(state.starredChars.map((k) => (k === customKey ? officialChar.name : k)))];
    if (typeof setSpiriflyStorage === "function") {
      setSpiriflyStorage("starred", JSON.stringify(state.starredChars));
    }
  }

  if (typeof savePlansToStorage === "function") savePlansToStorage();
  return { ok: true, plan, comparison };
}

function findCustomPlanByKind(kind, customKey) {
  return (state.activePlans || []).find((p) => p && p.kind === kind && p.isCustom && p.key === customKey) || null;
}

function openPromoteOfficialModal(customKey, kind = "character") {
  const customPlan = findCustomPlanByKind(kind, customKey);
  if (!customPlan) return;
  promoteOfficialTargetState = { kind, customKey, selectedOfficial: null };
  const modal = document.getElementById("seeliePromoteOfficialModal");
  const subtitle = document.getElementById("promoteOfficialSubtitle");
  const search = document.getElementById("promoteOfficialSearch");
  if (subtitle) {
    subtitle.textContent = kind === "weapon"
      ? `Reemplazar "${customPlan.key}" conservando nivel, refinamiento, personaje equipado e inventario.`
      : `Reemplazar "${customPlan.key}" conservando niveles, talentos, arma e inventario.`;
  }
  if (search) {
    search.value = "";
    search.placeholder = kind === "weapon"
      ? "Buscar arma oficial (ej. Alba Argéntea, Marea de la Primavera)..."
      : "Buscar personaje oficial (ej. Anastasia, Dánica, Mitya)...";
  }
  if (modal) modal.classList.add("open");
  renderPromoteOfficialList();
  renderPromoteOfficialPreview();
  if (search) search.focus();
}

function closePromoteOfficialModal() {
  promoteOfficialTargetState = { kind: "character", customKey: null, selectedOfficial: null };
  const modal = document.getElementById("seeliePromoteOfficialModal");
  if (modal) modal.classList.remove("open");
}

function renderPromoteOfficialList() {
  const listEl = document.getElementById("promoteOfficialList");
  if (!listEl) return;
  const { kind, customKey, selectedOfficial } = promoteOfficialTargetState;
  const customPlan = findCustomPlanByKind(kind, customKey);
  const customCfg = customPlan ? customPlan.customConfig : null;
  const searchEl = document.getElementById("promoteOfficialSearch");
  const query = normalizeMaterialSearch(searchEl ? searchEl.value : "");
  const isWeapon = kind === "weapon";

  const activeOfficialNames = new Set(
    (state.activePlans || [])
      .filter((p) => p.kind === kind && !p.isCustom)
      .flatMap((p) => (isWeapon ? [p.key, p.weaponKey] : [p.key]))
      .filter(Boolean)
  );

  const sourceList = isWeapon ? REAL_UPGRADABLE_WEAPONS : REAL_CHAR_LIST;
  const candidates = sourceList
    .map((item) => {
      const comp = isWeapon
        ? (typeof compareCustomWeaponWithOfficial === "function" ? compareCustomWeaponWithOfficial(customCfg, item) : { matches: 0, totalComparable: 3, rows: [] })
        : compareCustomWithOfficial(customCfg, item);
      const score = comp.matches * 10 + (isWeapon ? (comp.sameType ? 4 : 0) + (comp.sameRarity ? 2 : 0) : (comp.sameElement ? 3 : 0) + (comp.sameWeapon ? 2 : 0));
      return { item, comp, score, alreadyAdded: activeOfficialNames.has(item.name) };
    })
    .filter(({ item }) => {
      if (!query) return true;
      const curLang = (typeof state !== "undefined" && state.lang) || "es";
      const disp = isWeapon
        ? (typeof getWeaponTranslatedName === "function" ? getWeaponTranslatedName(item.name, curLang) : item.name)
        : (typeof getCharacterTranslatedName === "function" ? getCharacterTranslatedName(item.name, curLang) : item.name);
      const meta = isWeapon ? `${item.type} ${item.rarity}` : `${item.element} ${item.weapon}`;
      return normalizeMaterialSearch(`${item.name} ${disp} ${meta}`).includes(query);
    })
    .sort((a, b) => Number(a.alreadyAdded) - Number(b.alreadyAdded) || b.score - a.score || a.item.name.localeCompare(b.item.name, "es"));

  listEl.innerHTML = "";
  if (!candidates.length) {
    listEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:#94a3b8;padding:1rem;">No hay ${isWeapon ? "armas oficiales" : "personajes oficiales"} que coincidan con la búsqueda.</div>`;
    return;
  }

  candidates.forEach(({ item, comp, alreadyAdded }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const isSelected = selectedOfficial === item.name;
    btn.className = `seelie-picker-item-card ${isSelected ? "selected" : ""}`;
    btn.style.textAlign = "left";
    btn.style.opacity = alreadyAdded ? "0.48" : "1";
    btn.disabled = alreadyAdded;
    const subFallback = isWeapon
      ? `${item.rarity}★ · ${getWeaponTypeLabel(item.type)}`
      : `${item.element} · ${getWeaponTypeLabel(item.weapon)}`;
    const matchBadge = alreadyAdded
      ? `<span style="color:#fbbf24;">Ya en tu lista</span>`
      : (comp.matches > 0
        ? `<span style="color:#34d399;font-weight:700;">✓ ${comp.matches}/${comp.totalComparable} materiales coinciden</span>`
        : `<span style="color:#94a3b8;">${escapeHtml(subFallback)}</span>`);
    btn.innerHTML = `
      <img class="seelie-picker-item-img rar-bg-${item.rarity || 5}" src="${item.icon}" alt="${escapeHtml(item.name)}" loading="lazy" />
      <div style="display:flex;flex-direction:column;min-width:0;gap:1px;">
        <span class="seelie-picker-item-name">${escapeHtml(item.name)}</span>
        <small style="font-size:0.7rem;">${matchBadge}</small>
      </div>
    `;
    btn.addEventListener("click", () => {
      promoteOfficialTargetState.selectedOfficial = item.name;
      renderPromoteOfficialList();
      renderPromoteOfficialPreview();
    });
    listEl.appendChild(btn);
  });
}

function renderPromoteOfficialPreview() {
  const previewEl = document.getElementById("promoteOfficialPreview");
  const confirmBtn = document.getElementById("btnConfirmPromoteOfficial");
  if (!previewEl || !confirmBtn) return;
  const { kind, customKey, selectedOfficial } = promoteOfficialTargetState;
  const isWeapon = kind === "weapon";
  const customPlan = findCustomPlanByKind(kind, customKey);
  const officialItem = selectedOfficial ? (isWeapon ? REAL_WEAP_BY_NAME[selectedOfficial] : REAL_CHAR_BY_NAME[selectedOfficial]) : null;
  if (!customPlan || !officialItem) {
    confirmBtn.disabled = true;
    confirmBtn.style.opacity = "0.55";
    previewEl.innerHTML = `<span style="color:#94a3b8;">Selecciona ${isWeapon ? "un arma oficial" : "un personaje oficial"} arriba para ver qué materiales coinciden con tu inventario antes de reemplazar.</span>`;
    return;
  }

  const comp = isWeapon
    ? compareCustomWeaponWithOfficial(customPlan.customConfig, officialItem)
    : compareCustomWithOfficial(customPlan.customConfig, officialItem);
  const rowsHtml = comp.rows.map((r) => {
    const icon = r.status === "same" ? "✓" : (r.status === "pending" ? "•" : "↻");
    const color = r.status === "same" ? "#34d399" : (r.status === "pending" ? "#93c5fd" : "#fbbf24");
    const detail = r.status === "same"
      ? `Mismo material (${escapeHtml(r.officialName)})`
      : (r.status === "pending"
        ? `Se completa con ${escapeHtml(r.officialName)}`
        : `${escapeHtml(r.customName)} → ${escapeHtml(r.officialName)}`);
    const ownedBadge = r.ownedCount > 0 ? ` · <strong style="color:#e2e8f0;">Tienes ${r.ownedCount}</strong>` : "";
    return `<div style="display:flex;justify-content:space-between;gap:0.5rem;padding:2px 0;">
      <span style="color:${color};">${icon} <strong>${escapeHtml(r.label)}:</strong> ${detail}${ownedBadge}</span>
    </div>`;
  }).join("");

  let warnHtml = "";
  if (!isWeapon && !comp.sameWeapon && customPlan.weaponKey && customPlan.weaponKey !== "none") {
    warnHtml = `<div style="margin-top:0.35rem;color:#fbbf24;">⚠ El tipo de arma cambia a ${escapeHtml(getWeaponTypeLabel(officialItem.weapon))}; se desequipará el arma anterior para elegir una compatible.</div>`;
  } else if (isWeapon && !comp.sameType) {
    const equippedChars = (state.activePlans || []).filter((p) => p.kind === "character" && p.weaponKey === customKey);
    if (equippedChars.length) {
      warnHtml = `<div style="margin-top:0.35rem;color:#fbbf24;">⚠ El tipo cambia a ${escapeHtml(getWeaponTypeLabel(officialItem.type))}; se desequipará de los personajes incompatibles.</div>`;
    }
  }

  previewEl.innerHTML = `
    <div style="font-weight:800;color:#ffffff;margin-bottom:0.35rem;">
      ${escapeHtml(customPlan.key)} → ${escapeHtml(officialItem.name)} (${comp.matches}/${comp.totalComparable} materiales coinciden)
    </div>
    ${rowsHtml}
    ${warnHtml}
    <div style="margin-top:0.4rem;color:#94a3b8;font-size:0.75rem;">Tu inventario guardado se conserva íntegro; los materiales coincidentes se descuentan automáticamente del déficit oficial.</div>
  `;
  confirmBtn.disabled = false;
  confirmBtn.style.opacity = "1";
}

function initPromoteOfficialEvents() {
  const modal = document.getElementById("seeliePromoteOfficialModal");
  const closeBtn = document.getElementById("btnClosePromoteOfficial");
  const cancelBtn = document.getElementById("btnCancelPromoteOfficial");
  const searchEl = document.getElementById("promoteOfficialSearch");
  const confirmBtn = document.getElementById("btnConfirmPromoteOfficial");

  if (closeBtn) closeBtn.addEventListener("click", closePromoteOfficialModal);
  if (cancelBtn) cancelBtn.addEventListener("click", closePromoteOfficialModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target.id === "seeliePromoteOfficialModal") closePromoteOfficialModal();
    });
  }
  if (searchEl) searchEl.addEventListener("input", renderPromoteOfficialList);
  if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
      const { kind, customKey, selectedOfficial } = promoteOfficialTargetState;
      if (!customKey || !selectedOfficial) return;
      const result = kind === "weapon"
        ? (typeof promoteCustomWeaponToOfficial === "function" ? promoteCustomWeaponToOfficial(customKey, selectedOfficial) : { ok: false })
        : promoteCustomPlanToOfficial(customKey, selectedOfficial);
      if (!result.ok) {
        if (result.reason === "already-in-plans") {
          alert(`Ya tienes un plan activo para "${selectedOfficial}".`);
        }
        return;
      }
      closePromoteOfficialModal();
      if (kind === "weapon") {
        if (typeof closeCustomWeaponModal === "function") closeCustomWeaponModal();
        openSoloWeaponConfigModal(selectedOfficial, false);
      } else {
        closeCustomCharModal();
        openCharConfigModal(selectedOfficial, false);
      }
    });
  }
}
