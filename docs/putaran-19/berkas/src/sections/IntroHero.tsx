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
import StatusJamKerja from '../ui/StatusJamKerja';
import styles from './IntroHero.module.css';

export default function IntroHero() {
  const { locale } = useLocale();
  const hero = content[locale].hero;
  const isEn = locale === 'en';

  const caseStudies = getAllCaseStudies();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const timerRef = useRef<number | null>(null);
  const hoverTimer = useRef<number | null>(null);

  const pratinjau = (idx: number) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      setIsHydrated(true);
      setIsPaused(true);
      setActiveSlide(idx);
    }, 120);
  };

  const lepas = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setIsPaused(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsHydrated(true);
    }, 4000);
    return () => {
      clearTimeout(timer);
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    };
  }, []);

  // Putaran 19: slide baru mulai berganti setelah interaksi pertama pengunjung (gulir, sentuh, klik, atau tombol).
  // Alasannya: browser berhenti mengukur LCP pada interaksi pertama. Kalau slide berganti sebelum itu,
  // slide kedua bisa tercatat sebagai "konten terbesar" di detik ke-9 dan LCP HP melonjak (terukur 9,5 detik).
  // Arahkan kursor ke chip "Coba langsung" tetap mengganti slide seperti biasa.
  const [isCalm, setIsCalm] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const PEMICU = ['pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart'] as const;
    const mulai = () => {
      setIsCalm(true);
      PEMICU.forEach((ev) => window.removeEventListener(ev, mulai));
    };
    PEMICU.forEach((ev) => window.addEventListener(ev, mulai, { passive: true, once: true }));
    return () => PEMICU.forEach((ev) => window.removeEventListener(ev, mulai));
  }, []);

  // Auto crossfade demo slides every 5s unless hovered/focused or reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !isCalm) return;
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
  }, [isCalm, isPaused, caseStudies.length]);

  const currentCase = caseStudies[activeSlide] || caseStudies[0];

  const handleScrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection('work');
  };

  return (
    <Section tone="kertas" className={styles.heroSection} id="introHero" aria-labelledby="hero-title">
      <Container className={styles.heroContainer}>
        <div className={styles.heroGrid}>
          {/* Kolom Kiri: 6 Kolom Teks & Aksi */}
          <div>
            <div className={styles.heroWho}>
              <span className={styles.whoAvatarWrap}>
                <img
                  src="/portrait-avatar.webp"
                  alt=""
                  width="48"
                  height="48"
                  decoding="async"
                />
              </span>
              <span className={styles.whoText}>
                <b>{hero.hello.title}</b>
                <span>{hero.hello.desc}</span>
              </span>
            </div>

            <h1 id="hero-title" className={styles.heroTitleMain}>
              <span>{hero.headline1}</span>{' '}
              <span>{hero.headline2}</span>
            </h1>

            <p className={styles.heroLead}>{hero.offer}</p>

            <div className={styles.heroCtaGroup}>
              <TombolWA
                asLink
                sumber="hero"
                className={styles.heroBtnPrimary}
                onClick={() => track('wa_click', { location: 'hero' })}
              >
                <MessageCircle size={18} />
                <span>{hero.ctaPrimary}</span>
              </TombolWA>

              <a
                href="#work"
                className={styles.heroLinkSamples}
                onClick={handleScrollToWork}
              >
                <span>{hero.ctaSecondary}</span>
              </a>
            </div>

            <StatusJamKerja className={styles.heroReassuranceNote} />

            <div className={styles.heroFactsRow}>
              {hero.facts.map((fact, idx) => (
                <div key={idx} className={styles.heroFactItem}>
                  <b>{fact.title}</b>
                  <span>{fact.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom Kanan: 6 Kolom Komposisi Visual Berlapis */}
          <div
            className={styles.heroVisualCol}
            data-hero-visual="true"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <div className={styles.browserFrame}>
              <div className={styles.browserBar}>
                <div className={styles.browserDots}>
                  <div className={styles.dot} />
                  <div className={styles.dot} />
                  <div className={styles.dot} />
                </div>
                <span className={styles.browserUrl}>{currentCase.domain}</span>
              </div>

              <div className={styles.browserCanvas}>
                {caseStudies.map((cs, idx) => {
                  if (idx > 0 && !isHydrated) return null;
                  return (
                    <img
                      key={cs.slug}
                      data-first={idx === 0 ? 'true' : undefined}
                      src={cs.poster800 || cs.poster}
                      srcSet={`${cs.poster800 || cs.poster} 800w, ${cs.poster} 1600w`}
                      sizes="(max-width: 768px) 100vw, 600px"
                      alt={cs.title[locale]}
                      className={styles.slideImg}
                      width="600"
                      height="340"
                      decoding={idx === 0 ? 'sync' : 'async'}
                      fetchPriority={idx === 0 ? 'high' : 'low'}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      style={{
                        opacity: idx === activeSlide ? 1 : 0,
                        pointerEvents: idx === activeSlide ? 'auto' : 'none',
                        transition: isHydrated ? 'opacity 600ms ease-in-out' : 'none',
                      }}
                    />
                  );
                })}
                <div
                  className={`${styles.progressBar} ${isPaused ? styles.progressBarPaused : ''}`}
                  key={activeSlide}
                />
              </div>
            </div>

            {/* Label Kecil di bawah bingkai */}
            <div className={styles.browserFooter}>
              <span className={styles.browserCaptionText}>
                {isEn
                  ? `Example: ${currentCase.title[locale].toLowerCase().replace(/\bpos\b/g, 'POS')} for ${currentCase.businessType[locale].toLowerCase()}`
                  : `Contoh: ${currentCase.title[locale].toLowerCase()} untuk ${currentCase.businessType[locale].toLowerCase()}`}
              </span>
              <Link
                href={isEn ? `/en/contoh/${currentCase.slug}` : `/contoh/${currentCase.slug}`}
                className={styles.captionLink}
              >
                <span>{isEn ? 'View' : 'Lihat'}</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {/* Putaran 19: kartu nama kecil di tepi bawah bingkai, tidak menutupi isi demo */}
            <div className={styles.overlapCard} aria-hidden="true">
              <img
                src="/portrait-avatar.webp"
                alt=""
                className={styles.overlapPhoto}
                width="44"
                height="44"
                loading="lazy"
              />
              <div className={styles.overlapInfo}>
                <p className={styles.overlapName}>Aldy Alfarisy</p>
                <p className={styles.overlapSub}>Bandung, Indonesia</p>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Pita Bukti di Bawah Hero (Full-Bleed, Latar Putih) */}
      <div className={styles.proofRibbon} data-pita-bukti="true">
        <Container>
          <div className={styles.ribbonInner} role="region" aria-label="Contoh sistem yang bisa dicoba">
            <span className={styles.ribbonTitle}>
              {isEn ? 'Try right now:' : 'Coba langsung:'}
            </span>
            {caseStudies.map((cs, idx) => (
              <Link
                key={cs.slug}
                href={isEn ? `/en/contoh/${cs.slug}` : `/contoh/${cs.slug}`}
                className={styles.ribbonChip}
                data-aktif={idx === activeSlide ? '1' : undefined}
                onMouseEnter={() => pratinjau(idx)}
                onFocus={() => pratinjau(idx)}
                onMouseLeave={lepas}
                onBlur={lepas}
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
