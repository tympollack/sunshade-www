import type { ServiceStatus, StatusMatrix } from '../lib/schemas';
import { EmptyState, LoadingBlock } from './LoadingState';

const groups: ServiceStatus['category'][] = ['Core Platform', 'Civic & Social', 'Arcade PWAs'];

function StatusPill({ service }: { service: ServiceStatus }) {
  const ok = service.status === 'operational';
  return (
    <a
      href={service.domain}
      target="_blank"
      rel="noopener noreferrer"
      className="focus-ring flex min-h-[54px] flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-amber-400/40"
    >
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-white">{service.name}</span>
        <span className="block truncate text-xs text-stone-400">{service.domain.replace(/^https?:\/\//, '')}</span>
      </span>
      <span className="flex shrink-0 items-center gap-2 text-xs font-semibold">
        <span className={`h-2.5 w-2.5 rounded-full ${ok ? 'bg-emerald-400' : 'bg-amber-400'}`} aria-hidden="true" />
        <span className={ok ? 'text-emerald-300' : 'text-amber-300'}>{ok ? 'Operational' : 'Degraded'}</span>
        <span className="tabular-nums font-mono text-stone-400">{service.latencyMs}ms</span>
      </span>
    </a>
  );
}

export function ServiceStatusMatrix({ status, loading, error }: { status: StatusMatrix | null; loading: boolean; error: string | null }) {
  if (loading) return <div className="mt-10"><LoadingBlock label="Loading service status" /></div>;
  if (error || !status) return <div className="mt-10"><EmptyState title="Live service status is temporarily unavailable" /></div>;

  return (
    <div id="status" className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white">Live service status</h3>
          <p className="mt-1 max-w-2xl text-sm text-stone-400">
            Live <code className="text-stone-300">/api/health</code> probes across the canopy. Staging and alpha services cycle during active Q4 rollouts.
          </p>
        </div>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${status.overallStatus === 'operational' ? 'bg-emerald-400/10 text-emerald-300' : 'bg-amber-400/10 text-amber-300'}`}>
          {status.overallStatus === 'operational' ? 'All systems operational' : 'Alpha rollout cycling'}
        </span>
      </div>
      <div className="mt-5 grid gap-6 lg:grid-cols-3">
        {groups.map((group) => (
          <section key={group} aria-labelledby={`status-${group.replace(/\W+/g, '-').toLowerCase()}`} className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <h4 id={`status-${group.replace(/\W+/g, '-').toLowerCase()}`} className="mb-3 text-sm font-semibold text-stone-200">{group}</h4>
            <div className="grid gap-3">
              {status.services.filter((service) => service.category === group).map((service) => <StatusPill key={service.id} service={service} />)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
