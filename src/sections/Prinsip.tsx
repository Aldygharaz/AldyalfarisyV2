import { WifiOff, Calculator, ShieldAlert, ArrowUpRight } from 'lucide-react';
import { Section, Container, SectionHeader } from '../ui';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { useSegment } from '../context/SegmentContext';
import styles from './Prinsip.module.css';

const PRINSIP_ICONS = [WifiOff, Calculator, ShieldAlert];

const TARGET_LABELS: Record<string, string> = {
  'sokara-pos-evo': 'POS EVO',
  'sokara-hrms': 'HRMS',
  'sokara-lms': 'LMS',
  'sokara-accounting': 'Accounting',
  'kavana-lifestyle': 'KAVANA',
  'sokara-sanctuary': 'Sanctuary',
  'sokara-crm': 'CRM',
};

export default function Prinsip() {
  const { locale } = useLocale();
  const { setTargetProjectId } = useSegment();
  const t = content[locale].prinsip;

  const handleTargetClick = (targetId: string) => {
    setTargetProjectId(targetId);
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Section id="prinsip" tone="malam" className={styles.sectionWrapper}>
      <Container>
        <SectionHeader title={t.title} tone="dark" />

        <div className={styles.grid}>
          {t.items.map((item, idx) => {
            const Icon = PRINSIP_ICONS[idx] || ShieldAlert;
            return (
              <article key={item.title} className={styles.card}>
                <div className={styles.iconWrap}>
                  <Icon size={24} />
                </div>

                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.desc}</p>

                <div className={styles.targetsBox}>
                  <span className={styles.seeInLabel}>{t.seeIn}</span>
                  <div className={styles.chipsList}>
                    {item.targets.map((tgt) => (
                      <button
                        key={tgt}
                        type="button"
                        className={styles.chipBtn}
                        onClick={() => handleTargetClick(tgt)}
                        title={`Buka demo ${TARGET_LABELS[tgt] || tgt}`}
                      >
                        <span>{TARGET_LABELS[tgt] || tgt}</span>
                        <ArrowUpRight size={12} />
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
