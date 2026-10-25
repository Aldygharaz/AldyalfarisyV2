import { useState } from 'react';
import { Check, ShieldCheck, Sparkles } from 'lucide-react';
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

  const [showPayDetail, setShowPayDetail] = useState(false);

  return (
    <Section tone="putih" id="paket" data-snap="true" aria-labelledby="packages-title" className={styles.sectionWrapper}>
      <Container>
        <div className={styles.headerWrap}>
          <SectionHeader
            title={isEn ? 'Choose your starting point' : 'Pilih titik mulainya'}
            lead={
              isEn
                ? 'I will send a price quote on WhatsApp once I understand your needs. Written upfront, so there are no surprise costs.'
                : 'Harga saya kirim lewat WhatsApp setelah tahu kebutuhan Anda. Harganya tertulis, jadi nggak ada biaya kejutan.'
            }
          />
        </div>

        {/* 3 Kartu Sama Tinggi, 3 Fitur Utama */}
        <div className={styles.pkgGrid}>
          {t.items.map((item, idx) => {
            const isMiddle = idx === 1;
            const visibleFeatures = item.features.slice(0, 3);

            return (
              <article
                key={item.id}
                className={`${styles.pkgCard} pkg-card ${isMiddle ? styles.pkgCardMiddle : ''}`}
                data-muncul=""
                style={{ '--urut': idx } as React.CSSProperties}
              >
                <div className={styles.cardMain}>
                  <h3 className={styles.pkgName}>{item.name}</h3>
                  <p className={styles.pkgDesc}>{item.desc}</p>
                  <p className={styles.pkgFit}>{item.fit}</p>

                  <ul className={styles.featuresList}>
                    {visibleFeatures.map((f) => (
                      <li key={f} className={styles.featureItem}>
                        <Check className={styles.checkIcon} size={16} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.actionBtnWrap}>
                  <TombolWA
                    sumber={`paket-${item.id}`}
                    paket={item.name}
                    className={`${styles.btnWaPaket} ${isMiddle ? '' : styles.btnWaPaketGaris}`}
                    onClick={() => {
                      onPackageChosen(item.id as PackageId, segment !== null || otherBusiness);
                      track('package_select', { package: item.id, location: 'packages' });
                    }}
                  >
                    <span>{isEn ? 'Ask for price' : 'Tanya harga'}</span>
                  </TombolWA>
                </div>
              </article>
            );
          })}
        </div>

        {/* Baris Bawah: Cara Bayar & Klien Pertama (G5: spasi sebelum Detail dan Tanya programnya) */}
        <div className={styles.bottomBannerRow}>
          <div className={styles.bottomBannerItem}>
            <ShieldCheck size={18} style={{ color: 'var(--biru)', flexShrink: 0 }} />
            <span>
              {isEn
                ? 'Down payment paid after price is agreed. If stopped midway, deposit for uncompleted work is refunded. '
                : 'DP dibayar setelah harga disepakati. Kalau berhenti di tengah jalan, uang untuk bagian yang belum dikerjakan saya kembalikan. '}
              <button
                type="button"
                className={styles.linkDetail}
                onClick={() => setShowPayDetail(!showPayDetail)}
              >
                {showPayDetail ? (isEn ? 'Close' : 'Tutup') : (isEn ? 'Detail' : 'Detail')}
              </button>
            </span>
          </div>

          <div className={`${styles.bottomBannerItem} pkg-first`}>
            <Sparkles size={16} style={{ color: '#F59E0B', flexShrink: 0 }} />
            <span>
              {isEn ? 'First client program: special discount. ' : 'Program klien pertama: potongan khusus. '}
              <TombolWA
                asLink
                sumber="klien-pertama"
                pesan={t.firstClient.waText}
                className={styles.linkDetail}
              >
                <span>{isEn ? 'Ask about this program' : 'Tanya programnya'}</span>
              </TombolWA>
            </span>
          </div>
        </div>

        {/* Detail Accordion Popover/Drawer */}
        {showPayDetail && (
          <div style={{ marginTop: '12px', padding: '16px 20px', background: 'var(--kertas)', borderRadius: '12px', fontSize: '14px', color: 'var(--tinta)', lineHeight: 1.6 }}>
            {t.payText}
          </div>
        )}
      </Container>
    </Section>
  );
}
