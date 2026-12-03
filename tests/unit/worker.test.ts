import { describe, expect, it, vi } from 'vitest';
import worker, { type Env } from '../../worker/index';

function mockEnv(): Env {
  return {
    HUB_API_URL: 'https://hub.sunshade.icu',
    ASSETS: {
      fetch: vi.fn(async () => new Response('<html>asset</html>', {
        status: 200,
        headers: { 'Content-Type': 'text/html' }
      }))
    } as unknown as Fetcher
  };
}

describe('worker apex canonicalization', () => {
  it('redirects apex traffic to www while preserving path and query', async () => {
    const response = await worker.fetch(new Request('https://sunshade.icu/u/demo?tab=achievements'), mockEnv());

    expect(response.status).toBe(308);
    expect(response.headers.get('location')).toBe('https://www.sunshade.icu/u/demo?tab=achievements');
    expect(response.headers.get('x-frame-options')).toBe('DENY');
  });

  it('serves www traffic through static assets', async () => {
    const env = mockEnv();
    const response = await worker.fetch(new Request('https://www.sunshade.icu/'), env);

    expect(response.status).toBe(200);
    expect(await response.text()).toBe('<html>asset</html>');
    expect(env.ASSETS.fetch).toHaveBeenCalled();
  });
});
