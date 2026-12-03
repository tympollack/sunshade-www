import { useAnalyticsEvent } from '@digitalcanopy/analytics/react';

const hubUrl = import.meta.env.NEXT_PUBLIC_HUB_URL || 'https://hub.sunshade.icu';

export function Navbar() {
  const track = useAnalyticsEvent();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/90 backdrop-blur-xl">
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 sm:px-6">
        <a href="/" className="focus-ring flex min-h-[36px] items-center gap-2 rounded-lg font-semibold tracking-tight text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400 text-sm font-black text-stone-950 shadow-glow">S</span>
          <span>SunShade</span>
        </a>
        <div className="flex flex-wrap items-center gap-1 text-sm text-stone-300">
          <a className="focus-ring min-h-[32px] rounded-lg px-2 py-1 hover:text-white" href="#mission">Mission</a>
          <a className="focus-ring min-h-[32px] rounded-lg px-2 py-1 hover:text-white" href="#efficiency">Efficiency</a>
          <a className="focus-ring min-h-[32px] rounded-lg px-2 py-1 hover:text-white" href="#status">Status</a>
          <a className="focus-ring min-h-[32px] rounded-lg px-2 py-1 hover:text-white" href="#leaderboard">Leaderboard</a>
        </div>
        <a
          href={hubUrl}
          onClick={() => track('enter_hub_cta_click', { location: 'navbar' })}
          className="focus-ring ml-auto inline-flex min-h-[40px] items-center rounded-xl bg-amber-400 px-4 py-2 text-sm font-semibold text-stone-950 shadow-glow transition hover:bg-amber-300"
        >
          Enter SunShade Hub
        </a>
      </nav>
    </header>
  );
}
