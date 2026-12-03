import type { ReactNode } from 'react';

export function LoadingBlock({ label = 'Loading public telemetry' }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="animate-pulse rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <span className="sr-only">{label}</span>
      <div className="h-4 w-32 rounded bg-stone-700" />
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="h-20 rounded-xl bg-stone-800" />
        ))}
      </div>
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-6 text-center">
      <h3 className="text-sm font-semibold text-stone-200">{title}</h3>
      {children ? <p className="mt-2 text-sm text-stone-400">{children}</p> : null}
    </div>
  );
}
