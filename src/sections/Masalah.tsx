import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import {
  Store,
  Utensils,
  Sparkles,
  Truck,
  GraduationCap,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react';
import { Section, Container, SectionHeader, Chip } from '../ui';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { useSegment, type SegmentId } from '../context/SegmentContext';
import Hitung from './Hitung';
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
  const momentsContainerRef = useRef<HTMLDivElement>(null);

  const t = content[locale].masalah;
  const segContent = content[locale].segments;

  const currentSegment: SegmentId = segment || storedSegment;
  const SegmentIcon = SEGMENT_ICONS[currentSegment] || Store;

  const activeSegmentData = segContent.items.find((item) => item.id === currentSegment) || segContent.items[0];
  const momentsData = t.moments[currentSegment] || t.moments.toko;

  // IntersectionObserver for active moment on desktop (B5)
  useEffect(() => {
    const container = momentsContainerRef.current;
    if (!container) return;

    const cards = container.querySelectorAll<HTMLElement>('[data-moment]');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.moment);
            if (!isNaN(idx)) {
              setActiveMoment(idx);
            }
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );

    cards.forEach((card) => io.observe(card));
    return () => io.disconnect();
  }, [currentSegment]);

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
  };

  const times = t.times || ['08.00', '13.00', '21.00'];

  return (
    <Section id="masalah" tone="putih" className={styles.sectionWrapper}>
      <Container>
        <SectionHeader title={t.title} lead={t.lead} />

        {/* Chip row for 6 business segments */}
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

        <div className={styles.grid}>
          {/* Sticky left panel on desktop */}
          <div className={styles.stickyPanel}>
            <div className={styles.panelHeader}>
              <div className={styles.segmentIconWrap}>
                <SegmentIcon size={22} />
              </div>
              <span className={styles.segmentLabel}>{activeSegmentData.label}</span>
            </div>

            <div className={styles.bigTime}>
              {times[activeMoment] || times[0]}
            </div>

            <div className={styles.timeline}>
              <div className={styles.timelineLine} />
              {times.map((time, idx) => (
                <button
                  type="button"
                  key={time}
                  aria-label={`${locale === 'en' ? 'Time' : 'Pukul'} ${time}, ${activeSegmentData.situations[idx] || ''}`}
                  className={`${styles.timelinePoint} ${
                    idx === activeMoment ? styles.timelinePointActive : ''
                  }`}
                  onClick={() => {
                    const card = momentsContainerRef.current?.querySelector(`[data-moment="${idx}"]`);
                    card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                >
                  <span className={styles.timelineDot} />
                  <span>{time}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right column: 3 moments */}
          <div ref={momentsContainerRef} className={styles.momentsList}>
            {momentsData.map((moment, idx) => {
              const situation = activeSegmentData.situations[idx] || '';
              const isActive = idx === activeMoment;

              return (
                <article
                  key={`${currentSegment}-${idx}`}
                  data-moment={idx}
                  className={`${styles.momentCard} ${
                    isActive ? styles.momentCardActive : ''
                  }`}
                >
                  <h3 className={styles.cardSituation}>{situation}</h3>

                  <div className={styles.solutionBox}>
                    <p className={styles.solutionLead}>{t.withSystem}</p>
                    <p className={styles.solutionText}>{moment.fix}</p>
                  </div>

                  <div className={styles.actionRow}>
                    <button
                      type="button"
                      className={styles.linkExample}
                      onClick={() => handleSeeExample(moment.target)}
                    >
                      <span>{t.seeExample}</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <Hitung />
      </Container>
    </Section>
  );
}
