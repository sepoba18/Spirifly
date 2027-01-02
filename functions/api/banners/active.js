const HOYO_ANN_BASE = 'https://sg-hk4e-api.hoyoverse.com/common/hk4e_global/announcement/api/';
const COMMON_QUERY = 'game=hk4e&game_biz=hk4e_global&lang=en&bundle_id=hk4e_global&platform=pc&level=55&uid=600000000';
const REGION_MAP = [
  { server: 'america', region: 'os_usa', utcOffset: -5 },
  { server: 'europe', region: 'os_euro', utcOffset: 1 },
  { server: 'asia', region: 'os_asia', utcOffset: 8 }
];
const UPSTREAM_TIMEOUT_MS = 7000;
const EDGE_CACHE_HEADER = 'public, max-age=900, s-maxage=1800, stale-while-revalidate=3600';
const PARTIAL_CACHE_HEADER = 'public, max-age=180, s-maxage=300, stale-while-revalidate=900';
const STALE_BACKUP_CACHE_HEADER = 'public, max-age=86400';
const STALE_SERVED_CACHE_HEADER = 'public, max-age=60, stale-while-revalidate=300';

function isLocalhostCorsAllowed(env) {
  return Boolean(
    env && (env.ALLOW_LOCALHOST_CORS === 'true' || env.ENVIRONMENT === 'development')
  );
}

function resolveAllowedOrigin(origin, env) {
  if (!origin) return 'https://spirifly.app';
  try {
    const u = new URL(origin);
    const h = u.hostname.toLowerCase();
    if (
      h === 'spirifly.app' ||
      h === 'www.spirifly.app' ||
      h === 'spirifly.pages.dev' ||
      h.endsWith('.spirifly.pages.dev')
    ) {
      return origin;
    }
    if ((h === 'localhost' || h === '127.0.0.1') && isLocalhostCorsAllowed(env)) {
      return origin;
    }
  } catch {}
  return null;
}

function buildCorsHeaders(origin, env) {
  const allow = resolveAllowedOrigin(origin, env);
  if (!allow) return null;
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

function jsonResponse(payload, status, corsHeaders, cacheControl) {
  return Response.json(payload, {
    status,
    headers: {
      ...(corsHeaders || {}),
      'Cache-Control': cacheControl || 'no-store'
    }
  });
}

function slugifyName(name) {
  return String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\-]+/g, '_')
    .replace(/__+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function stripHtml(html) {
  return String(html || '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeEndTs(ts) {
  const clean = String(ts || '').trim();
  if (/^\d{4}-\d{2}-\d{2} \d{2}:59:00$/.test(clean)) {
    return clean.slice(0, 17) + '59';
  }
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(clean)) {
    return clean + ':59';
  }
  return clean;
}

function normalizeSlashTs(ts, isEnd) {
  const m = /^(\d{4})\/(\d{2})\/(\d{2}) (\d{2}):(\d{2})/.exec(String(ts || '').trim());
  if (!m) return null;
  const sec = isEnd && m[5] === '59' ? '59' : '00';
  return `${m[1]}-${m[2]}-${m[3]} ${m[4]}:${m[5]}:${sec}`;
}

function subtractDaysDateStr(dateStr, days) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(dateStr || ''));
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  d.setUTCDate(d.getUTCDate() - days);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

function flattenAnnList(payload) {
  const groups = payload && payload.data && Array.isArray(payload.data.list) ? payload.data.list : [];
  const out = [];
  for (let i = 0; i < groups.length; i++) {
    const sub = groups[i] && Array.isArray(groups[i].list) ? groups[i].list : [];
    for (let j = 0; j < sub.length; j++) {
      if (sub[j]) out.push(sub[j]);
    }
  }
  return out;
}

function detectVersionFromPayloads(annItems, contentMap) {
  let detected = null;
  contentMap.forEach(text => {
    if (detected) return;
    const m = /After the Version\s+(\d+\.\d+)\s+update/i.exec(text);
    if (m) detected = m[1];
  });
  if (detected) return detected;

  for (let i = 0; i < annItems.length; i++) {
    const title = String(annItems[i].title || '');
    const m = /Version\s+(\d+\.\d+)[^0-9]+Update Details/i.exec(title);
    if (m) return m[1];
  }

  for (let i = 0; i < annItems.length; i++) {
    const title = String(annItems[i].title || '');
    const m = /Version\s+(\d+\.\d+)/i.exec(title);
    if (m) return m[1];
  }
  return null;
}

function extractWeaponFeatured5(title) {
  const m = /Boosted Drop Rate for\s+(.+?)!/i.exec(String(title || ''));
  if (!m) return [];
  const parts = m[1].split(/\s+and\s+/i);
  const out = [];
  for (let i = 0; i < parts.length; i++) {
    const clean = parts[i].replace(/\s*\([^)]+\)\s*$/g, '').trim();
    const slug = slugifyName(clean);
    if (slug && !out.includes(slug)) out.push(slug);
  }
  return out;
}

function extractWeaponFeatured4(plainContent, exclude5) {
  const m = /Featured Weapons \(4-Star\)\s+(.+?)(?:●|During this event wish|$)/i.exec(plainContent);
  if (!m) return [];
  const skipList = Array.isArray(exclude5) ? exclude5.filter(Boolean) : [];
  const skipSet = new Set(skipList);
  const segment = m[1]
    .replace(/After the Version\s+\d+\.\d+\s+update\s*[—–-]\s*\d{4}\/\d{2}\/\d{2}\s+\d{2}:\d{2}/gi, ' ')
    .replace(/\d{4}\/\d{2}\/\d{2}\s+\d{2}:\d{2}\s*[—–-]\s*\d{4}\/\d{2}\/\d{2}\s+\d{2}:\d{2}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const out = [];
  const re = /([A-Za-z0-9'’\- ]+?)\s*\((?:Sword|Claymore|Polearm|Catalyst|Bow)\)/g;
  let match;
  while ((match = re.exec(segment)) !== null) {
    const slug = slugifyName(match[1]);
    if (!slug || skipSet.has(slug)) continue;
    const isExcluded5Partial = skipList.some(
      s5 => slug.endsWith(`_${s5}`) || slug.startsWith(`${s5}_`)
    );
    if (!isExcluded5Partial && !out.includes(slug)) out.push(slug);
  }
  return out;
}

function extractCharFeatured5(title) {
  const m = /Boosted Drop Rate for\s+"[^"]+"\s+([A-Za-z0-9'’\- ]+?)\s*\([^)]+\)/i.exec(String(title || ''));
  if (!m) return [];
  const slug = slugifyName(m[1]);
  return slug ? [slug] : [];
}

function extractCharFeatured4(plainContent, exclude5) {
  const m = /Featured Characters \(4-Star\)\s+(.+?)(?:●|During this event wish|$)/i.exec(plainContent);
  if (!m) return [];
  const skipSet = new Set(Array.isArray(exclude5) ? exclude5 : []);
  const out = [];
  const re = /"[^"]+"\s+([A-Za-z0-9'’\- ]+?)\s*\((?:Pyro|Hydro|Anemo|Electro|Dendro|Cryo|Geo)\)/g;
  let match;
  while ((match = re.exec(m[1])) !== null) {
    const slug = slugifyName(match[1]);
    if (slug && !skipSet.has(slug) && !out.includes(slug)) out.push(slug);
  }
  return out;
}

function extractWishName(title, subtitle) {
  const src = String(subtitle || title || '');
  const m = /"([^"]+)"/.exec(src);
  return m ? m[1].trim() : src.replace(/^Event Wish\s*/i, '').trim();
}

function parseDurationMeta(plainContent, fallbackVersion, serverEndMap) {
  const isAfterUpdate = /After the Version\s+(\d+\.\d+)\s+update/i.exec(plainContent);
  const explicitRange = /(\d{4}\/\d{2}\/\d{2}\s+\d{2}:\d{2})\s*[—–-]\s*(\d{4}\/\d{2}\/\d{2}\s+\d{2}:\d{2})/.exec(plainContent);

  if (isAfterUpdate) {
    const version = isAfterUpdate[1] || fallbackVersion;
    const asiaEnd = serverEndMap.asia || serverEndMap.america || serverEndMap.europe;
    const startDateAsia = subtractDaysDateStr(asiaEnd, 20);
    const startDateWest = subtractDaysDateStr(asiaEnd, 21);
    return {
      version,
      phase: 1,
      timezone_dependent_start: true,
      timezone_dependent_end: false,
      starts: {
        america: startDateWest ? `${startDateWest} 17:00:00` : null,
        europe: startDateWest ? `${startDateWest} 23:00:00` : null,
        asia: startDateAsia ? `${startDateAsia} 06:00:00` : null
      }
    };
  }

  if (explicitRange) {
    const startStr = normalizeSlashTs(explicitRange[1], false);
    return {
      version: fallbackVersion,
      phase: 2,
      timezone_dependent_start: false,
      timezone_dependent_end: false,
      starts: {
        america: startStr,
        europe: startStr,
        asia: startStr
      }
    };
  }

  const asiaEnd = serverEndMap.asia || serverEndMap.america || serverEndMap.europe;
  const estStartDate = subtractDaysDateStr(asiaEnd, 21);
  const fallbackStart = estStartDate ? `${estStartDate} 18:00:00` : null;
  return {
    version: fallbackVersion,
    phase: 1,
    timezone_dependent_start: false,
    timezone_dependent_end: false,
    starts: {
      america: fallbackStart,
      europe: fallbackStart,
      asia: fallbackStart
    }
  };
}

function buildServersWindow(starts, endMap) {
  const servers = {};
  for (let i = 0; i < REGION_MAP.length; i++) {
    const r = REGION_MAP[i];
    const startTs = starts[r.server];
    const endTs = normalizeEndTs(endMap[r.server] || endMap.america || endMap.asia || endMap.europe);
    if (!startTs || !endTs) continue;
    servers[r.server] = {
      utc_offset: r.utcOffset,
      start: startTs,
      end: endTs
    };
  }
  return servers;
}

function parseHoYoActiveBanners(listByServer, contentData, esListData) {
  const contentList = contentData && contentData.data && Array.isArray(contentData.data.list)
    ? contentData.data.list
    : [];
  const contentMap = new Map();
  for (let i = 0; i < contentList.length; i++) {
    const c = contentList[i];
    if (c && c.ann_id !== undefined) {
      contentMap.set(Number(c.ann_id), stripHtml(c.content || ''));
    }
  }

  const esByAnnId = new Map();
  const esItems = flattenAnnList(esListData);
  for (let i = 0; i < esItems.length; i++) {
    const it = esItems[i];
    const id = Number(it.ann_id);
    if (!Number.isFinite(id)) continue;
    esByAnnId.set(id, {
      title: String(it.title || ''),
      subtitle: String(it.subtitle || ''),
      banner: String(it.banner || '')
    });
  }

  const byAnnId = new Map();
  const baseItems = flattenAnnList(listByServer.america || listByServer.asia || listByServer.europe);

  for (let i = 0; i < REGION_MAP.length; i++) {
    const srv = REGION_MAP[i].server;
    const items = flattenAnnList(listByServer[srv]);
    for (let j = 0; j < items.length; j++) {
      const it = items[j];
      const id = Number(it.ann_id);
      if (!Number.isFinite(id)) continue;
      let entry = byAnnId.get(id);
      if (!entry) {
        entry = {
          ann_id: id,
          title: String(it.title || ''),
          subtitle: String(it.subtitle || ''),
          banner: String(it.banner || ''),
          ends: {}
        };
        byAnnId.set(id, entry);
      } else if (!entry.banner && it.banner) {
        entry.banner = String(it.banner);
      }
      if (it.end_time) entry.ends[srv] = normalizeEndTs(it.end_time);
    }
  }

  const wishEntries = [];
  byAnnId.forEach(entry => {
    const combined = `${entry.title} ${entry.subtitle}`;
    if (!/(event wish|chronicled wish|recopilatorio)/i.test(combined)) return;
    if (/(wanderlust invocation|beginners' wish)/i.test(combined)) return;
    wishEntries.push(entry);
  });

  const version = detectVersionFromPayloads(baseItems, contentMap);
  const verSlug = version ? version.replace(/\./g, '_') : 'unknown';

  const charGroups = new Map();
  const outBanners = [];
  const displayBanners = [];

  const pushDisplayBanner = (entry, bannerId, category, bVer, phase, servers) => {
    const esEntry = esByAnnId.get(entry.ann_id) || null;
    const titleEn = extractWishName(entry.title, entry.subtitle);
    const titleEs = esEntry
      ? (extractWishName(esEntry.title, esEntry.subtitle) || titleEn)
      : titleEn;
    const imageEn = entry.banner || (esEntry ? esEntry.banner : '');
    const imageEs = (esEntry && esEntry.banner) ? esEntry.banner : entry.banner;
    displayBanners.push({
      ann_id: entry.ann_id,
      banner_id: bannerId,
      category,
      version: bVer,
      phase,
      title_es: titleEs,
      title_en: titleEn,
      image_es: imageEs,
      image_en: imageEn,
      servers
    });
  };

  for (let i = 0; i < wishEntries.length; i++) {
    const entry = wishEntries[i];
    const combined = `${entry.title} ${entry.subtitle}`;
    const plain = contentMap.get(entry.ann_id) || '';

    if (/epitome invocation/i.test(combined)) {
      const dur = parseDurationMeta(plain, version, entry.ends);
      const bVer = dur.version || version || '0.0';
      const bVerSlug = bVer.replace(/\./g, '_');
      const feat5 = extractWeaponFeatured5(entry.title);
      const feat4 = extractWeaponFeatured4(plain, feat5);
      const servers = buildServersWindow(dur.starts, entry.ends);
      if (servers.america && servers.europe && servers.asia) {
        const bid = `gi_weap_${bVerSlug}_p${dur.phase}`;
        outBanners.push({
          banner_id: bid,
          game_id: 'genshin',
          category: 'weapon',
          gacha_types: ['302'],
          version: bVer,
          phase: dur.phase,
          name: 'Epitome Invocation',
          short_name: feat5[0] ? feat5[0].split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Weapon',
          featured_5star: feat5,
          featured_4star: feat4,
          timezone_dependent_start: dur.timezone_dependent_start,
          timezone_dependent_end: dur.timezone_dependent_end,
          servers,
          is_active: true
        });
        pushDisplayBanner(entry, bid, 'weapon', bVer, dur.phase, servers);
      }
      continue;
    }

    if (/(chronicled wish|recopilatorio)/i.test(combined)) {
      const dur = parseDurationMeta(plain, version, entry.ends);
      const bVer = dur.version || version || '0.0';
      const bVerSlug = bVer.replace(/\./g, '_');
      const servers = buildServersWindow(dur.starts, entry.ends);
      if (servers.america && servers.europe && servers.asia) {
        const bid = `gi_chron_${bVerSlug}_p${dur.phase}`;
        outBanners.push({
          banner_id: bid,
          game_id: 'genshin',
          category: 'chronicled',
          gacha_types: ['500'],
          version: bVer,
          phase: dur.phase,
          name: extractWishName(entry.title, entry.subtitle),
          short_name: 'Chronicled',
          featured_5star: [],
          featured_4star: [],
          timezone_dependent_start: dur.timezone_dependent_start,
          timezone_dependent_end: dur.timezone_dependent_end,
          servers,
          is_active: true
        });
        pushDisplayBanner(entry, bid, 'chronicled', bVer, dur.phase, servers);
      }
      continue;
    }

    // Event Wish de Personajes: agrupar los que terminan el mismo día
    const endKey = (entry.ends.america || entry.ends.asia || entry.ends.europe || '').slice(0, 10);
    if (!endKey) continue;
    let grp = charGroups.get(endKey);
    if (!grp) {
      grp = {
        ends: { ...entry.ends },
        entries: [],
        plainParts: [],
        feat5: [],
        feat4: []
      };
      charGroups.set(endKey, grp);
    }
    grp.entries.push(entry);
    if (plain) grp.plainParts.push(plain);
    const entry5 = extractCharFeatured5(entry.title);
    entry5.forEach(s => {
      if (!grp.feat5.includes(s)) grp.feat5.push(s);
    });
    extractCharFeatured4(plain, entry5).forEach(s => {
      if (!grp.feat4.includes(s)) grp.feat4.push(s);
    });
  }

  charGroups.forEach(grp => {
    const primary = grp.entries[0];
    const combinedPlain = grp.plainParts.join(' ');
    const dur = parseDurationMeta(combinedPlain, version, grp.ends);
    const bVer = dur.version || version || '0.0';
    const bVerSlug = bVer.replace(/\./g, '_') || verSlug;
    const servers = buildServersWindow(dur.starts, grp.ends);
    if (!servers.america || !servers.europe || !servers.asia) return;
    const bid = `gi_char_${bVerSlug}_p${dur.phase}`;
    const combinedNames = [];
    for (let i = 0; i < grp.entries.length; i++) {
      const wishName = extractWishName(grp.entries[i].title, grp.entries[i].subtitle);
      if (wishName && !combinedNames.includes(wishName)) {
        combinedNames.push(wishName);
      }
    }
    const bannerName = combinedNames.length > 0
      ? combinedNames.join(' / ')
      : extractWishName(primary.title, primary.subtitle);
    outBanners.push({
      banner_id: bid,
      game_id: 'genshin',
      category: 'character',
      gacha_types: ['301', '400'],
      version: bVer,
      phase: dur.phase,
      name: bannerName,
      short_name: grp.feat5[0] ? grp.feat5[0].split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Character',
      featured_5star: grp.feat5,
      featured_4star: grp.feat4,
      timezone_dependent_start: dur.timezone_dependent_start,
      timezone_dependent_end: dur.timezone_dependent_end,
      servers,
      is_active: true
    });
    grp.entries.forEach(e => {
      pushDisplayBanner(e, bid, 'character', bVer, dur.phase, servers);
    });
  });

  const catRank = { character: 0, weapon: 1, chronicled: 2 };
  displayBanners.sort((a, b) => {
    const rDiff = (catRank[a.category] ?? 9) - (catRank[b.category] ?? 9);
    if (rDiff !== 0) return rDiff;
    return a.ann_id - b.ann_id;
  });

  return {
    version,
    banners: outBanners,
    display_banners: displayBanners
  };
}

async function fetchJsonWithTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
      signal: controller.signal
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data || data.retcode !== 0) throw new Error(`retcode ${data && data.retcode}`);
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export async function onRequest(context) {
  const request = context.request;
  const origin = request.headers.get('Origin');
  const corsHeaders = buildCorsHeaders(origin, context.env);

  if (origin && !corsHeaders) {
    return jsonResponse(
      { ok: false, code: 'FORBIDDEN_ORIGIN', message: 'Origen no autorizado.' },
      403,
      { 'Vary': 'Origin' }
    );
  }

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders || {} });
  }

  if (request.method !== 'GET') {
    return jsonResponse(
      { ok: false, code: 'METHOD_NOT_ALLOWED', message: 'Solo se permite GET.' },
      405,
      corsHeaders
    );
  }

  let cache = null;
  let cacheKey = null;
  let staleCacheKey = null;
  try {
    if (typeof caches !== 'undefined' && caches.default) {
      cache = caches.default;
      const originBase = new URL(request.url).origin;
      cacheKey = new Request(originBase + '/api/banners/active', { method: 'GET' });
      staleCacheKey = new Request(originBase + '/api/banners/active?__stale_fallback=1', { method: 'GET' });
      const cachedRes = await cache.match(cacheKey);
      if (cachedRes) {
        const clonedHeaders = new Headers(cachedRes.headers);
        Object.entries(corsHeaders || {}).forEach(([k, v]) => clonedHeaders.set(k, v));
        return new Response(cachedRes.body, {
          status: cachedRes.status,
          headers: clonedHeaders
        });
      }
    }
  } catch {}

  try {
    const esQuery = COMMON_QUERY.replace('lang=en', 'lang=es');
    const [usListRes, euListRes, asListRes, usContentRes, esListRes] = await Promise.allSettled([
      fetchJsonWithTimeout(`${HOYO_ANN_BASE}getAnnList?${COMMON_QUERY}&region=os_usa`, UPSTREAM_TIMEOUT_MS),
      fetchJsonWithTimeout(`${HOYO_ANN_BASE}getAnnList?${COMMON_QUERY}&region=os_euro`, UPSTREAM_TIMEOUT_MS),
      fetchJsonWithTimeout(`${HOYO_ANN_BASE}getAnnList?${COMMON_QUERY}&region=os_asia`, UPSTREAM_TIMEOUT_MS),
      fetchJsonWithTimeout(`${HOYO_ANN_BASE}getAnnContent?${COMMON_QUERY}&region=os_usa`, UPSTREAM_TIMEOUT_MS),
      fetchJsonWithTimeout(`${HOYO_ANN_BASE}getAnnList?${esQuery}&region=os_usa`, UPSTREAM_TIMEOUT_MS)
    ]);

    const usList = usListRes.status === 'fulfilled' ? usListRes.value : null;
    const euList = euListRes.status === 'fulfilled' ? euListRes.value : null;
    const asList = asListRes.status === 'fulfilled' ? asListRes.value : null;
    const usContent = usContentRes.status === 'fulfilled' ? usContentRes.value : null;
    const esList = esListRes.status === 'fulfilled' ? esListRes.value : null;

    const missingRegions = [];
    if (!usList) missingRegions.push('america');
    if (!euList) missingRegions.push('europe');
    if (!asList) missingRegions.push('asia');

    if (missingRegions.length === 3) {
      throw new Error('All regional getAnnList requests failed');
    }

    const isPartial = missingRegions.length > 0 || !usContent;
    if (isPartial) {
      console.error(JSON.stringify({
        event: 'banners_active_partial_degradation',
        missing_regions: missingRegions,
        missing_content: !usContent
      }));
    }

    const parsed = parseHoYoActiveBanners(
      { america: usList, europe: euList, asia: asList },
      usContent,
      esList
    );

    const payload = {
      ok: true,
      source: 'hoyoverse_official_ann_api',
      fetched_at: new Date().toISOString(),
      version: parsed.version,
      banners: parsed.banners,
      display_banners: parsed.display_banners,
      ...(isPartial ? { partial: true, missing_regions: missingRegions, missing_content: !usContent } : {})
    };

    const res = jsonResponse(payload, 200, corsHeaders, isPartial ? PARTIAL_CACHE_HEADER : EDGE_CACHE_HEADER);
    if (cache && cacheKey && typeof context.waitUntil === 'function') {
      try {
        context.waitUntil(cache.put(cacheKey, res.clone()));
        if (!isPartial && staleCacheKey) {
          const staleRes = jsonResponse(payload, 200, corsHeaders, STALE_BACKUP_CACHE_HEADER);
          context.waitUntil(cache.put(staleCacheKey, staleRes));
        }
      } catch {}
    }
    return res;
  } catch (err) {
    console.error(JSON.stringify({
      event: 'banners_active_upstream_error',
      message: err && err.message ? String(err.message) : 'unknown'
    }));
    if (cache) {
      try {
        const staleRes =
          (staleCacheKey ? await cache.match(staleCacheKey) : null) ||
          (cacheKey ? await cache.match(cacheKey) : null);
        if (staleRes) {
          const clonedHeaders = new Headers(staleRes.headers);
          Object.entries(corsHeaders || {}).forEach(([k, v]) => clonedHeaders.set(k, v));
          clonedHeaders.set('Cache-Control', STALE_SERVED_CACHE_HEADER);
          clonedHeaders.set('X-Spirifly-Cache', 'stale-fallback');
          return new Response(staleRes.body, {
            status: 200,
            headers: clonedHeaders
          });
        }
      } catch {}
    }
    return jsonResponse(
      {
        ok: false,
        code: 'UPSTREAM_UNAVAILABLE',
        message: 'No se pudo consultar la API oficial de anuncios de HoYoverse.'
      },
      502,
      corsHeaders,
      'no-store'
    );
  }
}
