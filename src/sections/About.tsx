import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { Section } from '../ui/Section';
import { Container } from '../ui/Container';

export default function About() {
  const { locale } = useLocale();
  const t = content[locale].about;

  return (
    <Section tone="kertas" id="about" aria-labelledby="about-title" className="about-section">
      <style>{`
        .about-section {
          background: var(--kertas);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 64px;
          align-items: center;
        }

        .about-title {
          font-family: var(--font-display);
          font-size: clamp(28px, 2.2vw + 16px, 44px);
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
          max-width: 440px;
          width: 100%;
          aspect-ratio: 4 / 5;
          margin: 0 auto;
          border-radius: 28px;
          background: linear-gradient(180deg, var(--biru-muda) 0%, #D8E6FC 100%);
          overflow: hidden;
          box-shadow: 0 16px 40px -16px rgba(15, 27, 45, 0.12);
          border: 1px solid var(--garis);
        }

        .about-photo-panel img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 15%;
          pointer-events: none;
          display: block;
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
            max-width: 380px;
            order: -1;
          }
          .about-photo-panel img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: 50% 0%;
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

        /* AI Flow Section */
        .about-ai-flow {
          margin-top: 72px;
          padding-top: 48px;
          border-top: 1px solid var(--garis);
        }

        .ai-flow-heading {
          font-family: var(--font-display);
          font-size: 24px;
          font-weight: 600;
          color: var(--tinta);
          margin-bottom: 24px;
        }

        .ai-flow-steps {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
        }

        .ai-flow-card {
          background: var(--kertas);
          border: 1px solid var(--garis);
          border-radius: 12px;
          padding: 20px 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ai-flow-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .ai-flow-num {
          font-family: var(--font-display);
          font-size: 16px;
          font-weight: 700;
          color: var(--abu);
        }

        .ai-flow-who {
          font-size: 12px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 999px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .badge-anda {
          background: var(--biru-muda);
          color: var(--biru);
        }

        .badge-saya {
          background: #EDE9FE;
          color: #6D28D9;
        }

        .badge-ai {
          background: #FEF3C7;
          color: #B45309;
        }

        .ai-flow-step-title {
          font-size: 14px;
          line-height: 1.45;
          color: var(--tinta);
          margin: 0;
          font-weight: 500;
        }

        .ai-flow-note {
          margin-top: 24px;
          font-size: 14px;
          color: var(--abu);
          line-height: 1.5;
          padding: 14px 18px;
          background: var(--kertas);
          border-left: 3px solid var(--biru);
          border-radius: 0 8px 8px 0;
        }

        @media (max-width: 900px) {
          .ai-flow-steps {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }
      `}</style>

      <Container>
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

        {/* Cara Saya Bekerja dengan AI (aiFlow) */}
        {content[locale].aiFlow && (
          <div className="about-ai-flow">
            <h3 className="ai-flow-heading">{content[locale].aiFlow.title}</h3>

            <div className="ai-flow-steps">
              {content[locale].aiFlow.steps.map((step, idx) => {
                let badgeClass = 'badge-saya';
                if (step.who === 'Anda' || step.who === 'You') badgeClass = 'badge-anda';
                if (step.who === 'AI') badgeClass = 'badge-ai';

                return (
                  <div key={idx} className="ai-flow-card">
                    <div className="ai-flow-card-top">
                      <span className="ai-flow-num">{idx + 1}</span>
                      <span className={`ai-flow-who ${badgeClass}`}>{step.who}</span>
                    </div>
                    <p className="ai-flow-step-title">{step.title}</p>
                  </div>
                );
              })}
            </div>

            <p className="ai-flow-note">{content[locale].aiFlow.note}</p>
          </div>
        )}
      </Container>
    </Section>
  );
}