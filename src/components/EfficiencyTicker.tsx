import type { Pulse } from '../lib/schemas';
import { EmptyState, LoadingBlock } from './LoadingState';

function Metric({ label, value, prefix = '', suffix = '', decimals = 0 }: { label: string; value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const formatted = value.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 shadow-sm">
      <dt className="text-sm text-stone-400">{label}</dt>
      <dd className="tabular-nums mt-2 font-mono text-2xl font-bold text-white sm:text-3xl">
        {prefix}{formatted}{suffix}
      </dd>
    </div>
  );
}

export function EfficiencyTicker({ pulse, loading, error }: { pulse: Pulse | null; loading: boolean; error: string | null }) {
  if (loading) return <div className="mx-auto max-w-7xl px-4 sm:px-6"><LoadingBlock label="Loading reverse invoice metrics" /></div>;
  if (error || !pulse) return <div className="mx-auto max-w-7xl px-4 sm:px-6"><EmptyState title="Reverse invoice metrics are temporarily unavailable" /></div>;

  return (
    <section id="efficiency" aria-labelledby="efficiency-title" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
      <div className="rounded-3xl border border-amber-400/20 bg-gradient-to-br from-orange-950/50 via-stone-950 to-stone-950 p-6 shadow-2xl sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Reverse invoice</p>
            <h2 id="efficiency-title" className="mt-2 text-2xl font-bold text-white">Ecosystem efficiency ledger</h2>
          </div>
          <p className="text-sm text-stone-400">Public aggregate only. Private profile and ledger fields are never exposed.</p>
        </div>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <Metric label="Deliverables shipped" value={pulse.metrics.deliverablesShipped} />
          <Metric label="Engineering/admin hours reclaimed" value={pulse.metrics.engineeringHoursReclaimed} decimals={2} />
          <Metric label="Civic hazards remediated" value={pulse.metrics.civicHazardsRemediated} />
          <Metric label="Active games" value={pulse.metrics.activeGames} />
          <Metric label="Platform cost" value={pulse.metrics.platformCostUsd} prefix="$" decimals={2} />
        </dl>
      </div>
    </section>
  );
}
