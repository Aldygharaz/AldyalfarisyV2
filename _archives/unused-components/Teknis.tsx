import { Check, CheckCircle2, Linkedin, ExternalLink } from 'lucide-react';
import { Section, Container, Disclosure } from '../ui';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { useViewMode } from '../context/ViewModeContext';
import styles from './Teknis.module.css';

const STACK_CATEGORIES = [
  {
    name: { id: 'Tampilan & Interaksi', en: 'Frontend & UI' },
    chips: ['React 19', 'Next.js 16', 'Tailwind CSS', 'WebGL', 'Framer Motion', 'dnd-kit'],
  },
  {
    name: { id: 'Data & Komunikasi', en: 'Data & APIs' },
    chips: ['Prisma ORM', 'Drizzle ORM', 'tRPC v11', 'SQLite', 'SWR', 'Zustand 5'],
  },
  {
    name: { id: 'Offline-First & Integritas', en: 'Offline-First & Integrity' },
    chips: ['IndexedDB', 'PWA / Workbox', 'Decimal.js', 'SHA-256 Blockchain Ledger'],
  },
  {
    name: { id: 'Pengujian & Standar Kualitas', en: 'Automated QA & Standards' },
    chips: ['Puppeteer Visual Audit', 'TypeScript Strict', 'Axe A11y 0-Violation', 'ESLint'],
  },
];

export default function Teknis() {
  const { locale } = useLocale();
  const { viewMode } = useViewMode();
  const t = content[locale].teknis;

  const isDefaultOpen = viewMode === 'teknis';

  return (
    <Section id="teknis" tone="kertas" className={styles.wrapper}>
      <Container>
        <div className={styles.disclosureBox}>
          <Disclosure
            key={viewMode}
            id="teknis-disclosure"
            defaultOpen={isDefaultOpen}
            summary={
              <div className={styles.summaryContent}>
                <span className={styles.summaryTitle}>{t.title}</span>
                <span className={styles.summarySubtitle}>{t.subtitle}</span>
              </div>
            }
          >
            <div className={styles.contentBody}>
              {/* 1. Cara Saya Membangun */}
              <div className={styles.sectionBlock}>
                <h4 className={styles.blockTitle}>{t.howTitle}</h4>
                <ul className={styles.howList}>
                  {t.how.map((point, idx) => (
                    <li key={idx} className={styles.howItem}>
                      <Check className={styles.howIcon} size={18} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 2. Teknologi di 7 Contoh Sistem */}
              <div className={styles.sectionBlock}>
                <h4 className={styles.blockTitle}>{t.stackTitle}</h4>
                <div className={styles.stackGroups}>
                  {STACK_CATEGORIES.map((cat, idx) => (
                    <div key={idx} className={styles.stackGroup}>
                      <div className={styles.stackGroupName}>
                        {cat.name[locale]}
                      </div>
                      <div className={styles.chipsRow}>
                        {cat.chips.map((chip) => (
                          <span key={chip} className={styles.techChip}>
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Web Ini Sendiri */}
              <div className={styles.sectionBlock}>
                <h4 className={styles.blockTitle}>{t.siteTitle}</h4>
                <div className={styles.factsList}>
                  {t.site.map((fact, idx) => (
                    <div key={idx} className={styles.factPill}>
                      <CheckCircle2 size={16} />
                      <span>{fact}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Tautan */}
              <div className={styles.linksRow}>
                <a
                  href="https://www.linkedin.com/in/aldy-alfarisy-722137151/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                >
                  <Linkedin size={18} />
                  <span>{t.links.linkedin}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </Disclosure>
        </div>
      </Container>
    </Section>
  );
}
