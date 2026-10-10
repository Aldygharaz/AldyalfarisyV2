import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { track } from '../lib/analytics';
import { scrollToSection } from '../lib/whatsapp';
import { Section } from '../ui/Section';
import { Container } from '../ui/Container';
import { Link } from '../lib/router';
import { getAllCaseStudies } from '../lib/caseStudies';
import { TombolWA } from '../ui/TombolWA';

export default function IntroHero() {
  const { locale } = useLocale();
  const hero = content[locale].hero;
  const isEn = locale === 'en';

  const caseStudies = getAllCaseStudies();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Auto crossfade demo slides every 5s unless hovered/focused or reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    if (!isPaused) {
      timerRef.current = window.setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % caseStudies.length);
      }, 5000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, caseStudies.length]);

  const currentCase = caseStudies[activeSlide] || caseStudies[0];

  const handleScrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection('work');
  };

  return (
    <Section tone="kertas" className="hero-section" id="introHero" aria-labelledby="hero-title">
      <style>{`
        .hero-section {
          padding-top: 104px; /* offset navbar */
          padding-bottom: 0px;
          overflow: visible;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 48px;
          align-items: center;
        }

        .hero-who {
          display: none;
          align-items: center;
          gap: 14px;
          margin-bottom: 22px;
        }

        .who-avatar-wrap {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: var(--biru-muda);
          overflow: hidden;
          position: relative;
          flex-shrink: 0;
          border: 2px solid #ffffff;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        .who-avatar-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 20%;
          display: block;
        }

        .who-text b {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 15.5px;
          display: block;
          line-height: 1.2;
          color: var(--tinta);
        }

        .who-text span {
          font-size: 13px;
          color: var(--abu);
          display: block;
        }

        .hero-title-main {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(38px, 4.4vw, 56px);
          line-height: 1.08;
          letter-spacing: -0.025em;
          color: var(--tinta);
          text-wrap: balance;
          margin: 0;
        }

        .hero-lead {
          font-size: 18.5px;
          color: var(--abu);
          margin-top: 20px;
          max-width: 38ch;
          line-height: 1.55;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-top: 32px;
          flex-wrap: wrap;
        }

        .hero-btn-primary {
          background: var(--biru);
          color: #ffffff;
          padding: 14px 26px;
          font-size: 15.5px;
          font-weight: 600;
          border-radius: 999px;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: transform 0.2s ease, opacity 0.2s ease;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25);
        }

        .hero-btn-primary:hover {
          opacity: 0.94;
          transform: translateY(-1px);
        }

        .hero-link-samples {
          font-weight: 600;
          font-size: 15.5px;
          color: var(--tinta);
          border-bottom: 2px solid var(--biru);
          padding-bottom: 2px;
          text-decoration: none;
          cursor: pointer;
          min-height: 44px;
          display: inline-flex;
          align-items: center;
        }

        .hero-reassurance-note {
          margin-top: 18px;
          font-size: 14px;
          color: var(--abu);
          line-height: 1.4;
        }

        .hero-facts-row {
          display: flex;
          gap: 36px;
          margin-top: 36px;
          padding-top: 24px;
          border-top: 1px solid var(--garis);
          font-size: 14px;
          color: var(--abu);
        }

        .hero-fact-item b {
          display: block;
          color: var(--tinta);
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 2px;
        }

        /* Right Column: Layered Composition */
        .hero-visual-col {
          position: relative;
          width: 100%;
        }

        .hero-browser-frame {
          width: 100%;
          aspect-ratio: 16 / 10;
          background: #0B1736;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 24px 60px -15px rgba(15, 27, 45, 0.22);
          border: 1px solid rgba(255, 255, 255, 0.15);
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .hero-browser-bar {
          height: 34px;
          background: rgba(255, 255, 255, 0.07);
          display: flex;
          align-items: center;
          padding: 0 14px;
          gap: 8px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          z-index: 5;
        }

        .hero-browser-dots {
          display: flex;
          gap: 6px;
        }

        .hero-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
        }

        .hero-browser-url {
          margin-left: 8px;
          font-family: var(--font-mono);
          font-size: 13px;
          color: #AFC0DF;
        }

        .hero-browser-canvas {
          flex: 1;
          position: relative;
          background: #000;
          overflow: hidden;
        }

        .hero-slide-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: opacity 600ms ease-in-out;
        }

        .hero-browser-footer {
          margin-top: 16px;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 12px;
          flex-wrap: wrap;
          padding: 0 4px;
        }

        @media (max-width: 640px) {
          .hero-browser-footer {
            flex-direction: column;
            align-items: flex-start;
            gap: 6px;
          }
        }

        .hero-caption-link {
          font-size: 13.5px;
          font-weight: 600;
          color: var(--biru);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          min-height: 44px;
        }

        .hero-caption-link:hover {
          text-decoration: underline;
        }

        /* Overlapping photo card on bottom-right of frame (V4) */
        .hero-overlap-card {
          position: absolute;
          right: -24px;
          bottom: -24px;
          width: 168px;
          background: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.16);
          border: 1px solid var(--garis);
          z-index: 10;
        }

        @media (max-width: 1023px) {
          .hero-overlap-card {
            display: none;
          }
        }

        .hero-overlap-photo {
          width: 100%;
          aspect-ratio: 3 / 4;
          object-fit: cover;
          object-position: 50% 0%;
          display: block;
        }

        .hero-overlap-info {
          padding: 10px 14px;
          background: #ffffff;
        }

        .hero-overlap-name {
          font-family: var(--font-display);
          font-size: 14px;
          font-weight: 700;
          color: var(--tinta);
          margin: 0;
          line-height: 1.2;
        }

        .hero-overlap-sub {
          font-size: 13px;
          color: var(--abu);
          margin: 2px 0 0;
        }

        /* Full-bleed Proof Ribbon Below Hero (V6) */
        .hero-proof-ribbon {
          width: 100%;
          background: #ffffff;
          border-top: 1px solid var(--garis);
          border-bottom: 1px solid var(--garis);
          margin-top: 56px;
          padding: 18px 0;
        }

        .hero-ribbon-inner {
          display: flex;
          align-items: center;
          gap: 8px;
          overflow-x: auto;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
          mask-image: linear-gradient(to right, black 85%, transparent 100%);
          -webkit-mask-image: linear-gradient(to right, black 85%, transparent 100%);
        }

        .hero-ribbon-inner::-webkit-scrollbar {
          display: none;
        }

        .hero-ribbon-title {
          font-size: 13.5px;
          font-weight: 600;
          color: var(--tinta);
          white-space: nowrap;
          flex-shrink: 0;
          margin-right: 4px;
        }

        .hero-ribbon-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--kertas);
          border: 1px solid var(--garis);
          padding: 8px 12px;
          min-height: 44px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 500;
          color: var(--tinta);
          text-decoration: none;
          white-space: nowrap;
          flex-shrink: 0;
          transition: all 0.18s ease;
        }

        .hero-ribbon-chip:hover {
          border-color: var(--biru);
          color: var(--biru);
          background: var(--biru-muda);
        }

        @media (max-width: 1023px) {
          .hero-section {
            padding-top: 80px;
          }
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .hero-who {
            display: flex;
          }
          .hero-overlap-card {
            display: none;
          }
          .hero-facts-row {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            margin-top: 28px;
          }
        }
      `}</style>

      <Container>
        <div className="hero-grid">
          {/* Kolom Kiri: 6 Kolom Teks & Aksi */}
          <div>
            <div className="hero-who">
              <span className="who-avatar-wrap">
                <img
                  src="/portrait-avatar.webp"
                  alt=""
                  width="52"
                  height="52"
                  decoding="async"
                />
              </span>
              <span className="who-text">
                <b>{hero.hello.title}</b>
                <span>{hero.hello.desc}</span>
              </span>
            </div>

            <h1 id="hero-title" className="hero-title-main">
              <span>{hero.headline1}</span>{' '}
              <span>{hero.headline2}</span>
            </h1>

            <p className="hero-lead">{hero.offer}</p>

            <div className="hero-cta-group">
              <TombolWA
                asLink
                sumber="hero"
                className="hero-btn-primary"
                onClick={() => track('wa_click', { location: 'hero' })}
              >
                <MessageCircle size={18} />
                <span>{hero.ctaPrimary}</span>
              </TombolWA>

              <a
                href="#work"
                className="hero-link-samples"
                onClick={handleScrollToWork}
              >
                <span>{hero.ctaSecondary}</span>
              </a>
            </div>

            <p className="hero-reassurance-note">{hero.reassurance}</p>

            <div className="hero-facts-row">
              {hero.facts.map((fact, idx) => (
                <div key={idx} className="hero-fact-item">
                  <b>{fact.title}</b>
                  <span>{fact.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom Kanan: 6 Kolom Komposisi Visual Berlapis */}
          <div
            className="hero-visual-col"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <div className="hero-browser-frame">
              <div className="hero-browser-bar">
                <div className="hero-browser-dots">
                  <div className="hero-dot" />
                  <div className="hero-dot" />
                  <div className="hero-dot" />
                </div>
                <span className="hero-browser-url">{currentCase.domain}</span>
              </div>

              <div className="hero-browser-canvas">
                {caseStudies.map((cs, idx) => (
                  <img
                    key={cs.slug}
                    src={cs.poster}
                    alt={cs.title[locale]}
                    className="hero-slide-img"
                    style={{
                      opacity: idx === activeSlide ? 1 : 0,
                      pointerEvents: idx === activeSlide ? 'auto' : 'none',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Label Kecil di bawah bingkai */}
            <div className="hero-browser-footer">
              <span style={{ fontSize: '13px', color: 'var(--abu)', fontWeight: 500 }}>
                {currentCase.title[locale]} ({currentCase.businessType[locale]})
              </span>
              <Link
                href={isEn ? `/en/contoh/${currentCase.slug}` : `/contoh/${currentCase.slug}`}
                className="hero-caption-link"
              >
                <span>{isEn ? 'Explore case study' : 'Lihat contoh ini'}</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {/* Kartu Foto Aldy Menumpuk di Sudut Kiri Bawah Bingkai */}
            <div className="hero-overlap-card" aria-hidden="true">
              <img
                src="/portrait.webp"
                alt="Aldy Alfarisy"
                className="hero-overlap-photo"
                width="180"
                height="170"
                loading="eager"
              />
              <div className="hero-overlap-info">
                <p className="hero-overlap-name">Aldy Alfarisy</p>
                <p className="hero-overlap-sub">Bandung, Indonesia</p>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Pita Bukti di Bawah Hero (Full-Bleed, Latar Putih) */}
      <div className="hero-proof-ribbon">
        <Container>
          <div className="hero-ribbon-inner" role="region" aria-label="Contoh sistem yang bisa dicoba">
            <span className="hero-ribbon-title">
              {isEn ? 'Available to test right now:' : 'Bisa Anda coba sekarang:'}
            </span>
            {caseStudies.map((cs) => (
              <Link
                key={cs.slug}
                href={isEn ? `/en/contoh/${cs.slug}` : `/contoh/${cs.slug}`}
                className="hero-ribbon-chip"
              >
                <span>{cs.title[locale]}</span>
                <ArrowRight size={12} style={{ opacity: 0.6 }} />
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </Section>
  );
}
