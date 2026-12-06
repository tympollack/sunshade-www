import { useAnalyticsEvent } from '@digitalcanopy/analytics/react';

const hubUrl = import.meta.env.NEXT_PUBLIC_HUB_URL || 'https://hub.sunshade.icu';
const trackerUrl = 'https://track.sunshade.icu';

const pillars = [
  {
    id: 'local-edge-compute',
    title: 'Local Edge Compute',
    description:
      "We bypass hyperscale server farms by running networks on community-hosted edge hardware and ruggedized mobile nodes. Commercial event deployments pay for the hardware so local communities don't have to."
  },
  {
    id: 'zero-extraction-sovereignty',
    title: 'Zero-Extraction Sovereignty',
    description:
      'You own your identity, your data, and your work. There are no ad trackers, no outrage algorithms, and no platform rent—just private, open-source tools built for real neighborhoods.'
  },
  {
    id: 'twenty-hour-guild',
    title: 'The 20-Hour Guild Model',
    description:
      'AI handles the rote grind; humans keep the surplus. Our public tracker and bounty engine are governed around a 20-hour weekly cap so contributors can ship meaningful work without burning out.'
  }
] as const;

export function HeroThesis() {
  const track = useAnalyticsEvent();

  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 sm:pt-20">
      <div className="max-w-3xl">
        <p className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
          THE DIGITAL CANOPY • BUILT BY SUNSHADE SYSTEMS
        </p>
        <h1 id="hero-title" className="mt-5 text-4xl font-black tracking-tight text-white sm:text-6xl">
          Automation should buy your time back—not feed a monopoly.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300">
          Centralized tech companies hoard the gains of AI while keeping people locked into 50-hour weeks and selling their data to cover hyperscale server bills. The Digital Canopy is our exit ramp: community-owned local infrastructure, zero-extraction civic tools, and an open builder guild capped at 20 hours a week.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={trackerUrl}
            onClick={() => track('explore_bounties_cta_click', { location: 'hero' })}
            className="focus-ring inline-flex min-h-[44px] items-center rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-stone-950 shadow-glow transition hover:bg-amber-300"
          >
            Explore Open Bounties →
          </a>
          <a
            href={hubUrl}
            onClick={() => track('enter_hub_cta_click', { location: 'hero' })}
            className="focus-ring inline-flex min-h-[44px] items-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-amber-400/40 hover:bg-white/[0.08]"
          >
            Enter SunShade Hub →
          </a>
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {pillars.map((pillar) => (
          <article key={pillar.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <h2 className="text-lg font-bold text-white">{pillar.title}</h2>
            <p className="mt-3 text-sm leading-6 text-stone-300">{pillar.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
