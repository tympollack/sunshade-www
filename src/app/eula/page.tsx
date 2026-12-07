import { useEffect } from 'react';
import { useAnalyticsPageview } from '@digitalcanopy/analytics/react';

export function EulaPage() {
  useAnalyticsPageview('/eula');

  useEffect(() => {
    document.title = 'EULA & Terms | SunShade Systems';
  }, []);

  return (
    <article className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Legal &amp; Trust</p>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">EULA &amp; Terms of Use</h1>
      <p className="mt-4 max-w-2xl text-sm text-stone-400">Effective date: December 6, 2026 · SunShade Systems, LLC (Cincinnati, OH)</p>

      <div className="mt-10 space-y-8 text-base leading-7 text-stone-300">
        <section aria-labelledby="eula-license">
          <h2 id="eula-license" className="text-xl font-bold text-white">1. License &amp; Permitted Use</h2>
          <p className="mt-3 max-w-2xl">
            SunShade Systems grants you a revocable, non-exclusive license to access and use our public web properties and civic applications in accordance with applicable law. Open-source components remain governed by their respective repository licenses.
          </p>
        </section>

        <section aria-labelledby="eula-ownership">
          <h2 id="eula-ownership" className="text-xl font-bold text-white">2. User Data &amp; Contributor IP</h2>
          <p className="mt-3 max-w-2xl">
            You retain ownership of the content and work you create. Public bounty deliverables and community contributions are governed by the license and scope terms published on{' '}
            <a
              href="https://track.sunshade.icu"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded font-semibold text-amber-300 underline decoration-amber-400/40 underline-offset-4 hover:text-amber-200"
            >
              track.sunshade.icu
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="eula-alpha">
          <h2 id="eula-alpha" className="text-xl font-bold text-white">3. Alpha Service Availability</h2>
          <p className="mt-3 max-w-2xl">
            Public Digital Canopy services are actively evolving in Early Alpha and are provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis. Operational telemetry and service status reflect live endpoint checks and may cycle during scheduled rollouts.
          </p>
        </section>

        <section aria-labelledby="eula-conduct">
          <h2 id="eula-conduct" className="text-xl font-bold text-white">4. Acceptable Conduct</h2>
          <p className="mt-3 max-w-2xl">
            You agree not to abuse public APIs, bypass authentication or rate limits, automate fake civic reports, or interfere with community infrastructure nodes. Violations may result in access suspension.
          </p>
        </section>
      </div>
    </article>
  );
}
