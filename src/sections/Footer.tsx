import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { scrollToSection } from '../lib/whatsapp';

/**
 * Konfigurasi media sosial.
 * Masukkan URL ke dalam slot ini untuk mengaktifkan ikon secara otomatis.
 */
const SOCIAL_LINKS: Record<string, string> = {
  youtube: 'https://www.youtube.com/channel/UCiIKlj45e1euRR1Y-wxMz1w',
  linkedin: 'https://www.linkedin.com/in/aldyalfarisy/',
  instagram: '', // isi nanti: https://instagram.com/...
  tiktok: '',    // isi nanti: https://tiktok.com/@...
  waChannel: '', // isi nanti: https://whatsapp.com/channel/...
};

const SVG_ICONS: Record<string, { viewBox: string; path: string }> = {
  youtube: {
    viewBox: '0 0 24 24',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  linkedin: {
    viewBox: '0 0 24 24',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  instagram: {
    viewBox: '0 0 24 24',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
  tiktok: {
    viewBox: '0 0 24 24',
    path: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 2.84 3.47 2.64 1.07-.07 2.06-.69 2.59-1.6.38-.64.55-1.39.55-2.13.04-4.83.02-9.67.03-14.5.01-.13 0-.25 0-.37z',
  },
  waChannel: {
    viewBox: '0 0 24 24',
    path: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z',
  },
};

export default function Footer() {
  const { locale } = useLocale();
  const footer = content[locale].footer;

  const activeSocials = Object.entries(SOCIAL_LINKS)
    .filter(([, url]) => Boolean(url))
    .map(([key, url]) => ({
      name: key,
      url,
      ...SVG_ICONS[key],
    }));

  return (
    <footer className="footer-wrap" data-nav-theme="dark">
      <style>{`
        .footer-wrap {
          background: var(--malam);
          border-top: 1px solid var(--malam-garis);
          padding-top: 72px;
          padding-bottom: 40px;
          color: #AFC0DF;
        }

        .footer-grid {
          display: grid;
          gap: 40px;
        }

        @media (min-width: 900px) {
          .footer-grid {
            grid-template-columns: 1.5fr 1fr 1fr;
            gap: 56px;
          }
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: #ffffff;
          margin-bottom: 14px;
        }

        .footer-mark {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: #ffffff;
          display: grid;
          place-items: center;
        }

        .footer-brand-title {
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 600;
          line-height: 1.1;
          color: #ffffff;
          margin: 0;
        }

        .footer-brand-sub {
          font-size: 12px;
          color: #AFC0DF;
          margin: 0;
        }

        .footer-desc {
          font-size: 14px;
          line-height: 1.55;
          color: #AFC0DF;
          max-width: 34ch;
          margin: 0;
        }

        .footer-col-title {
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          margin: 0 0 16px;
          letter-spacing: 0.02em;
        }

        .footer-nav-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          gap: 10px;
        }

        .footer-nav-link {
          font-size: 14px;
          color: #AFC0DF;
          text-decoration: none;
          transition: color 0.18s ease;
          min-height: 28px;
          display: inline-flex;
          align-items: center;
        }

        .footer-nav-link:hover {
          color: #ffffff;
        }

        .footer-social-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .footer-social-btn {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: 1px solid var(--malam-garis);
          background: var(--malam-2);
          color: #AFC0DF;
          display: grid;
          place-items: center;
          transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
        }

        .footer-social-btn:hover {
          background: #ffffff;
          color: var(--tinta);
          border-color: #ffffff;
        }

        @media (max-width: 1024px) {
          .footer-nav-link {
            min-height: 44px;
          }
          .footer-social-btn {
            width: 44px;
            height: 44px;
          }
        }

        .footer-social-soon {
          font-size: 12px;
          color: #7184A8;
          margin: 0;
        }

        .footer-bottom {
          margin-top: 56px;
          padding-top: 24px;
          border-top: 1px solid var(--malam-garis);
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 13px;
          color: #7184A8;
          flex-wrap: wrap;
          gap: 12px;
        }
      `}</style>

      <div className="wrap">
        <div className="footer-grid">
          {/* Kolom 1: Brand & Keterangan */}
          <div>
            <a
              href="#main"
              className="footer-brand"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="footer-mark" aria-hidden="true">
                <svg width="18" height="18" viewBox="40 40 100 100">
                  <path
                    d="M116 60C116 60 71 60 71 77C71 90 100 80 100 91C100 110 63 110 63 110"
                    stroke="#0B1736"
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
            <p className="footer-desc">{footer.identity}</p>
          </div>

          {/* Kolom 2: Tautan Bagian */}
          <div>
            <h4 className="footer-col-title">{footer.navLabel}</h4>
            <ul className="footer-nav-list">
              {footer.links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="footer-nav-link"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Sosial & Kontak */}
          <div>
            <h4 className="footer-col-title">{locale === 'en' ? 'Social Media' : 'Media Sosial'}</h4>
            <div className="footer-social-row">
              {activeSocials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label={soc.name}
                >
                  <svg width="18" height="18" viewBox={soc.viewBox} fill="currentColor" aria-hidden="true">
                    <path d={soc.path} />
                  </svg>
                </a>
              ))}
            </div>
            <p className="footer-social-soon">{footer.socialSoon}</p>
          </div>
        </div>

        {/* Baris Bawah: Hak Cipta */}
        <div className="footer-bottom">
          <p style={{ margin: 0 }}>{footer.copyright}</p>
          <p style={{ margin: 0 }}>Bandung, Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
