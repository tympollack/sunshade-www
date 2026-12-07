import type { ReactNode } from 'react';
import { AnalyticsProvider } from '@digitalcanopy/analytics/react';
import { SiteFooter } from '@digitalcanopy/ui/footer';
import { Navbar } from '../components/Navbar';

const hubApiUrl = import.meta.env.NEXT_PUBLIC_HUB_API_URL || 'https://hub.sunshade.icu';

export function RootLayout({ children }: { children: ReactNode }) {
  return (
    <AnalyticsProvider appId="sunshade-www" endpoint={`${hubApiUrl.replace(/\/$/, '')}/api/analytics/public`} batchSize={5} flushIntervalMs={2500}>
      <div className="min-h-screen bg-obsidian text-stone-50">
        <a href="#main-content" className="focus-ring skip-link rounded-xl bg-amber-400 px-4 py-2 font-semibold text-stone-950">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <SiteFooter
          currentOrigin="https://www.sunshade.icu"
          disclosureNote="Public proof-of-work portal. Public aggregate data only."
          legalLinks={[
            { label: 'Privacy Policy', href: '/privacy' },
            { label: 'EULA & Terms', href: '/eula' }
          ]}
        />
      </div>
    </AnalyticsProvider>
  );
}
