const statusQuoItems = [
  'Hyperscale data centers straining local power grids and water supplies.',
  'Ad-funded social feeds and SaaS subscriptions that mine your behavior.',
  'AI productivity gains pocketed by corporations while workers burn out.'
] as const;

const digitalCanopyItems = [
  'Ruggedized local edge nodes and community-hosted hardware.',
  'Private, open-source civic tools and local games with zero ad trackers or platform rent.',
  'AI handles the rote grind; contributors ship scoped work under a 20-hour weekly cap.'
] as const;

export function CanopyContrast() {
  return (
    <section aria-labelledby="contrast-title" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">The shift</p>
      <h2 id="contrast-title" className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
        What The Digital Canopy Replaces
      </h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">Before</p>
          <h3 className="mt-2 text-lg font-bold text-stone-100">The Status Quo (Extractive Cloud)</h3>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-stone-300">
            {statusQuoItems.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-xs font-bold text-stone-300">
                  ×
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-orange-950/35 via-stone-950 to-stone-950 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">After</p>
          <h3 className="mt-2 text-lg font-bold text-white">The Digital Canopy (Owned Locally)</h3>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-stone-200">
            {digitalCanopyItems.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-amber-400/40 bg-amber-400/15 text-xs font-bold text-amber-300">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
