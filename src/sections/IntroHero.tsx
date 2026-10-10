import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { track } from '../lib/analytics';
import { scrollToSection } from '../lib/whatsapp';
import { Section } from '../ui/Section';
import { Container } from '../ui/Container';

export default function IntroHero() {
  const { locale } = useLocale();
  const hero = content[locale].hero;
  const nav = content[locale].nav;

  const handleScrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection('work');
  };

  return (
    <Section tone="kertas" className="hero-section" id="introHero" aria-labelledby="hero-title">
      <style>{`
        .hero-section {
          padding-top: 104px; /* offset navbar */
          padding-bottom: 64px;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 56px;
          align-items: center;
        }

        .hero-who {
          display: none;
          align-items: center;
          gap: 14px;
          margin-bottom: 22px;
        }

        .who-avatar-wrap {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: var(--biru-muda);
          overflow: hidden;
          position: relative;
          flex-shrink: 0;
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
          font-size: 16px;
          display: block;
          line-height: 1.2;
          color: var(--tinta);
        }

        .who-text span {
          font-size: 13.5px;
          color: var(--abu);
          display: block;
        }

        .hero-title-main {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 60px;
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: var(--tinta);
          text-wrap: balance;
          margin: 0;
        }

        .hero-lead {
          font-size: 20px;
          color: var(--abu);
          margin-top: 22px;
          max-width: 34ch;
          line-height: 1.5;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-top: 32px;
          flex-wrap: wrap;
        }

        .hero-btn-primary {
          background: var(--biru);
          color: #ffffff;
          padding: 16px 28px;
          font-size: 16px;
          font-weight: 600;
          border-radius: 999px;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: transform 0.2s ease, opacity 0.2s ease;
        }

        .hero-btn-primary:hover {
          opacity: 0.94;
          transform: translateY(-1px);
        }

        .hero-link-samples {
          font-weight: 600;
          font-size: 16px;
          color: var(--tinta);
          border-bottom: 2px solid var(--biru);
          padding-bottom: 2px;
          text-decoration: none;
          cursor: pointer;
        }

        .hero-reassurance-note {
          margin-top: 18px;
          font-size: 14.5px;
          color: var(--abu);
          line-height: 1.4;
        }

        .hero-facts-row {
          display: flex;
          gap: 40px;
          margin-top: 40px;
          padding-top: 24px;
          border-top: 1px solid var(--garis);
          font-size: 14.5px;
          color: var(--abu);
        }

        .hero-fact-item b {
          display: block;
          color: var(--tinta);
          font-family: var(--font-display);
          font-size: 19px;
          font-weight: 600;
          margin-bottom: 2px;
        }

        /* Right Column: Portrait Panel */
        .hero-portrait-panel {
          position: relative;
          width: 100%;
          border-radius: 28px;
          background: linear-gradient(180deg, var(--biru-muda) 0%, #C9D8F7 100%);
          overflow: hidden;
          box-shadow: 0 20px 48px -16px rgba(15, 27, 45, 0.1);
          display: flex;
          flex-direction: column;
        }

        .hero-portrait-panel img {
          width: 100%;
          height: 440px;
          object-fit: contain;
          object-position: bottom center;
          pointer-events: none;
          display: block;
        }

        .hero-photo-caption {
          background: var(--putih);
          border-radius: 0 0 28px 28px;
          padding: 14px 20px;
          font-size: 14px;
          border-top: 1px solid var(--garis);
          z-index: 2;
        }

        .hero-photo-caption b {
          font-family: var(--font-display);
          font-size: 17px;
          font-weight: 600;
          display: block;
          color: var(--tinta);
        }

        .hero-photo-caption span {
          color: var(--abu);
          display: block;
          margin-top: 2px;
        }

        @media (min-width: 1024px) and (max-width: 1279px) {
          .hero-grid {
            grid-template-columns: 1.25fr 0.85fr;
            gap: 40px;
          }
          .hero-title-main {
            font-size: 50px;
          }
          .hero-portrait-panel img {
            height: 400px;
          }
        }

        @media (max-width: 1023px) {
          .hero-section {
            padding-top: 80px;
            padding-bottom: 40px;
          }
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .hero-who {
            display: flex;
          }
          .hero-title-main {
            font-size: 40px;
          }
          .hero-lead {
            font-size: 17.5px;
            margin-top: 16px;
          }
          .hero-cta-group {
            flex-direction: column;
            align-items: stretch;
            gap: 16px;
            margin-top: 26px;
          }
          .hero-btn-primary {
            justify-content: center;
          }
          .hero-link-samples {
            align-self: center;
            min-height: 44px;
            display: inline-flex;
            align-items: center;
          }
          .hero-portrait-panel {
            display: none;
          }
          .hero-facts-row {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            margin-top: 28px;
          }
          .hero-fact-item {
            flex: none;
          }
          .hero-fact-item b {
            font-size: 17px;
          }
        }
      `}</style>

      <Container>
        <div className="hero-grid">
          <div>
            <div className="hero-who">
              <span className="who-avatar-wrap">
                <img
                  src="/portrait-avatar.webp"
                  alt=""
                  width="44"
                  height="44"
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
              <a
                href={nav.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn-primary"
                onClick={() => track('wa_click', { location: 'hero' })}
              >
                {hero.ctaPrimary}
              </a>

              <a
                href="#work"
                className="hero-link-samples"
                onClick={handleScrollToWork}
              >
                {hero.ctaSecondary}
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

          <div className="hero-portrait-panel" aria-hidden="true">
            <img
              src="/portrait-cutout.webp"
              alt=""
              width="681"
              height="1024"
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero-photo-caption">
              <b>{hero.photoCaption.name}</b>
              <span>{hero.photoCaption.desc}</span>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
