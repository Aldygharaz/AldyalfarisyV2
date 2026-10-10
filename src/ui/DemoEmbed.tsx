import { useState, useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { track } from '../lib/analytics';
import { Button } from './Button';
import styles from './DemoEmbed.module.css';

const DEMO_ORIGINS = [
  'https://pos.aldyalfarisy.my.id',
  'https://kavana.aldyalfarisy.my.id',
  'https://sokaraaccountingdemo.netlify.app',
  'https://hrms.aldyalfarisy.my.id',
  'https://crm.aldyalfarisy.my.id',
  'https://spa.aldyalfarisy.my.id',
  'https://lms.aldyalfarisy.my.id',
];

export const DEMOS_WITH_TOUR = new Set<string>(['sokara-pos-evo', 'sokara-sanctuary', 'sokara-accounting']);

export interface DemoProject {
  id: string;
  title: string;
  link: string;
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
  const [state, setState] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [done, setDone] = useState(false);

  let origin = '';
  try {
    origin = new URL(project.link).origin;
  } catch {
    origin = project.link;
  }

  const hasTour = DEMOS_WITH_TOUR.has(project.id);
  const src = `${project.link}${project.link.includes('?') ? '&' : '?'}embed=1${hasTour ? '&tur=1' : ''}`;

  useEffect(() => {
    // 8 second timeout fallback
    const timer = window.setTimeout(() => {
      setState((s) => (s === 'loading' ? 'fallback' : s));
    }, 8000);

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== origin && !DEMO_ORIGINS.includes(e.origin)) return;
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
      window.clearTimeout(timer);
      window.removeEventListener('message', onMessage);
    };
  }, [origin, project.id, locale]);

  useEffect(() => {
    if (state === 'fallback') {
      track('demo_embed', { project: project.id, result: 'fallback' });
    }
  }, [state, project.id]);

  const isEn = locale === 'en';
  const domainText = origin.replace(/^https?:\/\//, '');

  return (
    <div className={`${styles.embed} ${className}`.trim()}>
      <div className={styles.bar}>
        <span className={styles.domain}>{domainText}</span>
        <div className={styles.actions}>
          <Button
            variant="garisDark"
            size="kecil"
            href={project.link}
            target="_blank"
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

      {state !== 'fallback' && (
        <iframe
          key={project.id}
          ref={iframeRef}
          src={src}
          title={`Demo ${project.title}`}
          allow="clipboard-write"
          referrerPolicy="strict-origin-when-cross-origin"
          className={styles.frame}
          onLoad={() => {
            // If the demo doesn't implement bridge yet, consider ready on iframe load
            setTimeout(() => {
              setState((s) => (s === 'loading' ? 'ready' : s));
            }, 1000);
          }}
        />
      )}

      {state === 'loading' && (
        <div className={styles.loading} aria-live="polite">
          <div className={styles.spinner} />
          <span>{isEn ? 'Opening the demo...' : 'Membuka demo...'}</span>
        </div>
      )}

      {state === 'fallback' && (
        <div className={styles.fallback} aria-live="polite">
          <p className={styles.fallbackText}>
            {isEn
              ? 'This demo works better in its own tab.'
              : 'Demo ini lebih nyaman dibuka di tab sendiri.'}
          </p>
          <Button
            variant="utama"
            size="normal"
            href={project.link}
            target="_blank"
            icon={<ExternalLink size={16} />}
            iconPosition="right"
          >
            {isEn ? 'Open the demo' : 'Buka demo'}
          </Button>
        </div>
      )}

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
          >
            {isEn ? 'Ask on WhatsApp' : 'Tanya di WhatsApp'}
          </Button>
        </div>
      )}
    </div>
  );
}
