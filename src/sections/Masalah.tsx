import { useState, useSyncExternalStore } from 'react';
import { ArrowRight } from 'lucide-react';
import { Section, Container, SectionHeader, Chip } from '../ui';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { useSegment, type SegmentId } from '../context/SegmentContext';
import { getDemoById } from '../lib/demos';
import styles from './Masalah.module.css';

export default function Masalah() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const { segment, setSegment, setTargetProjectId } = useSegment();
  const storedSegment = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        const stored = sessionStorage.getItem('sokara_masalah_segment');
        if (stored && ['toko', 'fnb', 'klinik', 'distributor', 'sekolah', 'online'].includes(stored)) {
          return stored as SegmentId;
        }
      } catch {
        /* ignore */
      }
      return 'toko' as SegmentId;
    },
    () => 'toko' as SegmentId
  );

  const t = content[locale].masalah;
  const segContent = content[locale].segments;

  const currentSegment: SegmentId = segment || storedSegment;
  const activeSegmentData = segContent.items.find((item) => item.id === currentSegment) || segContent.items[0];
  const momentsData = t.moments[currentSegment] || t.moments.toko;
  // Putaran 20: animasi baris hanya setelah pengunjung mengganti jenis usaha, bukan saat halaman dibuka
  const [segmenAwal] = useState(currentSegment);
  const sudahGanti = currentSegment !== segmenAwal;

  // putaran 19: tautan menyebut nama contohnya, bukan "Lihat contohnya" tiga kali
  const namaContoh = (target: string) => {
    if (target === 'contoh-website') return isEn ? 'Business website' : 'Website usaha';
    return getDemoById(target)?.name[locale] || '';
  };

  const handleSeeExample = (target: string) => {
    if (target === 'contoh-website') {
      window.open('/contoh-website/kedai-kopi/', '_blank', 'noopener,noreferrer');
      return;
    }
    setTargetProjectId(target);
    const workEl = document.getElementById('work');
    if (workEl) {
      workEl.scrollIntoView({ behavior: 'smooth' });
    }
    if (typeof window !== 'undefined') {
      try {
        window.history.pushState(null, '', '#work');
      } catch {
        /* riwayat browser tidak bisa diubah: guliran tetap jalan */
      }
    }
  };

  return (
    <Section id="masalah" tone="putih" className={styles.sectionWrapper} data-snap="true">
      <Container>
        <div className={styles.headerWrap}>
          <SectionHeader title={t.title} lead={t.lead} />
        </div>

        {/* Putaran 19: satu papan. Pilih usaha di atas, tiga kejadian langsung terlihat berdampingan dengan perubahannya. */}
        <div className={styles.chipRow} role="tablist" aria-label={isEn ? 'Type of business' : 'Jenis usaha'}>
          {segContent.items.map((item) => {
            const isSelected = item.id === currentSegment;
            return (
              <Chip
                key={item.id}
                selected={isSelected}
                onClick={() => {
                  setSegment(item.id as SegmentId);
                  try {
                    sessionStorage.setItem('sokara_masalah_segment', item.id);
                  } catch {
                    /* ignore */
                  }
                }}
                role="tab"
                aria-selected={isSelected}
                aria-controls="masalah-papan"
              >
                {item.label}
              </Chip>
            );
          })}
        </div>

        <div id="masalah-papan" className={styles.papan} role="tabpanel" aria-live="polite" aria-label={activeSegmentData.label}>
          <div className={styles.papanKepala} aria-hidden="true">
            <span>{isEn ? 'What often happens' : 'Yang sering terjadi'}</span>
            <span>{t.withSystem}</span>
          </div>
          <ul className={styles.daftar} data-ganti={sudahGanti ? '1' : undefined}>
            {activeSegmentData.situations.map((situasi, idx) => {
              const m = momentsData[idx] || momentsData[0];
              return (
                <li key={`${currentSegment}-${idx}`} className={styles.baris} style={{ '--i': idx } as React.CSSProperties}>
                  <p className={styles.kejadian}>{situasi}</p>
                  <div className={styles.solusi}>
                    <span className={styles.labelHp}>{t.withSystem}</span>
                    <p className={styles.solusiTeks}>
                      {m.fix}{' '}
                      <a
                      href="#work"
                      className={styles.linkContoh}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSeeExample(m.target);
                      }}
                    >
                        <span>{isEn ? 'See example' : 'Lihat contoh'}: {namaContoh(m.target)}</span>
                        <ArrowRight size={14} />
                      </a>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <p className={styles.disclaimerNote}>
          {isEn ? 'Typical situations, not client testimonials.' : 'Contoh situasi umum, bukan cerita klien.'}
        </p>
      </Container>
    </Section>
  );
}
