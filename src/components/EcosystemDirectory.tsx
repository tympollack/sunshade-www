import { useAnalyticsEvent } from '@digitalcanopy/analytics/react';

const apps = [
  { id: 'hub', name: 'SunShade Hub', href: 'https://hub.sunshade.icu', description: 'One sovereign account for your identity, projects, achievements, and ecosystem tools.' },
  { id: 'patchwork', name: 'PatchWork', href: 'https://patchwork.sunshade.icu', description: 'Report neighborhood hazards, verify fixes, and coordinate local repairs together.' },
  { id: 'maps', name: 'SunShade Maps', href: 'https://maps.sunshade.icu', description: 'Local map services and geographic discovery without ad tracking.' },
  { id: 'cozy', name: 'Cozy', href: 'https://cozy.sunshade.icu', description: 'Private community spaces built on user-owned infrastructure.' },
  { id: 'votary', name: 'The Votary', href: 'https://valerie.sunshade.icu', description: 'Verified local polling, civic deliberation, and transparent governance records.' },
  { id: 'arcade', name: 'SunShade Arcade', href: 'https://hub.sunshade.icu/arcade', description: 'Offline-ready web games linked to portable player achievements.' }
] as const;

export function EcosystemDirectory() {
  const track = useAnalyticsEvent();

  return (
    <section id="apps" aria-labelledby="directory-title" className="mx-auto max-w-7xl scroll-mt-36 px-4 pb-12 pt-4 sm:px-6 md:scroll-mt-20">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Active network</p>
      <h2 id="directory-title" className="mt-2 text-2xl font-bold text-white">Application directory</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((app) => (
          <a
            key={app.id}
            href={app.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('app_directory_launch', { appId: app.id, destination: app.href })}
            className="focus-ring group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-amber-400/40 hover:bg-white/[0.06]"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold text-white">{app.name}</h3>
              <span aria-hidden="true" className="text-amber-300 transition group-hover:translate-x-1">→</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-300">{app.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
