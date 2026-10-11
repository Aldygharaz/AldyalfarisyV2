import { useState, useSyncExternalStore } from 'react';
import {
  Store,
  Utensils,
  Sparkles,
  Truck,
  GraduationCap,
  ShoppingBag,
  ArrowRight,
  Clock,
  Calculator,
} from 'lucide-react';
import { Section, Container, SectionHeader, Chip } from '../ui';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { useSegment, type SegmentId } from '../context/SegmentContext';
import styles from './Masalah.module.css';

const SEGMENT_ICONS: Record<SegmentId, React.ComponentType<{ size?: number }>> = {
  toko: Store,
  fnb: Utensils,
  klinik: Sparkles,
  distributor: Truck,
  sekolah: GraduationCap,
  online: ShoppingBag,
};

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

  const [activeMoment, setActiveMoment] = useState(0);

  const t = content[locale].masalah;
  const segContent = content[locale].segments;

  const currentSegment: SegmentId = segment || storedSegment;
  const SegmentIcon = SEGMENT_ICONS[currentSegment] || Store;

  const activeSegmentData = segContent.items.find((item) => item.id === currentSegment) || segContent.items[0];
  const momentsData = t.moments[currentSegment] || t.moments.toko;
  const times = t.times || ['08.00', '13.00', '21.00'];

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
        window.location.hash = '#work';
      }
    }
  };

  const handleNextMoment = () => {
    setActiveMoment((prev) => (prev + 1) % times.length);
  };

  const activeSituation = activeSegmentData.situations[activeMoment] || '';
  const currentMomentData = momentsData[activeMoment] || momentsData[0];

  return (
    <Section id="masalah" tone="putih" className={styles.sectionWrapper} data-snap="true">
      <Container>
        <div className={styles.headerWrap}>
          <SectionHeader
            title={isEn ? 'Common headaches in daily business' : 'Kejadian yang sering bikin repot'}
            lead={
              isEn
                ? 'Pick your business type, then see what usually happens from opening to closing.'
                : 'Pilih jenis usaha Anda, lalu lihat apa yang biasanya terjadi dari pagi sampai tutup.'
            }
          />
        </div>

        <div className={styles.grid}>
          {/* Kolom Kiri: 6 Chip Segmen & Papan Jam */}
          <div className={styles.leftCol}>
            {/* 6 Chip dibungkus rapi 2 baris di desktop */}
            <div className={styles.chipRow} role="tablist" aria-label={t.lead}>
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
                      setActiveMoment(0);
                    }}
                    role="tab"
                    aria-selected={isSelected}
                  >
                    {item.label}
                  </Chip>
                );
              })}
            </div>

            {/* Papan Jam & 3 Tombol Jam (Jam hanya tampil sekali di kiri besar, G7) */}
            <div className={styles.timeCard}>
              <div className={styles.panelHeader}>
                <div className={styles.segmentIconWrap}>
                  <SegmentIcon size={20} />
                </div>
                <span className={styles.segmentLabel}>{activeSegmentData.label}</span>
              </div>

              <div className={styles.bigTimeRow}>
                <Clock size={24} style={{ color: 'var(--biru)' }} />
                <span className={styles.bigTime}>{times[activeMoment]}</span>
              </div>

              <div className={styles.timeline} role="tablist" aria-label={isEn ? 'Daily hours' : 'Pilihan jam'}>
                {times.map((time, idx) => (
                  <button
                    type="button"
                    key={time}
                    aria-label={`${isEn ? 'Time' : 'Pukul'} ${time}`}
                    className={`${styles.timelinePoint} ${idx === activeMoment ? styles.timelinePointActive : ''}`}
                    onClick={() => setActiveMoment(idx)}
                    role="tab"
                    aria-selected={idx === activeMoment}
                  >
                    <span className={styles.timelineDot} />
                    <span className={styles.timelineTime}>{time}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: 1 Kartu Momen Aktif */}
          <div className={styles.rightCol}>
            <article className={styles.momentCard} aria-live="polite">
              <p className={styles.situationLead}>
                {isEn ? 'Common situation' : 'Yang sering terjadi'}
              </p>

              <h3 className={styles.cardSituation}>{activeSituation}</h3>

              <div className={styles.solutionBox}>
                <p className={styles.solutionLead}>
                  {isEn ? 'With the right system' : 'Kalau pakai sistem yang pas'}
                </p>
                <p className={styles.solutionText}>{currentMomentData.fix}</p>
              </div>

              <div className={styles.cardFooter}>
                <a
                  href="#work"
                  className={styles.linkExample}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSeeExample(currentMomentData.target);
                  }}
                >
                  <span>{isEn ? 'See sample system' : 'Lihat contohnya'}</span>
                  <ArrowRight size={15} />
                </a>

                <button
                  type="button"
                  className={styles.btnNextMoment}
                  onClick={handleNextMoment}
                >
                  <span>{isEn ? 'Next event' : 'Kejadian berikutnya'}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </article>

            {/* Tautan ke kalkulator di bagian pesan */}
            <div className={styles.bottomLinkRow}>
              <a
                href="#pesan"
                className={styles.linkHitung}
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById('pesan');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Calculator size={14} />
                <span>
                  {isEn ? 'Calculate time lost in your business' : 'Hitung waktu yang hilang di usaha Anda'}
                </span>
              </a>
            </div>

            <p className={styles.disclaimerNote}>
              {isEn ? 'Typical situations, not client testimonials.' : 'Contoh situasi umum, bukan cerita klien.'}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
