import { useState, useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { track } from '../lib/analytics';
import { getDemoById } from '../lib/demos';
import { Button } from './Button';
import styles from './DemoEmbed.module.css';

export interface DemoProject {
  id: string;
  title: string;
  link: string;
  poster?: string;
  tags?: string[];
}

export interface DemoEmbedProps {
  project: DemoProject;
  onClose?: () => void;
  className?: string;
}

export function DemoEmbed({ project, onClose, className = '' }: DemoEmbedProps) {
  const { locale } = useLocale();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const isEn = locale === 'en';

  const demoMeta = getDemoById(project.id);
  const isEmbeddable = demoMeta ? demoMeta.embeddable : false;
  const hasBridge = demoMeta ? demoMeta.hasBridge : false;
  const hasTour = demoMeta ? demoMeta.hasTour : false;

  const [state, setState] = useState<'loading' | 'ready' | 'fallback'>(
    isEmbeddable ? 'loading' : 'fallback'
  );
  const [done, setDone] = useState(false);

  let origin = '';
  try {
    origin = new URL(project.link).origin;
  } catch {
    origin = project.link;
  }

  const src = `${project.link}${project.link.includes('?') ? '&' : '?'}embed=1${hasTour ? '&tur=1' : ''}`;

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Handle PostMessage Bridge & Timeout
  useEffect(() => {
    if (!isEmbeddable) return;

    let timer: number | undefined;

    if (hasBridge) {
      // 6 second timeout for bridge ready signal
      timer = window.setTimeout(() => {
        setState((s) => (s === 'loading' ? 'fallback' : s));
      }, 6000);
    }

    const onMessage = (e: MessageEvent) => {
      if (origin && e.origin !== origin) return;
      const data = e.data;
      if (!data || data.type !== 'sokara-demo') return;

      if (data.event === 'ready') {
        setState('ready');
        iframeRef.current?.contentWindow?.postMessage(
          { type: 'sokara-host', lang: locale },
          origin
        );
        track('demo_embed', { project: project.id, result: 'ready' });
      }

      if (data.event === 'tour-done') {
        setDone(true);
        track('demo_tour_done', { project: project.id });
      }
    };

    window.addEventListener('message', onMessage);

    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener('message', onMessage);
    };
  }, [origin, project.id, locale, isEmbeddable, hasBridge]);

  useEffect(() => {
    if (state === 'fallback') {
      track('demo_embed', { project: project.id, result: 'fallback' });
    }
  }, [state, project.id]);

  const domainText = origin.replace(/^https?:\/\//, '');

  return (
    <div className={`${styles.embed} ${className}`.trim()} role="dialog" aria-modal="true" aria-label={`Demo ${project.title}`}>
      {/* Top Address & Actions Bar */}
      <div className={styles.bar}>
        <span className={styles.domain}>{domainText}</span>
        <div className={styles.actions}>
          <Button
            variant="garisDark"
            size="kecil"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            icon={<ExternalLink size={14} />}
            iconPosition="right"
          >
            {isEn ? 'Open in new tab' : 'Buka di tab baru'}
          </Button>
          {onClose && (
            <button
              type="button"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#C6D3EC] hover:text-white hover:bg-white/10"
              onClick={onClose}
              aria-label={isEn ? 'Close demo' : 'Tutup demo'}
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Notice bar if iframe without bridge */}
      {isEmbeddable && !hasBridge && state === 'ready' && (
        <div
          style={{
            height: '36px',
            background: 'rgba(30, 58, 138, 0.9)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 16px',
            fontSize: '12.5px',
            color: '#E0EAFF',
            zIndex: 9,
          }}
        >
          <span>{isEn ? 'If the demo does not load, please open in a new tab.' : 'Kalau demo tidak tampil, buka di tab baru.'}</span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#ffffff', fontWeight: 600, textDecoration: 'underline' }}
          >
            {isEn ? 'Open tab' : 'Buka tab'}
          </a>
        </div>
      )}

      {/* Embedded Iframe */}
      {isEmbeddable && state !== 'fallback' && (
        <iframe
          key={project.id}
          ref={iframeRef}
          src={src}
          title={`Demo ${project.title}`}
          allow="clipboard-write"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          loading="lazy"
          className={styles.frame}
          onLoad={() => {
            if (!hasBridge) {
              setState('ready');
            }
          }}
        />
      )}

      {/* Loading Overlay */}
      {isEmbeddable && state === 'loading' && (
        <div className={styles.loading} aria-live="polite">
          {project.poster && (
            <img
              src={project.poster}
              alt={project.title}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.35,
              }}
            />
          )}
          <div className={styles.spinner} style={{ position: 'relative', zIndex: 1 }} />
          <span style={{ position: 'relative', zIndex: 1 }}>
            {isEn ? 'Opening the demo...' : 'Memuat demo...'}
          </span>
        </div>
      )}

      {/* Fallback View (or when embeddable === false) */}
      {state === 'fallback' && (
        <div className={styles.fallback} aria-live="polite">
          {project.poster && (
            <img
              src={project.poster}
              alt={project.title}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.18,
              }}
            />
          )}
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <p className={styles.fallbackText}>
              {isEn
                ? 'This demo runs on its own dedicated domain. Open in a new tab to explore the full interactive app.'
                : 'Demo ini berjalan di domain tersendiri. Buka di tab baru untuk mencoba sistem secara penuh.'}
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Button
                variant="utama"
                size="normal"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                icon={<ExternalLink size={16} />}
                iconPosition="right"
              >
                {isEn ? 'Open demo in new tab' : 'Buka demo di tab baru'}
              </Button>
              {isEmbeddable && (
                <Button
                  variant="garisDark"
                  size="normal"
                  onClick={() => setState('loading')}
                >
                  {isEn ? 'Try here anyway' : 'Tetap coba di sini'}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Done Banner */}
      {done && (
        <div className={styles.done}>
          <span className={styles.doneText}>
            {isEn
              ? 'You have tried it. Want a system like this for your business?'
              : 'Sudah dicoba. Mau sistem seperti ini untuk usaha Anda?'}
          </span>
          <Button
            variant="wa"
            size="kecil"
            href={`https://wa.me/6282215161044?text=${encodeURIComponent(
              isEn
                ? `Hi Aldy, I tried the ${project.title} demo all the way through. I'd like a system like this for my business. (web-try-${project.id}-done)`
                : `Halo Aldy, saya sudah mencoba demo ${project.title} sampai selesai. Saya mau sistem seperti ini untuk usaha saya. (web-coba-${project.id}-selesai)`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {isEn ? 'Ask on WhatsApp' : 'Tanya di WhatsApp'}
          </Button>
        </div>
      )}
    </div>
  );
}
