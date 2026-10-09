import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { useLocale } from '../../context/LocaleContext';
import { content } from '../../locales/content';
import { useSegment, type SegmentId } from '../../context/SegmentContext';
import { track } from '../../lib/analytics';
import { buildWaUrl } from '../../lib/whatsapp';
import BrowserFrame from './BrowserFrame';
import UsahaPicker from './UsahaPicker';
import StoryDrawer, { type ProjectData } from '../../components/StoryDrawer';

export default function Etalase() {
  const { locale } = useLocale();
  const { segment, setSegment } = useSegment();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [storyProject, setStoryProject] = useState<ProjectData | null>(null);
  const [isSectionVisible, setIsSectionVisible] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const t = content[locale].work;
  const segContent = content[locale].segments;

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
        stack: ['React 19', 'Zustand 5', 'Decimal.js', 'SHA-256'],
        metrics: p.accounting.metrics,
        link: 'https://sokaraaccountingdemo.netlify.app/',
        video: '/videos/Sokara-Accounting.webm',
        mp4: '/videos/Sokara-Accounting.mp4',
        poster: '/videos/Sokara-Accounting-poster.webp',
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
        stack: ['React', 'TypeScript', 'TailwindCSS', 'Zustand'],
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

  // Observer visibilitas section (minimal 40%)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionVisible(entry.isIntersecting);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const changeSlide = useCallback(
    (newIndex: number, method: 'arrow' | 'swipe' | 'tab' | 'keyboard') => {
      const target = Math.max(0, Math.min(sortedProjects.length - 1, newIndex));
      setCurrentIndex(target);
      const proj = sortedProjects[target];
      if (proj) {
        track('slide_change', { project: proj.id, method });
      }
    },
    [sortedProjects]
  );

  const handleSelectSegment = (segId: SegmentId | null) => {
    setSegment(segId);
    setCurrentIndex(0);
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

  // Touch Swipe Handlers
  const touchStartX = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    touchStartX.current = null;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        changeSlide(currentIndex + 1, 'swipe');
      } else {
        changeSlide(currentIndex - 1, 'swipe');
      }
    }
  };

  const activeProject = sortedProjects[currentIndex] || sortedProjects[0];
  const prevProject = currentIndex > 0 ? sortedProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < sortedProjects.length - 1 ? sortedProjects[currentIndex + 1] : null;

  const isMatched = matchedProjectIds.includes(activeProject.id);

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
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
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
          justify-content: space-between;
          align-items: flex-end;
          gap: 40px;
        }

        .etalase-header h2 {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 48px;
          line-height: 1.05;
          letter-spacing: -0.015em;
          color: #ffffff;
        }

        .etalase-header p {
          color: #AFC0DF;
          margin-top: 12px;
          max-width: 44ch;
          font-size: 17px;
          line-height: 1.5;
        }

        .etalase-situation {
          margin-top: 28px;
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
          width: 860px;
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
          left: calc(50% - 430px - 720px);
        }

        .stage-peek-next {
          left: calc(50% + 430px - 40px);
        }

        .stage-peek-prev:hover, .stage-peek-next:hover {
          opacity: 0.6;
        }

        /* Details beneath the active frame */
        .stage-info-card {
          width: 860px;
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
        }

        .stage-info-card .summary-text {
          color: #C6D3EC;
          margin-top: 6px;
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

        .stage-actions-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-width: 170px;
        }

        .btn-try-live {
          background: #ffffff;
          color: var(--tinta);
          font-weight: 600;
          justify-content: center;
        }

        .btn-story-outline {
          border: 1px solid var(--malam-garis);
          background: transparent;
          color: #ffffff;
          justify-content: center;
        }

        .btn-story-outline:hover {
          border-color: #ffffff;
          background: rgba(255, 255, 255, 0.05);
        }

        /* Navigation Bar */
        .etalase-nav-bar {
          width: 860px;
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

        /* Fallback Note */
        .etalase-fallback-row {
          width: 860px;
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

        /* Mobile Adjustments */
        @media (max-width: 768px) {
          .etalase-section {
            padding: 56px 0 48px;
          }
          .etalase-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }
          .etalase-header h2 {
            font-size: 32px;
          }
          .etalase-situation {
            margin-top: 16px;
            font-size: 14px;
          }
          .stage-peek-prev, .stage-peek-next {
            display: none;
          }
          .stage-center-frame {
            width: 100%;
          }
          .stage-info-card {
            grid-template-columns: 1fr;
            gap: 18px;
            width: 100%;
          }
          .stage-actions-col {
            flex-direction: column;
            width: 100%;
            gap: 10px;
          }
          .stage-actions-col .btn {
            width: 100%;
            white-space: nowrap;
            justify-content: center;
          }
          .etalase-arrow-btn {
            display: none;
          }
          .etalase-nav-bar {
            width: 100%;
            margin-top: 24px;
          }
          .etalase-fallback-row {
            width: 100%;
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      {/* Anchor segments untuk backward compatibility */}
      <div id="segments" style={{ position: 'absolute', top: 0 }} />

      <div className="wrap">
        <div className="etalase-header">
          <div>
            <h2>{t.title}</h2>
            <p>{t.subtitle}</p>
          </div>
          <UsahaPicker
            selectedSegment={segment}
            onSelectSegment={handleSelectSegment}
            label={t.usahaLabel}
            allLabel={t.allBusinesses}
            segments={segContent.items}
          />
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
                liveBadge={t.liveBadge}
                title={activeProject.title}
              />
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
          <article className="stage-info-card" data-project-id={activeProject.id}>
            <div>
              <h3>{activeProject.title}</h3>
              <p className="summary-text">{activeProject.summary}</p>
            </div>

            <ul className="stage-metrics-list">
              {activeProject.metrics.slice(0, 2).map((m, idx) => (
                <li key={idx}>
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>

            <div className="stage-actions-col">
              <a
                className="btn btn-try-live"
                href={activeProject.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('demo_open', { project: activeProject.id, location: 'etalase' })}
              >
                <span>{t.btnTryLive}</span>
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
          </article>

          {/* Semantic project list untuk aksesibilitas dan SEO */}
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
              type="button"
              className="etalase-arrow-btn"
              disabled={currentIndex === 0}
              onClick={() => changeSlide(currentIndex - 1, 'arrow')}
              aria-label={t.prev}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="etalase-nav-bars" role="tablist" aria-label={t.title}>
              {sortedProjects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={currentIndex === idx}
                  aria-label={`${p.title} (${idx + 1} dari ${sortedProjects.length})`}
                  className={`nav-progress-tab ${currentIndex === idx ? 'on' : ''}`}
                  onClick={() => changeSlide(idx, 'tab')}
                />
              ))}
            </div>

            <span className="etalase-counter">{counterText}</span>

            <button
              type="button"
              className="etalase-arrow-btn"
              disabled={currentIndex === sortedProjects.length - 1}
              onClick={() => changeSlide(currentIndex + 1, 'arrow')}
              aria-label={t.next}
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Fallback Note & WhatsApp Link */}
          <div className="etalase-fallback-row">
            <span>{t.notListed}</span>
            <a
              href={notListedWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fallback-wa-link"
              onClick={() => track('wa_click', { location: 'work_cta' })}
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>{t.askWhatsapp}</span>
            </a>
          </div>
        </div>
      </div>

      <StoryDrawer
        project={storyProject}
        onClose={() => setStoryProject(null)}
      />
    </section>
  );
}
