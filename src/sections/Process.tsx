import { Check } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { Section, Container, SectionHeader } from '../ui';
import styles from './Process.module.css';

export default function Process() {
  const { locale } = useLocale();
  const t = content[locale].process;

  return (
    <Section tone="kertas" id="process" data-snap="true" aria-labelledby="process-title" className={styles.sectionWrapper}>
      <Container>
        <div className={styles.headerWrap}>
          <SectionHeader title={t.title} lead={t.subtitle} />
        </div>

        {/* 4 Langkah dalam satu baris (Desktop) tanpa lencana */}
        <div className={styles.stepsRow}>
          {t.steps.map((step, idx) => (
            <div
              key={step.num}
              className={styles.stepItem}
              data-muncul=""
              style={{ '--urut': idx } as React.CSSProperties}
            >
              <div className={styles.stepTopRow}>
                <span className={styles.stepNum}>{step.num}</span>
              </div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Yang Anda terima (5 butir dua kolom) */}
        <div className={styles.deliverablesBox}>
          <h3 className={styles.deliverablesTitle}>{t.deliverablesTitle}</h3>
          <div className={styles.deliverablesGrid}>
            {t.deliverables.map((item, idx) => (
              <div key={idx} className={styles.deliverableItem}>
                <Check className={styles.checkIcon} size={16} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
