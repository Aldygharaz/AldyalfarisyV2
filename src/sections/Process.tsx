import { Check } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { Section } from '../ui/Section';
import { Container } from '../ui/Container';

export default function Process() {
  const { locale } = useLocale();
  const t = content[locale].process;

  return (
    <Section tone="putih" id="process" aria-labelledby="process-title" className="process-section">
      <style>{`
        .process-section {
          background: var(--putih);
        }

        .process-header {
          margin-bottom: var(--ruang-judul-isi);
        }

        .process-header h2 {
          font-family: var(--font-display);
          font-size: clamp(28px, 2.2vw + 16px, 44px);
          font-weight: 600;
          color: var(--tinta);
          line-height: 1.15;
          margin: 0;
        }

        .process-header p {
          color: var(--abu);
          font-size: 17px;
          margin-top: 10px;
          max-width: 50ch;
        }

        /* Desktop: 4 Horizontal Steps */
        .process-steps-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 28px;
          position: relative;
        }

        .process-step-item {
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .process-step-num {
          font-family: var(--font-display);
          font-size: 36px;
          font-weight: 700;
          color: var(--biru);
          line-height: 1;
          margin-bottom: 14px;
        }

        .process-step-title {
          font-family: var(--font-display);
          font-size: 19px;
          font-weight: 600;
          color: var(--tinta);
          margin-bottom: 8px;
          line-height: 1.25;
        }

        .process-step-desc {
          font-size: 14.5px;
          color: var(--abu);
          line-height: 1.55;
        }

        /* 3 Guarantees Row Below */
        .process-promises-row {
          margin-top: 64px;
          padding-top: 36px;
          border-top: 1px solid var(--garis);
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        .promise-col {
          display: flex;
          gap: 14px;
          align-items: flex-start;
        }

        .promise-check-icon {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #DCFCE7;
          color: #16A34A;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .promise-col h4 {
          font-family: var(--font-display);
          font-size: 16.5px;
          font-weight: 600;
          color: var(--tinta);
          margin-bottom: 4px;
        }

        .promise-col p {
          font-size: 14px;
          color: var(--abu);
          line-height: 1.5;
        }

        /* Yang Anda terima Box */
        .process-deliverables-box {
          margin-top: 56px;
          padding: 32px;
          background: var(--putih);
          border: 1px solid var(--garis);
          border-radius: 16px;
        }

        .deliverables-heading {
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 600;
          color: var(--tinta);
          margin-bottom: 20px;
        }

        .deliverables-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px 28px;
        }

        .deliverable-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 14.5px;
          color: var(--tinta);
          line-height: 1.5;
        }

        .deliverable-check {
          color: var(--biru);
          flex-shrink: 0;
          margin-top: 2px;
        }

        @media (max-width: 900px) {
          .process-steps-row {
            grid-template-columns: 1fr;
            gap: 32px;
            padding-left: 20px;
            border-left: 2px solid var(--garis);
          }
          .process-step-item {
            position: relative;
          }
          .deliverables-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }
          .process-deliverables-box {
            padding: 24px 20px;
          }
          .process-promises-row {
            grid-template-columns: 1fr;
            gap: 24px;
            margin-top: 48px;
          }
        }
      `}</style>

      <Container>
        <div className="process-header">
          <h2 id="process-title">{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        <div className="process-steps-row">
          {t.steps.map((step) => (
            <div key={step.num} className="process-step-item">
              <span className="process-step-num">{step.num}</span>
              <h3 className="process-step-title">{step.title}</h3>
              <p className="process-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Yang Anda terima */}
        <div className="process-deliverables-box">
          <h3 className="deliverables-heading">{t.deliverablesTitle}</h3>
          <div className="deliverables-grid">
            {t.deliverables.map((item, idx) => (
              <div key={idx} className="deliverable-item">
                <Check className="deliverable-check" size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="process-promises-row">
          {t.promises.map((promise, idx) => (
            <div key={idx} className="promise-col">
              <span className="promise-check-icon">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </span>
              <div>
                <h4>{promise.title}</h4>
                <p>{promise.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
