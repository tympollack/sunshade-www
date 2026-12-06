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
  return (
    <section id="efficiency" aria-labelledby="efficiency-title" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
      <div className="mb-6 max-w-2xl">
        <h2 id="efficiency-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Proof, Not Promises.
        </h2>
        <p className="mt-3 text-base leading-7 text-stone-300">
          Every line of code, civic repair, and hour reclaimed across our network is tracked in the open. Below is our live ecosystem ledger—updated directly from our production nodes and public workboards.
        </p>
      </div>

      {loading ? <LoadingBlock label="Loading reverse invoice metrics" /> : null}
      {!loading && (error || !pulse) ? <EmptyState title="Reverse invoice metrics are temporarily unavailable" /> : null}
      {!loading && !error && pulse ? (
        <div className="rounded-3xl border border-amber-400/20 bg-gradient-to-br from-orange-950/50 via-stone-950 to-stone-950 p-6 shadow-2xl sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Reverse invoice</p>
              <h3 className="mt-2 text-2xl font-bold text-white">Ecosystem efficiency ledger</h3>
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
      ) : null}
    </section>
  );
}
