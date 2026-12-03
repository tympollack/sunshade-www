import { describe, expect, it } from 'vitest';
import pulseFixture from '../fixtures/pulse-sample.json';
import statusFixture from '../fixtures/status-sample.json';
import leaderboardFixture from '../fixtures/leaderboard-sample.json';
import { LeaderboardSchema, PulseSchema, StatusMatrixSchema } from '../../src/lib/schemas';

describe('public API schemas', () => {
  it('parses deterministic pulse fixture', () => {
    const parsed = PulseSchema.parse(pulseFixture);
    expect(parsed.metrics.deliverablesShipped).toBe(42);
    expect(parsed.horizons).toHaveLength(2);
  });

  it('parses status fixture including degraded rows', () => {
    const parsed = StatusMatrixSchema.parse(statusFixture);
    expect(parsed.services).toHaveLength(3);
    expect(parsed.services.some((service) => service.status === 'degraded')).toBe(true);
  });

  it('parses leaderboard fixture', () => {
    const parsed = LeaderboardSchema.parse(leaderboardFixture);
    expect(parsed.entries[0]?.username).toBe('demo-builder');
  });

  it('rejects malformed payloads without exposing partial data', () => {
    expect(() => PulseSchema.parse(null)).toThrow();
    expect(() => LeaderboardSchema.parse({ category: 'all', entries: 'bad' })).toThrow();
  });

  it('coerces non-finite metric values to zero for degraded counters', () => {
    const parsed = PulseSchema.parse({
      metrics: {
        deliverablesShipped: Number.NaN,
        engineeringHoursReclaimed: 1,
        civicHazardsRemediated: 0,
        activeContributors: 0,
        activeGames: 0,
        platformCostUsd: 0
      },
      horizons: []
    });
    expect(parsed.metrics.deliverablesShipped).toBe(0);
  });
});
