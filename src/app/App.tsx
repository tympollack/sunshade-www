import { useEffect, useState } from 'react';
import { RootLayout } from './layout';
import { EulaPage } from './eula/page';
import { HomePage } from './page';
import { PrivacyPage } from './privacy/page';
import { PublicProfilePage } from './u/[username]/page';

function currentPath() {
  return window.location.pathname || '/';
}

function scrollToHashTarget(hash: string) {
  const id = hash.replace(/^#/, '');
  if (!id) return;
  requestAnimationFrame(() => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

export function App() {
  const [path, setPath] = useState(currentPath());

  useEffect(() => {
    const onPopState = () => setPath(currentPath());
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor || anchor.target || anchor.hasAttribute('download') || event.defaultPrevented) return;
      if (anchor.origin !== window.location.origin) return;

      const nextPath = anchor.pathname || '/';
      if (nextPath === window.location.pathname && anchor.hash) {
        return;
      }

      event.preventDefault();
      window.history.pushState(null, '', anchor.href);
      setPath(nextPath);
      if (anchor.hash) {
        scrollToHashTarget(anchor.hash);
      } else {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const profileMatch = /^\/u\/([^/]+)\/?$/.exec(path);
  const normalizedPath = path.replace(/\/+$/, '') || '/';

  let pageContent = <HomePage />;
  if (profileMatch) {
    pageContent = <PublicProfilePage username={profileMatch[1]} />;
  } else if (normalizedPath === '/privacy') {
    pageContent = <PrivacyPage />;
  } else if (normalizedPath === '/eula') {
    pageContent = <EulaPage />;
  }

  return <RootLayout>{pageContent}</RootLayout>;
}
