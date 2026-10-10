import { useRef } from 'react';
import { Suspense, lazy } from 'react';
import './App.css';
import Navigation from './sections/Navigation';
import IntroHero from './sections/IntroHero';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import WhatsAppModal from './ui/WhatsAppModal';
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
const Keahlian = lazy(() => import('./sections/Keahlian'));
const Packages = lazy(() => import('./sections/Packages'));
const FAQ = lazy(() => import('./sections/FAQ'));
const OrderFlow = lazy(() => import('./sections/OrderFlow'));
const Footer = lazy(() => import('./sections/Footer'));

import { useLocale } from './context/LocaleContext';

function App() {
  const navRef = useRef<HTMLElement>(null);
  const { locale } = useLocale();

  useLenisScroll();
  useScrollChrome(navRef);
  useMagneticHover();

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
                <Keahlian />
                <Prinsip />
                <Process />
                <About />
                <Packages />
                <FAQ />
                <OrderFlow />
              </Suspense>
            </main>
            <Suspense fallback={null}>
              <Footer />
            </Suspense>
            <FloatingWhatsApp />
            <WhatsAppModal />
          </div>
        </OrderProvider>
      </SegmentProvider>
    </ViewModeProvider>
  );
}

export default App;
