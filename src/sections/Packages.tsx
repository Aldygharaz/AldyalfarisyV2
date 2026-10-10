import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useOrder, type PackageId } from '../context/OrderContext';
import { useSegment } from '../context/SegmentContext';
import { content } from '../locales/content';
import { track } from '../lib/analytics';
import { Section, Container, SectionHeader, TombolWA } from '../ui';
import styles from './Packages.module.css';

export default function Packages() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const { onPackageChosen, otherBusiness } = useOrder();
  const { segment } = useSegment();
  const t = content[locale].packages;

  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [showPayDetail, setShowPayDetail] = useState(false);

  const toggleCardFeatures = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Section tone="putih" id="paket" data-snap="true" aria-labelledby="packages-title" className={styles.sectionWrapper}>
      <Container>
        <div className={styles.headerWrap}>
          <SectionHeader title={t.title} lead={t.subtitle} />
        </div>

        {/* 3 Kartu Ringkas */}
        <div className={styles.pkgGrid}>
          {t.items.map((item, idx) => {
            const isMiddle = idx === 1;
            const isExpanded = !!expandedCards[item.id];
            // Tampilkan 3 fitur utama saat belum di-expand
            const visibleFeatures = isExpanded ? item.features : item.features.slice(0, 3);
            const hasMore = item.features.length > 3;

            return (
              <article
                key={item.id}
                className={`${styles.pkgCard} pkg-card ${isMiddle ? styles.pkgCardMiddle : ''}`}
              >
                {isMiddle && <span className={styles.pkgTag}>{t.middleTag}</span>}

                <div>
                  <h3 className={styles.pkgName}>{item.name}</h3>
                  <p className={styles.pkgDesc}>{item.desc}</p>

                  <div className={styles.priceBox}>
                    <MessageSquare size={16} style={{ color: 'var(--biru)', flexShrink: 0 }} />
                    <div>
                      <p className={styles.priceNote}>{t.priceNote || 'Harga lewat WhatsApp'}</p>
                      <p className={styles.priceSub}>{t.priceSub || 'Dibalas dengan gambaran tertulis'}</p>
                    </div>
                  </div>

                  <ul className={styles.featuresList}>
                    {visibleFeatures.map((f) => (
                      <li key={f} className={styles.featureItem}>
                        <Check className={styles.checkIcon} size={14} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {hasMore && (
                    <button
                      type="button"
                      className={styles.toggleDetailBtn}
                      onClick={() => toggleCardFeatures(item.id)}
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? (isEn ? 'Show fewer' : 'Lebih sedikit') : t.seeAll}</span>
                      {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    </button>
                  )}
                </div>

                <div className={styles.actionBtnWrap}>
                  <TombolWA
                    sumber={`package_${item.id}`}
                    paket={item.name}
                    className={styles.btnWaPaket}
                    onClick={() => {
                      onPackageChosen(item.id as PackageId, segment !== null || otherBusiness);
                      track('package_select', { package: item.id, location: 'packages' });
                    }}
                  >
                    <span>{t.askPrice}</span>
                  </TombolWA>
                </div>
              </article>
            );
          })}
        </div>

        {/* Baris Bawah: Cara Bayar & Klien Pertama */}
        <div className={styles.bottomBannerRow}>
          <div className={styles.bottomBannerItem}>
            <ShieldCheck size={16} style={{ color: 'var(--biru)' }} />
            <span>
              {isEn
                ? 'Down payment after scope & final price agreed. If stopped midway, remaining deposit returned.'
                : 'DP setelah harga final disepakati. Berhenti di tengah jalan, sisa dikembalikan.'}
              <button
                type="button"
                className={styles.linkDetail}
                onClick={() => setShowPayDetail(!showPayDetail)}
              >
                {showPayDetail ? (isEn ? 'Close' : 'Tutup') : (isEn ? 'Details' : 'Detail')}
              </button>
            </span>
          </div>

          <div className={`${styles.bottomBannerItem} pkg-first`}>
            <Sparkles size={15} style={{ color: '#F59E0B' }} />
            <span>
              {isEn ? 'First client program available.' : 'Program klien pertama: potongan khusus.'}
              <TombolWA
                asLink
                sumber="klien-pertama"
                pesan={t.firstClient.waText}
                className={styles.linkDetail}
              >
                <span>{t.firstClient.button || (isEn ? 'Ask' : 'Tanya')}</span>
              </TombolWA>
            </span>
          </div>
        </div>

        {/* Detail Accordion Popover/Drawer */}
        {showPayDetail && (
          <div style={{ marginTop: '8px', padding: '12px 16px', background: 'var(--kertas)', borderRadius: '10px', fontSize: '13px', color: 'var(--tinta)' }}>
            {t.payText}
          </div>
        )}
      </Container>
    </Section>
  );
}
