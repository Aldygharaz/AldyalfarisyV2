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
          <div className={styles.photoPanel} data-muncul="">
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
          <div
            className={styles.storyCol}
            data-layout="split"
            data-muncul=""
            style={{ '--urut': 1 } as React.CSSProperties}
          >
            <h2 id="about-title" className={styles.aboutTitle}>{t.title}</h2>

            <p className={styles.aboutStory}>
              {isEn
                ? 'In 2019 I opened my own F&B business. I know the feeling of reconciling daily cash at night and missing the difference, or the headache of juggling employee shift schedules. After that, I studied economics and worked processing data for several businesses. The pattern was always the same: people were hardworking, but their tools made things difficult. Now I build the tools.'
                : 'Tahun 2019 saya buka usaha F&B sendiri. Saya tahu rasanya menghitung kas tiap malam dan selisihnya nggak ketemu, atau pusing mengatur jadwal karyawan. Setelah itu saya kuliah ekonomi dan bekerja mengolah data untuk beberapa usaha. Polanya selalu sama: orangnya sudah rajin, alatnya yang bikin repot. Sekarang saya yang bikin alatnya.'}
            </p>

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