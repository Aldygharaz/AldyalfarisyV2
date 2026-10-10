import { useState } from 'react';
import { Check, ArrowUpRight, ChevronDown, ChevronUp, Calculator, Wallet, Handshake, MessageSquare } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useOrder, type PackageId } from '../context/OrderContext';
import { useSegment } from '../context/SegmentContext';
import { content } from '../locales/content';
import { track } from '../lib/analytics';
import { Section } from '../ui/Section';
import { Container } from '../ui/Container';
import { TombolWA } from '../ui/TombolWA';

const SAMPLE_WEBSITE_URL = '/contoh-website/kedai-kopi/';

export default function Packages() {
  const { locale } = useLocale();
  const { pkg, onPackageChosen, otherBusiness } = useOrder();
  const { segment } = useSegment();
  const t = content[locale].packages;

  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [showPayDetail, setShowPayDetail] = useState(false);
  const [showFirstClientDetail, setShowFirstClientDetail] = useState(false);

  const toggleCardFeatures = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Extract first sentence of firstClient text
  const firstClientText = t.firstClient.text;
  const dotIndex = firstClientText.indexOf('.');
  const firstClientShort = dotIndex !== -1 ? firstClientText.slice(0, dotIndex + 1) : firstClientText;
  const firstClientRemaining = dotIndex !== -1 ? firstClientText.slice(dotIndex + 1).trim() : '';

  return (
    <Section tone="putih" id="paket" aria-labelledby="packages-title" className="pkg-section">
      <style>{`
        .pkg-section {
          background: var(--putih);
        }

        .pkg-header {
          margin-bottom: var(--ruang-judul-isi);
        }

        .pkg-header h2 {
          font-family: var(--font-display);
          font-size: clamp(28px, 2.2vw + 16px, 44px);
          font-weight: 600;
          color: var(--tinta);
          line-height: 1.15;
          margin: 0;
        }

        .pkg-header p {
          color: var(--abu);
          font-size: 17px;
          margin-top: 10px;
          max-width: 54ch;
        }

        .pkg-grid {
          display: grid;
          gap: var(--ruang-kartu);
          align-items: stretch;
        }

        @media (min-width: 900px) {
          .pkg-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .pkg-card {
          position: relative;
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: 32px 26px 26px;
          border-radius: 20px;
          border: 1px solid var(--garis);
          background: var(--putih);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .pkg-card.is-middle {
          border: 2px solid var(--biru);
          box-shadow: 0 16px 36px -12px rgba(29, 78, 216, 0.18);
        }

        .pkg-card.is-selected {
          outline: 3px solid var(--biru-muda);
          outline-offset: 2px;
        }

        .pkg-tag {
          position: absolute;
          top: -13px;
          left: 24px;
          padding: 4px 12px;
          border-radius: 100px;
          background: var(--biru);
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        .pkg-name {
          font-family: var(--font-display);
          font-size: 24px;
          font-weight: 600;
          color: var(--tinta);
          margin: 0 0 8px;
        }

        .pkg-desc {
          font-size: 15px;
          line-height: 1.5;
          color: var(--abu);
          margin: 0 0 20px;
          min-height: 44px;
        }

        .pkg-price-box {
          padding: 14px 18px;
          border-radius: 14px;
          background: var(--kertas);
          border: 1px solid var(--garis);
          margin-bottom: 22px;
          min-height: 68px;
          display: flex;
          align-items: center;
        }

        .pkg-price-row {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .pkg-price-icon {
          color: var(--biru);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .pkg-price-note {
          font-size: 15px;
          font-weight: 600;
          color: var(--tinta);
          margin: 0;
          line-height: 1.3;
        }

        .pkg-price-sub {
          font-size: 13px;
          color: var(--abu);
          margin: 2px 0 0;
          line-height: 1.35;
        }

        .pkg-features {
          list-style: none;
          padding: 0;
          margin: 0 0 16px;
          display: grid;
          gap: 12px;
        }

        .pkg-features li {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          font-size: 15px;
          line-height: 1.45;
          color: var(--tinta);
        }

        .pkg-check {
          flex-shrink: 0;
          margin-top: 3px;
          color: var(--biru);
        }

        .pkg-see-all-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 500;
          color: var(--biru);
          background: none;
          border: none;
          min-height: 44px;
          padding: 8px 12px;
          cursor: pointer;
          margin-bottom: 24px;
          text-align: left;
        }

        .pkg-see-all-btn:hover {
          text-decoration: underline;
        }

        .pkg-actions {
          margin-top: auto;
          display: grid;
          gap: 10px;
        }

        .pkg-actions .btn {
          width: 100%;
          justify-content: center;
        }

        .pkg-example {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          min-height: 44px;
          font-size: 14px;
          font-weight: 500;
          color: var(--biru);
          text-decoration: underline;
          text-underline-offset: 4px;
        }

        /* Combined Payment & Drivers Banner */
        .pkg-pay-box {
          margin-top: 24px;
          padding: 20px 24px;
          border-radius: 16px;
          border: 1px solid var(--garis);
          background: var(--putih);
        }

        .pkg-pay-main {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        @media (min-width: 768px) {
          .pkg-pay-main {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 24px;
          }
        }

        .pkg-pay-line {
          font-size: 15px;
          line-height: 1.5;
          color: var(--tinta);
          margin: 0;
          flex: 1;
        }

        .pkg-pay-toggle {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 600;
          color: var(--biru);
          background: none;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          min-height: 44px;
          padding: 8px 12px;
        }

        .pkg-pay-toggle:hover {
          text-decoration: underline;
        }

        .pkg-pay-details {
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid var(--garis);
          display: grid;
          gap: 20px;
        }

        @media (min-width: 900px) {
          .pkg-pay-details {
            grid-template-columns: repeat(2, 1fr);
            gap: 32px;
          }
        }

        .pkg-detail-block {
          display: flex;
          gap: 14px;
          align-items: flex-start;
        }

        .pkg-detail-icon {
          flex-shrink: 0;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          background: var(--biru-muda);
          color: var(--biru);
        }

        .pkg-detail-title {
          font-size: 15px;
          font-weight: 600;
          color: var(--tinta);
          margin: 0 0 6px;
        }

        .pkg-detail-text {
          font-size: 14px;
          line-height: 1.55;
          color: var(--abu);
          margin: 0;
        }

        .pkg-drivers-list {
          list-style: disc;
          padding-left: 18px;
          margin: 0 0 8px;
          display: grid;
          gap: 4px;
          font-size: 14px;
          color: var(--tinta);
        }

        /* First client thin ribbon */
        .pkg-ribbon {
          margin-top: 16px;
          padding: 16px 20px;
          border-radius: 16px;
          border: 1px solid color-mix(in srgb, var(--biru) 24%, var(--garis));
          background: var(--biru-muda);
        }

        .pkg-ribbon-head {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        @media (min-width: 860px) {
          .pkg-ribbon-head {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
          }
        }

        .pkg-ribbon-left {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
        }

        .pkg-ribbon-icon {
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: var(--putih);
          color: var(--biru);
          display: grid;
          place-items: center;
        }

        .pkg-ribbon-title {
          font-size: 15px;
          font-weight: 600;
          color: var(--tinta);
          margin: 0;
        }

        .pkg-ribbon-desc {
          font-size: 14px;
          color: var(--abu);
          margin: 2px 0 0;
          line-height: 1.4;
        }

        .pkg-ribbon-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .pkg-ribbon-details {
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px solid color-mix(in srgb, var(--biru) 20%, transparent);
          font-size: 14px;
          line-height: 1.55;
          color: var(--tinta);
        }
      `}</style>

      <Container>
        <div className="pkg-header">
          <h2 id="packages-title">{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        <div className="pkg-grid">
          {t.items.map((item, idx) => {
            const isMiddle = idx === 1;
            const isExpanded = !!expandedCards[item.id];
            const visibleFeatures = isExpanded ? item.features : item.features.slice(0, 4);
            const hasMore = item.features.length > 4;

            return (
              <article
                key={item.id}
                className={`pkg-card ${isMiddle ? 'is-middle' : ''} ${pkg === item.id ? 'is-selected' : ''}`}
              >
                {isMiddle && <span className="pkg-tag">{t.middleTag}</span>}
                <h3 className="pkg-name">{item.name}</h3>
                <p className="pkg-desc">{item.desc}</p>
                <div className="pkg-price-box">
                  <div className="pkg-price-row">
                    <MessageSquare className="w-4 h-4 pkg-price-icon" aria-hidden="true" />
                    <div>
                      <p className="pkg-price-note">{t.priceNote || 'Harga lewat WhatsApp'}</p>
                      <p className="pkg-price-sub">{t.priceSub || 'Dibalas dengan gambaran tertulis'}</p>
                    </div>
                  </div>
                </div>

                <div className="pkg-example-slot" style={{ minHeight: '28px', margin: '4px 0 10px' }}>
                  {item.id === 'website' && (
                    <a className="pkg-example" href={SAMPLE_WEBSITE_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13.5px', fontWeight: 500, color: 'var(--biru)' }}>
                      {t.example} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <ul className="pkg-features">
                  {visibleFeatures.map((f) => (
                    <li key={f}>
                      <Check className="pkg-check w-4 h-4" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                {hasMore && (
                  <button
                    type="button"
                    className="pkg-see-all-btn"
                    onClick={() => toggleCardFeatures(item.id)}
                    aria-expanded={isExpanded}
                  >
                    <span>{t.seeAll}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                )}

                <div className="pkg-actions">
                  <TombolWA
                    sumber={`package_${item.id}`}
                    paket={item.name}
                    className={`btn ${isMiddle ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => {
                      onPackageChosen(item.id as PackageId, segment !== null || otherBusiness);
                      track('package_select', { package: item.id, location: 'packages' });
                      track('wa_click', { location: `package_${item.id}` });
                    }}
                  >
                    {t.askPrice || 'Tanya harga paket ini'}
                  </TombolWA>
                </div>
              </article>
            );
          })}
        </div>

        {/* Combined payment line + drivers disclosure */}
        <div className="pkg-pay-box">
          <div className="pkg-pay-main">
            <p className="pkg-pay-line">{t.payLine}</p>
            <button
              type="button"
              className="pkg-pay-toggle"
              onClick={() => setShowPayDetail((prev) => !prev)}
              aria-expanded={showPayDetail}
            >
              <span>{t.payDetail}</span>
              {showPayDetail ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {showPayDetail && (
            <div className="pkg-pay-details">
              <div className="pkg-detail-block">
                <span className="pkg-detail-icon" aria-hidden="true">
                  <Calculator className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="pkg-detail-title">{t.driversTitle}</h4>
                  <ul className="pkg-drivers-list">
                    {t.drivers.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <p className="pkg-detail-text">{t.driversNote}</p>
                </div>
              </div>

              <div className="pkg-detail-block">
                <span className="pkg-detail-icon" aria-hidden="true">
                  <Wallet className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="pkg-detail-title">{t.payTitle}</h4>
                  <p className="pkg-detail-text">{t.payText}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Thin Ribbon: Program Klien Pertama */}
        <div className="pkg-ribbon">
          <div className="pkg-ribbon-head">
            <div className="pkg-ribbon-left">
              <span className="pkg-ribbon-icon" aria-hidden="true">
                <Handshake className="w-4 h-4" />
              </span>
              <div>
                <h4 className="pkg-ribbon-title">{t.firstClient.title}</h4>
                <p className="pkg-ribbon-desc">{firstClientShort}</p>
              </div>
            </div>

            <div className="pkg-ribbon-actions">
              {firstClientRemaining && (
                <button
                  type="button"
                  className="pkg-pay-toggle"
                  onClick={() => setShowFirstClientDetail((prev) => !prev)}
                  aria-expanded={showFirstClientDetail}
                >
                  <span>{showFirstClientDetail ? 'Tutup' : 'Detail'}</span>
                  {showFirstClientDetail ? (
                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              )}
              <TombolWA
                sumber="first_client"
                pesan={t.firstClient.waText}
                className="btn btn-primary btn-sm"
                onClick={() => track('wa_click', { location: 'first_client' })}
              >
                {t.firstClient.button}
              </TombolWA>
            </div>
          </div>

          {showFirstClientDetail && firstClientRemaining && (
            <div className="pkg-ribbon-details">
              <p style={{ margin: 0 }}>{firstClientRemaining}</p>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
