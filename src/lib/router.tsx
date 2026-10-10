import React, { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { getDemoBySlug } from './demos';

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
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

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

    // Normalisasi url
    const targetUrl = to.startsWith('/') ? to : `/${to}`;

    if (window.location.pathname === targetUrl) {
      return;
    }

    const performTransition = () => {
      if (options?.replace) {
        window.history.replaceState({ scrollY: window.scrollY }, '', targetUrl);
      } else {
        // Simpan posisi scroll sebelum pindah
        window.history.replaceState({ scrollY: window.scrollY }, '');
        window.history.pushState({ scrollY: 0 }, '', targetUrl);
      }
      setPath(targetUrl);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    const doc = document as unknown as { startViewTransition?: (cb: () => void) => void };
    if (typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(performTransition);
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
