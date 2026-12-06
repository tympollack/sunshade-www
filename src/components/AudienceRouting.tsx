import { useAnalyticsEvent } from '@digitalcanopy/analytics/react';

const hubUrl = import.meta.env.NEXT_PUBLIC_HUB_URL || 'https://hub.sunshade.icu';

const routes = [
  {
    id: 'neighbors-citizens',
    title: 'For Neighbors & Citizens — SunShade Hub',
    description:
      'Use one sovereign login to access local civic tools—report neighborhood repairs on PatchWork, join verified community polls on Project Valerie, or play zero-data arcade games with friends.',
    ctaLabel: 'Open SunShade Hub',
    href: hubUrl
  },
  {
    id: 'builders-contributors',
    title: 'For Builders & Contributors — Public Tracker',
    description:
      'Inspect our live roadmap, see every reclaimed hour, and claim scoped, 20-hour-friendly code and civic bounties—no resume gatekeeping required.',
    ctaLabel: 'View Open Bounties',
    href: 'https://track.sunshade.icu'
  },
  {
    id: 'venues-municipalities',
    title: 'For Venues & Municipalities — Field Infrastructure',
    description:
      'See the ruggedized 12U Pelican Flypack networks, multi-WAN POS protection, and severe-weather telemetry that fund the entire Digital Canopy.',
    ctaLabel: 'Explore MadeInTheShade.wtf',
    href: 'https://madeintheshade.wtf'
  }
] as const;

export function AudienceRouting() {
  const track = useAnalyticsEvent();

  return (
    <section id="start" aria-labelledby="start-title" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Ecosystem map</p>
      <h2 id="start-title" className="mt-2 text-2xl font-bold text-white sm:text-3xl">
        Where Do You Want to Start?
      </h2>
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {routes.map((route) => (
          <a
            key={route.id}
            href={route.href}
            target="_blank"
            rel="noreferrer"
            onClick={() => track('ecosystem_route_click', { routeId: route.id, destination: route.href })}
            className="focus-ring group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-amber-400/40 hover:bg-white/[0.06]"
          >
            <div>
              <h3 className="text-lg font-bold text-white">{route.title}</h3>
              <p className="mt-3 text-sm leading-6 text-stone-300">{route.description}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 transition group-hover:text-amber-200">
              <span>{route.ctaLabel}</span>
              <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
