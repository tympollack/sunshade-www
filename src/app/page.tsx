import { useEffect } from 'react';
import { useAnalyticsPageview } from '@digitalcanopy/analytics/react';
import { AudienceRouting } from '../components/AudienceRouting';
import { CanopyContrast } from '../components/CanopyContrast';
import { ContributionLeaderboard } from '../components/ContributionLeaderboard';
import { EcosystemDirectory } from '../components/EcosystemDirectory';
import { EfficiencyTicker } from '../components/EfficiencyTicker';
import { HeroThesis } from '../components/HeroThesis';
import { HowItWorks } from '../components/HowItWorks';
import { MissionHorizons } from '../components/MissionHorizons';
import { ServiceStatusMatrix } from '../components/ServiceStatusMatrix';
import { usePulse, useStatusMatrix } from '../lib/usePublicData';

export function HomePage() {
  useAnalyticsPageview('/');
  const pulseState = usePulse();
  const statusState = useStatusMatrix();

  useEffect(() => {
    document.title = 'The Digital Canopy | SunShade Systems';
  }, []);

  return (
    <>
      <HeroThesis />
      <CanopyContrast />
      <HowItWorks />
      <AudienceRouting />
      <EcosystemDirectory />
      <section id="live-ledger" aria-labelledby="live-ledger-title" className="mx-auto max-w-7xl scroll-mt-36 border-t border-white/10 px-4 py-12 sm:px-6 sm:py-16 md:scroll-mt-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Live telemetry • Early Alpha</p>
          <h2 id="live-ledger-title" className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Built in the Open: Live Alpha Ledger
          </h2>
          <p className="mt-3 text-base leading-7 text-stone-300">
            We don&apos;t hide behind vanity decks. Every deliverable shipped, hour reclaimed, and active service node is pulled live from our public workboards and production health checks.
          </p>
        </div>
        <EfficiencyTicker pulse={pulseState.data} loading={pulseState.loading} error={pulseState.error} />
        <MissionHorizons pulse={pulseState.data} loading={pulseState.loading} error={pulseState.error} />
        <ServiceStatusMatrix status={statusState.data} loading={statusState.loading} error={statusState.error} />
        <ContributionLeaderboard />
      </section>
    </>
  );
}
