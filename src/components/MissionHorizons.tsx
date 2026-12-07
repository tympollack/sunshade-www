import type { Pulse } from '../lib/schemas';
import { EmptyState, LoadingBlock } from './LoadingState';

function HorizonBar({ label, percent, completed, total }: { label: string; percent: number; completed: number; total: number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-center justify-between gap-3 text-sm">
        <h4 className="font-semibold text-stone-100">{label}</h4>
        <span className="tabular-nums font-mono text-amber-300">{percent.toFixed(1)}%</span>
      </div>
      <div
        className="mt-3 h-3 overflow-hidden rounded-full bg-stone-800"
        role="progressbar"
        aria-label={`${label} completion`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div className="h-full rounded-full bg-gradient-to-r from-orange-600 to-amber-400" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-2 text-xs text-stone-400">{completed} of {total} tracked items complete</p>
    </div>
  );
}

function formatCollapsedHorizonPrefix(horizons: Pulse['horizons']): string {
  const years = horizons
    .map((horizon) => {
      const match = /^(\d+)-year$/i.exec(horizon.id) || /^year-(\d+)$/i.exec(horizon.id);
      return match ? match[1] : null;
    })
    .filter((value): value is string => Boolean(value));

  if (years.length > 0) {
    return `${years.join('/')}-year`;
  }
  return '1/3/10-year';
}

export function MissionHorizons({ pulse, loading, error }: { pulse: Pulse | null; loading: boolean; error: string | null }) {
  if (loading) {
    return (
      <div className="mt-10">
        <LoadingBlock label="Loading strategic horizon progress" />
      </div>
    );
  }
  if (error || !pulse) {
    return (
      <div className="mt-10">
        <EmptyState title="Roadmap horizon progress is temporarily unavailable">
          The public milestone ledger will retry on the next refresh.
        </EmptyState>
      </div>
    );
  }

  const horizonOrder = ['1-year', 'year-1', '3-year', 'year-3', '5-year', 'year-5', '10-year', 'year-10'];
  const sortedHorizons = [...pulse.horizons].sort((a, b) => {
    const aIndex = horizonOrder.indexOf(a.id);
    const bIndex = horizonOrder.indexOf(b.id);
    return (aIndex === -1 ? horizonOrder.length : aIndex) - (bIndex === -1 ? horizonOrder.length : bIndex);
  });

  const activeHorizons = sortedHorizons.filter((horizon) => horizon.totalItems > 0);
  const emptyHorizons = sortedHorizons.filter((horizon) => horizon.totalItems === 0);

  return (
    <div id="horizons" className="mt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-bold text-white">Roadmap horizons</h3>
        <p className="text-xs text-stone-400">Calculated directly from completed public milestone items.</p>
      </div>

      {activeHorizons.length > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeHorizons.map((horizon) => (
            <HorizonBar
              key={horizon.id}
              label={horizon.label}
              percent={horizon.completionPercent}
              completed={horizon.completedItems}
              total={horizon.totalItems}
            />
          ))}
        </div>
      ) : null}

      {emptyHorizons.length > 0 || activeHorizons.length === 0 ? (
        <p className="mt-4 max-w-2xl text-sm text-stone-300">
          Additional {formatCollapsedHorizonPrefix(emptyHorizons)} milestones are being tagged on{' '}
          <a
            href="https://track.sunshade.icu"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded font-semibold text-amber-300 underline decoration-amber-400/40 underline-offset-4 hover:text-amber-200"
          >
            track.sunshade.icu
          </a>
          .
        </p>
      ) : null}
    </div>
  );
}
