const BLOCKED_PREFIXES = [
  '/tests',
  '/migrations',
  '/01_actualizaciones',
  '/research',
  '/scripts',
  '/herramientas_parches',
  '/downloads',
  '/nvidia corporation',
  '/functions',
  '/video_temp',
  '/video_temp_b',
  '/.git',
  '/.codex',
  '/.agents'
];

const BLOCKED_EXACT = new Set([
  '/firebase.json',
  '/wrangler.jsonc',
  '/wrangler.toml',
  '/wrangler.json',
  '/getlink.ps1',
  '/.gitignore'
]);

const BLOCKED_EXTENSIONS = [
  '.cjs',
  '.py',
  '.sql',
  '.bat',
  '.ps1',
  '.md',
  '.bak',
  '.tmp'
];

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Strict-Transport-Security': 'max-age=31536000',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups'
};

function normalizePathSegments(pathStr) {
  const unified = pathStr.replace(/\\/g, '/').replace(/\/{2,}/g, '/');
  const parts = unified.split('/');
  const resolved = [];
  for (let i = 0; i < parts.length; i++) {
    const seg = parts[i];
    if (seg === '' || seg === '.') continue;
    if (seg === '..') {
      resolved.pop();
    } else {
      resolved.push(seg);
    }
  }
  return '/' + resolved.join('/');
}

function buildPathCandidates(rawPathname) {
  const candidates = new Set();
  const variants = [rawPathname];
  let current = rawPathname;
  for (let i = 0; i < 3; i++) {
    let decoded;
    try {
      decoded = decodeURIComponent(current);
    } catch {
      return { malformed: true, candidates: [] };
    }
    if (decoded.indexOf('\0') !== -1) {
      return { malformed: true, candidates: [] };
    }
    if (decoded === current) break;
    variants.push(decoded);
    current = decoded;
  }
  for (let i = 0; i < variants.length; i++) {
    const v = variants[i];
    if (v.indexOf('\0') !== -1) {
      return { malformed: true, candidates: [] };
    }
    const collapsed = v.replace(/\\/g, '/').replace(/\/{2,}/g, '/').toLowerCase();
    candidates.add(collapsed);
    candidates.add(normalizePathSegments(v).toLowerCase());
  }
  return { malformed: false, candidates: [...candidates] };
}

function isBlockedPath(pathname) {
  const { malformed, candidates } = buildPathCandidates(pathname);
  if (malformed) return true;
  for (let i = 0; i < candidates.length; i++) {
    const lower = candidates[i];
    if (BLOCKED_EXACT.has(lower)) return true;
    if (BLOCKED_PREFIXES.some(prefix => lower === prefix || lower.startsWith(prefix + '/'))) {
      return true;
    }
    if (BLOCKED_EXTENSIONS.some(ext => lower.endsWith(ext))) {
      return true;
    }
  }
  return false;
}

function applySecurityHeaders(response) {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    if (!headers.has(key)) {
      headers.set(key, value);
    }
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

async function notFoundResponse(context) {
  const headers = {
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'no-store'
  };
  try {
    if (context.env && context.env.ASSETS) {
      const pageUrl = new URL('/404.html', context.request.url);
      const assetRes = await context.env.ASSETS.fetch(pageUrl);
      if (assetRes && assetRes.ok) {
        return new Response(assetRes.body, {
          status: 404,
          headers: {
            ...headers,
            'Content-Type': 'text/html; charset=utf-8'
          }
        });
      }
    }
  } catch {}
  return new Response('404 Not Found', {
    status: 404,
    headers: {
      ...headers,
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
}

export async function onRequest(context) {
  const { pathname } = new URL(context.request.url);
  if (isBlockedPath(pathname)) {
    return applySecurityHeaders(await notFoundResponse(context));
  }
  const response = await context.next();
  return applySecurityHeaders(response);
}
