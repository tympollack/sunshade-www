import { useEffect, useState } from 'react';
import { RootLayout } from './layout';
import { HomePage } from './page';
import { PublicProfilePage } from './u/[username]/page';

function currentPath() {
  return window.location.pathname || '/';
}

export function App() {
  const [path, setPath] = useState(currentPath());

  useEffect(() => {
    const onPopState = () => setPath(currentPath());
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="/"]') as HTMLAnchorElement | null;
      if (!anchor || anchor.target || anchor.hasAttribute('download') || event.defaultPrevented) return;
      if (anchor.origin !== window.location.origin) return;
      event.preventDefault();
      window.history.pushState(null, '', anchor.href);
      setPath(currentPath());
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const profileMatch = /^\/u\/([^/]+)\/?$/.exec(path);

  return (
    <RootLayout>
      {profileMatch ? <PublicProfilePage username={profileMatch[1]} /> : <HomePage />}
    </RootLayout>
  );
}
