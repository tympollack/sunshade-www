import { GET as healthGET } from '../src/app/api/health/route';

export interface Env {
  ASSETS: Fetcher;
  HUB_API_URL?: string;
}

const SECURITY_HEADERS: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char] || char);
}

async function fetchProfileSummary(username: string, env: Env) {
  const base = (env.HUB_API_URL || 'https://hub.sunshade.icu').replace(/\/$/, '');
  try {
    const response = await fetch(`${base}/api/public/u/${encodeURIComponent(username)}`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(2500)
    });
    if (!response.ok) return null;
    return await response.json() as { displayName?: string; username?: string; publicBio?: string | null };
  } catch {
    return null;
  }
}

async function responseTextUncompressed(request: Request, env: Env): Promise<Response> {
  const headers = new Headers(request.headers);
  headers.delete('accept-encoding');
  return env.ASSETS.fetch(new Request(request.url, { method: 'GET', headers }));
}

function replaceOrInsertHeadTag(html: string, pattern: RegExp, replacement: string): string {
  if (pattern.test(html)) {
    return html.replace(pattern, () => replacement);
  }
  return html.replace('</head>', () => `    ${replacement}\n  </head>`);
}

async function injectProfileOpenGraph(request: Request, env: Env, username: string): Promise<Response> {
  const assetResponse = await responseTextUncompressed(request, env);
  const contentType = assetResponse.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) return assetResponse;

  const profile = await fetchProfileSummary(username, env);
  let html = await assetResponse.text();
  const resolvedUsername = profile?.username || username;
  const profileUrl = `https://www.sunshade.icu/u/${encodeURIComponent(resolvedUsername)}`;
  const title = profile?.displayName
    ? `${profile.displayName} (@${resolvedUsername}) | SunShade`
    : 'Profile is Private or Not Found | SunShade';
  const description = profile?.displayName
    ? (profile.publicBio || `${profile.displayName}'s public SunShade contribution profile.`)
    : 'This SunShade contributor profile is private or unavailable.';

  const escapedTitle = escapeHtml(title);
  const escapedDescription = escapeHtml(description);
  const escapedProfileUrl = escapeHtml(profileUrl);

  html = replaceOrInsertHeadTag(html, /<title>[^<]*<\/title>/i, `<title>${escapedTitle}</title>`);
  html = replaceOrInsertHeadTag(html, /<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${escapedProfileUrl}" />`);
  html = replaceOrInsertHeadTag(html, /<meta\s+name=["']description["'][^>]*>/i, `<meta name="description" content="${escapedDescription}" />`);
  html = replaceOrInsertHeadTag(html, /<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${escapedTitle}" />`);
  html = replaceOrInsertHeadTag(html, /<meta\s+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${escapedDescription}" />`);
  html = replaceOrInsertHeadTag(html, /<meta\s+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${escapedProfileUrl}" />`);
  html = replaceOrInsertHeadTag(html, /<meta\s+name=["']twitter:title["'][^>]*>/i, `<meta name="twitter:title" content="${escapedTitle}" />`);
  html = replaceOrInsertHeadTag(html, /<meta\s+name=["']twitter:description["'][^>]*>/i, `<meta name="twitter:description" content="${escapedDescription}" />`);

  const headers = new Headers(assetResponse.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) headers.set(key, value);
  return new Response(html, { status: 200, headers });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.hostname === 'sunshade.icu') {
      const redirectUrl = new URL(request.url);
      redirectUrl.hostname = 'www.sunshade.icu';
      return new Response(null, {
        status: 308,
        headers: {
          Location: redirectUrl.toString(),
          ...SECURITY_HEADERS
        }
      });
    }

    if (url.pathname === '/api/health') {
      const healthResponse = healthGET();
      const headers = new Headers(healthResponse.headers);
      for (const [key, value] of Object.entries(SECURITY_HEADERS)) headers.set(key, value);
      return new Response(healthResponse.body, {
        status: healthResponse.status,
        statusText: healthResponse.statusText,
        headers
      });
    }

    const profileMatch = /^\/u\/([^/]+)\/?$/.exec(url.pathname);
    if (profileMatch && request.method === 'GET') {
      return injectProfileOpenGraph(request, env, decodeURIComponent(profileMatch[1]));
    }

    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    for (const [key, value] of Object.entries(SECURITY_HEADERS)) headers.set(key, value);
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }
} satisfies ExportedHandler<Env>;
