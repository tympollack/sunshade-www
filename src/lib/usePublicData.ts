import { useEffect, useState } from 'react';
import { fetchPublicLeaderboard, fetchPublicProfile, fetchPublicPulse, fetchPublicStatus, PublicApiError } from './apiClient';
import type { Leaderboard, PublicProfile, Pulse, StatusMatrix } from './schemas';

type AsyncState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
  status?: number;
};

function useAsyncData<T>(load: () => Promise<T>, deps: unknown[]): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ data: null, loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    setState((current) => ({ ...current, loading: true, error: null }));
    load()
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (cancelled) return;
        const status = error instanceof PublicApiError ? error.status : undefined;
        setState({
          data: null,
          loading: false,
          status,
          error: status === 404 ? 'not_found' : 'Public telemetry is temporarily unavailable.'
        });
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}

export function usePulse() {
  return useAsyncData<Pulse>(() => fetchPublicPulse(), []);
}

export function useStatusMatrix() {
  return useAsyncData<StatusMatrix>(() => fetchPublicStatus(), []);
}

export function useLeaderboard(category: 'all' | 'builders' | 'civic' | 'arcade') {
  return useAsyncData<Leaderboard>(() => fetchPublicLeaderboard(category), [category]);
}

export function usePublicProfile(username: string) {
  return useAsyncData<PublicProfile>(() => fetchPublicProfile(username), [username]);
}
