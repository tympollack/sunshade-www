import {
  LeaderboardSchema,
  PublicProfileSchema,
  PulseSchema,
  StatusMatrixSchema,
  type Leaderboard,
  type PublicProfile,
  type Pulse,
  type StatusMatrix
} from './schemas';

const DEFAULT_HUB_API_URL = 'https://hub.sunshade.icu';
const DEFAULT_TIMEOUT_MS = 8000;

export class PublicApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly cause?: unknown
  ) {
    super(message);
    this.name = 'PublicApiError';
  }
}

export function hubApiBaseUrl(): string {
  return (import.meta.env.NEXT_PUBLIC_HUB_API_URL || DEFAULT_HUB_API_URL).replace(/\/$/, '');
}

async function fetchPublicJson<T>(
  path: string,
  schema: { parse: (value: unknown) => T },
  timeoutMs = DEFAULT_TIMEOUT_MS
): Promise<T> {
  const url = `${hubApiBaseUrl()}${path}`;
  let response: Response;

  try {
    response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(timeoutMs),
      cache: 'no-cache'
    });
  } catch (error) {
    throw new PublicApiError(`Unable to reach ${path}`, undefined, error);
  }

  if (!response.ok) {
    throw new PublicApiError(`Public API returned HTTP ${response.status}`, response.status);
  }

  const payload = await response.json().catch(() => null);
  try {
    return schema.parse(payload);
  } catch (error) {
    throw new PublicApiError(`Public API payload for ${path} did not match the public schema`, response.status, error);
  }
}

export function fetchPublicPulse(signal?: AbortSignal): Promise<Pulse> {
  void signal;
  return fetchPublicJson('/api/public/pulse', PulseSchema, signal ? 8000 : 8000);
}

export function fetchPublicStatus(): Promise<StatusMatrix> {
  return fetchPublicJson('/api/public/status', StatusMatrixSchema);
}

export function fetchPublicLeaderboard(category: 'all' | 'builders' | 'civic' | 'arcade'): Promise<Leaderboard> {
  return fetchPublicJson(`/api/public/leaderboard?category=${encodeURIComponent(category)}&limit=25`, LeaderboardSchema);
}

export async function fetchPublicProfile(username: string): Promise<PublicProfile> {
  const clean = encodeURIComponent(username.trim().toLowerCase());
  return fetchPublicJson(`/api/public/u/${clean}`, PublicProfileSchema);
}
