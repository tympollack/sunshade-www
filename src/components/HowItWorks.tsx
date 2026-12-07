import { useAnalyticsEvent } from '@digitalcanopy/analytics/react';

const steps = [
  {
    id: 'field-networks',
    number: '01.',
    title: 'Commercial Field Networks Fund the Hardware',
    description:
      'Venues, festivals, and municipalities deploy our ruggedized 12U Pelican Flypacks for unbreakable local Wi-Fi, payment lanes, and weather telemetry (madeintheshade.wtf). That commercial work pays for the hardware.',
    linkLabel: 'madeintheshade.wtf',
    href: 'https://madeintheshade.wtf'
  },
  {
    id: 'local-nodes',
    number: '02.',
    title: 'Local Nodes Power Free Civic & Community Tools',
    description:
      'That same edge infrastructure hosts private, zero-data apps for real neighborhoods—infrastructure reporting, verified local polling, cozy community spaces, and offline-ready arcade games (hub.sunshade.icu).',
    linkLabel: 'hub.sunshade.icu',
    href: 'https://hub.sunshade.icu'
  },
  {
    id: 'twenty-hour-guild',
    number: '03.',
    title: 'A 20-Hour Guild Builds It in the Open',
    description:
      'Every task, bounty, and reclaimed hour is tracked publicly (track.sunshade.icu). AI assists with repetitive toil so human builders and neighbors keep their time, their data, and their IP.',
    linkLabel: 'track.sunshade.icu',
    href: 'https://track.sunshade.icu'
  }
] as const;

export function HowItWorks() {
  const track = useAnalyticsEvent();

  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="mx-auto max-w-7xl scroll-mt-36 px-4 py-10 sm:px-6 md:scroll-mt-20">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Self-funding flywheel</p>
      <h2 id="how-it-works-title" className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
        How the Machine Works
      </h2>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {steps.map((step) => (
          <article key={step.id} className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <div>
              <span className="font-mono text-sm font-bold text-amber-300">{step.number}</span>
              <h3 className="mt-2 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-stone-300">{step.description}</p>
            </div>
            <div className="mt-5">
              <a
                href={step.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('flywheel_step_link_click', { stepId: step.id, destination: step.href })}
                className="focus-ring inline-flex min-h-[32px] items-center gap-1.5 rounded-lg text-sm font-semibold text-amber-300 transition hover:text-amber-200"
              >
                <span>{step.linkLabel}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
