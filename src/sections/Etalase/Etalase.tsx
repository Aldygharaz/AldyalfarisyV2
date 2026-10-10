import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import {
  ChevronDown,
  Code,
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
import { useSegment, type SegmentId } from '../../context/SegmentContext';
import { useViewMode } from '../../context/ViewModeContext';
import { Section, Container } from '../../ui';
import { track } from '../../lib/analytics';
import { getDemoById } from '../../lib/demos';
import { Link } from '../../lib/router';
import BrowserFrame from './BrowserFrame';
import type { ProjectData } from '../../components/StoryDrawer';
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

const TECH_DECISION_KEYS: Record<string, keyof typeof content['id']['work']['techDecision']> = {
  'sokara-pos-evo': 'pos',
  'kavana-lifestyle': 'kavana',
  'sokara-accounting': 'accounting',
  'sokara-hrms': 'hrms',
  'sokara-crm': 'crm',
  'sokara-sanctuary': 'sanctuary',
  'sokara-lms': 'lms',
};

export default function Etalase() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const { segment, setSegment, targetProjectId, setTargetProjectId } = useSegment();
  const { viewMode, setViewMode } = useViewMode();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const autoPlayTimerRef = useRef<number | null>(null);

  const t = content[locale].work;
  const segContent = content[locale].segments;

  // 7 Master Proyek
  const allProjects: ProjectData[] = useMemo(() => {
    const p = t.projects;
    const posDemo = getDemoById('sokara-pos-evo')!;
    const kavanaDemo = getDemoById('kavana-lifestyle')!;
    const accountingDemo = getDemoById('sokara-accounting')!;
    const hrmsDemo = getDemoById('sokara-hrms')!;
    const crmDemo = getDemoById('sokara-crm')!;
    const sanctuaryDemo = getDemoById('sokara-sanctuary')!;
    const lmsDemo = getDemoById('sokara-lms')!;

    return [
      {
        id: posDemo.id,
        title: 'Sokara POS EVO',
        domain: posDemo.origin.replace(/^https?:\/\//, ''),
        summary: p.pos.summary,
        role: p.pos.role,
        stack: ['React 19', 'Zustand', 'IndexedDB', 'TailwindCSS'],
        metrics: p.pos.metrics,
        link: posDemo.url,
        video: posDemo.video.webm,
        mp4: posDemo.video.mp4,
        poster: posDemo.video.poster,
        situation: p.pos.situation,
        made: p.pos.made,
        aftermath: p.pos.aftermath,
        suitable: p.pos.suitable,
        note: p.pos.liveNote,
        techDetails: p.pos.techDetails,
      },
      {
        id: kavanaDemo.id,
        title: 'KAVANA',
        domain: kavanaDemo.origin.replace(/^https?:\/\//, ''),
        summary: p.kavana.summary,
        role: p.kavana.role,
        stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'Prisma ORM'],
        metrics: p.kavana.metrics,
        link: kavanaDemo.url,
        video: kavanaDemo.video.webm,
        mp4: kavanaDemo.video.mp4,
        poster: kavanaDemo.video.poster,
        situation: p.kavana.situation,
        made: p.kavana.made,
        aftermath: p.kavana.aftermath,
        suitable: p.kavana.suitable,
        note: p.kavana.liveNote,
        techDetails: p.kavana.techDetails,
      },
      {
        id: accountingDemo.id,
        title: 'Sokara Accounting',
        domain: accountingDemo.origin.replace(/^https?:\/\//, ''),
        summary: p.accounting.summary,
        role: p.accounting.role,
        stack: ['React 19', 'Zustand 5', 'Decimal.js', 'SHA-256'],
        metrics: p.accounting.metrics,
        link: accountingDemo.url,
        video: accountingDemo.video.webm,
        mp4: accountingDemo.video.mp4,
        poster: accountingDemo.video.poster,
        situation: p.accounting.situation,
        made: p.accounting.made,
        aftermath: p.accounting.aftermath,
        suitable: p.accounting.suitable,
        note: p.accounting.liveNote,
        techDetails: p.accounting.techDetails,
      },
      {
        id: hrmsDemo.id,
        title: 'Sokara HRMS',
        domain: hrmsDemo.origin.replace(/^https?:\/\//, ''),
        summary: p.hrms.summary,
        role: p.hrms.role,
        stack: ['React 19', 'TypeScript', 'Zustand', 'Tailwind CSS'],
        metrics: p.hrms.metrics,
        link: hrmsDemo.url,
        video: hrmsDemo.video.webm,
        mp4: hrmsDemo.video.mp4,
        poster: hrmsDemo.video.poster,
        situation: p.hrms.situation,
        made: p.hrms.made,
        aftermath: p.hrms.aftermath,
        suitable: p.hrms.suitable,
        note: p.hrms.liveNote,
        techDetails: p.hrms.techDetails,
      },
      {
        id: crmDemo.id,
        title: 'Sokara CRM',
        domain: crmDemo.origin.replace(/^https?:\/\//, ''),
        summary: p.crm.summary,
        role: p.crm.role,
        stack: ['React 19', 'Tailwind CSS', 'Lucide React'],
        metrics: p.crm.metrics,
        link: crmDemo.url,
        video: crmDemo.video.webm,
        mp4: crmDemo.video.mp4,
        poster: crmDemo.video.poster,
        situation: p.crm.situation,
        made: p.crm.made,
        aftermath: p.crm.aftermath,
        suitable: p.crm.suitable,
        note: p.crm.liveNote,
        techDetails: p.crm.techDetails,
      },
      {
        id: sanctuaryDemo.id,
        title: 'Sokara Sanctuary',
        domain: sanctuaryDemo.origin.replace(/^https?:\/\//, ''),
        summary: p.sanctuary.summary,
        role: p.sanctuary.role,
        stack: ['React 19', 'Zustand', 'IndexedDB', 'Tailwind CSS'],
        metrics: p.sanctuary.metrics,
        link: sanctuaryDemo.url,
        video: sanctuaryDemo.video.webm,
        mp4: sanctuaryDemo.video.mp4,
        poster: sanctuaryDemo.video.poster,
        situation: p.sanctuary.situation,
        made: p.sanctuary.made,
        aftermath: p.sanctuary.aftermath,
        suitable: p.sanctuary.suitable,
        note: p.sanctuary.liveNote,
        techDetails: p.sanctuary.techDetails,
      },
      {
        id: lmsDemo.id,
        title: 'Sokara LMS',
        domain: lmsDemo.origin.replace(/^https?:\/\//, ''),
        summary: p.lms.summary,
        role: p.lms.role,
        stack: ['React 19', 'PWA Offline', 'TypeScript', 'Tailwind CSS'],
        metrics: p.lms.metrics,
        link: lmsDemo.url,
        video: lmsDemo.video.webm,
        mp4: lmsDemo.video.mp4,
        poster: lmsDemo.video.poster,
        situation: p.lms.situation,
        made: p.lms.made,
        aftermath: p.lms.aftermath,
        suitable: p.lms.suitable,
        note: p.lms.liveNote,
        techDetails: p.lms.techDetails,
      },
    ];
  }, [t.projects]);

  // Observer Section Visibility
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

  // Proyek yang cocok dengan segmen aktif
  const activeSegmentItem = useMemo(
    () => segContent.items.find((item) => item.id === segment) ?? null,
    [segContent.items, segment]
  );

  const matchedProjectIds = useMemo(
    () => (activeSegmentItem ? (activeSegmentItem.projects as readonly string[]) : []),
    [activeSegmentItem]
  );

  // Target Proyek dari Section Masalah
  useEffect(() => {
    if (targetProjectId) {
      const idx = allProjects.findIndex((p) => p.id === targetProjectId);
      const timer = setTimeout(() => {
        if (idx !== -1) {
          setActiveIndex(idx);
          setUserInteracted(true);
        }
        setTargetProjectId(null);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [targetProjectId, allProjects, setTargetProjectId]);

  // Autoplay setiap 7 detik jika belum diinteraksi dan kursor tidak di atas section
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || userInteracted || isHovered || !isSectionVisible) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      return;
    }

    autoPlayTimerRef.current = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % allProjects.length);
    }, 7000);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [userInteracted, isHovered, isSectionVisible, allProjects.length]);

  const selectProject = useCallback((idx: number) => {
    setActiveIndex(idx);
    setUserInteracted(true);
    const proj = allProjects[idx];
    if (proj) {
      track('slide_change', { project: proj.id, method: 'tab' });
    }
    if (mobileTrackRef.current) {
      const card = mobileTrackRef.current.children[idx] as HTMLElement | undefined;
      card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [allProjects]);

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
  const activeTechKey = TECH_DECISION_KEYS[activeProject.id] || 'pos';
  const activeTechDecision = t.techDecision[activeTechKey] || '';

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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Container>
        {/* Header Baris: Judul di Kiri, Filter Usaha & Toggle Teknis di Kanan */}
        <div className={styles.headerRow}>
          <div className={styles.titleCol}>
            <h2>{t.title}</h2>
            <p>{isEn ? 'Seven real, working systems. Choose one, inspect it, or test it live.' : 'Tujuh sistem yang benar-benar jalan. Pilih satu, lihat, lalu coba sendiri.'}</p>
          </div>

          <div className={styles.controlsCol}>
            {/* Dropdown Filter Usaha */}
            <div className={styles.selectFilterWrap}>
              <select
                aria-label={isEn ? 'Filter by business type' : 'Saring berdasarkan jenis usaha'}
                className={styles.selectFilter}
                value={segment || ''}
                onChange={(e) => {
                  const val = e.target.value as SegmentId | '';
                  setSegment(val ? val : null);
                  setUserInteracted(true);
                }}
              >
                <option value="">{isEn ? 'For business: All' : 'Untuk usaha: Semua usaha'}</option>
                {segContent.items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className={styles.selectChevron} />
            </div>

            {/* Toggle Mode Teknis </> */}
            <button
              type="button"
              className={`${styles.btnTechToggle} ${viewMode === 'teknis' ? styles.btnTechToggleActive : ''}`}
              onClick={() => {
                const next = viewMode === 'teknis' ? 'pemilik' : 'teknis';
                setViewMode(next);
                setUserInteracted(true);
              }}
              aria-pressed={viewMode === 'teknis'}
              aria-label={isEn ? 'Technical view toggle' : 'Tampilan teknis'}
              title={isEn ? 'Technical view' : 'Tampilan teknis'}
            >
              <Code size={18} />
            </button>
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
              const isMatched = matchedProjectIds.length === 0 || matchedProjectIds.includes(p.id);
              const IconComp = PROJECT_ICONS[p.id] || Store;

              return (
                <button
                  type="button"
                  key={p.id}
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  className={`${styles.systemRow} ${isActive ? styles.systemRowActive : ''} ${!isMatched ? styles.systemRowDimmed : ''}`}
                  onClick={() => selectProject(idx)}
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
              />
            </div>

            {/* Info Bar di Bawah Bingkai */}
            <div className={styles.projectInfoBar}>
              <div className={styles.infoDetails}>
                <h3 className={styles.infoTitle}>{activeProject.summary}</h3>
                <div className={styles.metricsRow}>
                  {viewMode === 'teknis' ? (
                    <div className={styles.metricItem}>
                      <b>Stack:</b> {activeProject.stack.join(', ')} - {activeTechDecision}
                    </div>
                  ) : (
                    activeProject.metrics.map((m, mIdx) => (
                      <div key={mIdx} className={styles.metricItem}>
                        <Check size={13} style={{ color: '#38BDF8' }} />
                        <span>{m}</span>
                      </div>
                    ))
                  )}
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
                  <span>{isEn ? 'Open live demo' : 'Buka demonya'}</span>
                  <ExternalLink size={14} />
                </a>

                <Link href={getCaseStudyPath(activeProject.id)} className={`${styles.btnCaseStudy} btn-read-case-study`}>
                  <span>{isEn ? 'Read case study' : 'Baca studi kasusnya'}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile View: Carousel Geser Ringkas */}
        <div className={styles.mobileContainer}>
          <div ref={mobileTrackRef} className={styles.mobileTrack}>
            {allProjects.map((p) => {
              const IconComp = PROJECT_ICONS[p.id] || Store;
              return (
                <div key={p.id} className={styles.mobileCard}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#38BDF8', display: 'flex' }}>
                      <IconComp size={16} />
                    </span>
                    <h3 className={styles.mobileCardTitle}>{p.title}</h3>
                  </div>
                  <p style={{ fontSize: '13.5px', color: '#D7E1F5', margin: '0 0 6px', lineHeight: 1.4 }}>
                    {p.summary}
                  </p>
                  <div className={styles.mobileCardMetrics}>
                    {viewMode === 'teknis' ? (
                      <div style={{ fontSize: '12px', color: '#AFC0DF', lineHeight: 1.4 }}>
                        <b style={{ color: '#38BDF8' }}>Stack:</b> {p.stack.join(', ')}
                      </div>
                    ) : (
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {p.metrics.map((m, mIdx) => (
                          <li key={mIdx} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#AFC0DF' }}>
                            <Check size={12} style={{ color: '#38BDF8', flexShrink: 0 }} />
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', paddingTop: '10px' }}>
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.btnPrimaryDemo}
                      style={{ flex: 1, justifyContent: 'center' }}
                    >
                      <span>{isEn ? 'Demo' : 'Buka demo'}</span>
                      <ExternalLink size={13} />
                    </a>
                    <Link
                      href={getCaseStudyPath(p.id)}
                      className={styles.btnCaseStudy}
                      style={{ justifyContent: 'center' }}
                    >
                      <span>{isEn ? 'Case study' : 'Studi kasus'}</span>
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

          <div style={{ textAlign: 'center', fontSize: '12px', color: '#8CA3CF', marginTop: '2px' }}>
            <span>
              {activeIndex + 1} {isEn ? 'of' : 'dari'} {allProjects.length}
            </span>
          </div>
        </div>
      </Container>
    </Section>
  );
}
