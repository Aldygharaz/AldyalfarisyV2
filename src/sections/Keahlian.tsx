import { useSyncExternalStore } from 'react';
import {
  WifiOff,
  Calculator,
  CalendarCheck,
  ShoppingBag,
  Users,
  GraduationCap,
  ArrowRight,
  Code,
} from 'lucide-react';
import { Section, Container, SectionHeader } from '../ui';
import { useLocale } from '../context/LocaleContext';
import { useViewMode } from '../context/ViewModeContext';
import { Link } from '../lib/router';

interface CapabilityCard {
  id: string;
  slug: string;
  projectId: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: { id: string; en: string };
  descOwner: { id: string; en: string };
  descTech: { id: string; en: string };
  stack: string[];
  poster: string;
  cols: number; // 7, 5, 4
  rows?: number;
}

const CAPABILITIES: CapabilityCard[] = [
  {
    id: 'offline',
    slug: 'kasir',
    projectId: 'sokara-pos-evo',
    icon: WifiOff,
    title: {
      id: 'Tetap jalan walau internet mati',
      en: 'Keeps running even without internet',
    },
    descOwner: {
      id: 'Kasir dan operasional tetap bisa melayani transaksi saat koneksi terputus, dan otomatis sinkron saat internet kembali.',
      en: 'POS and floor operations keep processing transactions even offline, syncing automatically when connectivity returns.',
    },
    descTech: {
      id: 'Offline-first PWA, IndexedDB storage engine, background sync queue, optimistic updates.',
      en: 'Offline-first PWA, IndexedDB storage engine, background sync queue, optimistic UI updates.',
    },
    stack: ['React 19', 'Zustand', 'IndexedDB', 'TailwindCSS'],
    poster: '/images/kasus/kasir/utama-800.webp',
    cols: 7,
    rows: 2,
  },
  {
    id: 'accounting',
    slug: 'pembukuan',
    projectId: 'sokara-accounting',
    icon: Calculator,
    title: {
      id: 'Pembukuan yang rapi dan saling cocok',
      en: 'Bookkeeping that always balances',
    },
    descOwner: {
      id: 'Catatan keuangan otomatis seimbang dengan audit trail transparan dan validasi jurnal ketat.',
      en: 'Automated double-entry balancing with transparent audit trails and strict journal validation.',
    },
    descTech: {
      id: 'Validasi entri ganda, Decimal.js precision math, SHA-256 cryptographic audit trail.',
      en: 'Double-entry validation, Decimal.js precision math, SHA-256 cryptographic audit trail.',
    },
    stack: ['React 19', 'Zustand 5', 'Decimal.js', 'Web Crypto API'],
    poster: '/images/kasus/pembukuan/utama-800.webp',
    cols: 5,
  },
  {
    id: 'booking',
    slug: 'booking-spa',
    projectId: 'sokara-sanctuary',
    icon: CalendarCheck,
    title: {
      id: 'Booking yang tidak bentrok',
      en: 'Conflict-free appointment booking',
    },
    descOwner: {
      id: 'Jadwal terapis, ruangan, dan slot pelanggan terkunci otomatis tanpa risiko bentrok ganda.',
      en: 'Therapist schedules, private suites, and client slots lock automatically without double-booking.',
    },
    descTech: {
      id: 'Multi-resource availability validation, dynamic slot allocation, conflict-free state.',
      en: 'Multi-resource availability validation, dynamic slot allocation, conflict-free state machine.',
    },
    stack: ['Next.js', 'TypeScript', 'TailwindCSS'],
    poster: '/images/kasus/booking-spa/utama-800.webp',
    cols: 5,
  },
  {
    id: 'store',
    slug: 'toko-online',
    projectId: 'kavana-lifestyle',
    icon: ShoppingBag,
    title: {
      id: 'Toko online dengan promo dan checkout',
      en: 'Online storefront with promos & checkout',
    },
    descOwner: {
      id: 'Katalog responsif, kalkulasi keranjang instan, kode promo, dan alur checkout WhatsApp yang mulus.',
      en: 'Responsive catalog, instant cart math, coupon codes, and seamless WhatsApp checkout flow.',
    },
    descTech: {
      id: 'Snapshot harga pesanan, server-side validation, WhatsApp order payload builder.',
      en: 'Order price snapshots, server-side validation, WhatsApp checkout payload builder.',
    },
    stack: ['Next.js 16', 'TypeScript', 'Prisma ORM', 'SQLite'],
    poster: '/images/kasus/toko-online/utama-800.webp',
    cols: 4,
  },
  {
    id: 'hrms',
    slug: 'absensi-gaji',
    projectId: 'sokara-hrms',
    icon: Users,
    title: {
      id: 'Absensi, gaji, dan data operasional',
      en: 'HR, payroll & operational records',
    },
    descOwner: {
      id: 'Kelola shift kerja, kalkulasi komponen upah transparan, dan kelola arsip operasional di satu sistem.',
      en: 'Manage work shifts, calculate transparent wages, and maintain unified operational employee records.',
    },
    descTech: {
      id: 'Role-based access control (RBAC), multi-tier wage calculator, shift scheduling matrix.',
      en: 'Role-based access control (RBAC), multi-tier wage calculator, shift scheduling matrix.',
    },
    stack: ['React', 'TypeScript', 'TailwindCSS'],
    poster: '/images/kasus/absensi-gaji/utama-800.webp',
    cols: 4,
  },
  {
    id: 'lms',
    slug: 'kelas-online',
    projectId: 'sokara-lms',
    icon: GraduationCap,
    title: {
      id: 'Kelas online dan materi belajar',
      en: 'Online academy & learning modules',
    },
    descOwner: {
      id: 'Platform materi terstruktur dengan pelacakan progres siswa, modul bertahap, dan kuis mandiri.',
      en: 'Structured learning platform with progress tracking, step-by-step modules, and quizzes.',
    },
    descTech: {
      id: 'Granular lesson progress tracker, state persistence, instructor-student role hierarchy.',
      en: 'Granular lesson progress tracker, state persistence, instructor-student role hierarchy.',
    },
    stack: ['Next.js', 'TypeScript', 'TailwindCSS'],
    poster: '/images/kasus/kelas-online/utama-800.webp',
    cols: 4,
  },
];

export default function Keahlian() {
  const { locale } = useLocale();
  const { viewMode, setViewMode } = useViewMode();
  const isSwActive = useSyncExternalStore(
    (onStoreChange) => {
      if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return () => {};
      navigator.serviceWorker.addEventListener('controllerchange', onStoreChange);
      return () => navigator.serviceWorker.removeEventListener('controllerchange', onStoreChange);
    },
    () => typeof navigator !== 'undefined' && 'serviceWorker' in navigator && !!navigator.serviceWorker?.controller,
    () => false
  );

  const isTech = viewMode === 'teknis';



  return (
    <Section tone="putih" id="keahlian" className="keahlian-section" aria-labelledby="keahlian-title">
      <style>{`
        .keahlian-bento-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--ruang-kartu);
          align-items: stretch;
        }

        @media (min-width: 1024px) {
          .keahlian-bento-grid {
            grid-template-columns: repeat(12, minmax(0, 1fr));
            gap: 24px;
          }

          .bento-col-7 {
            grid-column: span 7;
            grid-row: span 2;
            display: flex;
            flex-direction: column;
          }
          .bento-col-7 .bento-poster-preview {
            flex: 1;
            min-height: 280px;
          }
          .bento-col-7 .bento-poster-preview img {
            height: 100%;
            object-fit: contain;
            background: #0f172a;
          }
          .bento-col-5 {
            grid-column: span 5;
          }
          .bento-col-4 {
            grid-column: span 4;
          }
        }

        .bento-card {
          background: var(--kertas);
          border: 1px solid var(--garis);
          border-radius: var(--radius-card, 16px);
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          height: 100%;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
          position: relative;
          overflow: hidden;
        }

        .bento-card:hover {
          border-color: var(--biru-muda);
          box-shadow: 0 8px 24px -8px rgba(11, 23, 54, 0.08);
          transform: translateY(-2px);
        }

        .bento-icon-wrap {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: var(--biru-muda);
          color: var(--biru);
          display: grid;
          place-items: center;
          margin-bottom: 18px;
          flex-shrink: 0;
        }

        .bento-title {
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 600;
          color: var(--tinta);
          margin: 0 0 10px;
          line-height: 1.3;
        }

        .bento-desc {
          font-size: 14.5px;
          line-height: 1.55;
          color: var(--abu);
          margin: 0 0 16px;
          flex-grow: 0;
        }

        .bento-tech-desc {
          font-size: 14px;
          line-height: 1.5;
          color: var(--tinta);
          margin: 0 0 16px;
          flex-grow: 0;
          font-family: var(--font-mono);
          background: rgba(29, 78, 216, 0.05);
          padding: 8px 12px;
          border-radius: 8px;
          border-left: 3px solid var(--biru);
        }

        .bento-chips-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 20px;
        }

        .bento-chip {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--biru);
          background: var(--biru-muda);
          padding: 3px 8px;
          border-radius: 6px;
          font-weight: 500;
        }

        .bento-poster-preview {
          width: 100%;
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 16px;
          border: 1px solid var(--garis);
          background: #000;
          aspect-ratio: 16 / 9;
        }

        .bento-poster-preview img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          background: #0f172a;
          display: block;
          transition: transform 0.3s ease;
        }

        .bento-card:hover .bento-poster-preview img {
          transform: scale(1.03);
        }

        .bento-action-row {
          margin-top: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 12px;
        }

        .bento-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: transparent;
          border: none;
          color: var(--biru);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          min-height: 44px;
          padding: 8px 12px;
          transition: gap 0.18s ease;
        }

        .bento-link-btn:hover {
          gap: 10px;
          color: var(--tinta);
        }

        .keahlian-footer-note {
          margin-top: 36px;
          padding-top: 24px;
          border-top: 1px solid var(--garis);
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: flex-start;
          font-size: 14.5px;
          color: var(--abu);
        }

        @media (min-width: 768px) {
          .keahlian-footer-note {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }

        .keahlian-toggle-mode-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--kertas);
          border: 1px solid var(--garis);
          border-radius: 8px;
          min-height: 44px;
          padding: 10px 16px;
          font-size: 13.5px;
          font-weight: 600;
          line-height: 20px;
          white-space: nowrap;
          color: var(--tinta);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .keahlian-toggle-mode-btn:hover {
          background: var(--biru-muda);
          border-color: var(--biru);
          color: var(--biru);
        }
      `}</style>

      <Container>
        <SectionHeader
          title={locale === 'en' ? 'What I can build for your business' : 'Yang bisa saya bangun untuk usaha Anda'}
          lead={
            locale === 'en'
              ? 'Every capability below has a real live system you can test right now.'
              : 'Setiap kemampuan di bawah punya contoh sistem yang bisa Anda coba langsung.'
          }
        />

        <div className="keahlian-bento-grid">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            const colClass = `bento-col-${cap.cols}`;

            return (
              <article key={cap.id} className={`bento-card ${colClass}`}>
                <div className="bento-icon-wrap">
                  <Icon size={22} />
                </div>

                <h3 className="bento-title">{cap.title[locale]}</h3>

                {isTech ? (
                  <>
                    <p className="bento-tech-desc">{cap.descTech[locale]}</p>
                    <div className="bento-chips-row">
                      {cap.stack.map((s) => (
                        <span key={s} className="bento-chip">{s}</span>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="bento-desc">{cap.descOwner[locale]}</p>
                )}

                {cap.id === 'offline' && isSwActive && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '4px 10px',
                      background: 'var(--biru-muda)',
                      border: '1px solid rgba(37, 99, 235, 0.2)',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--biru)',
                      marginBottom: '12px',
                      width: 'fit-content',
                    }}
                  >
                    <span>
                      {locale === 'en'
                        ? 'Try turning off your internet, this site stays open.'
                        : 'Coba matikan internet Anda, situs ini tetap terbuka.'}
                    </span>
                  </div>
                )}

                {cap.poster && (
                  <div className="bento-poster-preview">
                    <img
                      src={cap.poster}
                      alt={cap.title[locale]}
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="bento-action-row">
                  <Link
                    href={locale === 'en' ? `/en/contoh/${cap.slug}` : `/contoh/${cap.slug}`}
                    className="bento-link-btn"
                  >
                    <span>{locale === 'en' ? 'Try this example' : 'Lihat contohnya'}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="keahlian-footer-note">
          <p style={{ margin: 0 }}>
            {locale === 'en'
              ? 'For technical teams: stack, design decisions, and verification steps are available in each demo view.'
              : 'Untuk tim teknis: stack, keputusan desain, dan pengujian tersedia di mode orang teknis.'}
          </p>

          <button
            type="button"
            className="keahlian-toggle-mode-btn"
            onClick={() => setViewMode(isTech ? 'pemilik' : 'teknis')}
          >
            <Code size={16} />
            <span>
              {isTech
                ? (locale === 'en' ? 'Switch to owner mode' : 'Ganti ke mode pemilik')
                : (locale === 'en' ? 'View in tech mode' : 'Lihat dalam mode teknis')}
            </span>
          </button>
        </div>
      </Container>
    </Section>
  );
}
