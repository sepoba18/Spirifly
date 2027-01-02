(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SpiriflyShareCards = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";

  const WIDTH = 1200;
  const HEIGHT = 675;
  const FONT_SANS = '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif';
  const IMAGE_CACHE = new Map();

  const COPY = {
    es: {
      rotBtn: "📸 Tarjeta PNG",
      farmBtn: "📸 Compartir Plan PNG",
      rotTitle: "Tarjeta de Rotación DPS",
      rotKicker: "ROTACIÓN DPS · TEAMS",
      rotShareText: "Mi rotación DPS y equipo en Spirifly",
      farmTitle: "Tarjeta de Plan de Farmeo",
      farmKicker: "PLAN DE FARMEO · RESINA",
      farmShareText: "Mi plan de farmeo y resina en Spirifly",
      dpsLabel: "DPS DEL EQUIPO",
      totalDmgLabel: "Daño total",
      durationLabel: "Duración",
      pingLabel: "Ping",
      reactionsLabel: "Reacción",
      resonancesLabel: "Resonancias",
      timelineLabel: "ORDEN DE ROTACIÓN",
      vsBaselineLabel: "vs Base A",
      erOk: "ER OK",
      erLow: "ER",
      resinTotalLabel: "RESINA TOTAL",
      condensedLabel: "CONCENTRADAS",
      daysLabel: "DÍAS EST.",
      currentResinLabel: "Resina actual",
      targetsLabel: "OBJETIVOS DEL PLAN",
      prioritiesLabel: "PRIORIDADES DE FARMEO",
      runsLabel: "runs",
      emptyFarmTitle: "¡Tu plan de farmeo está al día!",
      emptyFarmSub: "No quedan materiales faltantes en los filtros seleccionados.",
      scopeAll: "Plan completo",
      seal: "Calculado en spirifly.app",
      farmSeal: "Planificado en spirifly.app",
      shareNativeBtn: "Compartir",
      copyLinkBtn: "Copiar enlace",
      copiedLinkBtn: "¡Enlace copiado!",
      copyBtn: "Copiar imagen",
      copiedBtn: "¡Copiada!",
      copyError: "No se pudo copiar al portapapeles.",
      download: "Descargar PNG",
      close: "Cerrar",
      retryBtn: "Reintentar",
      error: "No se pudo generar la imagen. Inténtalo nuevamente.",
      invLabels: { f2p: "F2P 4★", kqm: "Estándar KQM", r1: "Firma R1" }
    },
    en: {
      rotBtn: "📸 PNG Card",
      farmBtn: "📸 Share Plan PNG",
      rotTitle: "DPS Rotation Card",
      rotKicker: "DPS ROTATION · TEAMS",
      rotShareText: "My Genshin DPS rotation and team on Spirifly",
      farmTitle: "Farming Plan Card",
      farmKicker: "FARMING PLAN · RESIN",
      farmShareText: "My Genshin farming plan and resin budget on Spirifly",
      dpsLabel: "TEAM DPS",
      totalDmgLabel: "Total DMG",
      durationLabel: "Duration",
      pingLabel: "Ping",
      reactionsLabel: "Reaction",
      resonancesLabel: "Resonances",
      timelineLabel: "ROTATION ORDER",
      vsBaselineLabel: "vs Base A",
      erOk: "ER OK",
      erLow: "ER",
      resinTotalLabel: "TOTAL RESIN",
      condensedLabel: "CONDENSED",
      daysLabel: "EST. DAYS",
      currentResinLabel: "Current resin",
      targetsLabel: "PLAN TARGETS",
      prioritiesLabel: "TOP FARMING PRIORITIES",
      runsLabel: "runs",
      emptyFarmTitle: "Your farming plan is up to date!",
      emptyFarmSub: "No missing materials remain for the selected filters.",
      scopeAll: "Full plan",
      seal: "Calculated on spirifly.app",
      farmSeal: "Planned on spirifly.app",
      shareNativeBtn: "Share",
      copyLinkBtn: "Copy link",
      copiedLinkBtn: "Link copied!",
      copyBtn: "Copy image",
      copiedBtn: "Copied!",
      copyError: "Could not copy image to clipboard.",
      download: "Download PNG",
      close: "Close",
      retryBtn: "Retry",
      error: "Could not generate the image. Please try again.",
      invLabels: { f2p: "F2P 4★", kqm: "KQM Standard", r1: "Signature R1" }
    },
    pt: {
      rotBtn: "📸 Card PNG",
      farmBtn: "📸 Compartilhar Plano",
      rotTitle: "Card de Rotação DPS",
      rotKicker: "ROTAÇÃO DPS · TIMES",
      rotShareText: "Minha rotação de DPS e time no Spirifly",
      farmTitle: "Card do Plano de Farm",
      farmKicker: "PLANO DE FARM · RESINA",
      farmShareText: "Meu plano de farm e resina no Spirifly",
      dpsLabel: "DPS DO TIME",
      totalDmgLabel: "Dano total",
      durationLabel: "Duração",
      pingLabel: "Ping",
      reactionsLabel: "Reação",
      resonancesLabel: "Ressonâncias",
      timelineLabel: "ORDEM DA ROTAÇÃO",
      vsBaselineLabel: "vs Base A",
      erOk: "ER OK",
      erLow: "ER",
      resinTotalLabel: "RESINA TOTAL",
      condensedLabel: "CONDENSADAS",
      daysLabel: "DIAS EST.",
      currentResinLabel: "Resina atual",
      targetsLabel: "ALVOS DO PLANO",
      prioritiesLabel: "PRIORIDADES DE FARM",
      runsLabel: "runs",
      emptyFarmTitle: "Seu plano de farm está em dia!",
      emptyFarmSub: "Não há materiais faltando para os filtros selecionados.",
      scopeAll: "Plano completo",
      seal: "Calculado em spirifly.app",
      farmSeal: "Planejado em spirifly.app",
      shareNativeBtn: "Compartilhar",
      copyLinkBtn: "Copiar link",
      copiedLinkBtn: "Link copiado!",
      copyBtn: "Copiar imagem",
      copiedBtn: "Copiada!",
      copyError: "Não foi possível copiar para a área de transferência.",
      download: "Baixar PNG",
      close: "Fechar",
      retryBtn: "Tentar novamente",
      error: "Não foi possível gerar a imagem. Tente novamente.",
      invLabels: { f2p: "F2P 4★", kqm: "Padrão KQM", r1: "Assinatura R1" }
    },
    ja: {
      rotBtn: "📸 PNGカード",
      farmBtn: "📸 育成計画PNG",
      rotTitle: "DPSローテーションカード",
      rotKicker: "DPSローテーション・編成",
      rotShareText: "Spiriflyで計算したDPSローテーション編成",
      farmTitle: "育成周回計画カード",
      farmKicker: "育成周回計画・天然樹脂",
      farmShareText: "Spiriflyで作成した育成・樹脂計画",
      dpsLabel: "チームDPS",
      totalDmgLabel: "合計ダメージ",
      durationLabel: "時間",
      pingLabel: "Ping",
      reactionsLabel: "反応",
      resonancesLabel: "元素共鳴",
      timelineLabel: "ローテーション順",
      vsBaselineLabel: "比較 A",
      erOk: "ER OK",
      erLow: "ER",
      resinTotalLabel: "必要樹脂",
      condensedLabel: "濃縮樹脂",
      daysLabel: "目安日数",
      currentResinLabel: "現在の樹脂",
      targetsLabel: "育成目標",
      prioritiesLabel: "優先周回リスト",
      runsLabel: "周",
      emptyFarmTitle: "育成計画はすべて完了しています！",
      emptyFarmSub: "選択中の条件で不足している素材はありません。",
      scopeAll: "全計画",
      seal: "spirifly.app で計算",
      farmSeal: "spirifly.app で作成",
      shareNativeBtn: "シェア",
      copyLinkBtn: "リンクをコピー",
      copiedLinkBtn: "コピーしました！",
      copyBtn: "画像をコピー",
      copiedBtn: "コピー完了！",
      copyError: "画像をコピーできませんでした。",
      download: "PNGを保存",
      close: "閉じる",
      retryBtn: "再試行",
      error: "画像を生成できませんでした。もう一度お試しください。",
      invLabels: { f2p: "無課金 4★", kqm: "KQM基準", r1: "モチーフ R1" }
    },
    ko: {
      rotBtn: "📸 PNG 카드",
      farmBtn: "📸 파밍 계획 PNG",
      rotTitle: "DPS 로테이션 카드",
      rotKicker: "DPS 로테이션 · 파티",
      rotShareText: "Spirifly에서 계산한 DPS 로테이션과 파티",
      farmTitle: "파밍 계획 카드",
      farmKicker: "파밍 계획 · 레진",
      farmShareText: "Spirifly에서 정리한 파밍 및 레진 계획",
      dpsLabel: "파티 DPS",
      totalDmgLabel: "총 피해량",
      durationLabel: "시간",
      pingLabel: "Ping",
      reactionsLabel: "반응",
      resonancesLabel: "원소 공명",
      timelineLabel: "로테이션 순서",
      vsBaselineLabel: "기준 A 대비",
      erOk: "ER OK",
      erLow: "ER",
      resinTotalLabel: "총 필요 레진",
      condensedLabel: "농축 레진",
      daysLabel: "예상 일수",
      currentResinLabel: "현재 레진",
      targetsLabel: "육성 목표",
      prioritiesLabel: "우선 파밍 목록",
      runsLabel: "회",
      emptyFarmTitle: "파밍 계획이 모두 완료되었습니다!",
      emptyFarmSub: "선택한 필터 기준으로 부족한 재료가 없습니다.",
      scopeAll: "전체 계획",
      seal: "spirifly.app에서 계산됨",
      farmSeal: "spirifly.app에서 계획됨",
      shareNativeBtn: "공유",
      copyLinkBtn: "링크 복사",
      copiedLinkBtn: "복사됨!",
      copyBtn: "이미지 복사",
      copiedBtn: "복사 완료!",
      copyError: "클립보드에 복사하지 못했습니다.",
      download: "PNG 다운로드",
      close: "닫기",
      retryBtn: "다시 시도",
      error: "이미지를 생성하지 못했습니다. 다시 시도해주세요.",
      invLabels: { f2p: "무과금 4★", kqm: "KQM 기준", r1: "전무 R1" }
    }
  };

  const ELEMENT_COLORS = {
    Pyro: "#ef4444",
    Hydro: "#3b82f6",
    Cryo: "#06b6d4",
    Electro: "#a855f7",
    Dendro: "#22c55e",
    Anemo: "#14b8a6",
    Geo: "#f59e0b"
  };

  const GRADE_PALETTES = {
    S: { fg: "#0b101d", bg: "#f5c542", border: "#fde68a" },
    A: { fg: "#0b101d", bg: "#34d399", border: "#a7f3d0" },
    B: { fg: "#0b101d", bg: "#38bdf8", border: "#bae6fd" },
    C: { fg: "#f3f5f9", bg: "#475569", border: "#94a3b8" }
  };

  function getCopy(lang) {
    return COPY[lang] || COPY.es;
  }

  function slugify(value) {
    return String(value || "spirifly")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "spirifly";
  }

  function fmtInt(value, lang) {
    const num = Math.round(Number(value) || 0);
    try {
      return num.toLocaleString(lang || "es");
    } catch (_) {
      return String(num);
    }
  }

  function fmtCompact(value) {
    const n = Number(value) || 0;
    if (n >= 1000000) return `${(n / 1000000).toFixed(2)}M`;
    if (n >= 1000) return `${Math.round(n / 1000)}k`;
    return String(Math.round(n));
  }

  function shortArtifactName(raw) {
    const clean = String(raw || "")
      .replace(/\s*\([^)]*\)/g, "")
      .replace(/\s*\/.*$/, "")
      .trim();
    if (!clean) return "2p + 2p";
    return clean.length > 26 ? clean.slice(0, 25).trim() + "…" : clean;
  }

  function truncate(ctx, text, maxW) {
    let raw = String(text || "").trim();
    if (!raw) return "";
    if (ctx.measureText(raw).width <= maxW) return raw;
    while (raw.length > 2 && ctx.measureText(raw + "…").width > maxW) {
      raw = raw.slice(0, -1).trim();
    }
    return raw + "…";
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex || "#f5d996").replace("#", "");
    if (clean.length !== 6) return `rgba(245, 217, 150, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function fillRoundedRect(ctx, x, y, w, h, r, fill, stroke, lineWidth = 1) {
    roundedRectPath(ctx, x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  function loadImageSafe(url) {
    if (!url || typeof Image === "undefined") return Promise.resolve(null);
    if (IMAGE_CACHE.has(url)) return IMAGE_CACHE.get(url);

    const promise = new Promise((resolve) => {
      const img = new Image();
      if (/^https?:\/\//i.test(url)) img.crossOrigin = "anonymous";
      let settled = false;
      const done = (val) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(val);
      };
      const timer = setTimeout(() => done(null), 4500);
      img.onload = () => done(img.naturalWidth > 0 ? img : null);
      img.onerror = () => done(null);
      img.src = url;
    });

    IMAGE_CACHE.set(url, promise);
    return promise;
  }

  function drawCircleAvatar(ctx, img, name, color, cx, cy, radius) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(color, 0.22);
    ctx.fill();
    ctx.clip();

    if (img) {
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      const ratio = Math.max((radius * 2) / iw, (radius * 2) / ih);
      const dw = iw * ratio;
      const dh = ih * ratio;
      ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
    } else {
      const grad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
      grad.addColorStop(0, hexToRgba(color, 0.55));
      grad.addColorStop(1, "#1e293b");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      ctx.fillStyle = "#f8fafc";
      ctx.font = `800 ${Math.round(radius * 0.85)}px ${FONT_SANS}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const initial = String(name || "?").trim().charAt(0).toUpperCase() || "?";
      ctx.fillText(initial, cx, cy + 2);
    }
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba(color, 0.72);
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }

  function summarizeRotationCard(simResult, rotState) {
    const sim = simResult || {};
    const state = rotState || {};
    const stateMembers = Array.isArray(state.members) ? state.members : [];
    const perChar = Array.isArray(sim.perCharacter) ? sim.perCharacter : [];

    const members = perChar.slice(0, 4).map((c, idx) => {
      const sm = stateMembers[idx] || {};
      const element = c.element || sm.element || "Cryo";
      const color = c.color || ELEMENT_COLORS[element] || "#94a3b8";
      const reqEr = Number(c.erRequiredPct || c.requiredErPct || 100);
      const curEr = Number(c.currentErPct || 100);
      return {
        id: c.id || sm.id || `slot_${idx}`,
        name: c.name || sm.name || `Slot ${idx + 1}`,
        element,
        color,
        icon: c.icon || sm.icon || "",
        constellation: Number(c.constellation ?? sm.constellation ?? 0),
        weapon: String(c.weapon || sm.weapon || "—"),
        weaponRefinement: Number(c.weaponRefinement ?? sm.weaponRefinement ?? 1),
        artifactSet: String(c.artifactSet || sm.artifactSet || "2p + 2p"),
        sharePct: Number(c.sharePct) || 0,
        totalDamage: Number(c.totalDamage) || 0,
        requiredErPct: Math.round(reqEr),
        currentErPct: Math.round(curEr),
        erStatus: c.erStatus || (curEr >= reqEr ? "ok" : "low")
      };
    });

    const rawSteps = Array.isArray(sim.timelineSteps) ? sim.timelineSteps : [];
    const maxSteps = 8;
    const timeline = rawSteps.slice(0, maxSteps).map((step) => ({
      memberName: String(step.memberName || ""),
      actionTag: String(step.actionTag || step.inputLabel || step.inputType || ""),
      color: step.color || ELEMENT_COLORS[step.element] || "#94a3b8",
      reaction: String(step.reaction || "none")
    }));

    const baseDps = Number(state.baselineA && state.baselineA.teamDps);
    const curDps = Number(sim.teamDps) || 0;
    const baselineDeltaPct = (Number.isFinite(baseDps) && baseDps > 0 && curDps > 0)
      ? Number((((curDps - baseDps) / baseDps) * 100).toFixed(1))
      : null;

    const resonances = (Array.isArray(sim.resonances) ? sim.resonances : [])
      .map((r) => (typeof r === "string" ? r : (r && r.name) || ""))
      .filter(Boolean);

    const primaryReaction = sim.primaryReaction
      ? (typeof sim.primaryReaction === "string" ? sim.primaryReaction : (sim.primaryReaction.label || ""))
      : "";

    const gradeRaw = String(sim.diagnosis && sim.diagnosis.grade || "A").toUpperCase();
    const grade = ["S", "A", "B", "C"].includes(gradeRaw) ? gradeRaw : "A";

    return {
      title: String(sim.name || "Equipo"),
      grade,
      headline: String(sim.diagnosis && sim.diagnosis.headline || ""),
      teamDps: Math.round(curDps),
      totalDamage: Math.round(Number(sim.teamTotalDamage) || 0),
      durationSec: Number((Number(sim.totalDurationSec) || 0).toFixed(1)),
      pingMs: Number(sim.pingMs ?? state.pingMs ?? 80),
      investmentTier: String(state.investmentTier || "kqm"),
      primaryReaction,
      resonances,
      baselineDeltaPct,
      members,
      timeline,
      extraStepsCount: Math.max(0, rawSteps.length - maxSteps)
    };
  }

  function summarizeFarmingCard(farmingData, options) {
    const data = farmingData || {};
    const opts = options || {};
    const totals = data.totals || {};
    const selectedChar = opts.selectedChar && opts.selectedChar !== "all" ? String(opts.selectedChar) : null;

    const activeAll = (Array.isArray(data.activeCharList) ? data.activeCharList : [])
      .filter((item) => item && item.active !== false);
    const filteredTargets = selectedChar
      ? activeAll.filter((item) => item.key === selectedChar || item.name === selectedChar)
      : activeAll;
    const targets = filteredTargets.slice(0, 6).map((item) => ({
      key: String(item.key || item.name || ""),
      name: String(item.name || item.key || ""),
      icon: String(item.icon || ""),
      isWeapon: Boolean(item.isWeapon)
    }));

    const sectionsRaw = Array.isArray(data.sections)
      ? data.sections.flatMap((s) => (s && Array.isArray(s.cards) ? s.cards : []))
      : Object.values(data.sections || {}).flat();

    const positiveCards = sectionsRaw
      .filter((card) => card && ((Number(card.totalDeficit) || 0) > 0 || (Number(card.resin) || 0) > 0))
      .sort((a, b) => {
        const dr = (Number(b.resin) || 0) - (Number(a.resin) || 0);
        if (dr !== 0) return dr;
        return (Number(b.runs) || 0) - (Number(a.runs) || 0);
      });

    const topSources = positiveCards.slice(0, 6).map((card) => ({
      title: String(card.title || "Dominio"),
      tag: String(card.tag || ""),
      cost: Number(card.cost) || 0,
      runs: Number(card.runs) || 0,
      resin: Math.round(Number(card.resin) || 0),
      condResin: Number(card.condResin) || 0,
      items: (Array.isArray(card.items) ? card.items : [])
        .filter((it) => it && (Number(it.deficit) || 0) > 0)
        .slice(0, 2)
        .map((it) => ({
          name: String(it.name || ""),
          deficit: Math.round(Number(it.deficit) || 0),
          icon: String(it.icon || "")
        }))
    }));

    const currentResin = Math.max(0, Math.min(200, Math.round(Number(opts.currentResin ?? 200))));
    const totalResin = Math.round(Number(totals.totalResin) || 0);
    const condResin = Math.round(Number(totals.condResin) || 0);
    const days = Number(totals.days) || 0;

    return {
      scopeLabel: selectedChar || null,
      dayLabel: opts.dayLabel ? String(opts.dayLabel) : "",
      totalResin,
      condResin,
      days,
      currentResin,
      craftableCondensed: Math.min(5, Math.floor(currentResin / 60)),
      targets,
      extraTargetsCount: Math.max(0, filteredTargets.length - 6),
      topSources,
      isEmpty: targets.length === 0 && topSources.length === 0 && totalResin === 0
    };
  }

  function createBaseCanvas(accentHex) {
    const canvas = document.createElement("canvas");
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext("2d");

    const bg = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    bg.addColorStop(0, "#0b101d");
    bg.addColorStop(0.55, "#11192b");
    bg.addColorStop(1, "#0e1525");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    const glow = ctx.createRadialGradient(WIDTH * 0.85, 80, 20, WIDTH * 0.85, 80, 440);
    glow.addColorStop(0, hexToRgba(accentHex, 0.28));
    glow.addColorStop(1, "rgba(11, 16, 29, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    const glowLeft = ctx.createRadialGradient(140, HEIGHT - 40, 10, 140, HEIGHT - 40, 360);
    glowLeft.addColorStop(0, "rgba(245, 217, 150, 0.12)");
    glowLeft.addColorStop(1, "rgba(11, 16, 29, 0)");
    ctx.fillStyle = glowLeft;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 2;
    roundedRectPath(ctx, 18, 18, WIDTH - 36, HEIGHT - 36, 22);
    ctx.stroke();

    return { canvas, ctx };
  }

  function drawBrandHeader(ctx, logoImg, kickerText, titleText, x, y) {
    if (logoImg) {
      ctx.save();
      roundedRectPath(ctx, x, y, 48, 48, 10);
      ctx.clip();
      ctx.drawImage(logoImg, x, y, 48, 48);
      ctx.restore();
    } else {
      fillRoundedRect(ctx, x, y, 48, 48, 10, "#1e293b", "rgba(245,217,150,0.45)", 1.5);
      ctx.fillStyle = "#f5d996";
      ctx.font = `900 22px ${FONT_SANS}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("S", x + 24, y + 25);
    }

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#f5d996";
    ctx.font = `800 13px ${FONT_SANS}`;
    ctx.fillText(`SPIRIFLY · ${kickerText}`, x + 62, y + 2);

    ctx.fillStyle = "#f8fafc";
    ctx.font = `800 32px ${FONT_SANS}`;
    ctx.fillText(truncate(ctx, titleText, 640), x + 62, y + 20);
  }

  function measureChipWidth(ctx, text) {
    ctx.font = `700 13px ${FONT_SANS}`;
    return Math.ceil(ctx.measureText(String(text || "")).width) + 24;
  }

  function drawChip(ctx, text, x, y, bg, fg, border) {
    ctx.font = `700 13px ${FONT_SANS}`;
    const padX = 12;
    const w = Math.ceil(ctx.measureText(text).width) + padX * 2;
    const h = 28;
    fillRoundedRect(ctx, x, y, w, h, 999, bg, border, 1);
    ctx.fillStyle = fg;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x + padX, y + h / 2 + 0.5);
    return w;
  }

  async function renderRotationCanvas(summary, lang, opts) {
    const t = getCopy(lang);
    const skipRemote = Boolean(opts && opts.skipRemoteImages);
    const primaryColor = (summary.members[0] && summary.members[0].color) || "#06b6d4";
    const { canvas, ctx } = createBaseCanvas(primaryColor);

    const logoPromise = loadImageSafe("assets/ui/logo_spirifly.jpg");
    const avatarPromises = summary.members.map((m) =>
      (!skipRemote && m.icon) ? loadImageSafe(m.icon) : Promise.resolve(null)
    );
    const [logoImg, avatars] = await Promise.all([logoPromise, Promise.all(avatarPromises)]);

    drawBrandHeader(ctx, logoImg, t.rotKicker, summary.title, 48, 44);

    // Header chips
    let chipX = 110;
    const invLabel = (t.invLabels && t.invLabels[summary.investmentTier]) || summary.investmentTier.toUpperCase();
    chipX += drawChip(ctx, invLabel, chipX, 114, "rgba(245,217,150,0.14)", "#f5d996", "rgba(245,217,150,0.34)") + 8;
    chipX += drawChip(ctx, `${t.pingLabel}: ${summary.pingMs} ms`, chipX, 114, "rgba(148,163,184,0.14)", "#e2e8f0", "rgba(148,163,184,0.28)") + 8;
    if (summary.primaryReaction) {
      drawChip(ctx, summary.primaryReaction, chipX, 114, hexToRgba(primaryColor, 0.18), "#e0f2fe", hexToRgba(primaryColor, 0.45));
    }

    // Right KPI panel: Grade + DPS + Duration + Baseline delta
    fillRoundedRect(ctx, 780, 40, 372, 114, 18, "rgba(15,23,42,0.78)", "rgba(255,255,255,0.12)", 1.5);
    const gp = GRADE_PALETTES[summary.grade] || GRADE_PALETTES.A;
    fillRoundedRect(ctx, 800, 58, 72, 78, 14, gp.bg, gp.border, 2);
    ctx.fillStyle = gp.fg;
    ctx.font = `900 44px ${FONT_SANS}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(summary.grade, 836, 99);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#94a3b8";
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.fillText(t.dpsLabel, 890, 54);

    ctx.fillStyle = "#ffffff";
    ctx.font = `900 36px ${FONT_SANS}`;
    ctx.fillText(`${fmtInt(summary.teamDps, lang)}`, 890, 72);
    const dpsNumW = ctx.measureText(fmtInt(summary.teamDps, lang)).width;
    ctx.fillStyle = "#f5d996";
    ctx.font = `700 16px ${FONT_SANS}`;
    ctx.fillText("DPS", 896 + dpsNumW, 88);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = `600 13px ${FONT_SANS}`;
    const metaLine = `${summary.durationSec} s · ${t.totalDmgLabel}: ${fmtCompact(summary.totalDamage)}`;
    ctx.fillText(metaLine, 890, 120);

    if (summary.baselineDeltaPct !== null) {
      const sign = summary.baselineDeltaPct >= 0 ? "+" : "";
      const pos = summary.baselineDeltaPct >= 0;
      const badgeTxt = `${sign}${summary.baselineDeltaPct}% ${t.vsBaselineLabel}`;
      const badgeW = measureChipWidth(ctx, badgeTxt);
      const panelRight = WIDTH - 48;
      const badgeX = Math.max(890, panelRight - badgeW - 14);
      drawChip(ctx, badgeTxt, badgeX, 48, pos ? "rgba(52,211,153,0.18)" : "rgba(248,113,113,0.18)", pos ? "#6ee7b7" : "#fca5a5", pos ? "rgba(52,211,153,0.4)" : "rgba(248,113,113,0.4)");
    }

    // 4 Character cards
    const cardW = 264;
    const gap = 16;
    const startX = 48;
    const cardY = 180;
    const cardH = 300;

    summary.members.forEach((m, idx) => {
      const x = startX + idx * (cardW + gap);
      fillRoundedRect(ctx, x, cardY, cardW, cardH, 16, "rgba(20, 28, 46, 0.9)", hexToRgba(m.color, 0.42), 1.5);

      // Top color accent strip
      fillRoundedRect(ctx, x, cardY, cardW, 5, 3, m.color, null);

      // Avatar + name + C badge
      drawCircleAvatar(ctx, avatars[idx], m.name, m.color, x + 48, cardY + 56, 31);
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillStyle = "#f8fafc";
      ctx.font = `800 18px ${FONT_SANS}`;
      ctx.fillText(truncate(ctx, m.name, 160), x + 90, cardY + 33);

      const cColor = m.constellation >= 2 ? "#f5d996" : "#94a3b8";
      drawChip(ctx, `C${m.constellation}`, x + 90, cardY + 60, "rgba(255,255,255,0.06)", cColor, "rgba(255,255,255,0.12)");
      drawChip(ctx, m.element, x + 144, cardY + 60, hexToRgba(m.color, 0.16), "#f8fafc", hexToRgba(m.color, 0.35));

      // Weapon & Artifact
      fillRoundedRect(ctx, x + 14, cardY + 106, cardW - 28, 72, 10, "rgba(11,16,29,0.55)", "rgba(255,255,255,0.06)", 1);
      ctx.fillStyle = "#e2e8f0";
      ctx.font = `700 13.5px ${FONT_SANS}`;
      ctx.fillText(truncate(ctx, `${m.weapon} · R${m.weaponRefinement}`, cardW - 46), x + 24, cardY + 119);
      ctx.fillStyle = "#94a3b8";
      ctx.font = `600 12.5px ${FONT_SANS}`;
      ctx.fillText(truncate(ctx, shortArtifactName(m.artifactSet), cardW - 46), x + 24, cardY + 146);

      // DPS Share bar
      const sharePct = Math.max(0, Math.min(100, m.sharePct));
      ctx.fillStyle = "#94a3b8";
      ctx.font = `700 11.5px ${FONT_SANS}`;
      ctx.fillText("DPS SHARE", x + 16, cardY + 196);
      ctx.textAlign = "right";
      ctx.fillStyle = "#ffffff";
      ctx.font = `800 16px ${FONT_SANS}`;
      ctx.fillText(`${sharePct.toFixed(1)}%`, x + cardW - 16, cardY + 193);

      fillRoundedRect(ctx, x + 16, cardY + 219, cardW - 32, 10, 999, "rgba(255,255,255,0.08)", null);
      if (sharePct > 0.5) {
        const barW = Math.max(10, ((cardW - 32) * sharePct) / 100);
        fillRoundedRect(ctx, x + 16, cardY + 219, barW, 10, 999, m.color, null);
      }

      // ER chip + dmg value
      ctx.textAlign = "left";
      ctx.fillStyle = "#94a3b8";
      ctx.font = `600 12px ${FONT_SANS}`;
      ctx.fillText(fmtCompact(m.totalDamage) + " dmg", x + 16, cardY + 252);

      const erOk = m.erStatus === "ok";
      const erLabel = erOk ? `${t.erOk} · ${m.currentErPct}%` : `${t.erLow} ${m.requiredErPct}%`;
      const erBg = erOk ? "rgba(52,211,153,0.16)" : "rgba(251,191,36,0.16)";
      const erFg = erOk ? "#6ee7b7" : "#fde68a";
      const erBorder = erOk ? "rgba(52,211,153,0.38)" : "rgba(251,191,36,0.38)";
      ctx.font = `700 11.5px ${FONT_SANS}`;
      const erW = Math.ceil(ctx.measureText(erLabel).width) + 18;
      fillRoundedRect(ctx, x + cardW - 16 - erW, cardY + 244, erW, 26, 999, erBg, erBorder, 1);
      ctx.fillStyle = erFg;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(erLabel, x + cardW - 16 - erW / 2, cardY + 257);
    });

    // Rotation order strip
    fillRoundedRect(ctx, 48, 502, WIDTH - 96, 98, 16, "rgba(15,23,42,0.82)", "rgba(255,255,255,0.08)", 1);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#94a3b8";
    ctx.font = `800 12px ${FONT_SANS}`;
    ctx.fillText(t.timelineLabel, 68, 518);

    let stepX = 68;
    const stepY = 544;
    const maxStepX = WIDTH - 140;
    for (let i = 0; i < summary.timeline.length; i++) {
      const s = summary.timeline[i];
      const lbl = `${s.memberName.split(" ")[0]} ${s.actionTag.replace(/\s*\([^)]*\)/g, "").trim()}`.trim();
      ctx.font = `700 12.5px ${FONT_SANS}`;
      const w = Math.min(180, Math.ceil(ctx.measureText(lbl).width) + 22);
      if (stepX + w > maxStepX) break;
      fillRoundedRect(ctx, stepX, stepY, w, 34, 9, hexToRgba(s.color, 0.18), hexToRgba(s.color, 0.45), 1);
      ctx.fillStyle = "#f8fafc";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(truncate(ctx, lbl, w - 12), stepX + w / 2, stepY + 17);
      stepX += w + 8;
      if (i < summary.timeline.length - 1 && stepX + 14 < maxStepX) {
        ctx.fillStyle = "#64748b";
        ctx.font = `700 14px ${FONT_SANS}`;
        ctx.fillText("→", stepX + 2, stepY + 17);
        stepX += 14;
      }
    }
    if (summary.extraStepsCount > 0) {
      drawChip(ctx, `+${summary.extraStepsCount}`, stepX, stepY + 3, "rgba(255,255,255,0.08)", "#cbd5e1", "rgba(255,255,255,0.16)");
    }

    // Footer
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#94a3b8";
    ctx.font = `600 13px ${FONT_SANS}`;
    const resTxt = summary.resonances.length ? `${t.resonancesLabel}: ${summary.resonances.join(" · ")}` : `${t.totalDmgLabel}: ${fmtInt(summary.totalDamage, lang)}`;
    ctx.fillText(truncate(ctx, resTxt, 760), 48, 632);

    ctx.textAlign = "right";
    ctx.fillStyle = "#f5d996";
    ctx.font = `700 14px ${FONT_SANS}`;
    ctx.fillText(t.seal, WIDTH - 48, 632);

    return canvas;
  }

  async function renderFarmingCanvas(summary, lang, opts) {
    const t = getCopy(lang);
    const skipRemote = Boolean(opts && opts.skipRemoteImages);
    const { canvas, ctx } = createBaseCanvas("#38bdf8");

    const logoPromise = loadImageSafe("assets/ui/logo_spirifly.jpg");
    const resinPromise = loadImageSafe("assets/ui/resin.png");
    const avatarPromises = summary.targets.map((tg) =>
      (!skipRemote && tg.icon) ? loadImageSafe(tg.icon) : Promise.resolve(null)
    );
    const [logoImg, resinImg, avatars] = await Promise.all([logoPromise, resinPromise, Promise.all(avatarPromises)]);

    const scopeTitle = summary.scopeLabel || t.scopeAll;
    drawBrandHeader(ctx, logoImg, t.farmKicker, scopeTitle, 48, 44);

    let chipX = 110;
    if (summary.dayLabel) {
      chipX += drawChip(ctx, summary.dayLabel, chipX, 114, "rgba(56,189,248,0.16)", "#bae6fd", "rgba(56,189,248,0.38)") + 8;
    }
    drawChip(ctx, `${t.currentResinLabel}: ${summary.currentResin} / 200`, chipX, 114, "rgba(245,217,150,0.14)", "#f5d996", "rgba(245,217,150,0.32)");

    // Right 3 KPIs panel
    fillRoundedRect(ctx, 680, 40, 472, 114, 18, "rgba(15,23,42,0.82)", "rgba(56,189,248,0.28)", 1.5);
    const kpis = [
      { label: t.resinTotalLabel, value: fmtInt(summary.totalResin, lang), color: "#38bdf8" },
      { label: t.condensedLabel, value: fmtInt(summary.condResin, lang), color: "#f5d996" },
      { label: t.daysLabel, value: `${summary.days}`, color: "#34d399" }
    ];
    kpis.forEach((k, idx) => {
      const kx = 702 + idx * 150;
      if (idx > 0) {
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(kx - 14, 58);
        ctx.lineTo(kx - 14, 134);
        ctx.stroke();
      }
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillStyle = "#94a3b8";
      ctx.font = `700 11.5px ${FONT_SANS}`;
      ctx.fillText(k.label, kx, 58);
      ctx.fillStyle = k.color;
      ctx.font = `900 32px ${FONT_SANS}`;
      ctx.fillText(k.value, kx, 82);
    });

    if (resinImg) {
      ctx.drawImage(resinImg, 1106, 50, 30, 30);
    }

    // Targets strip
    fillRoundedRect(ctx, 48, 174, WIDTH - 96, 86, 16, "rgba(20,28,46,0.82)", "rgba(255,255,255,0.08)", 1);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#94a3b8";
    ctx.font = `800 11.5px ${FONT_SANS}`;
    ctx.fillText(t.targetsLabel, 68, 187);

    let tx = 68;
    summary.targets.forEach((tg, idx) => {
      const pillW = 160;
      fillRoundedRect(ctx, tx, 210, pillW, 38, 999, "rgba(11,16,29,0.65)", "rgba(255,255,255,0.1)", 1);
      drawCircleAvatar(ctx, avatars[idx], tg.name, tg.isWeapon ? "#f5d996" : "#38bdf8", tx + 19, 229, 14);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#e2e8f0";
      ctx.font = `700 13px ${FONT_SANS}`;
      ctx.fillText(truncate(ctx, tg.name, pillW - 46), tx + 39, 229);
      tx += pillW + 10;
    });
    if (summary.extraTargetsCount > 0) {
      drawChip(ctx, `+${summary.extraTargetsCount}`, tx, 215, "rgba(255,255,255,0.08)", "#cbd5e1", "rgba(255,255,255,0.16)");
    }

    // Priorities 2x3 grid (or empty state)
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#94a3b8";
    ctx.font = `800 12px ${FONT_SANS}`;
    ctx.fillText(t.prioritiesLabel, 50, 278);

    if (summary.isEmpty || summary.topSources.length === 0) {
      fillRoundedRect(ctx, 48, 304, WIDTH - 96, 290, 18, "rgba(20,28,46,0.85)", "rgba(52,211,153,0.32)", 1.5);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#34d399";
      ctx.font = `900 30px ${FONT_SANS}`;
      ctx.fillText(t.emptyFarmTitle, WIDTH / 2, 424);
      ctx.fillStyle = "#cbd5e1";
      ctx.font = `600 16px ${FONT_SANS}`;
      ctx.fillText(t.emptyFarmSub, WIDTH / 2, 470);
    } else {
      const cols = 3;
      const cardW = 356;
      const cardH = 136;
      const gapX = 18;
      const gapY = 16;
      summary.topSources.forEach((src, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = 48 + col * (cardW + gapX);
        const y = 304 + row * (cardH + gapY);

        const costColor = src.cost >= 60 ? "#a78bfa" : (src.cost >= 40 ? "#f59e0b" : (src.cost >= 20 ? "#38bdf8" : "#34d399"));
        fillRoundedRect(ctx, x, y, cardW, cardH, 14, "rgba(20,28,46,0.9)", hexToRgba(costColor, 0.35), 1.5);
        fillRoundedRect(ctx, x, y, 5, cardH, 3, costColor, null);

        // Cost pill (medido con measureText y anclado al borde derecho)
        const costTxt = `${src.cost} ✦`;
        const costChipW = measureChipWidth(ctx, costTxt);
        const costChipX = x + cardW - costChipW - 14;

        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillStyle = "#f8fafc";
        ctx.font = `800 15.5px ${FONT_SANS}`;
        ctx.fillText(truncate(ctx, src.title, Math.max(120, costChipX - (x + 18) - 10)), x + 18, y + 16);

        drawChip(ctx, costTxt, costChipX, y + 12, hexToRgba(costColor, 0.2), "#f8fafc", hexToRgba(costColor, 0.45));

        ctx.fillStyle = "#94a3b8";
        ctx.font = `600 12.5px ${FONT_SANS}`;
        const statsLine = src.runs > 0
          ? `${src.runs} ${t.runsLabel} · ${fmtInt(src.resin, lang)} resin`
          : `${src.tag || "0 resin"}`;
        ctx.fillText(statsLine, x + 18, y + 44);

        const itemY = y + 72;
        src.items.forEach((it, itemIdx) => {
          const line = `• ${truncate(ctx, it.name, cardW - 96)}  ×${it.deficit}`;
          ctx.fillStyle = "#cbd5e1";
          ctx.font = `600 12.5px ${FONT_SANS}`;
          ctx.fillText(line, x + 18, itemY + itemIdx * 23);
        });
      });
    }

    // Footer
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#94a3b8";
    ctx.font = `600 13px ${FONT_SANS}`;
    ctx.fillText(summary.scopeLabel ? `${t.targetsLabel}: ${summary.scopeLabel}` : `${t.resinTotalLabel}: ${fmtInt(summary.totalResin, lang)}`, 48, 632);

    ctx.textAlign = "right";
    ctx.fillStyle = "#f5d996";
    ctx.font = `700 14px ${FONT_SANS}`;
    ctx.fillText(t.farmSeal, WIDTH - 48, 632);

    return canvas;
  }

  function canvasToBlobSafe(canvas) {
    return new Promise((resolve, reject) => {
      try {
        canvas.toBlob((val) => {
          if (val) resolve(val);
          else reject(new Error("PNG encoding failed"));
        }, "image/png");
      } catch (err) {
        reject(err);
      }
    });
  }

  function openCardDialog(opts) {
    if (typeof document === "undefined") return;
    const t = getCopy(opts.lang);
    const prev = document.getElementById("spiriflyShareCardDialog");
    if (prev) prev.remove();

    const dialog = document.createElement("dialog");
    dialog.id = "spiriflyShareCardDialog";
    dialog.className = "wish-share-dialog";

    const header = document.createElement("div");
    header.className = "wish-share-header";
    const h2 = document.createElement("h2");
    h2.textContent = opts.title;
    const closeX = document.createElement("button");
    closeX.type = "button";
    closeX.className = "wish-share-close-x";
    closeX.setAttribute("aria-label", t.close);
    closeX.textContent = "×";
    closeX.addEventListener("click", () => dialog.close());
    header.append(h2, closeX);

    const previewWrap = document.createElement("div");
    previewWrap.className = "wish-share-preview-wrap is-loading";
    const image = document.createElement("img");
    image.id = "spiriflyShareCardPreviewImg";
    image.alt = opts.alt || opts.title;
    previewWrap.append(image);

    const actions = document.createElement("div");
    actions.className = "wish-share-actions";

    let currentBlob = null;
    let currentUrl = null;
    const filename = opts.filename || "spirifly-card.png";
    const shareUrl = opts.shareUrl || "https://spirifly.app/";

    const download = document.createElement("a");
    download.className = "action-btn";
    download.id = "btnDownloadShareCard";
    download.textContent = t.download;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      const nativeBtn = document.createElement("button");
      nativeBtn.type = "button";
      nativeBtn.id = "btnNativeShareCard";
      nativeBtn.className = "action-btn";
      nativeBtn.textContent = t.shareNativeBtn;
      nativeBtn.addEventListener("click", async () => {
        try {
          if (currentBlob && typeof File === "function") {
            const file = new File([currentBlob], filename, { type: "image/png" });
            if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
              await navigator.share({ files: [file], title: opts.title, text: opts.shareText, url: shareUrl });
              return;
            }
          }
          await navigator.share({ title: opts.title, text: opts.shareText, url: shareUrl });
        } catch (err) {
          if (err && err.name === "AbortError") return;
          console.warn("Web Share unavailable:", err);
        }
      });
      actions.append(nativeBtn);
    }

    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      const copyLinkBtn = document.createElement("button");
      copyLinkBtn.type = "button";
      copyLinkBtn.id = "btnCopyShareCardLink";
      copyLinkBtn.className = "action-btn secondary";
      copyLinkBtn.textContent = t.copyLinkBtn;
      copyLinkBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(shareUrl);
          copyLinkBtn.textContent = t.copiedLinkBtn;
          setTimeout(() => { copyLinkBtn.textContent = t.copyLinkBtn; }, 1800);
        } catch (err) {
          console.warn("Copy link failed:", err);
          copyLinkBtn.textContent = t.copyError;
          if (typeof window !== "undefined" && typeof window.showDriveToast === "function") {
            window.showDriveToast(t.copyError, "error");
          }
          setTimeout(() => { copyLinkBtn.textContent = t.copyLinkBtn; }, 2200);
        }
      });
      actions.append(copyLinkBtn);
    }

    const canCopyImg = typeof navigator !== "undefined"
      && navigator.clipboard
      && typeof navigator.clipboard.write === "function"
      && typeof ClipboardItem === "function";

    if (canCopyImg) {
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.id = "btnCopyShareCardImg";
      copyBtn.className = "action-btn secondary";
      copyBtn.textContent = t.copyBtn;
      copyBtn.addEventListener("click", async () => {
        if (!currentBlob) return;
        try {
          await navigator.clipboard.write([new ClipboardItem({ "image/png": currentBlob })]);
          copyBtn.textContent = t.copiedBtn;
          setTimeout(() => { copyBtn.textContent = t.copyBtn; }, 1800);
        } catch (err) {
          console.warn("Copy PNG failed:", err);
          copyBtn.textContent = t.copyError;
          setTimeout(() => { copyBtn.textContent = t.copyBtn; }, 2200);
        }
      });
      actions.append(copyBtn);
    }

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "action-btn secondary";
    closeBtn.textContent = t.close;
    closeBtn.addEventListener("click", () => dialog.close());
    actions.append(download, closeBtn);

    dialog.append(header, previewWrap, actions);
    document.body.append(dialog);
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      if (currentUrl) URL.revokeObjectURL(currentUrl);
      dialog.remove();
    }, { once: true });

    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");

    let renderSeq = 0;
    async function renderCardPreview() {
      const mySeq = ++renderSeq;
      previewWrap.innerHTML = "";
      previewWrap.append(image);
      previewWrap.classList.add("is-loading");
      previewWrap.setAttribute("aria-busy", "true");
      dialog.setAttribute("aria-busy", "true");
      try {
        let canvas = await opts.render(false);
        let blob;
        try {
          blob = await canvasToBlobSafe(canvas);
        } catch (err) {
          // Si un icono remoto bloqueó CORS, reintentamos con avatares vectoriales limpios.
          if (err && err.name === "SecurityError") {
            canvas = await opts.render(true);
            blob = await canvasToBlobSafe(canvas);
          } else {
            throw err;
          }
        }
        if (mySeq !== renderSeq || !dialog.isConnected) return;
        const nextUrl = URL.createObjectURL(blob);
        if (currentUrl) URL.revokeObjectURL(currentUrl);
        currentBlob = blob;
        currentUrl = nextUrl;
        image.src = nextUrl;
        download.href = nextUrl;
        download.download = filename;
      } catch (err) {
        if (mySeq !== renderSeq || !dialog.isConnected) return;
        console.error("Share card PNG:", err);
        previewWrap.innerHTML = "";
        const errWrap = document.createElement("div");
        errWrap.setAttribute("role", "alert");
        errWrap.style.cssText = "padding:2rem;text-align:center;display:flex;flex-direction:column;align-items:center;gap:0.85rem;";
        const errText = document.createElement("p");
        errText.style.cssText = "margin:0;color:#fca5a5;";
        errText.textContent = t.error;
        const retryBtn = document.createElement("button");
        retryBtn.type = "button";
        retryBtn.id = "btnRetryShareCard";
        retryBtn.className = "action-btn secondary";
        retryBtn.textContent = t.retryBtn;
        retryBtn.addEventListener("click", () => { renderCardPreview(); });
        errWrap.append(errText, retryBtn);
        previewWrap.append(errWrap);
      } finally {
        if (mySeq === renderSeq) {
          previewWrap.classList.remove("is-loading");
          previewWrap.setAttribute("aria-busy", "false");
          dialog.setAttribute("aria-busy", "false");
        }
      }
    }

    renderCardPreview();
  }

  function openRotationCard(simResult, rotState, lang, shareUrl) {
    const t = getCopy(lang);
    const summary = summarizeRotationCard(simResult, rotState);
    openCardDialog({
      lang,
      title: t.rotTitle,
      shareText: `${t.rotShareText}: ${summary.title} (${fmtInt(summary.teamDps, lang)} DPS)`,
      shareUrl: shareUrl || "https://spirifly.app/#theory",
      filename: `spirifly-rotacion-${slugify(summary.title)}.png`,
      alt: `${t.rotTitle}: ${summary.title} — ${fmtInt(summary.teamDps, lang)} DPS`,
      render: (skipRemote) => renderRotationCanvas(summary, lang, { skipRemoteImages: skipRemote })
    });
  }

  function openFarmingCard(farmingData, options, lang) {
    const t = getCopy(lang);
    const opts = options || {};
    const summary = summarizeFarmingCard(farmingData, opts);
    const scopeSlug = slugify(summary.scopeLabel || "plan-completo");
    openCardDialog({
      lang,
      title: t.farmTitle,
      shareText: `${t.farmShareText}: ${fmtInt(summary.totalResin, lang)} resin (${summary.days} d)`,
      shareUrl: opts.shareUrl || "https://spirifly.app/#farming",
      filename: `spirifly-farmeo-${scopeSlug}.png`,
      alt: `${t.farmTitle}: ${summary.scopeLabel || t.scopeAll} — ${fmtInt(summary.totalResin, lang)} resin`,
      render: (skipRemote) => renderFarmingCanvas(summary, lang, { skipRemoteImages: skipRemote })
    });
  }

  return {
    COPY,
    summarizeRotationCard,
    summarizeFarmingCard,
    renderRotationCanvas,
    renderFarmingCanvas,
    openRotationCard,
    openFarmingCard
  };
});
