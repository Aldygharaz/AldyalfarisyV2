import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Store,
  ShoppingBag,
  Calculator,
  Users,
  Layers,
  HeartHandshake,
  GraduationCap,
  Check,
} from 'lucide-react';
import { useLocale } from '../../context/LocaleContext';
import { content } from '../../locales/content';
import { useSegment } from '../../context/SegmentContext';
import { Section, Container } from '../../ui';
import { track } from '../../lib/analytics';
import { DEMOS, type ProjectData } from '../../lib/demos';
import { Link } from '../../lib/router';
import BrowserFrame from './BrowserFrame';
import styles from './Etalase.module.css';

const PROJECT_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  'sokara-pos-evo': Store,
  'kavana-lifestyle': ShoppingBag,
  'sokara-accounting': Calculator,
  'sokara-hrms': Users,
  'sokara-crm': Layers,
  'sokara-sanctuary': HeartHandshake,
  'sokara-lms': GraduationCap,
};

export default function Etalase() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const { targetProjectId, setTargetProjectId } = useSegment();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isSectionVisible, setIsSectionVisible] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const t = content[locale].work;

  // 7 Master Proyek dengan nama dan target tampilan baku
  const allProjects: ProjectData[] = useMemo(() => {
    const p = t.projects;
    const projectKeyMap: Record<string, keyof typeof p> = {
      'sokara-pos-evo': 'pos',
      'kavana-lifestyle': 'kavana',
      'sokara-accounting': 'accounting',
      'sokara-hrms': 'hrms',
      'sokara-crm': 'crm',
      'sokara-sanctuary': 'sanctuary',
      'sokara-lms': 'lms',
    };

    return DEMOS.map((d) => {
      const k = projectKeyMap[d.id] || 'pos';
      const projContent = p[k];
      return {
        id: d.id,
        title: d.name[locale],
        domain: d.origin.replace(/^https?:\/\//, ''),
        summary: projContent.summary,
        role: d.forWho[locale],
        stack: d.stack,
        metrics: projContent.metrics,
        link: d.url,
        video: d.video.webm,
        mp4: d.video.mp4,
        poster: d.video.poster,
        gambarPanjang: d.gambar.panjang,
        situation: projContent.situation,
        made: projContent.made,
        aftermath: projContent.aftermath,
        suitable: d.forWho[locale],
        note: projContent.liveNote,
        techDetails: projContent.techDetails || '',
      };
    });
  }, [t.projects, locale]);

  // Observer Section Visibility untuk autoplay video di dalam frame
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionVisible(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const [blinkId, setBlinkId] = useState<string | null>(null);
  const hoverTimer = useRef<number | null>(null);

  // Target Proyek dari Section Masalah (klik "Lihat contohnya")
  useEffect(() => {
    if (targetProjectId) {
      const idx = allProjects.findIndex((p) => p.id === targetProjectId);
      const targetId = targetProjectId;
      let blinkTimer: ReturnType<typeof setTimeout> | undefined;
      const timer = setTimeout(() => {
        if (idx !== -1) {
          setActiveIndex(idx);
          setBlinkId(targetId);
          blinkTimer = setTimeout(() => setBlinkId(null), 700);
        }
        setTargetProjectId(null);
      }, 0);
      return () => {
        clearTimeout(timer);
        if (blinkTimer) clearTimeout(blinkTimer);
      };
    }
  }, [targetProjectId, allProjects, setTargetProjectId]);

  useEffect(() => {
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    };
  }, []);

  const pratinjau = (idx: number) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      setActiveIndex(idx);
    }, 180);
  };

  const lepasPratinjau = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  };

  // P3: Di HP, hanya pasang <img> untuk kartu aktif dan satu kartu sesudahnya
  const [loadedIndices, setLoadedIndices] = useState<number[]>([0, 1]);

  const markVisible = useCallback(
    (centerIdx: number) => {
      setLoadedIndices((prev) => {
        const needed = [centerIdx - 1, centerIdx, centerIdx + 1].filter(
          (i) => i >= 0 && i < allProjects.length && !prev.includes(i)
        );
        return needed.length ? [...prev, ...needed] : prev;
      });
    },
    [allProjects.length]
  );

  const handleMobileScroll = useCallback(() => {
    const track = mobileTrackRef.current;
    if (!track || !track.children.length) return;
    const card = track.children[0] as HTMLElement | undefined;
    const cardWidth = card ? card.offsetWidth + 12 : 320;
    const centerIdx = Math.round(track.scrollLeft / cardWidth);
    if (centerIdx >= 0 && centerIdx < allProjects.length) {
      if (centerIdx !== activeIndex) {
        setActiveIndex(centerIdx);
      }
      markVisible(centerIdx);
    }
  }, [activeIndex, allProjects.length, markVisible]);

  const selectProject = useCallback(
    (idx: number) => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
      setActiveIndex(idx);
      markVisible(idx);
      const proj = allProjects[idx];
      if (proj) {
        track('slide_change', { project: proj.id, method: 'tab' });
      }
      if (mobileTrackRef.current) {
        const card = mobileTrackRef.current.children[idx] as HTMLElement | undefined;
        card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    },
    [allProjects, markVisible]
  );

  // Keyboard navigation untuk tablist vertikal
  const handleTablistKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectProject((activeIndex + 1) % allProjects.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectProject((activeIndex - 1 + allProjects.length) % allProjects.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectProject(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectProject(allProjects.length - 1);
    }
  };

  const activeProject = allProjects[activeIndex] || allProjects[0];

  const getCaseStudyPath = (id: string) => {
    const slugMap: Record<string, string> = {
      'sokara-pos-evo': 'kasir',
      'kavana-lifestyle': 'toko-online',
      'sokara-accounting': 'pembukuan',
      'sokara-hrms': 'absensi-gaji',
      'sokara-crm': 'pelanggan',
      'sokara-sanctuary': 'booking-spa',
      'sokara-lms': 'kelas-online',
    };
    const slug = slugMap[id] || 'kasir';
    return isEn ? `/en/contoh/${slug}` : `/contoh/${slug}`;
  };

  return (
    <Section
      tone="malam"
      ref={sectionRef}
      id="work"
      data-snap="true"
      data-nav-theme="dark"
      className={styles.etalaseSection}
      aria-label={t.title}
    >
      <Container>
        {/* Header Baris: Judul di Kiri */}
        <div className={styles.headerRow}>
          <div className={styles.titleCol}>
            <h2>{t.title}</h2>
            <p>
              {isEn
                ? 'These are real systems you can open and try yourself. Filled with sample data, so click freely.'
                : 'Ini sistem asli yang bisa Anda buka dan coba sendiri. Isinya data contoh, jadi aman diklik.'}
            </p>
          </div>
        </div>

        {/* Desktop Layout: 4 Kolom Vertikal List vs 8 Kolom Panggung */}
        <div className={styles.stageGrid}>
          {/* Kolom Kiri: 7 Baris Sistem */}
          <div
            className={styles.systemList}
            role="tablist"
            aria-orientation="vertical"
            aria-label={isEn ? 'Systems list' : 'Daftar sistem'}
            onKeyDown={handleTablistKeyDown}
          >
            {allProjects.map((p, idx) => {
              const isActive = idx === activeIndex;
              const IconComp = PROJECT_ICONS[p.id] || Store;

              return (
                <button
                  type="button"
                  key={p.id}
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  className={`${styles.systemRow} ${isActive ? styles.systemRowActive : ''} ${blinkId === p.id ? styles.systemRowBlink : ''}`}
                  onClick={() => selectProject(idx)}
                  onMouseEnter={() => pratinjau(idx)}
                  onMouseLeave={lepasPratinjau}
                >
                  <div className={styles.systemRowIcon}>
                    <IconComp size={16} />
                  </div>
                  <div className={styles.systemRowInfo}>
                    <span className={styles.systemRowName}>{p.title}</span>
                    <span className={styles.systemRowRole}>{p.role}</span>
                  </div>
                  {isActive && <ArrowRight size={14} style={{ color: '#38BDF8', marginLeft: 'auto' }} />}
                </button>
              );
            })}
          </div>

          {/* Kolom Kanan: Panggung Pameran */}
          <div className={styles.stageCanvas}>
            <div className={styles.frameWrap}>
              <BrowserFrame
                id={activeProject.id}
                domain={activeProject.domain}
                poster={activeProject.poster}
                videoWebm={activeProject.video}
                videoMp4={activeProject.mp4}
                isActive={true}
                isSectionVisible={isSectionVisible}
                liveBadge={t.liveBadge}
                title={activeProject.title}
                gambarPanjang={activeProject.gambarPanjang}
              />
            </div>

            {/* Info Bar di Bawah Bingkai */}
            <div key={activeProject.id} className={styles.projectInfoBar}>
              <div className={styles.infoDetails}>
                <h3 className={styles.infoTitle}>{activeProject.summary}</h3>
                <div className={styles.metricsRow}>
                  {activeProject.metrics.map((m, mIdx) => (
                    <div key={mIdx} className={styles.metricItem}>
                      <Check size={14} style={{ color: '#38BDF8', flexShrink: 0 }} />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.actionButtonGroup}>
                <a
                  href={activeProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.btnPrimaryDemo} btn-try-live`}
                  onClick={() => track('demo_open', { project: activeProject.id })}
                >
                  <span>{isEn ? 'Try demo' : 'Coba demonya'}</span>
                  <ExternalLink size={14} />
                </a>

                <Link href={getCaseStudyPath(activeProject.id)} className={`${styles.btnCaseStudy} btn-read-case-study`}>
                  <span>{isEn ? 'See the story' : 'Lihat ceritanya'}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile View: Carousel Geser Ringkas */}
        <div className={styles.mobileContainer}>
          <div ref={mobileTrackRef} className={styles.mobileTrack} onScroll={handleMobileScroll}>
            {allProjects.map((p, idx) => {
              const IconComp = PROJECT_ICONS[p.id] || Store;
              const slugMap: Record<string, string> = {
                'sokara-pos-evo': 'kasir',
                'kavana-lifestyle': 'toko-online',
                'sokara-accounting': 'pembukuan',
                'sokara-hrms': 'absensi-gaji',
                'sokara-crm': 'pelanggan',
                'sokara-sanctuary': 'booking-spa',
                'sokara-lms': 'kelas-online',
              };
              const slug = slugMap[p.id] || 'kasir';
              const shouldRenderImg = loadedIndices.includes(idx);

              return (
                <div key={p.id} className={styles.mobileCard}>
                  <div className={styles.mobileCardImgWrap}>
                    {shouldRenderImg ? (
                      <img
                        src={`/images/kasus/${slug}/hp.webp`}
                        alt={p.title}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        className={styles.mobileCardImg}
                        width="780"
                        height="1688"
                      />
                    ) : null}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#38BDF8', display: 'flex' }}>
                      <IconComp size={16} />
                    </span>
                    <h3 className={styles.mobileCardTitle}>{p.title}</h3>
                  </div>
                  <p className={styles.mobileCardSummary}>
                    {p.summary}
                  </p>
                  <div className={styles.mobileCardMetrics}>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {p.metrics.map((m, mIdx) => (
                        <li key={mIdx} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px', color: '#AFC0DF' }}>
                          <Check size={13} style={{ color: '#38BDF8', flexShrink: 0 }} />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: 'auto', paddingTop: '10px' }}>
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.btnPrimaryDemo}
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      <span>{isEn ? 'Try demo' : 'Coba demonya'}</span>
                      <ExternalLink size={13} />
                    </a>
                    <Link
                      href={getCaseStudyPath(p.id)}
                      className={styles.btnCaseStudy}
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      <span>{isEn ? 'See the story' : 'Lihat ceritanya'}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.mobileDotsRow} role="tablist" aria-label={isEn ? 'Slide list' : 'Daftar slide'}>
            {allProjects.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Slide ${idx + 1}`}
                className={`${styles.mobileDot} ${idx === activeIndex ? styles.mobileDotActive : ''}`}
                onClick={() => selectProject(idx)}
              />
            ))}
          </div>

          <div style={{ textAlign: 'center', fontSize: '13px', color: '#8CA3CF', marginTop: '4px' }}>
            <span>
              {activeIndex + 1} {isEn ? 'of' : 'dari'} {allProjects.length} · {activeProject.title}
            </span>
          </div>
        </div>
      </Container>
    </Section>
  );
}
