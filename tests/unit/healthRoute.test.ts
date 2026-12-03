import { describe, expect, it } from 'vitest';
import { GET } from '../../src/app/api/health/route';

describe('GET /api/health', () => {
  it('returns 200 with the standardized public payload', async () => {
    const response = GET();
    expect(response.status).toBe(200);
    const body = await response.json() as Record<string, unknown>;
    expect(body.status).toBe('ok');
    expect(body.appId).toBe('sunshade-www');
    expect(typeof body.uptime).toBe('number');
    expect(typeof body.timestamp).toBe('string');
  });

  it('does not expose sensitive environment or diagnostic fields', async () => {
    const body = await GET().json() as Record<string, unknown>;
    expect(Object.keys(body).sort()).toEqual(['appId', 'status', 'timestamp', 'uptime']);
    expect(JSON.stringify(body)).not.toMatch(/token|secret|memory|env|wallet|service_role/i);
  });
});
