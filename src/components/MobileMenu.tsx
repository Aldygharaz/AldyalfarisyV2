import { useEffect, useRef } from 'react';
import { X, MessageCircle, Mail } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { track } from '../lib/analytics';
import { TombolWA } from '../ui/TombolWA';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeId: string;
  onSelectSection: (id: string) => void;
}

export default function MobileMenu({ isOpen, onClose, activeId, onSelectSection }: MobileMenuProps) {
  const { locale, toggleLocale } = useLocale();
  const nav = content[locale].nav;
  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    // Kunci scroll body saat menu terbuka
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Hentikan lenis jika tersedia
    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
    lenis?.stop();

    // Fokus ke link pertama
    const timer = setTimeout(() => {
      firstLinkRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }

      // Trap fokus tab di dalam dialog
      if (e.key === 'Tab' && menuRef.current) {
        const focusables = menuRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
      lenis?.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      role="dialog"
      aria-modal="true"
      aria-label={nav.menu}
      className="mobile-menu-overlay"
    >
      <style>{`
        .mobile-menu-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: var(--kertas);
          display: flex;
          flex-direction: column;
          padding: 0 18px 24px;
          animation: slideDown 220ms ease-out forwards;
          overflow-y: auto;
        }

        @media (prefers-reduced-motion: reduce) {
          .mobile-menu-overlay {
            animation: none;
          }
        }

        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .m-top {
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--garis);
          flex-shrink: 0;
        }

        .m-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .m-mark {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #141414;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .m-close-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border: 1px solid var(--garis);
          background: var(--putih);
          border-radius: 999px;
          padding: 8px 16px;
          font-weight: 600;
          font-size: 14px;
          color: var(--tinta);
          min-height: 44px;
          cursor: pointer;
        }

        .m-nav {
          display: flex;
          flex-direction: column;
          margin-top: 16px;
          flex: 1;
        }

        .m-link {
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 600;
          padding: 16px 0;
          border-bottom: 1px solid var(--garis);
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: var(--tinta);
          text-decoration: none;
        }

        .m-link.on {
          color: var(--biru);
        }

        .m-hint {
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 500;
          color: var(--abu);
        }

        .m-bottom {
          margin-top: 32px;
          display: grid;
          gap: 12px;
          flex-shrink: 0;
        }

        .m-lang-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 14px;
          color: var(--abu);
          padding: 4px 0;
        }

        .m-seg-lang {
          display: flex;
          border: 1px solid var(--garis);
          border-radius: 999px;
          overflow: hidden;
          background: var(--putih);
          cursor: pointer;
        }

        .m-seg-lang span {
          padding: 6px 16px;
          font-size: 13px;
          font-weight: 600;
        }

        .m-seg-lang span.on {
          background: var(--tinta);
          color: #fff;
        }
      `}</style>

      <div className="m-top">
        <a
          href={locale === 'en' ? '/en' : '/'}
          className="m-brand"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="m-mark">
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
          <span>
            <b style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, display: 'block', lineHeight: 1.1 }}>
              {nav.brandName}
            </b>
            <small style={{ fontSize: 12, color: 'var(--abu)', display: 'block', lineHeight: 1.2 }}>
              {nav.brandSub}
            </small>
          </span>
        </a>
        <button
          onClick={onClose}
          className="m-close-btn"
          aria-label={nav.close}
        >
          <X className="w-4 h-4" />
          <span>{nav.close}</span>
        </button>
      </div>

      <nav className="m-nav">
        {nav.links.map((link, idx) => (
          <a
            key={link.id}
            ref={idx === 0 ? firstLinkRef : undefined}
            href={locale === 'en' ? `/en#${link.id}` : `/#${link.id}`}
            className={`m-link ${activeId === link.id ? 'on' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectSection(link.id);
            }}
          >
            <span>{link.label}</span>
            {link.hint ? <span className="m-hint">{link.hint}</span> : null}
          </a>
        ))}
      </nav>

      <div className="m-bottom">
        <div className="m-lang-row">
          <span>{nav.language}</span>
          <button
            type="button"
            className="m-seg-lang"
            onClick={toggleLocale}
            aria-label={`Toggle language, currently ${locale.toUpperCase()}`}
          >
            <span className={locale === 'id' ? 'on' : ''}>ID</span>
            <span className={locale === 'en' ? 'on' : ''}>EN</span>
          </button>
        </div>

        <TombolWA
          asLink
          sumber="menu"
          className="btn btn-primary"
          style={{ justifyContent: 'center', padding: '16px' }}
          onClick={() => track('wa_click', { location: 'menu' })}
        >
          <MessageCircle className="w-5 h-5" />
          <span>{nav.cta}</span>
        </TombolWA>

        <a
          className="btn"
          style={{
            justifyContent: 'center',
            padding: '16px',
            border: '1px solid var(--garis)',
            background: 'var(--putih)',
            color: 'var(--tinta)'
          }}
          href={nav.emailUrl}
          onClick={() => track('email_click', { location: 'menu' })}
        >
          <Mail className="w-5 h-5" />
          <span>{nav.email}</span>
        </a>
      </div>
    </div>
  );
}
