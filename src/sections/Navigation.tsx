import { forwardRef, useState, useEffect, useRef, type MouseEvent } from 'react';
import { Menu, MessageCircle } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { track } from '../lib/analytics';
import { useActiveSection } from '../hooks/useActiveSection';
import { useNavTheme } from '../hooks/useNavTheme';
import MobileMenu from '../components/MobileMenu';
import { Container } from '../ui/Container';
import { TombolWA } from '../ui/TombolWA';
import { pergiKeBagian } from '../lib/router';
import styles from './Navigation.module.css';

import { useTataLetak } from '../hooks/useTataLetak';

const SECTION_IDS = ['work', 'keahlian', 'process', 'about', 'paket', 'faq'];

const Navigation = forwardRef<HTMLElement, unknown>((_, ref) => {
  const { locale, toggleLocale } = useLocale();
  const nav = content[locale].nav;
  const activeSection = useActiveSection(SECTION_IDS);
  const navTheme = useNavTheme();
  const tataLetak = useTataLetak();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hiddenOnMobile, setHiddenOnMobile] = useState(false);

  const lastScrollY = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      const prog = totalH > 0 ? (y / totalH) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, prog)));

      // Logic sembunyi navbar hanya di HP saat scroll ke bawah
      if (tataLetak === 'hp') {
        if (y <= 120) {
          setHiddenOnMobile(false);
        } else if (y > lastScrollY.current + 8) {
          setHiddenOnMobile(true);
        } else if (y < lastScrollY.current - 8) {
          setHiddenOnMobile(false);
        }
      } else {
        setHiddenOnMobile(false);
      }

      lastScrollY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, [tataLetak]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    pergiKeBagian(targetId, locale);
  };

  const handleMobileSelect = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      pergiKeBagian(id, locale);
    }, 250);
  };

  const handleCloseMenu = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <>
      <header
        ref={ref}
        id="nav"
        className={`${styles.mainNavBar} main-nav-bar ${
          navTheme === 'dark' ? `${styles.isDark} is-dark` : `${styles.isLight} is-light`
        } ${hiddenOnMobile ? `${styles.isHiddenMobile} is-hidden-mobile` : ''}`}
      >
        <Container className={`${styles.navInner} nav-inner`}>
          <a
            href={locale === 'en' ? '/en' : '/'}
            className={`${styles.navBrand} nav-brand`}
            onClick={(e) => {
              if (typeof window !== 'undefined') {
                const isHome = window.location.pathname === '/' || window.location.pathname === '/en';
                if (isHome) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }
            }}
          >
            <span className={`${styles.navMark} nav-mark`}>
              <svg width="22" height="22" viewBox="40 40 100 100">
                <path
                  d="M116 60C116 60 71 60 71 77C71 90 100 80 100 91C100 110 63 110 63 110"
                  stroke="#EAEAEA"
                  strokeWidth="16"
                  strokeLinecap="square"
                  fill="none"
                />
              </svg>
            </span>
            <span className={`${styles.navBrandText} nav-brand-text`}>
              <b>{nav.brandName}</b>
              <small>{nav.brandSub}</small>
            </span>
          </a>

          <nav className={`${styles.navLinksCenter} nav-links-center`}>
            {nav.links.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  data-nav-id={link.id}
                  href={locale === 'en' ? `/en#${link.id}` : `/#${link.id}`}
                  className={`${styles.navItemLink} nav-item-link ${isActive ? `${styles.on} on` : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(e) => handleNavClick(e, link.id)}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className={`${styles.navRight} nav-right`}>
            <button
              type="button"
              className={`${styles.navLangPill} nav-lang-pill`}
              onClick={toggleLocale}
              aria-label={locale === 'id' ? 'Ganti bahasa, sekarang ID' : 'Switch language, currently EN'}
            >
              <span className={locale === 'id' ? `${styles.isActive} is-active` : ''}>ID</span>
              <span>/</span>
              <span className={locale === 'en' ? `${styles.isActive} is-active` : ''}>EN</span>
            </button>

            <TombolWA
              asLink
              sumber="nav"
              className={`${styles.navCtaWa} nav-cta-wa`}
              onClick={() => track('wa_click', { location: 'nav' })}
            >
              <MessageCircle className="w-4 h-4" />
              <span>{nav.cta}</span>
            </TombolWA>

            <button
              ref={menuButtonRef}
              type="button"
              className={`${styles.navMenuToggle} nav-menu-toggle nav-menu-btn`}
              onClick={() => {
                setMenuOpen(true);
                track('menu_open');
              }}
              aria-label={nav.menu}
            >
              <Menu className="w-4 h-4" />
              <span>{nav.menu}</span>
            </button>
          </div>
        </Container>

        <span
          className={`${styles.navBottomProgress} nav-bottom-progress`}
          style={{ width: `${scrollProgress}%` }}
        />
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={handleCloseMenu}
        activeId={activeSection}
        onSelectSection={handleMobileSelect}
      />
    </>
  );
});

Navigation.displayName = 'Navigation';

export default Navigation;