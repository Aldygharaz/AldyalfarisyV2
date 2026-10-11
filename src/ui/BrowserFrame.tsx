import React, { useState, useEffect, useRef } from 'react';

export interface BrowserFrameProps {
  id?: string;
  domain: string;
  poster?: string;
  videoWebm?: string;
  videoMp4?: string;
  isActive?: boolean;
  isSectionVisible?: boolean;
  matchBadge?: string | null;
  liveBadge?: string;
  title?: string;
  children?: React.ReactNode;
  isOnline?: boolean;
  onBackToVideo?: () => void;
  backToVideoLabel?: string;
  className?: string;
  eager?: boolean;
  gambarPanjang?: string;
}

export function BrowserFrame({
  id,
  domain,
  poster,
  videoWebm,
  videoMp4,
  matchBadge,
  liveBadge = 'Live',
  title = '',
  children,
  isOnline = true,
  onBackToVideo,
  backToVideoLabel = 'Kembali ke video',
  className = '',
  eager = false,
  gambarPanjang,
}: BrowserFrameProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [prevId, setPrevId] = useState(id);
  const [prevPoster, setPrevPoster] = useState<string | null>(null);
  const [currentPoster, setCurrentPoster] = useState<string>(poster || '');
  const [isCrossfading, setIsCrossfading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [shouldLoadLong, setShouldLoadLong] = useState(false);
  const [isLongLoaded, setIsLongLoaded] = useState(false);
  const [hasSeenHint, setHasSeenHint] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      return Boolean(sessionStorage.getItem('sokara_hint_panjang'));
    } catch (e) {
      void e;
      return true;
    }
  });

  if (id !== prevId) {
    setPrevId(id);
    setIsPlaying(false);
    setIsHovered(false);
    setShouldLoadLong(false);
    setIsLongLoaded(false);
  }

  useEffect(() => {
    const el = screenRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const h = entry.contentRect.height;
        el.style.setProperty('--tinggi-frame', `${h}px`);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleMouseEnter = () => {
    if (!gambarPanjang) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    setShouldLoadLong(true);
    setIsHovered(true);
    if (!hasSeenHint) {
      setHasSeenHint(true);
      try {
        sessionStorage.setItem('sokara_hint_panjang', '1');
      } catch (e) {
        void e;
      }
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  if (poster && poster !== currentPoster) {
    setPrevPoster(currentPoster);
    setCurrentPoster(poster);
    setIsCrossfading(true);
  }

  useEffect(() => {
    if (!isCrossfading) return;
    const timer = setTimeout(() => {
      setIsCrossfading(false);
      setPrevPoster(null);
    }, 220);
    return () => clearTimeout(timer);
  }, [isCrossfading]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isPlaying) return;
    video.play().catch(() => {});
  }, [isPlaying]);

  return (
    <div className={`browser-frame-container ${className}`.trim()} data-project-id={id}>
      <style>{`
        .browser-frame-container {
          position: relative;
          width: 100%;
          border-radius: 16px;
          background: var(--malam-2);
          overflow: hidden;
          box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.6);
          border: 1px solid var(--malam-garis);
        }

        .browser-top-bar {
          height: 38px;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 0 14px;
          background: #0F1E43;
          border-bottom: 1px solid var(--malam-garis);
          user-select: none;
        }

        .browser-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #2E4170;
        }

        .browser-url-pill {
          margin-left: 14px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 13px;
          color: #9FB2D9;
          background: #16285A;
          border-radius: 6px;
          padding: 4px 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          max-width: calc(100% - 100px);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .browser-url-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--hijau);
          flex-shrink: 0;
        }

        .browser-screen {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          background: #000;
          overflow: hidden;
        }

        .browser-screen video {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .browser-badge-live {
          position: absolute;
          right: 14px;
          top: 14px;
          background: rgba(11, 23, 54, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid var(--malam-garis);
          color: #ffffff;
          font-size: 13px;
          font-weight: 500;
          border-radius: 999px;
          padding: 5px 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          pointer-events: none;
          z-index: 2;
        }

        .browser-badge-live i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--hijau);
          box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.25);
          display: inline-block;
        }

        .browser-badge-match {
          position: absolute;
          left: 14px;
          top: 14px;
          background: rgba(29, 78, 216, 0.9);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          font-size: 13px;
          font-weight: 600;
          border-radius: 999px;
          padding: 5px 12px;
          pointer-events: none;
          z-index: 2;
        }

        @media (max-width: 760px) {
          .browser-top-bar {
            height: 30px;
            padding: 0 10px;
          }
          .browser-url-pill {
            font-size: 13px;
            padding: 2px 8px;
          }
          .browser-badge-live {
            top: 10px;
            right: 10px;
            font-size: 13px;
            padding: 4px 10px;
          }
          .browser-badge-match {
            top: 10px;
            left: 10px;
            font-size: 13px;
            padding: 4px 10px;
          }
        }

        @keyframes panelFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .browser-hint-scroll {
          position: absolute;
          bottom: 12px;
          left: 14px;
          background: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #AFC0DF;
          font-size: 12px;
          padding: 4px 10px;
          border-radius: 6px;
          pointer-events: none;
          z-index: 3;
        }
      `}</style>

      <div className="browser-top-bar">
        <span className="browser-dot" />
        <span className="browser-dot" />
        <span className="browser-dot" />
        <div className="browser-url-pill">
          <span
            className="browser-url-dot"
            style={{
              background: isOnline ? 'var(--hijau)' : 'var(--abu)',
            }}
          />
          <span>{domain}</span>
        </div>
        {onBackToVideo && (
          <button
            type="button"
            onClick={onBackToVideo}
            style={{
              marginLeft: 'auto',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '6px',
              color: '#ffffff',
              fontSize: '13px',
              padding: '4px 10px',
              cursor: 'pointer',
            }}
          >
            {backToVideoLabel}
          </button>
        )}
      </div>

      <div
        ref={screenRef}
        className="browser-screen"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children ? (
          children
        ) : (
          <>
            {matchBadge && (
              <span className="browser-badge-match">
                {matchBadge}
              </span>
            )}
            <span className="browser-badge-live">
              <i />
              <span>{liveBadge}</span>
            </span>

            {gambarPanjang && !hasSeenHint && !isPlaying && (
              <div className="browser-hint-scroll">
                Arahkan kursor untuk melihat lebih banyak
              </div>
            )}

            {shouldLoadLong && gambarPanjang && !isPlaying && (
              <img
                src={gambarPanjang}
                alt=""
                aria-hidden="true"
                onLoad={() => setIsLongLoaded(true)}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: 'auto',
                  opacity: isLongLoaded ? 1 : 0,
                  transition: isHovered
                    ? 'transform 6s linear, opacity 300ms ease'
                    : 'transform 600ms var(--ease-out, ease-out), opacity 300ms ease',
                  transform: isHovered
                    ? 'translateY(calc(-100% + var(--tinggi-frame, 500px)))'
                    : 'translateY(0)',
                  pointerEvents: 'none',
                  zIndex: 1,
                }}
              />
            )}

            {isPlaying && (videoWebm || videoMp4) ? (
              <video
                key={id}
                ref={videoRef}
                playsInline
                loop
                muted
                autoPlay
                poster={poster}
                aria-label={title}
                onClick={() => setIsPlaying(false)}
                style={{ cursor: 'pointer' }}
              >
                {videoWebm && <source src={videoWebm} type="video/webm" />}
                {videoMp4 && <source src={videoMp4} type="video/mp4" />}
              </video>
            ) : (
              <>
                {prevPoster && (
                  <img
                    src={prevPoster}
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      pointerEvents: 'none',
                    }}
                  />
                )}
                {currentPoster && (
                  <img
                    key={id}
                    src={currentPoster}
                    alt={title}
                    loading={eager ? 'eager' : 'lazy'}
                    fetchPriority={eager ? 'high' : 'auto'}
                    decoding="async"
                    onClick={() => {
                      if (videoWebm || videoMp4) setIsPlaying(true);
                    }}
                    style={{
                      display: 'block',
                      position: isCrossfading ? 'absolute' : 'relative',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      cursor: videoWebm || videoMp4 ? 'pointer' : 'default',
                      animation: isCrossfading ? 'panelFadeIn 200ms ease-out' : 'none',
                    }}
                  />
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default BrowserFrame;
