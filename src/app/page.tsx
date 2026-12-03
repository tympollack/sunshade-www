import { useAnalyticsPageview } from '@digitalcanopy/analytics/react';
import { ContributionLeaderboard } from '../components/ContributionLeaderboard';
import { EcosystemDirectory } from '../components/EcosystemDirectory';
import { EfficiencyTicker } from '../components/EfficiencyTicker';
import { MissionHorizons } from '../components/MissionHorizons';
import { ServiceStatusMatrix } from '../components/ServiceStatusMatrix';
import { usePulse, useStatusMatrix } from '../lib/usePublicData';

export function HomePage() {
  useAnalyticsPageview('/');
  const pulseState = usePulse();
  const statusState = useStatusMatrix();

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pt-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-400">Public efficiency ledger</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">
            Proof of work across the SunShade ecosystem.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300">
            Live delivery metrics, service health, milestone progress, and opt-in contributor achievements from SunShade public endpoints. No accounts, wallets, private ledgers, or behavioral tracking are exposed here.
          </p>
        </div>
      </section>
      <EfficiencyTicker pulse={pulseState.data} loading={pulseState.loading} error={pulseState.error} />
      <MissionHorizons pulse={pulseState.data} loading={pulseState.loading} error={pulseState.error} />
      <ServiceStatusMatrix status={statusState.data} loading={statusState.loading} error={statusState.error} />
      <EcosystemDirectory />
      <ContributionLeaderboard />
    </>
  );
}
