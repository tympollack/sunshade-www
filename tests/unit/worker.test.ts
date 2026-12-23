import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import worker, { type Env } from '../../worker/index';

const sharedTemplate = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');

function mockEnv(assetHtml = sharedTemplate): Env {
  return {
    HUB_API_URL: 'https://hub.sunshade.icu',
    ASSETS: {
      fetch: vi.fn(async () => new Response(assetHtml, {
        status: 200,
        headers: { 'Content-Type': 'text/html' }
      }))
    } as unknown as Fetcher
  };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('worker apex canonicalization', () => {
  it('redirects apex traffic to www while preserving path and query', async () => {
    const response = await worker.fetch(new Request('https://sunshade.icu/u/demo?tab=achievements'), mockEnv('<html>asset</html>'));

    expect(response.status).toBe(308);
    expect(response.headers.get('location')).toBe('https://www.sunshade.icu/u/demo?tab=achievements');
    expect(response.headers.get('x-frame-options')).toBe('DENY');
    expect(response.headers.get('strict-transport-security')).toBe('max-age=63072000; includeSubDomains; preload');
  });

  it('includes HSTS and security headers on /api/health', async () => {
    const response = await worker.fetch(new Request('https://www.sunshade.icu/api/health'), mockEnv());
    expect(response.status).toBe(200);
    expect(response.headers.get('strict-transport-security')).toBe('max-age=63072000; includeSubDomains; preload');
    expect(response.headers.get('x-content-type-options')).toBe('nosniff');
    expect(response.headers.get('cache-control')).toBe('no-store');
  });

  it('serves homepage metadata unchanged on www root', async () => {
    const env = mockEnv();
    const response = await worker.fetch(new Request('https://www.sunshade.icu/'), env);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(env.ASSETS.fetch).toHaveBeenCalled();
    expect(html).toContain('<link rel="canonical" href="https://www.sunshade.icu/" />');
    expect(html).toContain('<title>The Digital Canopy | SunShade Systems</title>');
    expect(html).toContain('<meta name="twitter:title" content="The Digital Canopy — Community-Owned Infrastructure &amp; The 20-Hour Guild" />');
  });

  it('replaces canonical, Open Graph, and Twitter metadata for public contributor profiles', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          username: 'demo',
          displayName: 'Demo Contributor',
          publicBio: 'Building community edge tools on a 20-hour week.'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    const response = await worker.fetch(new Request('https://www.sunshade.icu/u/demo'), mockEnv());
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html.match(/<link\s+rel="canonical"/g)).toHaveLength(1);
    expect(html.match(/<meta\s+name="description"/g)).toHaveLength(1);
    expect(html.match(/<meta\s+property="og:title"/g)).toHaveLength(1);
    expect(html.match(/<meta\s+property="og:description"/g)).toHaveLength(1);
    expect(html.match(/<meta\s+property="og:url"/g)).toHaveLength(1);
    expect(html.match(/<meta\s+name="twitter:title"/g)).toHaveLength(1);
    expect(html.match(/<meta\s+name="twitter:description"/g)).toHaveLength(1);

    expect(html).toContain('<link rel="canonical" href="https://www.sunshade.icu/u/demo" />');
    expect(html).toContain('<title>Demo Contributor (@demo) | SunShade</title>');
    expect(html).toContain('<meta property="og:title" content="Demo Contributor (@demo) | SunShade" />');
    expect(html).toContain('<meta property="og:url" content="https://www.sunshade.icu/u/demo" />');
    expect(html).toContain('<meta name="twitter:title" content="Demo Contributor (@demo) | SunShade" />');
    expect(html).toContain('<meta name="twitter:description" content="Building community edge tools on a 20-hour week." />');
    expect(html).not.toContain('The Digital Canopy');
    expect(html).not.toContain('Automation should buy your time back.');
  });
});
