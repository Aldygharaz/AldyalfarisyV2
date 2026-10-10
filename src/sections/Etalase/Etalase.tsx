import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useLocale } from '../../context/LocaleContext';
import { content } from '../../locales/content';
import { useSegment, type SegmentId } from '../../context/SegmentContext';
import { useViewMode } from '../../context/ViewModeContext';
import { SegmentedControl, Dialog, DemoEmbed } from '../../ui';
import { track } from '../../lib/analytics';
import { buildWaUrl } from '../../lib/whatsapp';
import { checkDemos } from '../../lib/demoStatus';
import BrowserFrame from './BrowserFrame';
import UsahaPicker from './UsahaPicker';
import StoryDrawer, { type ProjectData } from '../../components/StoryDrawer';

const DEMOS_WITH_TOUR = new Set<string>(['sokara-pos-evo', 'sokara-sanctuary', 'sokara-accounting']);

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
  const { segment, setSegment, targetProjectId, setTargetProjectId } = useSegment();
  const { viewMode, setViewMode } = useViewMode();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [storyProject, setStoryProject] = useState<ProjectData | null>(null);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [mobileDemoOpen, setMobileDemoOpen] = useState(false);
  const [demoStatusMap, setDemoStatusMap] = useState<Record<string, boolean>>({});

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const t = content[locale].work;
  const segContent = content[locale].segments;
  const embedText = content[locale].embed;

  // 7 master projects
  const allProjects: ProjectData[] = useMemo(() => {
    const p = t.projects;
    return [
      {
        id: 'sokara-pos-evo',
        title: 'Sokara POS EVO',
        domain: 'pos.aldyalfarisy.my.id',
        summary: p.pos.summary,
        role: p.pos.role,
        stack: ['React 19', 'Zustand', 'IndexedDB', 'TailwindCSS'],
        metrics: p.pos.metrics,
        link: 'https://pos.aldyalfarisy.my.id/',
        video: '/videos/Sokara-pos-preview.webm',
        mp4: '/videos/Sokara-pos-preview.mp4',
        poster: '/videos/Sokara-pos-preview-poster.webp',
        situation: p.pos.situation,
        made: p.pos.made,
        aftermath: p.pos.aftermath,
        suitable: p.pos.suitable,
        note: p.pos.liveNote,
        techDetails: p.pos.techDetails,
      },
      {
        id: 'kavana-lifestyle',
        title: 'KAVANA',
        domain: 'kavana.aldyalfarisy.my.id',
        summary: p.kavana.summary,
        role: p.kavana.role,
        stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'Prisma ORM', 'SQLite', 'Recharts'],
        metrics: p.kavana.metrics,
        link: 'https://kavana.aldyalfarisy.my.id/',
        video: '/videos/Sokara-Kavana.webm',
        mp4: '/videos/Sokara-Kavana.mp4',
        poster: '/videos/Sokara-Kavana-poster.webp',
        situation: p.kavana.situation,
        made: p.kavana.made,
        aftermath: p.kavana.aftermath,
        suitable: p.kavana.suitable,
        note: p.kavana.liveNote,
        techDetails: p.kavana.techDetails,
      },
      {
        id: 'sokara-accounting',
        title: 'Sokara Accounting',
        domain: 'sokaraaccountingdemo.netlify.app',
        summary: p.accounting.summary,
        role: p.accounting.role,
        stack: ['React 19', 'Zustand 5', 'Decimal.js', 'SHA-256', 'Web Crypto API'],
        metrics: p.accounting.metrics,
        link: 'https://sokaraaccountingdemo.netlify.app/',
        video: '/videos/Sokara-accounting.webm',
        mp4: '/videos/Sokara-accounting.mp4',
        poster: '/videos/Sokara-accounting-poster.webp',
        situation: p.accounting.situation,
        made: p.accounting.made,
        aftermath: p.accounting.aftermath,
        suitable: p.accounting.suitable,
        note: p.accounting.liveNote,
        techDetails: p.accounting.techDetails,
      },
      {
        id: 'sokara-hrms',
        title: 'Sokara HRMS',
        domain: 'hrms.aldyalfarisy.my.id',
        summary: p.hrms.summary,
        role: p.hrms.role,
        stack: ['React 19', 'Zustand', 'IndexedDB', 'TailwindCSS'],
        metrics: p.hrms.metrics,
        link: 'https://hrms.aldyalfarisy.my.id/',
        video: '/videos/Sokara-HRMS.webm',
        mp4: '/videos/Sokara-HRMS.mp4',
        poster: '/videos/Sokara-HRMS-poster.webp',
        situation: p.hrms.situation,
        made: p.hrms.made,
        aftermath: p.hrms.aftermath,
        suitable: p.hrms.suitable,
        note: p.hrms.liveNote,
        techDetails: p.hrms.techDetails,
      },
      {
        id: 'sokara-crm',
        title: 'Sokara CRM',
        domain: 'crm.aldyalfarisy.my.id',
        summary: p.crm.summary,
        role: p.crm.role,
        stack: ['Next.js', 'dnd-kit', 'framer-motion', 'SWR'],
        metrics: p.crm.metrics,
        link: 'https://crm.aldyalfarisy.my.id/',
        video: '/videos/Sokara-CRM.webm',
        mp4: '/videos/Sokara-CRM.mp4',
        poster: '/videos/Sokara-CRM-poster.webp',
        situation: p.crm.situation,
        made: p.crm.made,
        aftermath: p.crm.aftermath,
        suitable: p.crm.suitable,
        note: p.crm.liveNote,
        techDetails: p.crm.techDetails,
      },
      {
        id: 'sokara-sanctuary',
        title: 'Sokara Sanctuary',
        domain: 'spa.aldyalfarisy.my.id',
        summary: p.sanctuary.summary,
        role: p.sanctuary.role,
        stack: ['WebGL', 'Zustand', 'Framer Motion'],
        metrics: p.sanctuary.metrics,
        link: 'https://spa.aldyalfarisy.my.id/',
        video: '/videos/Sokara-SPA.webm',
        mp4: '/videos/Sokara-SPA.mp4',
        poster: '/videos/Sokara-SPA-poster.webp',
        situation: p.sanctuary.situation,
        made: p.sanctuary.made,
        aftermath: p.sanctuary.aftermath,
        suitable: p.sanctuary.suitable,
        note: p.sanctuary.liveNote,
        techDetails: p.sanctuary.techDetails,
      },
      {
        id: 'sokara-lms',
        title: 'Sokara LMS',
        domain: 'lms.aldyalfarisy.my.id',
        summary: p.lms.summary,
        role: p.lms.role,
        stack: ['Hono', 'tRPC v11', 'React 19', 'Drizzle ORM', 'SQLite', 'PWA'],
        metrics: p.lms.metrics,
        link: 'https://lms.aldyalfarisy.my.id/',
        video: '/videos/Sokara-LMS.webm',
        mp4: '/videos/Sokara-LMS.mp4',
        poster: '/videos/Sokara-LMS-poster.webp',
        situation: p.lms.situation,
        made: p.lms.made,
        aftermath: p.lms.aftermath,
        suitable: p.lms.suitable,
        note: p.lms.liveNote,
        techDetails: p.lms.techDetails,
      },
    ];
  }, [t.projects]);

  // Check online status of demos (B7)
  useEffect(() => {
    const urls = allProjects.map((p) => p.link);
    const timer = window.setTimeout(() => {
      checkDemos(urls).then((res) => {
        setDemoStatusMap(res);
      });
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [allProjects]);

  // Urutan proyek: jika segmen dipilih, proyek yang cocok dipindah ke depan
  const activeSegmentItem = useMemo(
    () => segContent.items.find((item) => item.id === segment) ?? null,
    [segContent.items, segment]
  );

  const matchedProjectIds = useMemo(
    () => (activeSegmentItem ? (activeSegmentItem.projects as readonly string[]) : []),
    [activeSegmentItem]
  );

  const sortedProjects = useMemo(() => {
    if (!activeSegmentItem || matchedProjectIds.length === 0) {
      return allProjects;
    }
    const matched = allProjects.filter((p) => matchedProjectIds.includes(p.id));
    const others = allProjects.filter((p) => !matchedProjectIds.includes(p.id));
    return [...matched, ...others];
  }, [allProjects, activeSegmentItem, matchedProjectIds]);

  // Observer visibilitas section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const changeSlide = useCallback(
    (newIndex: number, method: 'arrow' | 'swipe' | 'tab' | 'keyboard') => {
      const target = Math.max(0, Math.min(sortedProjects.length - 1, newIndex));
      setCurrentIndex(target);
      setIsInteractive(false);
      setMobileDemoOpen(false);
      const proj = sortedProjects[target];
      if (proj) {
        track('slide_change', { project: proj.id, method });
      }
    },
    [sortedProjects]
  );

  // Listener for targetProjectId from S3 Masalah
  useEffect(() => {
    if (targetProjectId) {
      const idx = sortedProjects.findIndex((p) => p.id === targetProjectId);
      const timer = setTimeout(() => {
        if (idx !== -1) {
          changeSlide(idx, 'tab');
        }
        setTargetProjectId(null);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [targetProjectId, sortedProjects, changeSlide, setTargetProjectId]);

  const handleSelectSegment = (segId: SegmentId | null) => {
    setSegment(segId);
    setCurrentIndex(0);
    setIsInteractive(false);
    track('segment_select', { segment: segId || 'all', location: 'etalase' });
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      changeSlide(currentIndex - 1, 'keyboard');
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      changeSlide(currentIndex + 1, 'keyboard');
    }
  };

  const activeProject = sortedProjects[currentIndex] || sortedProjects[0];
  const prevProject = currentIndex > 0 ? sortedProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < sortedProjects.length - 1 ? sortedProjects[currentIndex + 1] : null;

  const isMatched = matchedProjectIds.includes(activeProject.id);
  const activeIsOnline = demoStatusMap[activeProject.link] ?? true;

  const activeTechKey = TECH_DECISION_KEYS[activeProject.id] || 'pos';
  const activeTechDecision = t.techDecision[activeTechKey] || '';

  const counterText = t.counter
    .replace('{n}', String(currentIndex + 1))
    .replace('{total}', String(sortedProjects.length));

  const notListedWaUrl = buildWaUrl(locale, null);

  return (
    <section
      ref={sectionRef}
      id="work"
      data-nav-theme="dark"
      className="etalase-section"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={t.title}
    >
      <style>{`
        .etalase-section {
          background: var(--malam);
          color: #ffffff;
          padding: 88px 0 72px;
          overflow: hidden;
          position: relative;
          outline: none;
        }

        .etalase-section::before {
          content: "";
          position: absolute;
          inset: auto 0 0 0;
          height: 60%;
          background: radial-gradient(60% 70% at 50% 100%, rgba(29, 78, 216, 0.35), transparent 70%);
          pointer-events: none;
        }

        .etalase-header {
          display: flex;
          flex-direction: column;
          width: 100%;
        }

        .etalase-header h2 {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 44px;
          line-height: 1.1;
          letter-spacing: -0.015em;
          color: #ffffff;
          margin: 0;
          text-wrap: balance;
        }

        .etalase-header p {
          color: #AFC0DF;
          margin-top: 12px;
          max-width: 680px;
          font-size: 17px;
          line-height: 1.5;
        }

        .etalase-controls-row {
          margin-top: 28px;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
          flex-wrap: wrap;
        }

        .etalase-picker-wrap {
          flex: 1;
          min-width: 280px;
        }

        .etalase-view-mode-wrap {
          flex-shrink: 0;
        }

        .etalase-situation {
          margin-top: 24px;
          font-size: 15px;
          color: #D7E1F5;
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .etalase-situation i {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #F59E0B;
          flex-shrink: 0;
          display: inline-block;
        }

        /* Desktop Stage Layout */
        .etalase-stage-desktop {
          position: relative;
          width: 100%;
          max-width: 1140px;
          margin: 40px auto 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .stage-browser-row {
          position: relative;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .stage-center-frame {
          width: 880px;
          max-width: 100%;
          z-index: 3;
          transition: transform 0.3s ease;
        }

        .stage-peek-prev, .stage-peek-next {
          position: absolute;
          width: 760px;
          opacity: 0.38;
          transform: scale(0.84);
          z-index: 1;
          filter: saturate(0.6);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .stage-peek-prev {
          left: calc(50% - 440px - 720px);
        }

        .stage-peek-next {
          left: calc(50% + 440px - 40px);
        }

        .stage-peek-prev:hover, .stage-peek-next:hover {
          opacity: 0.6;
        }

        /* Details beneath the active frame */
        .stage-info-card {
          width: 880px;
          max-width: 100%;
          margin-top: 24px;
          display: grid;
          grid-template-columns: 1.2fr 1fr auto;
          gap: 32px;
          align-items: end;
          z-index: 4;
        }

        .stage-info-card h3 {
          font-family: var(--font-display);
          font-size: 30px;
          font-weight: 600;
          line-height: 1.1;
          color: #ffffff;
          margin: 0;
        }

        .stage-info-card .summary-text {
          color: #C6D3EC;
          margin-top: 8px;
          font-size: 15px;
          line-height: 1.5;
        }

        .stage-metrics-list {
          list-style: none;
          font-size: 14.5px;
          color: #D7E1F5;
          display: grid;
          gap: 8px;
          padding: 0;
          margin: 0;
        }

        .stage-metrics-list li {
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }

        .stage-tech-box {
          grid-column: span 2;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .tech-badge {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #60A5FA;
          background: rgba(37, 99, 235, 0.2);
          padding: 3px 8px;
          border-radius: 4px;
          align-self: flex-start;
        }

        .tech-decision-text {
          font-size: 15px;
          color: #E2E8F0;
          line-height: 1.5;
          margin: 0;
        }

        .tech-chips-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .tech-chip {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 12px;
          color: #C6D3EC;
          background: #14244D;
          border: 1px solid var(--malam-garis);
          padding: 3px 10px;
          border-radius: 6px;
        }

        .stage-actions-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-width: 170px;
        }

        .btn-try-live {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 8px;
          min-height: 44px;
          padding: 12px 16px;
          box-sizing: border-box;
          line-height: 20px;
          white-space: nowrap;
          background: #ffffff;
          color: var(--tinta);
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          border: none;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .btn-open-tab {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 8px;
          min-height: 44px;
          padding: 12px 16px;
          box-sizing: border-box;
          line-height: 20px;
          white-space: nowrap;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          font-weight: 500;
          font-size: 14px;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .btn-open-tab:hover {
          background: rgba(255, 255, 255, 0.18);
          color: #ffffff;
        }

        .btn-story-outline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 8px;
          min-height: 44px;
          padding: 12px 16px;
          box-sizing: border-box;
          line-height: 20px;
          white-space: nowrap;
          border: 1px solid var(--malam-garis);
          background: transparent;
          color: #ffffff;
          font-weight: 500;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-story-outline:hover {
          border-color: #ffffff;
          background: rgba(255, 255, 255, 0.05);
        }

        /* Navigation Bar */
        .etalase-nav-bar {
          width: 880px;
          max-width: 100%;
          margin: 32px auto 0;
          display: flex;
          align-items: center;
          gap: 18px;
          justify-content: space-between;
        }

        .etalase-nav-bars {
          display: flex;
          gap: 6px;
          flex: 1;
        }

        .nav-progress-tab {
          height: 4px;
          flex: 1;
          border-radius: 4px;
          background: var(--malam-garis);
          border: none;
          padding: 0;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .nav-progress-tab.on {
          background: #ffffff;
        }

        .nav-progress-tab:hover {
          background: #4A6399;
        }

        .etalase-counter {
          font-size: 14px;
          color: #AFC0DF;
          min-width: 64px;
          text-align: center;
          font-family: var(--font-body);
        }

        .etalase-arrow-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid var(--malam-garis);
          background: transparent;
          color: #ffffff;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .etalase-arrow-btn:hover:not(:disabled) {
          border-color: #ffffff;
          background: rgba(255, 255, 255, 0.1);
        }

        .etalase-arrow-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        /* Mobile Scroll-Snap Track (A11 & B4) */
        .etalase-mobile-track {
          display: none;
        }

        /* Fallback Note */
        .etalase-fallback-row {
          width: 880px;
          max-width: 100%;
          margin: 28px auto 0;
          padding-top: 20px;
          border-top: 1px solid var(--malam-garis);
          font-size: 14.5px;
          color: #AFC0DF;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .fallback-wa-link {
          color: #ffffff;
          font-weight: 600;
          border-bottom: 1px solid #ffffff;
          padding-bottom: 2px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1023px) {
          .etalase-stage-desktop {
            display: none;
          }
          .etalase-controls-row {
            flex-direction: column;
            align-items: stretch;
            gap: 20px;
          }
          .etalase-mobile-track {
            display: flex;
            gap: 14px;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scroll-padding-inline: 20px;
            padding: 32px 20px;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
          }
          .etalase-mobile-track::-webkit-scrollbar {
            display: none;
          }
          .etalase-mobile-card {
            flex: 0 0 86%;
            scroll-snap-align: start;
            min-width: 0;
            background: var(--malam-2);
            border: 1px solid var(--malam-garis);
            border-radius: 16px;
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 16px;
            box-sizing: border-box;
          }
          .etalase-section {
            padding: 56px 0 48px;
          }
          .etalase-header h2 {
            font-size: 32px;
          }
        }
      `}</style>

      {/* Anchor segments untuk backward compatibility */}
      <div id="segments" style={{ position: 'absolute', top: 0 }} />

      <div className="wrap">
        <div className="etalase-header">
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        <div className="etalase-controls-row">
          <div className="etalase-picker-wrap">
            <UsahaPicker
              selectedSegment={segment}
              onSelectSegment={handleSelectSegment}
              label={t.usahaLabel}
              allLabel={t.allBusinesses}
              segments={segContent.items}
            />
          </div>
          <div className="etalase-view-mode-wrap">
            <SegmentedControl
              tone="dark"
              label={t.viewAs}
              value={viewMode}
              onChange={(val) => setViewMode(val as 'pemilik' | 'teknis')}
              options={[
                { value: 'pemilik', label: t.viewOwner },
                { value: 'teknis', label: t.viewTech },
              ]}
            />
          </div>
        </div>

        {activeSegmentItem && activeSegmentItem.situations && activeSegmentItem.situations.length > 0 && (
          <p className="etalase-situation" aria-live="polite">
            <i />
            <span>
              {t.situationPrefix.replace('{usaha}', activeSegmentItem.label)}{' '}
              {activeSegmentItem.situations[0]}
            </span>
          </p>
        )}

        {/* DESKTOP STAGE */}
        <div ref={stageRef} className="etalase-stage-desktop">
          <div className="stage-browser-row">
            {/* Peeking Previous Slide */}
            {prevProject && (
              <div
                className="stage-peek-prev"
                onClick={() => changeSlide(currentIndex - 1, 'arrow')}
                aria-hidden="true"
              >
                <BrowserFrame
                  id={prevProject.id}
                  domain={prevProject.domain}
                  poster={prevProject.poster}
                  videoWebm={prevProject.video}
                  videoMp4={prevProject.mp4}
                  isActive={false}
                  isSectionVisible={false}
                  liveBadge={t.liveBadge}
                  title={prevProject.title}
                />
              </div>
            )}

            {/* Active Center Slide */}
            <div className="stage-center-frame">
              <BrowserFrame
                key={activeProject.id}
                id={activeProject.id}
                domain={activeProject.domain}
                poster={activeProject.poster}
                videoWebm={activeProject.video}
                videoMp4={activeProject.mp4}
                isActive={true}
                isSectionVisible={isSectionVisible}
                matchBadge={isMatched ? t.matchBadge : null}
                liveBadge={activeIsOnline ? t.liveBadge : 'Offline'}
                title={activeProject.title}
                isOnline={activeIsOnline}
                onBackToVideo={isInteractive ? () => setIsInteractive(false) : undefined}
                backToVideoLabel={t.btnBack}
              >
                {isInteractive ? (
                  <DemoEmbed
                    project={activeProject}
                    onClose={() => setIsInteractive(false)}
                  />
                ) : null}
              </BrowserFrame>
              {isInteractive && (
                <p style={{ textAlign: 'center', color: '#9FB2D9', fontSize: '13px', marginTop: '10px' }}>
                  {embedText.note}
                </p>
              )}
            </div>

            {/* Peeking Next Slide */}
            {nextProject && (
              <div
                className="stage-peek-next"
                onClick={() => changeSlide(currentIndex + 1, 'arrow')}
                aria-hidden="true"
              >
                <BrowserFrame
                  id={nextProject.id}
                  domain={nextProject.domain}
                  poster={nextProject.poster}
                  videoWebm={nextProject.video}
                  videoMp4={nextProject.mp4}
                  isActive={false}
                  isSectionVisible={false}
                  liveBadge={t.liveBadge}
                  title={nextProject.title}
                />
              </div>
            )}
          </div>

          {/* Info Card Under Browser */}
          <div className="stage-info-card" data-project-id={activeProject.id}>
            {viewMode === 'pemilik' ? (
              <>
                <div>
                  <h3>{activeProject.title}</h3>
                  <p className="summary-text">{activeProject.summary}</p>
                </div>

                <ul className="stage-metrics-list">
                  {activeProject.metrics.slice(0, 3).map((m, idx) => (
                    <li key={idx}>
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="stage-tech-box">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h3>{activeProject.title}</h3>
                  <span className="tech-badge">{t.techDecisionLabel}</span>
                </div>
                <p className="tech-decision-text">{activeTechDecision}</p>
                <div className="tech-chips-row">
                  {activeProject.stack.map((stk) => (
                    <span key={stk} className="tech-chip">{stk}</span>
                  ))}
                </div>
              </div>
            )}

            <div className="stage-actions-col">
              <button
                type="button"
                className="btn btn-try-live"
                onClick={() => {
                  setIsInteractive(true);
                  track('demo_open', { project: activeProject.id, location: 'etalase_desktop' });
                }}
              >
                <span>{DEMOS_WITH_TOUR.has(activeProject.id) ? t.btnTryTour : t.btnTry}</span>
              </button>

              <a
                className="btn btn-open-tab"
                href={activeProject.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('demo_open', { project: activeProject.id, location: 'tab_baru' })}
              >
                <span>{t.btnOpen}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                className="btn btn-story-outline"
                onClick={() => {
                  setStoryProject(activeProject);
                  track('story_open', { project: activeProject.id });
                }}
              >
                <span>{t.btnReadStory}</span>
              </button>
            </div>
          </div>

          {/* Semantic project list untuk SEO */}
          <div style={{ display: 'none' }} aria-hidden="true">
            {allProjects.map((p) => (
              <article key={p.id} data-project-id={p.id}>
                <h4>{p.title}</h4>
                <p>{p.summary}</p>
                <button type="button">{t.btnReadStory}</button>
              </article>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="etalase-nav-bar">
            <button
              className="etalase-arrow-btn"
              onClick={() => changeSlide(currentIndex - 1, 'arrow')}
              disabled={currentIndex === 0}
              aria-label={t.prev}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="etalase-nav-bars">
              {sortedProjects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`nav-progress-tab ${idx === currentIndex ? 'on' : ''}`}
                  onClick={() => changeSlide(idx, 'tab')}
                  aria-label={`${p.title} (${idx + 1}/${sortedProjects.length})`}
                />
              ))}
            </div>

            <span className="etalase-counter" aria-live="polite">
              {counterText}
            </span>

            <button
              className="etalase-arrow-btn"
              onClick={() => changeSlide(currentIndex + 1, 'arrow')}
              disabled={currentIndex === sortedProjects.length - 1}
              aria-label={t.next}
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Fallback Row */}
          <div className="etalase-fallback-row">
            <span>{t.notListed}</span>
            <a
              href={notListedWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fallback-wa-link"
              onClick={() => track('wa_click', { location: 'etalase_footer' })}
            >
              <span>{t.askWhatsapp}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* MOBILE TRACK (SCROLL-SNAP WITH PEEK - B4 & A11) */}
        <div ref={mobileTrackRef} className="etalase-mobile-track" role="region" aria-label={t.title}>
          {sortedProjects.map((proj, idx) => {
            const isProjMatched = matchedProjectIds.includes(proj.id);
            const techKey = TECH_DECISION_KEYS[proj.id];
            const techDec = techKey ? t.techDecision[techKey] : '';
            const projOnline = demoStatusMap[proj.link] ?? true;

            return (
              <div key={proj.id} data-index={idx} className="etalase-mobile-card">
                <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden' }}>
                  <BrowserFrame
                    id={proj.id}
                    domain={proj.domain}
                    poster={proj.poster}
                    videoWebm={proj.video}
                    videoMp4={proj.mp4}
                    isActive={idx === currentIndex && isSectionVisible}
                    isSectionVisible={isSectionVisible}
                    matchBadge={isProjMatched ? t.matchBadge : null}
                    liveBadge={projOnline ? t.liveBadge : 'Offline'}
                    title={proj.title}
                    isOnline={projOnline}
                  />
                </div>

                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#ffffff', margin: '0 0 6px 0' }}>
                    {proj.title}
                  </h3>
                  {viewMode === 'pemilik' ? (
                    <p style={{ fontSize: '14px', color: '#AFC0DF', margin: '0 0 12px 0', lineHeight: 1.5 }}>
                      {proj.summary}
                    </p>
                  ) : (
                    <div style={{ margin: '0 0 12px 0' }}>
                      <span className="tech-badge" style={{ marginBottom: '6px' }}>
                        {t.techDecisionLabel}
                      </span>
                      <p style={{ fontSize: '13.5px', color: '#DCE6FA', margin: '4px 0 0 0', lineHeight: 1.4 }}>
                        {techDec}
                      </p>
                    </div>
                  )}
                </div>

                {viewMode === 'pemilik' ? (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px' }}>
                    {proj.metrics.slice(0, 3).map((m, mIdx) => (
                      <li key={mIdx} style={{ display: 'flex', gap: '8px', fontSize: '13px', color: '#D7E1F5' }}>
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {proj.stack.map((stk) => (
                      <span key={stk} className="tech-chip">{stk}</span>
                    ))}
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: 'auto' }}>
                  <button
                    type="button"
                    className="btn btn-try-live"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setMobileDemoOpen(true);
                      track('demo_open', { project: proj.id, location: 'etalase_mobile' });
                    }}
                  >
                    <span>{DEMOS_WITH_TOUR.has(proj.id) ? t.btnTryTour : t.btnTry}</span>
                  </button>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <a
                      className="btn btn-open-tab"
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: '13px', padding: '12px 6px', justifyContent: 'center', whiteSpace: 'nowrap' }}
                    >
                      <span>{t.btnOpen}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      className="btn btn-story-outline"
                      style={{ fontSize: '13px', padding: '12px 6px', justifyContent: 'center', whiteSpace: 'nowrap' }}
                      onClick={() => {
                        setStoryProject(proj);
                        track('story_open', { project: proj.id });
                      }}
                    >
                      <span>{t.btnReadStory}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Dialog for Mobile / Tablet Demo (T1.2) */}
      <Dialog
        open={mobileDemoOpen}
        onClose={() => setMobileDemoOpen(false)}
        variant="fullscreen"
        title={`Demo ${activeProject.title}`}
      >
        <DemoEmbed
          project={activeProject}
          onClose={() => setMobileDemoOpen(false)}
        />
      </Dialog>

      {/* Story Drawer */}
      <StoryDrawer
        project={storyProject}
        onClose={() => setStoryProject(null)}
      />
    </section>
  );
}
