import { Check } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';

export default function Process() {
  const { locale } = useLocale();
  const t = content[locale].process;

  return (
    <section className="section process-section" id="process" aria-labelledby="process-title">
      <style>{`
        .process-section {
          padding-top: 88px;
          padding-bottom: 88px;
        }

        .process-header {
          margin-bottom: 56px;
        }

        .process-header h2 {
          font-family: var(--font-display);
          font-size: 38px;
          font-weight: 600;
          color: var(--tinta);
          line-height: 1.15;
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
          .process-promises-row {
            grid-template-columns: 1fr;
            gap: 24px;
            margin-top: 48px;
          }
        }
      `}</style>

      <div className="wrap">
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
      </div>
    </section>
  );
}
