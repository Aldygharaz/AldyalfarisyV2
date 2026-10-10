/* eslint-disable react-refresh/only-export-components */
import React, { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { getDemoBySlug } from './demos';
import { scrollToSection } from './whatsapp';

export type RouteType =
  | { name: 'home'; locale: 'id' | 'en' }
  | { name: 'case-study'; slug: string; locale: 'id' | 'en' }
  | { name: 'not-found'; locale: 'id' | 'en' };

export interface RouterContextValue {
  route: RouteType;
  path: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

export function parsePath(pathname: string): RouteType {
  // Pisahkan query dan hash (R2: cegah /#work menjadi 404)
  const withoutHash = pathname.split('#')[0].split('?')[0];
  const cleanPath = withoutHash.replace(/\/+$/, '') || '/';

  let locale: 'id' | 'en' = 'id';
  let rest = cleanPath;

  if (cleanPath === '/en' || cleanPath.startsWith('/en/')) {
    locale = 'en';
    rest = cleanPath.slice(3) || '/';
  }

  if (rest === '/' || rest === '') {
    return { name: 'home', locale };
  }

  if (rest.startsWith('/contoh/')) {
    const slug = rest.slice('/contoh/'.length).replace(/\/$/, '');
    const demo = getDemoBySlug(slug);
    if (demo) {
      return { name: 'case-study', slug, locale };
    }
  }

  return { name: 'not-found', locale };
}

export function getRutePasangan(currentPath: string): string {
  const withoutHash = currentPath.split('#')[0].split('?')[0];
  const hash = currentPath.includes('#') ? '#' + currentPath.split('#')[1] : '';

  if (withoutHash === '/en') {
    return `/${hash}`;
  }
  if (withoutHash.startsWith('/en/')) {
    return `${withoutHash.slice(3)}${hash}`;
  }
  if (withoutHash === '/' || withoutHash === '') {
    return `/en${hash}`;
  }
  return `/en${withoutHash}${hash}`;
}

export function pergiKeBagian(id: string, locale: 'id' | 'en' = 'id') {
  if (typeof window === 'undefined') return;
  const isHome = window.location.pathname === '/' || window.location.pathname === '/en';
  if (isHome) {
    scrollToSection(id);
    window.history.replaceState(null, '', `${window.location.pathname}#${id}`);
  } else {
    try {
      sessionStorage.setItem('sokara_gulir_ke', id);
    } catch {
      // ignore
    }
    const homeUrl = locale === 'en' ? `/en#${id}` : `/#${id}`;
    window.location.href = homeUrl;
  }
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}

export function RouterProvider({ children, initialPath }: { children: React.ReactNode; initialPath?: string }) {
  const [path, setPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return initialPath || '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    if (typeof window === 'undefined') return;

    let targetPath = to;
    let targetHash = '';

    try {
      const url = new URL(to, window.location.origin);
      targetPath = url.pathname || '/';
      targetHash = url.hash.replace(/^#/, '');
    } catch {
      targetPath = to.startsWith('/') ? to : `/${to}`;
    }

    if (window.location.pathname === targetPath) {
      if (targetHash) {
        scrollToSection(targetHash);
        window.history.replaceState(null, '', `${targetPath}#${targetHash}`);
      }
      return;
    }

    if (targetHash) {
      try {
        sessionStorage.setItem('sokara_gulir_ke', targetHash);
      } catch {
        // ignore
      }
    }

    const fullTarget = targetHash ? `${targetPath}#${targetHash}` : targetPath;

    const performTransition = () => {
      if (options?.replace) {
        window.history.replaceState({ scrollY: window.scrollY }, '', fullTarget);
      } else {
        window.history.replaceState({ scrollY: window.scrollY }, '');
        window.history.pushState({ scrollY: 0 }, '', fullTarget);
      }
      setPath(targetPath);
      if (!targetHash) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };

    const doc = document as unknown as { startViewTransition?: (cb: () => { finished?: Promise<void> } | void) => { finished?: Promise<void> } };
    const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && typeof doc.startViewTransition === 'function') {
      try {
        const transition = doc.startViewTransition(() => {
          performTransition();
        });
        if (transition && typeof transition.finished?.catch === 'function') {
          transition.finished.catch(() => {});
        }
      } catch {
        performTransition();
      }
    } else {
      performTransition();
    }
  }, []);

  const route = parsePath(path);

  return (
    <RouterContext.Provider value={{ route, path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  replace?: boolean;
}

export function Link({ href, children, replace, onClick, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
    }

    if (
      !e.defaultPrevented &&
      e.button === 0 &&
      !e.metaKey &&
      !e.altKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      rest.target !== '_blank' &&
      href.startsWith('/')
    ) {
      e.preventDefault();
      navigate(href, { replace });
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
