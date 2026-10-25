/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense, useEffect } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { ThemeProvider } from './context/ThemeContext';
import '@fontsource-variable/jost';
import '@fontsource-variable/inter';
import './ui/titik-potong.css';
import './ui/tokens.css';
import './index.css';
import App from './App.tsx';
import ErrorBoundary from './ErrorBoundary.tsx';
import { LocaleProvider } from './context/LocaleContext.tsx';
import { SegmentProvider } from './context/SegmentContext.tsx';
import { OrderProvider } from './context/OrderContext.tsx';
import { initAnalytics } from './lib/analytics';
import { pasangPenandaSumber } from './lib/sumber';
import { metaHalaman, terapkanMeta } from './lib/metaHalaman';
import { RouterProvider, useRouter, getRutePasangan } from './lib/router';
import NotFoundPage from './pages/NotFoundPage.tsx';

// S6: Batalkan service worker lama di browser pengunjung jika sempat terpasang
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((rs) => {
    rs.forEach((r) => r.unregister());
  });
}

// R6: Lazy load CaseStudyPage agar tidak membengkakkan bundel utama
const isCaseStudyRoute =
  typeof window !== 'undefined' && window.location.pathname.includes('/contoh/');
let LoadedCaseStudyPage: React.ComponentType<{ slug: string; locale: 'id' | 'en' }> | null = null;

const LazyCaseStudy = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => {
    LoadedCaseStudyPage = m.default;
    return m;
  })
);

initAnalytics();
pasangPenandaSumber();

function RootRouter() {
  const { route } = useRouter();

  if (route.name === 'case-study') {
    if (LoadedCaseStudyPage) {
      return <LoadedCaseStudyPage key={`${route.locale}-${route.slug}`} slug={route.slug} locale={route.locale} />;
    }
    return (
      <Suspense fallback={<div style={{ minHeight: '100vh', background: 'var(--kertas)' }} />}>
        <LazyCaseStudy key={`${route.locale}-${route.slug}`} slug={route.slug} locale={route.locale} />
      </Suspense>
    );
  }

  if (route.name === 'not-found') {
    return <NotFoundPage locale={route.locale} />;
  }

  return <App />;
}

function RootApp() {
  const { route, path, navigate } = useRouter();

  // R6: Pasang penanda siap setelah hidrasi & lazy render selesai
  useEffect(() => {
    document.documentElement.dataset.siap = '1';
  }, []);

  // Putaran 18: judul tab dan deskripsi diatur di satu tempat, setiap rute berganti.
  // Efek induk berjalan setelah efek anak, jadi tidak ada komponen lain yang bisa menimpanya.
  useEffect(() => {
    terapkanMeta(metaHalaman(route));
  }, [route]);

  const handleToggleLocale = (targetLocale?: 'id' | 'en') => {
    const nextLocale = targetLocale || (route.locale === 'id' ? 'en' : 'id');
    try {
      localStorage.setItem('sokara_lang', nextLocale);
    } catch {
      // ignore
    }
    if (targetLocale && targetLocale === route.locale) return;
    const currentFull = path + (typeof window !== 'undefined' ? window.location.hash : '');
    const targetUrl = getRutePasangan(currentFull);
    navigate(targetUrl);
  };

  return (
    <LocaleProvider routeLocale={route.locale} onToggleLocale={handleToggleLocale}>
      <SegmentProvider>
        <OrderProvider>
          <RootRouter />
        </OrderProvider>
      </SegmentProvider>
    </LocaleProvider>
  );
}

const rootEl = document.getElementById('root')!;
const appTree = (
  <ErrorBoundary>
    <ThemeProvider attribute="class" forcedTheme="light" enableSystem={false}>
      <RouterProvider>
        <RootApp />
      </RouterProvider>
    </ThemeProvider>
  </ErrorBoundary>
);

// R6: Pakai hydrateRoot jika sudah ada konten hasil prerender SSR
function startHydration() {
  if (rootEl.hasChildNodes()) {
    hydrateRoot(rootEl, appTree);
  } else {
    createRoot(rootEl).render(appTree);
  }
}

if (isCaseStudyRoute && rootEl.hasChildNodes()) {
  import('./pages/CaseStudyPage').then((m) => {
    LoadedCaseStudyPage = m.default;
    startHydration();
  });
} else {
  startHydration();
}
