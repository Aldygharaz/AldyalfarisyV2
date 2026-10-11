import { useEffect, useRef } from 'react';
import styles from './Media.module.css';

export interface MediaProps {
  id: string;
  webm?: string;
  mp4: string;
  poster?: string;
  active?: boolean;
  ratio?: '16/10' | '16/9';
  className?: string;
}

export function Media({
  id,
  webm,
  mp4,
  poster,
  active = true,
  ratio = '16/10',
  className = '',
}: MediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData === true;

    if (reduceMotion || saveData) {
      video.pause();
      return;
    }

    if (!active) {
      video.pause();
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(video);

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      video.pause();
    };
  }, [id, active]);

  const ratioClass = ratio === '16/9' ? styles.ratio16_9 : styles.ratio16_10;

  return (
    <div className={`${styles.wrapper} ${ratioClass} ${className}`.trim()}>
      <video
        key={id}
        ref={videoRef}
        muted
        playsInline
        loop
        preload="none"
        poster={poster}
        data-project={id}
        className={styles.video}
      >
        {webm && <source src={webm} type="video/webm" />}
        <source src={mp4} type="video/mp4" />
      </video>
    </div>
  );
}
