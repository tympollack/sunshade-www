import type { Pulse } from '../lib/schemas';
import { EmptyState, LoadingBlock } from './LoadingState';

function HorizonBar({ label, percent, completed, total }: { label: string; percent: number; completed: number; total: number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-center justify-between gap-3 text-sm">
        <h3 className="font-semibold text-stone-100">{label}</h3>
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

export function MissionHorizons({ pulse, loading, error }: { pulse: Pulse | null; loading: boolean; error: string | null }) {
  if (loading) return <LoadingBlock label="Loading strategic horizon progress" />;
  if (error || !pulse) return <EmptyState title="Strategic horizon progress is temporarily unavailable">The public mission ledger will retry on the next refresh.</EmptyState>;

  const horizonOrder = ['1-year', '3-year', '5-year', '10-year'];
  const sortedHorizons = [...pulse.horizons].sort((a, b) => {
    const aIndex = horizonOrder.indexOf(a.id);
    const bIndex = horizonOrder.indexOf(b.id);
    return (aIndex === -1 ? horizonOrder.length : aIndex) - (bIndex === -1 ? horizonOrder.length : bIndex);
  });

  return (
    <section id="mission" aria-labelledby="mission-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Digital Canopy mission</p>
          <h2 id="mission-title" className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Software that returns time and control to the people using it.
          </h2>
          <div className="mt-5 space-y-4 text-base leading-7 text-stone-300">
            <p>
              SunShade builds localized edge applications for civic coordination, project work, communication, and play. The network is designed around user data ownership, auditable proof-of-work, and zero advertising or behavioral monetization.
            </p>
            <p>
              The Digital Canopy roadmap is tracked in public milestones. Progress below is calculated from completed tracker work items when milestone metadata is present; empty horizons mean no public milestone tree has been tagged yet.
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {sortedHorizons.map((horizon) => (
            <HorizonBar
              key={horizon.id}
              label={horizon.label}
              percent={horizon.completionPercent}
              completed={horizon.completedItems}
              total={horizon.totalItems}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
