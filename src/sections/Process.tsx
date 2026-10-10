import { Check } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { Section, Container, SectionHeader } from '../ui';
import styles from './Process.module.css';

// Lencana peran Anda, Saya, AI untuk 4 langkah
const STEP_ROLES = [
  { roleKey: 'anda', labelId: 'Peran Anda', labelEn: 'Your role', classKey: styles.roleAnda },
  { roleKey: 'saya', labelId: 'Peran Saya', labelEn: 'Aldy', classKey: styles.roleSaya },
  { roleKey: 'ai', labelId: 'Bantuan AI', labelEn: 'AI assisted', classKey: styles.roleAI },
  { roleKey: 'saya', labelId: 'Peran Saya', labelEn: 'Aldy', classKey: styles.roleSaya },
];

export default function Process() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const t = content[locale].process;

  return (
    <Section tone="putih" id="process" data-snap="true" aria-labelledby="process-title" className={styles.sectionWrapper}>
      <Container>
        <div className={styles.headerWrap}>
          <SectionHeader title={t.title} lead={t.subtitle} />
        </div>

        {/* 4 Langkah dalam satu baris (Desktop) */}
        <div className={styles.stepsRow}>
          {t.steps.map((step, idx) => {
            const roleInfo = STEP_ROLES[idx] || STEP_ROLES[0];
            return (
              <div key={step.num} className={styles.stepItem}>
                <div className={styles.stepTopRow}>
                  <span className={styles.stepNum}>{step.num}</span>
                  <span className={`${styles.roleBadge} ${roleInfo.classKey}`}>
                    {isEn ? roleInfo.labelEn : roleInfo.labelId}
                  </span>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Yang Anda terima (6 butir ringkas dalam 2 kolom) */}
        <div className={styles.deliverablesBox}>
          <h3 className={styles.deliverablesTitle}>{t.deliverablesTitle}</h3>
          <div className={styles.deliverablesGrid}>
            {t.deliverables.map((item, idx) => (
              <div key={idx} className={styles.deliverableItem}>
                <Check className={styles.checkIcon} size={15} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
