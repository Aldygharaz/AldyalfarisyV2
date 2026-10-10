import { ArrowUp, ArrowUpRight, MessageCircle } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { Section, Container, TombolWA } from '../ui';
import LanguageToggle from '../components/LanguageToggle';
import { Link, pergiKeBagian } from '../lib/router';
import { DEMOS } from '../lib/demos';
import { EMAIL } from '../lib/kontak';
import { useTataLetak } from '../hooks/useTataLetak';
import styles from './Footer.module.css';

const SOCIAL_LINKS = [
  { name: 'GitHub', url: 'https://github.com/aldyalfarisy' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/aldyalfarisy/' },
  { name: 'YouTube', url: 'https://www.youtube.com/channel/UCiIKlj45e1euRR1Y-wxMz1w' },
];

export default function Footer() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const footer = content[locale].footer;
  const tataLetak = useTataLetak();
  const isDesktop = tataLetak === 'desktop';

  const menuItems = [
    { id: 'work', label: isEn ? 'Live demos' : 'Contoh sistem' },
    { id: 'keahlian', label: isEn ? 'Capabilities' : 'Keahlian' },
    { id: 'process', label: isEn ? 'How it works' : 'Cara kerja' },
    { id: 'about', label: isEn ? 'About me' : 'Tentang saya' },
    { id: 'paket', label: isEn ? 'Packages' : 'Paket' },
    { id: 'faq', label: isEn ? 'FAQ' : 'Tanya jawab' },
  ];

  return (
    <Section tone="malam" as="footer" id="footer" data-snap="true" className={styles.footerSection}>
      <Container>
        <div className={styles.footerGrid}>
          {/* Kolom 1: Merek Aldy Alfarisy */}
          <div className={styles.colBrand}>
            <div className={styles.brandHeader}>
              <span className={styles.brandMark}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" fill="#0F172A" />
                </svg>
              </span>
              <div>
                <p className={styles.brandTitle}>Aldy Alfarisy</p>
              </div>
            </div>

            <p className={styles.brandDesc}>
              {isEn
                ? 'Builder of resilient apps & websites for businesses. Bandung, Indonesia.'
                : 'Pembuat aplikasi dan website untuk usaha yang siap pakai di lapangan. Bandung.'}
            </p>

            <TombolWA sumber="footer" className={styles.btnWa}>
              <MessageCircle size={14} />
              <span>{isEn ? 'Ask on WhatsApp' : 'Tanya di WhatsApp'}</span>
            </TombolWA>
          </div>

          {/* Kolom 2: Menu Navigasi */}
          <div>
            <h3 className={styles.colTitle}>{footer.navLabel || (isEn ? 'Menu' : 'Menu')}</h3>
            <div className={styles.linksList}>
              {menuItems.map((item) => (
                <a
                  key={item.id}
                  href={isEn ? `/en#${item.id}` : `/#${item.id}`}
                  className={styles.linkItem}
                  onClick={(e) => {
                    e.preventDefault();
                    pergiKeBagian(item.id, locale);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Kolom 3: Contoh Sistem */}
          <div>
            <details className={styles.demosDetails} open={isDesktop}>
              <summary className={styles.demosSummary}>{isEn ? 'Sample Systems' : 'Contoh Sistem'}</summary>
              <h3 className={`${styles.colTitle} footer-desktop-title`}>{isEn ? 'Sample Systems' : 'Contoh Sistem'}</h3>
              <div className={styles.linksList} style={{ marginTop: '8px' }}>
                {DEMOS.slice(0, 5).map((d) => (
                  <Link
                    key={d.id}
                    href={isEn ? `/en/contoh/${d.slug}` : `/contoh/${d.slug}`}
                    className={styles.linkItem}
                  >
                    <span>{d.name[locale]}</span>
                    <ArrowUpRight size={11} style={{ opacity: 0.6 }} />
                  </Link>
                ))}
              </div>
            </details>
          </div>

          {/* Kolom 4: Kontak & Sosial */}
          <div>
            <h3 className={styles.colTitle}>{isEn ? 'Contact' : 'Kontak'}</h3>
            <div className={styles.linksList}>
              <a href={`mailto:${EMAIL}`} className={styles.linkItem}>
                {EMAIL}
              </a>
              <div className="footer-social" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkItem}
                  >
                    <span>{s.name}</span>
                    <ArrowUpRight size={11} style={{ opacity: 0.6 }} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Baris Bawah Tipis */}
        <div className={styles.footerBottom}>
          <span>{footer.copyright}</span>
          <div className={styles.footerBottomLinks}>
            <LanguageToggle />
            <button
              type="button"
              className={styles.btnBackToTop}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <span>{isEn ? 'Back to top' : 'Kembali ke atas'}</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
