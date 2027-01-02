const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');

function collectHtmlFiles() {
  const files = [
    'index.html',
    'en/index.html',
    'pt/index.html',
    'about.html',
    'guide.html',
    'privacy.html',
    'cookies.html',
    'terms.html',
    '404.html',
    'silver-palace/index.html'
  ].filter(rel => fs.existsSync(path.join(root, rel)));

  for (const dir of ['personajes', 'en/characters', 'pt/personagens', 'silver-palace/personajes', 'silver-palace/en/characters']) {
    const absDir = path.join(root, dir);
    if (!fs.existsSync(absDir)) continue;
    for (const f of fs.readdirSync(absDir).sort()) {
      if (f.endsWith('.html')) files.push(path.posix.join(dir, f));
    }
  }
  return files;
}

function resolvesLocally(rawPath, fromFile) {
  const clean = decodeURIComponent(rawPath.split('#')[0].split('?')[0]);
  if (!clean) return true;
  const target = clean.startsWith('/')
    ? path.join(root, clean.replace(/^\/+/, ''))
    : path.resolve(path.dirname(path.join(root, fromFile)), clean);

  if (fs.existsSync(target) && fs.statSync(target).isFile()) return true;
  if (fs.existsSync(target + '.html') && fs.statSync(target + '.html').isFile()) return true;
  const idx = path.join(target, 'index.html');
  if (fs.existsSync(idx) && fs.statSync(idx).isFile()) return true;
  return false;
}

function run() {
  const htmlFiles = collectHtmlFiles();
  const brokenLinks = [];
  const brokenImages = [];
  const seoIssues = [];

  for (const rel of htmlFiles) {
    const html = fs.readFileSync(path.join(root, rel), 'utf8');

    // Internal href links (ignore stylesheets/icons/canonical external handled separately)
    for (const m of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)) {
      const href = m[1].trim();
      if (!href || /^(?:https?:|mailto:|tel:|javascript:|data:|#)/i.test(href)) continue;
      if (href.includes('${')) continue;
      if (!resolvesLocally(href, rel)) {
        brokenLinks.push({ file: rel, href });
      }
    }

    // Local image src attributes
    for (const m of html.matchAll(/<img\b[^>]*\bsrc=["']([^"']*)["']/gi)) {
      const src = m[1].trim();
      if (!src || /^(?:https?:|data:|blob:)/i.test(src)) continue;
      if (src.includes('${')) continue;
      const clean = decodeURIComponent(src.split('#')[0].split('?')[0]);
      const target = clean.startsWith('/')
        ? path.join(root, clean.replace(/^\/+/, ''))
        : path.resolve(path.dirname(path.join(root, rel)), clean);
      if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
        brokenImages.push({ file: rel, src });
      }
    }

    // SEO metadata (skip 404.html)
    if (rel !== '404.html') {
      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      if (!titleMatch || !titleMatch[1].trim()) {
        seoIssues.push({ file: rel, issue: 'missing <title>' });
      }
      const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i)
        || html.match(/<meta\s+content=["']([^"']+)["']\s+name=["']description["']/i);
      if (!descMatch || !descMatch[1].trim()) {
        seoIssues.push({ file: rel, issue: 'missing meta description' });
      }
      if (!/<link\s+rel=["']canonical["']\s+href=["']https:\/\/spirifly\.app\//i.test(html)) {
        seoIssues.push({ file: rel, issue: 'missing canonical' });
      }
    }

    // JSON-LD validity
    for (const m of html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
      try {
        JSON.parse(m[1]);
      } catch (err) {
        seoIssues.push({ file: rel, issue: `invalid JSON-LD: ${err.message}` });
      }
    }
  }

  // Sitemap bidirectional validation
  const sitemapPath = path.join(root, 'sitemap.xml');
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  const sitemapLocs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map(m => m[1].trim());
  const sitemapPaths = new Set();
  const sitemapBroken = [];

  for (const loc of sitemapLocs) {
    assert.ok(loc.startsWith('https://spirifly.app'), `URL inesperada en sitemap: ${loc}`);
    const relPath = loc.replace('https://spirifly.app', '') || '/';
    const normalized = relPath === '/' ? '/' : relPath.replace(/\/+$/, '');
    sitemapPaths.add(normalized);
    if (!resolvesLocally(relPath, 'index.html')) {
      sitemapBroken.push(loc);
    }
  }

  const missingFromSitemap = [];
  for (const rel of htmlFiles) {
    if (rel === '404.html') continue;
    if (rel.startsWith('personajes/') && rel !== 'personajes/index.html') {
      const slug = '/' + rel.replace(/\.html$/, '');
      if (!sitemapPaths.has(slug)) missingFromSitemap.push(slug);
    } else if (rel.startsWith('en/characters/') && rel !== 'en/characters/index.html') {
      const slug = '/' + rel.replace(/\.html$/, '');
      if (!sitemapPaths.has(slug)) missingFromSitemap.push(slug);
    } else if (rel.startsWith('pt/personagens/') && rel !== 'pt/personagens/index.html') {
      const slug = '/' + rel.replace(/\.html$/, '');
      if (!sitemapPaths.has(slug)) missingFromSitemap.push(slug);
    } else if (rel.startsWith('silver-palace/personajes/') && rel !== 'silver-palace/personajes/index.html') {
      const slug = '/' + rel.replace(/\.html$/, '');
      if (!sitemapPaths.has(slug)) missingFromSitemap.push(slug);
    } else if (rel.startsWith('silver-palace/en/characters/') && rel !== 'silver-palace/en/characters/index.html') {
      const slug = '/' + rel.replace(/\.html$/, '');
      if (!sitemapPaths.has(slug)) missingFromSitemap.push(slug);
    }
  }

  // Anti-leaks check: detect clear Spanish text leaks and translation glitches in EN and PT character guides
  const esLeakPatternsShared = [
    /\)lemental/gi,
    /\(\s*(?:only|apenas)\s*\)/gi,
    /(?<!\.)\.\.(?!\.)/g,
    /Bono(?:\s+de)?\s+Da[ñn]o/gi,
    /Bono(?:\s+de)?\s+(?:Geo|Pyro|Hydro|Electro|Cryo|Anemo|Dendro|F[ií]sico)/gi,
    /Bono(?:\s+de)?\s+Curaci[oó]n/gi,
    /(?<![a-zA-Záéíóúñ])si\s+usa\b/gi,
    /\bRecarga\b(?!\s+de\s+Energia)/gi,
    /\bMaestr[ií]a\b/gi,
    /\bProb\./gi,
    /\bSoporte\b/gi,
    /\bCargados?\b/gi,
    /\bDescendentes?\b/gi,
    /Ataques?\s+B[áa]sicos?/gi,
    /\b2p\s+Vida\b/gi,
    /\bDefensa\b/gi,
    /\bHabilidad\b/gi,
    /\bDefinitiva\b/gi,
    /\bSeg[uú]n\b/gi,
    /\bEquipo\b/gi,
    /\bPiezas?\b/gi,
    /\bCuraci[oó]n\b/gi,
    /\bEnergía\b/gi,
    /\bDaño\b/gi,
    /\bNormales\b/gi,
    /\bB[áa]sic[oa]s?\b/gi,
    /\bSubir\b/gi,
    /\bN[oó]mada\b/gi,
    /\bReminiscencia\b/gi,
    /\bAdvenimiento\b/gi
  ];
  const esLeakPatternsEnOnly = [
    /\bCr[ií]tico\b/gi,
    /\bEnergia\b/gi,
    /\bDano\b/gi,
    /\bVida\b/gi,
    /\bATQ\b/gi,
    /\bEscudo\b/gi,
    /\bF[ií]sico\b/gi,
    /\bNivel\b/gi,
    /\bOpcional\b/gi,
    /\bCazador\b/gi,
    /\bpriorizar\b/gi,
    /\bbaja\s+prioridad\b/gi
  ];

  const i18nLeaks = [];
  for (const [relDir, isEn] of [['en/characters', true], ['pt/personagens', false]]) {
    const absDir = path.join(root, relDir);
    if (!fs.existsSync(absDir)) continue;
    const patterns = isEn ? esLeakPatternsShared.concat(esLeakPatternsEnOnly) : esLeakPatternsShared;
    for (const f of fs.readdirSync(absDir).sort()) {
      if (!f.endsWith('.html')) continue;
      const rel = path.posix.join(relDir, f);
      const html = fs.readFileSync(path.join(absDir, f), 'utf8');
      const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
      const body = (mainMatch ? mainMatch[1] : html).replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
      for (const re of patterns) {
        re.lastIndex = 0;
        const m = re.exec(body);
        if (m) {
          i18nLeaks.push({ file: rel, token: m[0].trim() });
        }
      }
    }
  }

  const summary = {
    auditedHtmlFiles: htmlFiles.length,
    sitemapUrls: sitemapLocs.length,
    brokenLinks: brokenLinks.length,
    brokenImages: brokenImages.length,
    seoIssues: seoIssues.length,
    sitemapBroken: sitemapBroken.length,
    missingFromSitemap: missingFromSitemap.length,
    i18nLeaks: i18nLeaks.length
  };

  if (brokenLinks.length) console.log('BROKEN_LINKS:', JSON.stringify(brokenLinks, null, 2));
  if (brokenImages.length) console.log('BROKEN_IMAGES:', JSON.stringify(brokenImages, null, 2));
  if (seoIssues.length) console.log('SEO_ISSUES:', JSON.stringify(seoIssues, null, 2));
  if (sitemapBroken.length) console.log('SITEMAP_BROKEN:', JSON.stringify(sitemapBroken, null, 2));
  if (missingFromSitemap.length) console.log('MISSING_FROM_SITEMAP:', JSON.stringify(missingFromSitemap, null, 2));
  if (i18nLeaks.length) console.log('I18N_LEAKS:', JSON.stringify(i18nLeaks.slice(0, 40), null, 2));

  assert.equal(brokenLinks.length, 0, `Enlaces internos rotos detectados: ${brokenLinks.length}`);
  assert.equal(brokenImages.length, 0, `Imágenes locales faltantes detectadas: ${brokenImages.length}`);
  assert.equal(seoIssues.length, 0, `Problemas SEO/JSON-LD detectados: ${seoIssues.length}`);
  assert.equal(sitemapBroken.length, 0, `URLs rotas en sitemap.xml: ${sitemapBroken.length}`);
  assert.equal(missingFromSitemap.length, 0, `Guías sin listar en sitemap.xml: ${missingFromSitemap.length}`);
  assert.equal(i18nLeaks.length, 0, `Fugas de español detectadas en guías EN/PT: ${i18nLeaks.length}`);

  console.log(`PASS: guides-and-links-audit ${JSON.stringify(summary)}`);
}

run();
