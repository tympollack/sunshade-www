import type { ReactNode } from 'react';
import { AnalyticsProvider } from '@digitalcanopy/analytics/react';
import { Navbar } from '../components/Navbar';

const hubApiUrl = import.meta.env.NEXT_PUBLIC_HUB_API_URL || 'https://hub.sunshade.icu';

export function RootLayout({ children }: { children: ReactNode }) {
  return (
    <AnalyticsProvider appId="sunshade-www" endpoint={`${hubApiUrl.replace(/\/$/, '')}/api/analytics/public`} batchSize={5} flushIntervalMs={2500}>
      <div className="min-h-screen bg-obsidian text-stone-50">
        <a href="#main-content" className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-amber-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-stone-950">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-stone-500 sm:px-6">
          SunShade Systems public proof-of-work portal. Public aggregate data only.
        </footer>
      </div>
    </AnalyticsProvider>
  );
}
