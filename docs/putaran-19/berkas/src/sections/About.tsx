import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { Section, Container } from '../ui';
import styles from './About.module.css';

export default function About() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const t = content[locale].about;

  return (
    <Section tone="putih" id="about" data-snap="true" aria-labelledby="about-title" className={styles.sectionWrapper}>
      <Container>
        <div className={styles.aboutGrid}>
          {/* Kolom Kiri: Foto Aldy (5 Kolom) */}
          <div className={styles.photoPanel} data-muncul="">
            <img
              src="/portrait-about.webp"
              alt={isEn ? 'Aldy Alfarisy, maker of apps and websites for businesses' : 'Aldy Alfarisy, pembuat aplikasi'}
              className={styles.photoImg}
              width="480"
              height="620"
              loading="lazy"
            />
          </div>

          {/* Kolom Kanan: Cerita & Garis Waktu (7 Kolom) */}
          <div
            className={styles.storyCol}
            data-layout="split"
            data-muncul=""
            style={{ '--urut': 1 } as React.CSSProperties}
          >
            <h2 id="about-title" className={styles.aboutTitle}>{t.title}</h2>

            <div>
              <p className={styles.aboutStory}>{t.p1} {t.p2}</p>
              <p className={styles.aboutStory}>{t.p3}</p>
            </div>

            <div className={styles.signatureBox}>
              <span className={styles.signatureName}>Aldy Alfarisy</span>
              <span className={styles.signatureRole}>
                {isEn ? 'Maker of apps and websites for businesses, Bandung' : 'Pembuat aplikasi dan website untuk usaha, Bandung'}
              </span>
            </div>

            {/* Garis Waktu 4 Tahun Horizontal */}
            <div className={styles.timelineRow}>
              {t.timeline.map((item) => (
                <div key={item.year} className={styles.timelineItem}>
                  <span className={styles.timelineYear}>{item.year}</span>
                  <span className={styles.timelineDesc}>{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}