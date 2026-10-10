import { useRef } from 'react';
import { Suspense, lazy } from 'react';
import './App.css';
import Navigation from './sections/Navigation';
import IntroHero from './sections/IntroHero';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { SegmentProvider } from './context/SegmentContext';
import { OrderProvider } from './context/OrderContext';
import { ViewModeProvider } from './context/ViewModeContext';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useScrollChrome } from './hooks/useScrollChrome';
import { useMagneticHover } from './hooks/useMagneticHover';

// Lazy loaded components for below-the-fold content
const Masalah = lazy(() => import('./sections/Masalah'));
const Etalase = lazy(() => import('./sections/Etalase/Etalase'));
const Prinsip = lazy(() => import('./sections/Prinsip'));
const Process = lazy(() => import('./sections/Process'));
const About = lazy(() => import('./sections/About'));
const Teknis = lazy(() => import('./sections/Teknis'));
const Packages = lazy(() => import('./sections/Packages'));
const FAQ = lazy(() => import('./sections/FAQ'));
const OrderFlow = lazy(() => import('./sections/OrderFlow'));
const Footer = lazy(() => import('./sections/Footer'));

import { useLocale } from './context/LocaleContext';

function App() {
  const scrollProgressRef = useRef<HTMLDivElement>(null);
  const backToTopRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const { locale } = useLocale();

  const lenisRef = useLenisScroll();
  useScrollChrome(navRef, scrollProgressRef, backToTopRef);
  useMagneticHover();

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <ViewModeProvider>
      <SegmentProvider>
        <OrderProvider>
          <div className="app-container">
            <a href="#main" className="skip-link">
              {locale === 'en' ? 'Skip to main content' : 'Lewati ke konten utama'}
            </a>
            <style>{`
              html.lenis { height: auto; }
            `}</style>
            <div ref={scrollProgressRef} className="scroll-progress" />
            <button
              ref={backToTopRef}
              className="back-to-top"
              onClick={scrollToTop}
              aria-label={locale === 'en' ? 'Back to top' : 'Kembali ke atas'}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 15l-6-6-6 6" />
              </svg>
            </button>

            <Navigation ref={navRef} />
            <main id="main" tabIndex={-1}>
              <IntroHero />
              <Suspense
                fallback={
                  <div style={{ padding: '100px 0', textAlign: 'center', color: 'var(--abu)' }}>
                    {locale === 'en' ? 'Loading next section...' : 'Memuat bagian selanjutnya...'}
                  </div>
                }
              >
                <Masalah />
                <Etalase />
                <Prinsip />
                <Process />
                <About />
                <Teknis />
                <Packages />
                <FAQ />
                <OrderFlow />
              </Suspense>
            </main>
            <Suspense fallback={null}>
              <Footer />
            </Suspense>
            <FloatingWhatsApp />
          </div>
        </OrderProvider>
      </SegmentProvider>
    </ViewModeProvider>
  );
}

export default App;
