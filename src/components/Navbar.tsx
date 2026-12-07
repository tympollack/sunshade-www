import { useAnalyticsEvent } from '@digitalcanopy/analytics/react';

const hubUrl = import.meta.env.NEXT_PUBLIC_HUB_URL || 'https://hub.sunshade.icu';

const navLinks = [
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/#apps', label: 'Apps' },
  { href: '/#live-ledger', label: 'Live Ledger' },
  { href: '/#start-here', label: 'Start Here' }
] as const;

export function Navbar() {
  const track = useAnalyticsEvent();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/90 backdrop-blur-xl">
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        <a href="/" className="focus-ring flex min-h-[36px] min-w-[32px] items-center gap-2 rounded-lg font-semibold tracking-tight text-white">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-sm font-black text-stone-950 shadow-glow">S</span>
          <span className="whitespace-nowrap">SunShade</span>
        </a>
        <div className="order-3 flex w-full flex-wrap items-center gap-1 text-sm text-stone-300 md:order-none md:w-auto">
          {navLinks.map((item) => (
            <a
              key={item.href}
              className="focus-ring inline-flex min-h-[32px] min-w-[32px] items-center whitespace-nowrap rounded-lg px-2.5 py-1 hover:bg-white/[0.05] hover:text-white"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href={hubUrl}
          onClick={() => track('enter_hub_cta_click', { location: 'navbar' })}
          className="focus-ring ml-auto inline-flex min-h-[38px] items-center whitespace-nowrap rounded-xl bg-amber-400 px-3 py-2 text-xs font-semibold text-stone-950 shadow-glow transition hover:bg-amber-300 sm:min-h-[40px] sm:px-4 sm:text-sm"
        >
          Enter SunShade Hub
        </a>
      </nav>
    </header>
  );
}
