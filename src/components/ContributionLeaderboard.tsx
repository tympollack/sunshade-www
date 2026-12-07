import { useState } from 'react';
import { useAnalyticsEvent } from '@digitalcanopy/analytics/react';
import { useLeaderboard } from '../lib/usePublicData';
import type { LeaderboardEntry } from '../lib/schemas';
import { EmptyState, LoadingBlock } from './LoadingState';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'builders', label: 'Builders & Stewards' },
  { id: 'civic', label: 'Civic' },
  { id: 'arcade', label: 'Arcade' }
] as const;

type Category = (typeof categories)[number]['id'];

function tierLabel(tier: string) {
  return tier.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function LeaderboardRow({ entry, category }: { entry: LeaderboardEntry; category: Category }) {
  const highlighted = category === 'civic'
    ? `${entry.verifiedCivicNodesCount} verified hazards`
    : category === 'arcade'
      ? `${entry.arcadeChaptersCompleted} chapters`
      : `${entry.hoursSponsored.toFixed(2)} hours sponsored`;

  return (
    <tr className="border-t border-white/10 transition hover:bg-white/[0.03]">
      <td className="tabular-nums px-4 py-3 font-mono text-stone-400">#{entry.rank}</td>
      <td className="px-4 py-3">
        <a href={`/u/${encodeURIComponent(entry.username)}`} className="focus-ring rounded font-semibold text-white hover:text-amber-300">
          {entry.displayName}
        </a>
        <span className="block text-xs text-stone-400">@{entry.username}</span>
      </td>
      <td className="px-4 py-3 text-sm text-stone-300">{tierLabel(entry.ladderTier)}</td>
      <td className="tabular-nums px-4 py-3 text-sm text-amber-200">{highlighted}</td>
      <td className="tabular-nums px-4 py-3 text-right font-mono text-sm text-stone-200">{entry.unlockedAchievementsCount}</td>
    </tr>
  );
}

export function ContributionLeaderboard() {
  const [category, setCategory] = useState<Category>('all');
  const { data, loading, error } = useLeaderboard(category);
  const track = useAnalyticsEvent();

  const selectCategory = (next: Category) => {
    setCategory(next);
    track('leaderboard_filter_change', { category: next });
  };

  return (
    <div id="leaderboard" className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Opt-in recognition</p>
          <h3 className="mt-2 text-xl font-bold text-white">Contribution leaderboard</h3>
        </div>
        <div role="tablist" aria-label="Leaderboard category" className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={category === item.id}
              onClick={() => selectCategory(item.id)}
              className={`focus-ring min-h-[36px] rounded-xl px-3 py-1.5 text-sm font-semibold ${category === item.id ? 'bg-amber-500 text-stone-950' : 'bg-white/[0.06] text-stone-300 hover:text-white'}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]">
        {loading ? <LoadingBlock label="Loading contribution leaderboard" /> : null}
        {!loading && (error || !data || data.entries.length === 0) ? (
          <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-6">
            <p className="max-w-2xl text-sm leading-6 text-stone-300">
              Profiles are private by default. Claim an open bounty on Tracker or opt in from your SunShade Hub settings to appear here.
            </p>
            <a
              href="https://track.sunshade.icu"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('leaderboard_empty_tracker_click', { category })}
              className="focus-ring inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-200 transition hover:bg-amber-400/20"
            >
              <span>Claim a bounty on Tracker</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        ) : null}
        {!loading && data && data.entries.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-white/10 text-left">
              <thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-stone-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Rank</th>
                  <th scope="col" className="px-4 py-3">Contributor</th>
                  <th scope="col" className="px-4 py-3">Tier</th>
                  <th scope="col" className="px-4 py-3">Contribution</th>
                  <th scope="col" className="px-4 py-3 text-right">Achievements</th>
                </tr>
              </thead>
              <tbody>
                {data.entries.map((entry) => <LeaderboardRow key={`${category}-${entry.username}`} entry={entry} category={category} />)}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </div>
  );
}
