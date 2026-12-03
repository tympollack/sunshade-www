import type { ServiceStatus, StatusMatrix } from '../lib/schemas';
import { EmptyState, LoadingBlock } from './LoadingState';

const groups: ServiceStatus['category'][] = ['Core Platform', 'Civic & Social', 'Arcade PWAs'];

function StatusPill({ service }: { service: ServiceStatus }) {
  const ok = service.status === 'operational';
  return (
    <a
      href={service.domain}
      target="_blank"
      rel="noreferrer"
      className="focus-ring flex min-h-[54px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-amber-400/40"
    >
      <span>
        <span className="block text-sm font-semibold text-white">{service.name}</span>
        <span className="block text-xs text-stone-400">{service.domain.replace(/^https?:\/\//, '')}</span>
      </span>
      <span className="flex items-center gap-2 text-xs font-semibold">
        <span className={`h-2.5 w-2.5 rounded-full ${ok ? 'bg-emerald-400' : 'bg-amber-400'}`} aria-hidden="true" />
        <span className={ok ? 'text-emerald-300' : 'text-amber-300'}>{ok ? 'Operational' : 'Degraded'}</span>
        <span className="tabular-nums font-mono text-stone-400">{service.latencyMs}ms</span>
      </span>
    </a>
  );
}

export function ServiceStatusMatrix({ status, loading, error }: { status: StatusMatrix | null; loading: boolean; error: string | null }) {
  if (loading) return <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6"><LoadingBlock label="Loading service status" /></div>;
  if (error || !status) return <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6"><EmptyState title="Live service status is temporarily unavailable" /></div>;

  return (
    <section id="status" aria-labelledby="status-title" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Live operations</p>
          <h2 id="status-title" className="mt-2 text-2xl font-bold text-white">Service status</h2>
        </div>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${status.overallStatus === 'operational' ? 'bg-emerald-400/10 text-emerald-300' : 'bg-amber-400/10 text-amber-300'}`}>
          {status.overallStatus === 'operational' ? 'All systems operational' : 'Degraded service'}
        </span>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {groups.map((group) => (
          <section key={group} aria-labelledby={`status-${group.replace(/\W+/g, '-').toLowerCase()}`} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <h3 id={`status-${group.replace(/\W+/g, '-').toLowerCase()}`} className="mb-3 text-sm font-semibold text-stone-200">{group}</h3>
            <div className="grid gap-3">
              {status.services.filter((service) => service.category === group).map((service) => <StatusPill key={service.id} service={service} />)}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
