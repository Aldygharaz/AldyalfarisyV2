import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { Section, Container } from '../ui';
import styles from './About.module.css';

export default function About() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const t = content[locale].about;

  return (
    <Section tone="kertas" id="about" data-snap="true" aria-labelledby="about-title" className={styles.sectionWrapper}>
      <Container>
        <div className={styles.aboutGrid}>
          {/* Kolom Kiri: Foto Aldy (5 Kolom) */}
          <div className={styles.photoPanel}>
            <img
              src="/portrait.webp"
              alt={isEn ? 'Aldy Alfarisy, software engineer' : 'Aldy Alfarisy, pembuat aplikasi'}
              className={styles.photoImg}
              width="360"
              height="450"
              loading="lazy"
            />
          </div>

          {/* Kolom Kanan: Cerita & Garis Waktu (7 Kolom) */}
          <div className={styles.storyCol} data-layout="split">
            <h2 id="about-title" className={styles.aboutTitle}>{t.title}</h2>

            <p className={styles.aboutStory}>
              {isEn
                ? 'I build apps and websites designed around how businesses truly operate. After hands-on experience running F&B operations, I focus on software that handles spotty networks, prevents double bookings, and balances accounts cleanly.'
                : 'Saya merancang dan membuat aplikasi serta website yang mengikuti cara kerja usaha Anda. Berangkat dari pengalaman mengelola operasional usaha kuliner, saya terbiasa membangun sistem yang tetap jalan saat internet putus, teliti menghitung uang, dan mencegah salah catat.'}
            </p>

            <div className={styles.signatureBox}>
              <span className={styles.signatureName}>Aldy Alfarisy</span>
              <span className={styles.signatureRole}>
                {isEn ? 'Software developer based in Bandung, Indonesia' : 'Pembuat aplikasi dan website untuk usaha, Bandung'}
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