import { ArrowUp, ArrowUpRight, MessageCircle } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { scrollToSection, buildWaUrl } from '../lib/whatsapp';
import { Section, Container } from '../ui';
import LanguageToggle from '../components/LanguageToggle';
import { Link } from '../lib/router';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    url: 'https://github.com/aldyalfarisy',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/aldyalfarisy/',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/channel/UCiIKlj45e1euRR1Y-wxMz1w',
  },
];

const EXAMPLE_SYSTEMS = [
  { id: 'sokara-pos-evo', label: { id: 'Kasir offline', en: 'Offline POS' }, slug: 'kasir' },
  { id: 'kavana-lifestyle', label: { id: 'Toko online', en: 'Online store' }, slug: 'toko' },
  { id: 'sokara-accounting', label: { id: 'Pembukuan', en: 'Accounting' }, slug: 'pembukuan' },
  { id: 'sokara-hrms', label: { id: 'Absensi dan gaji', en: 'HR & Payroll' }, slug: 'absensi' },
  { id: 'sokara-crm', label: { id: 'Pelanggan (CRM)', en: 'Customer CRM' }, slug: 'pelanggan' },
  { id: 'sokara-sanctuary', label: { id: 'Booking spa', en: 'Spa booking' }, slug: 'booking' },
  { id: 'sokara-lms', label: { id: 'Kelas online', en: 'Online academy' }, slug: 'kelas' },
];

export default function Footer() {
  const { locale } = useLocale();
  const footer = content[locale].footer;
  const waUrl = buildWaUrl(locale, null);

  const menuItems = [
    { id: 'work', label: locale === 'en' ? 'Live demos' : 'Contoh sistem' },
    { id: 'keahlian', label: locale === 'en' ? 'Capabilities' : 'Keahlian' },
    { id: 'process', label: locale === 'en' ? 'How it works' : 'Cara kerja' },
    { id: 'about', label: locale === 'en' ? 'About me' : 'Tentang saya' },
    { id: 'paket', label: locale === 'en' ? 'Packages' : 'Paket' },
    { id: 'faq', label: locale === 'en' ? 'FAQ' : 'Tanya jawab' },
  ];

  return (
    <Section tone="malam" as="footer" id="footer" className="footer-section">
      <style>{`
        .footer-section {
          background: #070F24;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          color: #AFC0DF;
        }

        .footer-grid-12 {
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          gap: 24px;
        }

        .footer-col-brand {
          grid-column: span 12;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
        }

        .footer-brand-header {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 44px;
          text-decoration: none;
          color: #ffffff;
        }

        .footer-mark {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #ffffff;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .footer-brand-title {
          font-family: var(--font-display);
          font-size: 19px;
          font-weight: 600;
          line-height: 1.1;
          color: #ffffff;
          margin: 0;
        }

        .footer-brand-sub {
          font-size: 13.5px;
          color: #AFC0DF;
          margin: 2px 0 0;
        }

        .footer-desc {
          font-size: 14.5px;
          line-height: 1.6;
          color: #AFC0DF;
          max-width: 38ch;
          margin: 0;
        }

        .footer-wa-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 44px;
          padding: 10px 18px;
          border-radius: 8px;
          background: #2563EB;
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.2s ease, transform 0.15s ease;
        }

        .footer-wa-btn:hover {
          background: #1D4ED8;
          transform: translateY(-1px);
        }

        .footer-col-title {
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          margin: 0 0 16px;
          text-transform: none;
          letter-spacing: 0;
        }

        .footer-links-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-link {
          font-size: 14.5px;
          color: rgba(255, 255, 255, 0.72);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          min-height: 44px;
          line-height: 24px;
          white-space: nowrap;
          transition: color 0.18s ease;
        }

        .footer-social-link {
          min-height: 44px;
          line-height: 24px;
          white-space: nowrap;
        }

        .footer-link:hover {
          color: #ffffff;
        }

        /* Mobile two-column for menu and contact */
        .footer-mobile-row {
          display: contents;
        }

        .footer-col-menu {
          grid-column: span 6;
        }

        .footer-col-contact {
          grid-column: span 6;
        }

        .footer-col-demos {
          grid-column: span 12;
        }

        .footer-demos-details {
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          padding: 12px 16px;
          background: rgba(255, 255, 255, 0.02);
        }

        .footer-demos-summary {
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          user-select: none;
          min-height: 44px;
          display: flex;
          align-items: center;
        }

        .footer-demos-list {
          margin-top: 12px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        /* Desktop Breakpoints (FT1) */
        @media (min-width: 1024px) {
          .footer-col-brand {
            grid-column: span 5;
          }
          .footer-col-menu {
            grid-column: span 2;
          }
          .footer-col-demos {
            grid-column: span 3;
          }
          .footer-col-contact {
            grid-column: span 2;
          }

          .footer-demos-details {
            border: none;
            padding: 0;
            background: transparent;
          }

          .footer-demos-summary {
            display: none;
          }

          .footer-demos-list {
            margin-top: 0;
          }
        }

        .footer-bottom {
          margin-top: 56px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
          font-size: 13.5px;
          color: #8A9BBF;
        }

        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }

        .footer-back-to-top {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: transparent;
          border: none;
          color: #AFC0DF;
          font-size: 13.5px;
          font-weight: 500;
          cursor: pointer;
          min-height: 44px;
          padding: 8px 12px;
          transition: color 0.18s ease;
        }

        .footer-back-to-top:hover {
          color: #ffffff;
        }
      `}</style>

      <Container>
        <div className="footer-grid-12">
          {/* Kolom 1-5: Brand & Keterangan */}
          <div className="footer-col-brand">
            <a
              href="#main"
              className="footer-brand-header"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="footer-mark" aria-hidden="true">
                <svg width="20" height="20" viewBox="40 40 100 100">
                  <path
                    d="M116 60C116 60 71 60 71 77C71 90 100 80 100 91C100 110 63 110 63 110"
                    stroke="#070F24"
                    strokeWidth="16"
                    strokeLinecap="square"
                    fill="none"
                  />
                </svg>
              </div>
              <div>
                <p className="footer-brand-title">Aldy Alfarisy</p>
                <p className="footer-brand-sub">Sokara, aplikasi untuk usaha</p>
              </div>
            </a>
            <p className="footer-desc">
              {locale === 'en'
                ? 'I build apps and websites tailored to how your business actually runs. Bandung, Indonesia.'
                : 'Saya bikin aplikasi dan website yang mengikuti cara kerja usaha Anda. Bandung, Indonesia.'}
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-wa-btn"
            >
              <MessageCircle size={16} />
              <span>{locale === 'en' ? 'Ask on WhatsApp' : 'Tanya di WhatsApp'}</span>
            </a>
          </div>

          {/* Kolom 6-7: Menu */}
          <div className="footer-col-menu">
            <p className="footer-col-title">{footer.navLabel || 'Menu'}</p>
            <nav className="footer-links-col" aria-label="Footer Navigation">
              {menuItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="footer-link"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Kolom 8-10: Contoh sistem */}
          <div className="footer-col-demos">
            <div className="footer-demos-details">
              <p className="footer-col-title footer-demos-title-desktop" style={{ display: 'none' }}>
                {locale === 'en' ? 'Live Systems' : 'Contoh sistem'}
              </p>
              <details className="footer-mobile-details">
                <summary className="footer-demos-summary">
                  {locale === 'en' ? 'Live Systems (7)' : 'Contoh sistem (7)'}
                </summary>
                <div className="footer-demos-list">
                  {EXAMPLE_SYSTEMS.map((demo) => (
                    <Link
                      key={demo.id}
                      href={locale === 'en' ? `/en/contoh/${demo.slug}` : `/contoh/${demo.slug}`}
                      className="footer-link"
                    >
                      {demo.label[locale]}
                    </Link>
                  ))}
                </div>
              </details>
              <div className="footer-demos-list footer-desktop-only">
                <p className="footer-col-title" style={{ margin: '0 0 16px' }}>
                  {locale === 'en' ? 'Live Systems' : 'Contoh sistem'}
                </p>
                {EXAMPLE_SYSTEMS.map((demo) => (
                  <Link
                    key={demo.id}
                    href={locale === 'en' ? `/en/contoh/${demo.slug}` : `/contoh/${demo.slug}`}
                    className="footer-link"
                  >
                    {demo.label[locale]}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom 11-12: Kontak */}
          <div className="footer-col-contact">
            <p className="footer-col-title">{locale === 'en' ? 'Contact' : 'Kontak'}</p>
            <div className="footer-links-col">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                WhatsApp
              </a>
              <a
                href="mailto:halo@aldyalfarisy.my.id"
                className="footer-link"
              >
                Email
              </a>
              <div className="footer-social" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link footer-social-link"
                  >
                    <span>{soc.name}</span>
                    <ArrowUpRight size={13} style={{ opacity: 0.7 }} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Baris Bawah: Hak Cipta, Toggle Bahasa, Kembali ke Atas */}
        <div className="footer-bottom">
          <p style={{ margin: 0 }}>© 2026 Aldy Alfarisy. Sokara.</p>
          <LanguageToggle />
          <button
            type="button"
            className="footer-back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span>{locale === 'en' ? 'Back to top' : 'Kembali ke atas'}</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </Container>

      <style>{`
        @media (max-width: 1023px) {
          .footer-desktop-only {
            display: none !important;
          }
        }
        @media (min-width: 1024px) {
          .footer-mobile-details {
            display: none !important;
          }
        }
      `}</style>
    </Section>
  );
}
