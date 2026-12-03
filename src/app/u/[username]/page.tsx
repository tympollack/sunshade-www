import { useEffect } from 'react';
import { useAnalyticsEvent, useAnalyticsPageview } from '@digitalcanopy/analytics/react';
import { EmptyState, LoadingBlock } from '../../../components/LoadingState';
import { usePublicProfile } from '../../../lib/usePublicData';
import type { PublicAchievement } from '../../../lib/schemas';

function setMeta(name: string, content: string, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let node = document.head.querySelector<HTMLMetaElement>(selector);
  if (!node) {
    node = document.createElement('meta');
    if (property) node.setAttribute('property', name);
    else node.setAttribute('name', name);
    document.head.appendChild(node);
  }
  node.content = content;
}

function AchievementCard({ achievement }: { achievement: PublicAchievement }) {
  return (
    <li className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-white">{achievement.name}</h3>
          <p className="mt-1 text-sm text-stone-400">{achievement.description}</p>
        </div>
        {achievement.featured ? <span className="rounded-full bg-amber-400/10 px-2 py-1 text-xs font-semibold text-amber-300">Featured</span> : null}
      </div>
      <p className="mt-3 text-xs text-stone-400">{achievement.appId} · {achievement.points} points</p>
    </li>
  );
}

export function PublicProfilePage({ username }: { username: string }) {
  const cleanUsername = decodeURIComponent(username).toLowerCase();
  useAnalyticsPageview(`/u/${cleanUsername}`);
  const { data: profile, loading, error, status } = usePublicProfile(cleanUsername);
  const track = useAnalyticsEvent();

  useEffect(() => {
    if (!profile) return;
    document.title = `${profile.displayName} (@${profile.username}) | SunShade`;
    const description = profile.publicBio || `${profile.displayName}'s public SunShade contribution profile.`;
    setMeta('og:title', `${profile.displayName} | SunShade`, true);
    setMeta('og:description', description, true);
    setMeta('description', description);
    track('public_profile_view', { username: profile.username });
  }, [profile, track]);

  if (loading) {
    return <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6"><LoadingBlock label="Loading public profile" /></div>;
  }

  if (status === 404 || error === 'not_found') {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Profile unavailable</p>
        <h1 className="mt-4 text-4xl font-bold text-white">Profile is Private or Not Found</h1>
        <p className="mt-5 text-stone-400">
          This page does not confirm whether the account exists. Contributors control public visibility from SunShade Hub settings.
        </p>
      </section>
    );
  }

  if (error || !profile) {
    return <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6"><EmptyState title="Public profile is temporarily unavailable" /></div>;
  }

  const links = Object.entries(profile.publicLinks || {}).filter(([, url]) => typeof url === 'string' && url.startsWith('https://'));

  return (
    <article className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <header className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-400">Public contributor profile</p>
        <div className="mt-5 flex flex-wrap items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-400 text-3xl font-black text-stone-950">
            {profile.avatarUrl ? <img src={profile.avatarUrl} alt="" className="h-full w-full rounded-3xl object-cover" /> : profile.displayName.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">{profile.displayName}</h1>
            <p className="text-stone-400">@{profile.username}</p>
          </div>
        </div>
        {profile.publicBio ? <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-300">{profile.publicBio}</p> : null}
        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-stone-950/70 p-4"><dt className="text-sm text-stone-400">Hours sponsored</dt><dd className="tabular-nums mt-1 font-mono text-2xl text-amber-300">{profile.hoursSponsored.toFixed(2)}</dd></div>
          <div className="rounded-2xl bg-stone-950/70 p-4"><dt className="text-sm text-stone-400">Achievement points</dt><dd className="tabular-nums mt-1 font-mono text-2xl text-amber-300">{profile.achievementPoints}</dd></div>
          <div className="rounded-2xl bg-stone-950/70 p-4"><dt className="text-sm text-stone-400">Verified civic nodes</dt><dd className="tabular-nums mt-1 font-mono text-2xl text-amber-300">{profile.verifiedCivicNodesCount}</dd></div>
        </dl>
        {links.length > 0 ? (
          <nav aria-label="Contributor links" className="mt-6 flex flex-wrap gap-3">
            {links.map(([label, url]) => <a key={label} className="focus-ring min-h-[36px] rounded-xl border border-white/10 px-3 py-1.5 text-sm text-stone-200 hover:border-amber-400/40" href={url} target="_blank" rel="noreferrer">{label}</a>)}
          </nav>
        ) : null}
      </header>
      <section aria-labelledby="achievement-title" className="mt-10">
        <h2 id="achievement-title" className="text-2xl font-bold text-white">Achievements</h2>
        {profile.achievements.length === 0 ? <div className="mt-4"><EmptyState title="No public achievements yet" /></div> : (
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {profile.achievements.map((achievement) => <AchievementCard key={`${achievement.appId}-${achievement.key}`} achievement={achievement} />)}
          </ul>
        )}
      </section>
    </article>
  );
}
