import { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { content } from '../locales/content';
import { WA_PHONE } from '../lib/whatsapp';
import { track } from '../lib/analytics';
import { Section } from '../ui/Section';
import { Container } from '../ui/Container';

interface FaqItem {
  readonly q: string;
  readonly a: string;
}

interface FaqGroup {
  readonly title: string;
  readonly items: readonly FaqItem[];
}

export default function FAQ() {
  const { locale } = useLocale();
  const faq = content[locale].faq;

  // Pertanyaan pertama terbuka default
  const [openKey, setOpenKey] = useState<string>('0-0');
  const [showAll, setShowAll] = useState(false);

  const totalQuestions = useMemo(() => {
    return faq.groups.reduce((acc, g) => acc + g.items.length, 0);
  }, [faq.groups]);

  // Saring 6 pertanyaan awal jika showAll masih false
  const displayedGroups = useMemo<readonly FaqGroup[]>(() => {
    if (showAll) return faq.groups;

    return faq.groups.map((group, gIdx) => {
      let filteredItems: readonly FaqItem[] = group.items;
      if (gIdx === 0) {
        // Berapa biayanya, Bayarnya gimana
        filteredItems = group.items.slice(0, 2);
      } else if (gIdx === 1) {
        // Berapa lama jadinya, Kalau sistemnya bermasalah
        filteredItems = group.items.slice(0, 2);
      } else if (gIdx === 2) {
        // Kerja sendirian & pakai AI (index 1), Data usaha saya (index 3)
        filteredItems = group.items.filter((_, idx) => idx === 1 || idx === 3);
      }
      return {
        title: group.title,
        items: filteredItems,
      };
    });
  }, [faq.groups, showAll]);

  const waText = locale === 'en'
    ? "Hi Aldy, I have a question about systems for my business. (web-faq)"
    : "Halo Aldy, saya mau tanya soal sistem untuk usaha saya. (web-faq)";

  return (
    <Section tone="kertas" id="faq" aria-labelledby="faq-title" className="faq-section">
      <style>{`
        .faq-section {
          background: var(--kertas);
        }

        .faq-layout {
          display: grid;
          gap: 40px;
        }

        @media (min-width: 960px) {
          .faq-layout {
            grid-template-columns: 360px 1fr;
            gap: 64px;
            align-items: flex-start;
          }
        }

        .faq-left {
          position: relative;
        }

        @media (min-width: 960px) {
          .faq-left {
            position: sticky;
            top: 104px;
          }
        }

        .faq-left h2 {
          font-family: var(--font-display);
          font-size: clamp(28px, 2.2vw + 16px, 44px);
          font-weight: 600;
          color: var(--tinta);
          line-height: 1.15;
          margin: 0;
        }

        .faq-ask-text {
          color: var(--abu);
          font-size: 16px;
          line-height: 1.5;
          margin: 14px 0 24px;
          max-width: 32ch;
        }

        .faq-wa-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border-radius: 12px;
          border: 1px solid var(--garis);
          background: var(--putih);
          color: var(--tinta);
          font-size: 15px;
          font-weight: 500;
          text-decoration: none;
          transition: background 0.18s ease, border-color 0.18s ease;
        }

        .faq-wa-btn:hover {
          border-color: var(--biru);
          background: var(--biru-muda);
          color: var(--biru);
        }

        .faq-right {
          display: flex;
          flex-direction: column;
          gap: 36px;
        }

        .faq-group {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .faq-group-title {
          font-family: var(--font-display);
          font-size: 16px;
          font-weight: 600;
          text-transform: none;
          letter-spacing: 0;
          color: var(--tinta);
          margin: 0 0 6px;
        }

        .faq-item {
          border-radius: 14px;
          border: 1px solid var(--garis);
          background: var(--putih);
          overflow: hidden;
          transition: border-color 0.18s ease;
        }

        .faq-item.is-open {
          border-color: color-mix(in srgb, var(--biru) 40%, var(--garis));
        }

        .faq-heading {
          margin: 0;
        }

        .faq-q-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 18px 20px;
          background: none;
          border: none;
          text-align: left;
          font-size: 16px;
          font-weight: 500;
          color: var(--tinta);
          cursor: pointer;
          line-height: 1.4;
        }

        .faq-q-btn:hover {
          color: var(--biru);
        }

        .faq-q-btn:focus-visible {
          outline: 2px solid var(--biru);
          outline-offset: -2px;
        }

        .faq-icon-box {
          flex-shrink: 0;
          color: var(--abu);
          display: grid;
          place-items: center;
          transition: transform 0.2s ease, color 0.2s ease;
        }

        .faq-item.is-open .faq-icon-box {
          color: var(--biru);
        }

        .faq-answer {
          padding: 0 20px 20px;
          color: var(--abu);
          font-size: 15px;
          line-height: 1.6;
        }

        .faq-show-more-row {
          margin-top: 12px;
        }

        .faq-show-more-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 12px;
          border: 1px solid var(--garis);
          background: var(--putih);
          color: var(--biru);
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.18s ease, border-color 0.18s ease;
        }

        .faq-show-more-btn:hover {
          background: var(--biru-muda);
          border-color: var(--biru);
        }
      `}</style>

      <Container>
        <div className="faq-layout">
          <div className="faq-left">
            <h2 id="faq-title">{faq.title}</h2>
            <p className="faq-ask-text">{faq.ask}</p>
            <a
              href={`https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="faq-wa-btn"
              onClick={() => track('wa_click', { location: 'faq' })}
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              <span>{locale === 'en' ? 'Ask on WhatsApp' : 'Tanya di WhatsApp'}</span>
            </a>
          </div>

          <div className="faq-right">
            {displayedGroups.map((group, gIdx) => (
              <div className="faq-group" key={group.title}>
                <h3 className="faq-group-title">{group.title}</h3>
                {group.items.map((item, iIdx) => {
                  const key = `${gIdx}-${iIdx}`;
                  const isOpen = openKey === key;

                  return (
                    <div className={`faq-item ${isOpen ? 'open is-open' : ''}`} key={item.q}>
                      <h4 className="faq-heading">
                        <button
                          type="button"
                          className="faq-q-btn faq-q"
                          id={`faq-q-${key}`}
                          aria-expanded={isOpen}
                          aria-controls={`faq-a-${key}`}
                          onClick={() => setOpenKey(isOpen ? '' : key)}
                        >
                          <span>{item.q}{'\n'}</span>
                          <span className="faq-icon-box" aria-hidden="true">
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </span>
                        </button>
                      </h4>
                      {isOpen && (
                        <div
                          className="faq-answer faq-a"
                          id={`faq-a-${key}`}
                          role="region"
                          aria-labelledby={`faq-q-${key}`}
                        >
                          <div className="faq-a-inner">
                            <p style={{ margin: 0 }}>{item.a}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}

            {!showAll && (
              <div className="faq-show-more-row">
                <button
                  type="button"
                  className="faq-show-more-btn"
                  onClick={() => setShowAll(true)}
                >
                  <span>{faq.showAll.replace('{n}', String(totalQuestions))}</span>
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
