import { useId, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useOrder, type PackageId } from '../context/OrderContext';
import { useSegment } from '../context/SegmentContext';
import { content } from '../locales/content';
import { track } from '../lib/analytics';
import { Section, Container, SectionHeader, TombolWA } from '../ui';
import styles from './Packages.module.css';

// Putaran 20 (Claude): kartu kotak diganti daftar layanan bergaris tipis.
// Satu baris = nomor, nama, satu kalimat, tiga poin pendek, dan "Tanya harga".
// Seluruh baris bisa diklik (tombolnya diregangkan lewat ::after), jadi target sentuh besar di HP.
// Kelas pkg-card dan pkg-first tetap dipakai karena dibaca tests/smoke.cjs.
export default function Packages() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const { onPackageChosen, otherBusiness } = useOrder();
  const { segment } = useSegment();
  const t = content[locale].packages;
  const detailId = useId();

  const [showPayDetail, setShowPayDetail] = useState(false);

  return (
    <Section tone="putih" id="paket" data-snap="true" aria-labelledby="packages-title" className={styles.sectionWrapper}>
      <Container>
        <div className={styles.headerWrap}>
          <SectionHeader titleId="packages-title" title={t.title} lead={t.subtitle} />
        </div>

        <ol className={styles.daftar}>
          {t.items.map((item, idx) => (
            <li
              key={item.id}
              className={`${styles.baris} pkg-card`}
              data-muncul=""
              style={{ '--urut': idx } as React.CSSProperties}
            >
              <span className={styles.nomor} aria-hidden="true">{String(idx + 1).padStart(2, '0')}</span>

              <div className={styles.inti}>
                <h3 className={styles.nama}>{item.name}</h3>
                <p className={styles.desk}>{item.desc}</p>
              </div>

              <ul className={styles.poin}>
                {item.features.slice(0, 3).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <TombolWA
                sumber={`paket-${item.id}`}
                paket={item.name}
                variant="teks"
                className={styles.aksi}
                ariaLabel={isEn ? `Ask the price of ${item.name}` : `Tanya harga ${item.name}`}
                onClick={() => {
                  onPackageChosen(item.id as PackageId, segment !== null || otherBusiness);
                  track('package_select', { package: item.id, location: 'packages' });
                }}
              >
                <span>{t.askPrice}</span>
                <span className={styles.panah} aria-hidden="true">
                  <ArrowRight size={16} />
                </span>
              </TombolWA>
            </li>
          ))}
        </ol>

        <div className={styles.catatan}>
          <p className={styles.catatanItem}>
            <span>{t.payLine} </span>
            <button
              type="button"
              className={styles.tautan}
              aria-expanded={showPayDetail}
              aria-controls={detailId}
              onClick={() => setShowPayDetail((v) => !v)}
            >
              {showPayDetail ? (isEn ? 'Close' : 'Tutup') : 'Detail'}
            </button>
          </p>

          <p className={`${styles.catatanItem} pkg-first`}>
            <span>{t.firstClient.title} </span>
            <TombolWA asLink sumber="klien-pertama" pesan={t.firstClient.waText} className={styles.tautan}>
              <span>{t.firstClient.button}</span>
            </TombolWA>
          </p>
        </div>

        <div id={detailId} className={styles.detail} data-buka={showPayDetail ? '1' : undefined} hidden={!showPayDetail}>
          <p>{t.payText}</p>
        </div>
      </Container>
    </Section>
  );
}
