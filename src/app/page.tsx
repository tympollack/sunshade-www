import { useAnalyticsPageview } from '@digitalcanopy/analytics/react';
import { AudienceRouting } from '../components/AudienceRouting';
import { ContributionLeaderboard } from '../components/ContributionLeaderboard';
import { EcosystemDirectory } from '../components/EcosystemDirectory';
import { EfficiencyTicker } from '../components/EfficiencyTicker';
import { HeroThesis } from '../components/HeroThesis';
import { MissionHorizons } from '../components/MissionHorizons';
import { ServiceStatusMatrix } from '../components/ServiceStatusMatrix';
import { usePulse, useStatusMatrix } from '../lib/usePublicData';

export function HomePage() {
  useAnalyticsPageview('/');
  const pulseState = usePulse();
  const statusState = useStatusMatrix();

  return (
    <>
      <HeroThesis />
      <EfficiencyTicker pulse={pulseState.data} loading={pulseState.loading} error={pulseState.error} />
      <MissionHorizons pulse={pulseState.data} loading={pulseState.loading} error={pulseState.error} />
      <ServiceStatusMatrix status={statusState.data} loading={statusState.loading} error={statusState.error} />
      <EcosystemDirectory />
      <ContributionLeaderboard />
      <AudienceRouting />
    </>
  );
}
