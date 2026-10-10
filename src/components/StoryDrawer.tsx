import { useEffect, useRef } from 'react';
import { X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { track } from '../lib/analytics';
import { WA_PHONE } from '../lib/whatsapp';

export interface ProjectData {
  id: string;
  title: string;
  domain: string;
  summary: string;
  role: string;
  stack: readonly string[];
  metrics: readonly string[];
  link: string;
  video: string;
  mp4: string;
  poster: string;
  situation: string;
  made: string;
  aftermath: string;
  suitable: string;
  note: string;
  techDetails: string;
}

interface StoryDrawerProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function StoryDrawer({ project, onClose }: StoryDrawerProps) {
  const { locale } = useLocale();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const workContent = content[locale].work;
  const modalContent = workContent.modal;

  useEffect(() => {
    if (!project) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
    lenis?.stop();

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, details, summary, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
      lenis?.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const waText = modalContent.waText
    .replace('{nama}', project.title)
    .replace('{id}', project.id);
  const waUrl = `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(waText)}`;

  return (
    <div
      className="drawer-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <style>{`
        .drawer-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(11, 23, 54, 0.65);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          justify-content: flex-end;
          align-items: stretch;
          animation: fadeIn 200ms ease-out forwards;
        }

        .drawer-panel {
          width: 560px;
          max-width: 100vw;
          height: 100%;
          background: #ffffff;
          color: var(--tinta);
          display: flex;
          flex-direction: column;
          box-shadow: -12px 0 40px rgba(0, 0, 0, 0.3);
          animation: slideInRight 260ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
          position: relative;
          overflow: hidden;
        }

        @media (max-width: 760px) {
          .drawer-backdrop {
            align-items: flex-end;
          }
          .drawer-panel {
            width: 100vw;
            height: 92vh;
            border-radius: 24px 24px 0 0;
            animation: slideInUp 260ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        @keyframes slideInUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .drawer-backdrop, .drawer-panel {
            animation: none !important;
          }
        }

        .drawer-drag-handle {
          display: none;
          width: 44px;
          height: 5px;
          border-radius: 999px;
          background: var(--garis);
          margin: 10px auto 4px;
          flex-shrink: 0;
        }

        @media (max-width: 760px) {
          .drawer-drag-handle {
            display: block;
          }
        }

        .drawer-header {
          padding: 16px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--garis);
          flex-shrink: 0;
        }

        .drawer-body {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .drawer-video-container {
          width: 100%;
          aspect-ratio: 16/9;
          min-height: 280px;
          border-radius: 14px;
          overflow: hidden;
          background: #000;
          position: relative;
          flex-shrink: 0;
        }

        @media (min-width: 768px) {
          .drawer-video-container {
            min-height: 310px;
          }
        }

        .drawer-video-container video {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .drawer-story-block {
          padding-top: 16px;
          border-top: 1px solid var(--garis);
        }

        .drawer-story-title {
          font-family: var(--font-display);
          font-size: 17px;
          font-weight: 600;
          color: var(--tinta);
          margin: 0 0 6px;
        }

        .drawer-story-text {
          font-size: 15px;
          color: var(--abu);
          line-height: 1.6;
          margin: 0;
        }

        .drawer-footer {
          padding: 16px 24px;
          border-top: 1px solid var(--garis);
          background: var(--kertas);
          display: flex;
          gap: 12px;
          flex-shrink: 0;
        }

        .drawer-footer .btn {
          flex: 1;
          min-width: 0;
          justify-content: center;
          white-space: nowrap;
          min-height: 44px;
        }

        @media (max-width: 480px) {
          .drawer-footer {
            flex-direction: column;
            padding: 16px 20px;
          }
          .drawer-footer .btn {
            width: 100%;
          }
        }
      `}</style>

      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-project-title"
        className="drawer-panel story-drawer is-open"
        data-lenis-prevent="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-drag-handle" />

        <div className="drawer-header">
          <div>
            <span style={{ fontSize: 12, color: 'var(--abu)', fontWeight: 600, letterSpacing: '0.04em' }}>
              {workContent.cardLabel}
            </span>
            <h2 id="drawer-project-title" style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>
              {project.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors"
            aria-label="Tutup laci cerita"
          >
            <X className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        <div className="drawer-body custom-scrollbar">
          <div className="drawer-video-container">
            <video
              playsInline
              loop
              muted
              autoPlay
              poster={project.poster}
              className="w-full h-full object-cover"
            >
              <source src={project.video} type="video/webm" />
              <source src={project.mp4} type="video/mp4" />
            </video>
          </div>

          <div>
            <p style={{ fontSize: 16, color: 'var(--abu)', lineHeight: 1.5 }}>
              {project.summary}
            </p>
          </div>

          <div style={{ display: 'grid', gap: 20, marginTop: 8 }}>
            {project.situation && (
              <div className="drawer-story-block">
                <h3 className="drawer-story-title">1. {modalContent.headingSituation}</h3>
                <p className="drawer-story-text">{project.situation}</p>
              </div>
            )}

            {project.made && (
              <div className="drawer-story-block">
                <h3 className="drawer-story-title">2. {modalContent.headingMade}</h3>
                <p className="drawer-story-text">{project.made}</p>
              </div>
            )}

            {project.aftermath && (
              <div className="drawer-story-block">
                <h3 className="drawer-story-title">3. {modalContent.headingAftermath}</h3>
                <p className="drawer-story-text">{project.aftermath}</p>
              </div>
            )}

            {project.suitable && (
              <div style={{ fontSize: 14, color: 'var(--abu)' }}>
                <b style={{ color: 'var(--tinta)' }}>{modalContent.headingSuitable}: </b>
                <span>{project.suitable}</span>
              </div>
            )}

            {project.techDetails && (
              <details style={{ background: 'var(--kertas)', padding: 14, borderRadius: 12, border: '1px solid var(--garis)', fontSize: 13 }}>
                <summary style={{ fontWeight: 600, cursor: 'pointer', color: 'var(--tinta)' }}>
                  {modalContent.headingTech}
                </summary>
                <p style={{ marginTop: 8, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--abu)', lineHeight: 1.5 }}>
                  {project.techDetails}
                </p>
              </details>
            )}
          </div>
        </div>

        <div className="drawer-footer">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
            style={{ background: '#fff', border: '1px solid var(--garis)', color: 'var(--tinta)' }}
            onClick={() => track('demo_open', { project: project.id, location: 'drawer' })}
          >
            <span>{workContent.btnTryLive}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={() => track('wa_click', { location: 'drawer', segment: project.id })}
          >
            <MessageCircle className="w-4 h-4" />
            <span>{modalContent.askThis}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
