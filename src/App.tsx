import { useRef, useEffect } from 'react';
import './App.css';
import Navigation from './sections/Navigation';
import IntroHero from './sections/IntroHero';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useScrollChrome } from './hooks/useScrollChrome';
import { useMuncul } from './hooks/useMuncul';

import Masalah from './sections/Masalah';
import Etalase from './sections/Etalase/Etalase';
import Process from './sections/Process';
import About from './sections/About';
import Packages from './sections/Packages';
import FAQ from './sections/FAQ';
import OrderFlow from './sections/OrderFlow';
import Footer from './sections/Footer';

import { useLocale } from './context/LocaleContext';
import { scrollToSection } from './lib/whatsapp';

function App() {
  const navRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const { locale } = useLocale();

  useLenisScroll();
  useScrollChrome(navRef);
  useMuncul(mainRef);

  useEffect(() => {
    const target =
      sessionStorage.getItem('sokara_gulir_ke') ||
      (typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : '');

    if (target) {
      sessionStorage.removeItem('sokara_gulir_ke');
      const tryScroll = (attempts = 0) => {
        const el = document.getElementById(target);
        if (el) {
          scrollToSection(target);
        } else if (attempts < 10) {
          setTimeout(() => tryScroll(attempts + 1), 150);
        }
      };
      setTimeout(() => tryScroll(0), 100);
    }
  }, []);

  return (
    <div className="app-container">
      <a href="#main" className="skip-link">
        {locale === 'en' ? 'Skip to main content' : 'Lewati ke konten utama'}
      </a>
      <style>{`
        html.lenis { height: auto; }
      `}</style>

      <Navigation ref={navRef} />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <IntroHero />
        <Masalah />
        <Etalase />
        <Process />
        <About />
        <Packages />
        <FAQ />
        <OrderFlow />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
