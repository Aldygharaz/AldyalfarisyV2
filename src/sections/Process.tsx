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

        {/* Putaran 19: empat langkah sebagai satu alur bersambung (garis dan nomor), bukan empat kartu terpisah.
            Tiap langkah punya keterangan singkat soal biaya atau waktu. */}
        <ol className={styles.alur}>
          {t.steps.map((step, idx) => (
            <li
              key={step.num}
              className={styles.langkah}
              data-muncul=""
              style={{ '--urut': idx } as React.CSSProperties}
            >
              <span className={styles.nomor} aria-hidden="true">{idx + 1}</span>
              <div className={styles.isi}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
                <span className={styles.catatan}>{step.note}</span>
              </div>
            </li>
          ))}
        </ol>

        {/* Yang Anda terima: satu baris rapi, membungkus sendiri */}
        <div className={styles.deliverablesBox}>
          <h3 className={styles.deliverablesTitle}>{t.deliverablesTitle}</h3>
          <ul className={styles.deliverablesGrid}>
            {t.deliverables.map((item, idx) => (
              <li key={idx} className={styles.deliverableItem}>
                <Check className={styles.checkIcon} size={16} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
