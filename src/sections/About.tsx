import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';

export default function About() {
  const { locale } = useLocale();
  const t = content[locale].about;

  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <style>{`
        .about-section {
          background: var(--putih);
          padding: 96px 0;
          border-top: 1px solid var(--garis);
          border-bottom: 1px solid var(--garis);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 64px;
          align-items: center;
        }

        .about-title {
          font-family: var(--font-display);
          font-size: 44px;
          font-weight: 600;
          color: var(--tinta);
          line-height: 1.15;
          letter-spacing: -0.015em;
          margin-bottom: 24px;
        }

        .about-story {
          display: flex;
          flex-direction: column;
          gap: 16px;
          font-size: 16.5px;
          color: var(--abu);
          line-height: 1.6;
          max-width: 54ch;
        }

        .about-signature {
          margin-top: 24px;
        }

        .about-signature b {
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 600;
          display: block;
          color: var(--tinta);
        }

        .about-signature span {
          font-size: 13.5px;
          color: var(--abu);
        }

        .about-photo-panel {
          position: relative;
          height: 440px;
          border-radius: 28px;
          background: linear-gradient(180deg, #E8F0FE 0%, #D8E6FC 100%);
          overflow: hidden;
          box-shadow: 0 16px 40px -16px rgba(15, 27, 45, 0.12);
          border: 1px solid var(--garis);
        }

        .about-photo-panel img {
          position: absolute;
          left: 50%;
          bottom: 0;
          transform: translateX(-50%);
          height: 100%;
          max-height: 440px;
          width: auto;
          object-fit: contain;
          pointer-events: none;
        }

        /* Timeline Horizontal */
        .about-timeline-row {
          margin-top: 72px;
          padding-top: 48px;
          border-top: 1px solid var(--garis);
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          position: relative;
        }

        .timeline-item {
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .timeline-year {
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 700;
          color: var(--biru);
          line-height: 1;
          margin-bottom: 8px;
        }

        .timeline-desc {
          font-size: 14px;
          color: var(--abu);
          line-height: 1.5;
        }

        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .about-photo-panel {
            height: 340px;
            order: -1;
          }
          .about-photo-panel img {
            height: 100%;
            max-height: 340px;
          }
          .about-title {
            font-size: 32px;
          }
          .about-timeline-row {
            grid-template-columns: 1fr;
            gap: 20px;
            margin-top: 48px;
            padding-top: 32px;
          }
        }
      `}</style>

      <div className="wrap">
        <div className="about-grid">
          <div>
            <h2 id="about-title" className="about-title">{t.title}</h2>
            <div className="about-story">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </div>
            <div className="about-signature">
              <b>{t.signature}</b>
              <span>{t.signatureRole}</span>
            </div>
          </div>

          <div className="about-photo-panel" aria-hidden="true">
            <img
              src="/portrait-about.webp"
              alt=""
              width="480"
              height="620"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="about-timeline-row">
          {t.timeline.map((item) => (
            <div key={item.year} className="timeline-item">
              <span className="timeline-year">{item.year}</span>
              <p className="timeline-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}