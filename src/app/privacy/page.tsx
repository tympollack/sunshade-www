import { useEffect } from 'react';
import { useAnalyticsPageview } from '@digitalcanopy/analytics/react';

export function PrivacyPage() {
  useAnalyticsPageview('/privacy');

  useEffect(() => {
    document.title = 'Privacy Policy | SunShade Systems';
  }, []);

  return (
    <article className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Legal &amp; Trust</p>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">Privacy Policy</h1>
      <p className="mt-4 max-w-2xl text-sm text-stone-400">Effective date: December 6, 2026 · SunShade Systems, LLC (Cincinnati, OH)</p>

      <div className="mt-10 space-y-8 text-base leading-7 text-stone-300">
        <section aria-labelledby="privacy-portal">
          <h2 id="privacy-portal" className="text-xl font-bold text-white">1. Public Portal Scope</h2>
          <p className="mt-3 max-w-2xl">
            This portal (<code className="text-stone-200">www.sunshade.icu</code>) is a stateless public presentation layer. It displays only public aggregate operational metrics, service health statuses, and contributor profiles that individuals have explicitly opted to make public in SunShade Hub settings.
          </p>
        </section>

        <section aria-labelledby="privacy-no-tracking">
          <h2 id="privacy-no-tracking" className="text-xl font-bold text-white">2. Zero Ad Tracking &amp; Minimal Telemetry</h2>
          <p className="mt-3 max-w-2xl">
            SunShade Systems does not sell personal data, run third-party ad networks, or deploy cross-site behavioral tracking. Public pageview and CTA click counters use first-party aggregate analytics sent to <code className="text-stone-200">hub.sunshade.icu</code> without personal profile linkage.
          </p>
        </section>

        <section aria-labelledby="privacy-accounts">
          <h2 id="privacy-accounts" className="text-xl font-bold text-white">3. Opt-In Public Profiles</h2>
          <p className="mt-3 max-w-2xl">
            Contributor profiles at <code className="text-stone-200">/u/[username]</code> are private by default. If you choose to enable a public profile in SunShade Hub, only the display name, bio, links, and achievement totals you approve are exposed through public endpoints. You may revoke public visibility at any time from SunShade Hub settings.
          </p>
        </section>

        <section aria-labelledby="privacy-contact">
          <h2 id="privacy-contact" className="text-xl font-bold text-white">4. Questions &amp; Requests</h2>
          <p className="mt-3 max-w-2xl">
            For account data export, deletion, or privacy inquiries, manage your sovereign account settings in{' '}
            <a
              href="https://hub.sunshade.icu"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded font-semibold text-amber-300 underline decoration-amber-400/40 underline-offset-4 hover:text-amber-200"
            >
              SunShade Hub
            </a>{' '}
            or review system documentation at{' '}
            <a
              href="https://docs.sunshade.icu"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded font-semibold text-amber-300 underline decoration-amber-400/40 underline-offset-4 hover:text-amber-200"
            >
              docs.sunshade.icu
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
