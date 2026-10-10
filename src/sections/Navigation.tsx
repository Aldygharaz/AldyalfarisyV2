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

const SECTION_IDS = ['work', 'keahlian', 'process', 'about', 'paket', 'faq'];

const Navigation = forwardRef<HTMLElement, unknown>((_, ref) => {
  const { locale, toggleLocale } = useLocale();
  const nav = content[locale].nav;
  const activeSection = useActiveSection(SECTION_IDS);
  const navTheme = useNavTheme();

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

      // Logic sembunyi navbar di HP saat scroll ke bawah
      if (window.innerWidth < 1024) {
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
  }, []);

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
        className={`main-nav-bar ${navTheme === 'dark' ? 'is-dark' : 'is-light'} ${
          hiddenOnMobile ? 'is-hidden-mobile' : ''
        }`}
      >
        <style>{`
          .main-nav-bar {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 50;
            height: 72px;
            transition: background 0.3s ease, border-color 0.3s ease, transform 0.25s ease;
          }

          .main-nav-bar.is-light {
            background: color-mix(in srgb, var(--kertas) 82%, transparent);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            border-bottom: 1px solid var(--garis);
            color: var(--tinta);
          }

          .main-nav-bar.is-dark {
            background: color-mix(in srgb, var(--malam) 82%, transparent);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            border-bottom: 1px solid var(--malam-garis);
            color: #ffffff;
          }

          @media (max-width: 1023px) {
            .main-nav-bar {
              height: 60px;
            }
            .main-nav-bar.is-hidden-mobile {
              transform: translateY(-100%);
            }
          }

          .nav-inner {
            display: flex;
            align-items: center;
            height: 100%;
            position: relative;
            gap: 24px;
          }

          .nav-brand {
            display: flex;
            align-items: center;
            gap: 12px;
            text-decoration: none;
            color: inherit;
            flex-shrink: 0;
            min-height: 44px;
            padding: 3px 0;
          }

          .nav-mark {
            width: 38px;
            height: 38px;
            border-radius: 10px;
            background: #141414;
            display: grid;
            place-items: center;
            flex-shrink: 0;
          }

          .nav-brand-text b {
            font-family: var(--font-display);
            font-weight: 600;
            font-size: 18px;
            display: block;
            line-height: 1.1;
          }

          .nav-brand-text small {
            display: block;
            font-size: 13px;
            color: var(--abu);
            line-height: 1.2;
          }

          @media (max-width: 480px) {
            .nav-brand-text small {
              display: none;
            }
          }

          .main-nav-bar.is-dark .nav-brand-text small {
            color: #9FB2D9;
          }

          .nav-links-center {
            display: flex;
            flex: 1 1 auto;
            justify-content: center;
            min-width: 0;
            gap: 6px;
            margin: 0 auto;
          }

          @media (max-width: 1080px) {
            .nav-links-center {
              display: none;
            }
          }

          @media (min-width: 1081px) and (max-width: 1279px) {
            .nav-brand-text small {
              display: none;
            }
          }

          .nav-item-link {
            position: relative;
            font-size: 14px;
            font-weight: 500;
            color: var(--abu);
            padding: 8px 12px;
            text-decoration: none;
            white-space: nowrap;
            transition: color 0.2s ease;
          }

          .main-nav-bar.is-dark .nav-item-link {
            color: #AFC0DF;
          }

          .main-nav-bar.is-light .nav-item-link.on {
            color: var(--tinta);
          }

          .main-nav-bar.is-dark .nav-item-link.on {
            color: #ffffff;
          }

          .nav-item-link.on::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 12px;
            right: 12px;
            height: 2px;
            background: var(--biru);
            border-radius: 1px;
          }

          .nav-right {
            display: flex;
            align-items: center;
            gap: 14px;
            margin-left: auto;
            flex-shrink: 0;
          }

          .nav-lang-pill {
            font-size: 13px;
            font-weight: 600;
            color: var(--abu);
            border: 1px solid var(--garis);
            border-radius: 999px;
            min-height: 44px;
            padding: 8px 14px;
            background: var(--putih);
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 4px;
          }

          .main-nav-bar.is-dark .nav-lang-pill {
            background: var(--malam-2);
            border-color: var(--malam-garis);
            color: #9FB2D9;
          }

          .nav-lang-pill span.is-active {
            color: var(--tinta);
            font-weight: 700;
          }

          .main-nav-bar.is-dark .nav-lang-pill span.is-active {
            color: #ffffff;
          }

          .nav-cta-wa {
            background: var(--tinta);
            color: #ffffff;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-weight: 600;
            font-size: 15px;
            border-radius: 999px;
            min-height: 44px;
            padding: 10px 20px;
            text-decoration: none;
            transition: all 0.2s ease;
            white-space: nowrap;
          }

          .main-nav-bar.is-dark .nav-cta-wa {
            background: var(--biru);
          }

          .nav-cta-wa:hover {
            opacity: 0.92;
            transform: translateY(-1px);
          }

          .nav-menu-toggle {
            display: none;
            align-items: center;
            gap: 8px;
            border: 1px solid var(--garis);
            background: var(--putih);
            border-radius: 999px;
            min-height: 44px;
            padding: 9px 16px;
            font-weight: 600;
            font-size: 14px;
            color: var(--tinta);
            cursor: pointer;
          }

          .main-nav-bar.is-dark .nav-menu-toggle {
            background: var(--malam-2);
            border-color: var(--malam-garis);
            color: #ffffff;
          }

          @media (max-width: 1080px) {
            .nav-lang-pill, .nav-cta-wa {
              display: none;
            }
            .nav-menu-toggle {
              display: inline-flex;
            }
          }

          .nav-bottom-progress {
            position: absolute;
            left: 0;
            bottom: 0;
            height: 2px;
            background: var(--biru);
            transition: width 0.1s linear;
            z-index: 60;
          }
        `}</style>

        <Container className="nav-inner">
          <a
            href={locale === 'en' ? '/en' : '/'}
            className="nav-brand"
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
            <span className="nav-mark">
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
            <span className="nav-brand-text">
              <b>{nav.brandName}</b>
              <small>{nav.brandSub}</small>
            </span>
          </a>

          <nav className="nav-links-center">
            {nav.links.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={locale === 'en' ? `/en#${link.id}` : `/#${link.id}`}
                  className={`nav-item-link ${isActive ? 'on' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(e) => handleNavClick(e, link.id)}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-right">
            <button
              type="button"
              className="nav-lang-pill"
              onClick={toggleLocale}
              aria-label={locale === 'id' ? 'Ganti bahasa, sekarang ID' : 'Switch language, currently EN'}
            >
              <span className={locale === 'id' ? 'is-active' : ''}>ID</span>
              <span>/</span>
              <span className={locale === 'en' ? 'is-active' : ''}>EN</span>
            </button>

            <TombolWA
              asLink
              sumber="nav"
              className="nav-cta-wa"
              onClick={() => track('wa_click', { location: 'nav' })}
            >
              <MessageCircle className="w-4 h-4" />
              <span>{nav.cta}</span>
            </TombolWA>

            <button
              ref={menuButtonRef}
              type="button"
              className="nav-menu-toggle nav-menu-btn"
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
          className="nav-bottom-progress"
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