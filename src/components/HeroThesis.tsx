import { useAnalyticsEvent } from '@digitalcanopy/analytics/react';

const hubUrl = import.meta.env.NEXT_PUBLIC_HUB_URL || 'https://hub.sunshade.icu';
const trackerUrl = 'https://track.sunshade.icu';

export function HeroThesis() {
  const track = useAnalyticsEvent();

  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pb-14 sm:pt-20">
      <div className="max-w-3xl">
        <p className="inline-flex max-w-full items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
          THE DIGITAL CANOPY • BUILT BY SUNSHADE SYSTEMS
        </p>
        <h1 id="hero-title" className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
          Automation should buy your time back—not feed a monopoly.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-stone-300 sm:text-lg sm:leading-8">
          Big tech hoards the gains of AI while keeping people locked into 50-hour weeks and selling their data to pay for hyperscale server farms. The Digital Canopy is our exit ramp: community-owned local infrastructure, zero-extraction civic tools, and an open builder guild capped at 20 hours a week.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href={hubUrl}
            onClick={() => track('enter_hub_cta_click', { location: 'hero' })}
            className="focus-ring inline-flex min-h-[44px] items-center rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-stone-950 shadow-glow transition hover:bg-amber-300"
          >
            Enter SunShade Hub
          </a>
          <a
            href={trackerUrl}
            onClick={() => track('explore_bounties_cta_click', { location: 'hero' })}
            className="focus-ring inline-flex min-h-[44px] items-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-amber-400/40 hover:bg-white/[0.08]"
          >
            Explore Open Bounties
          </a>
        </div>
      </div>
    </section>
  );
}
