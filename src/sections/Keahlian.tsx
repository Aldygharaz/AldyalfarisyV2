import { useState } from 'react';
import {
  WifiOff,
  Calculator,
  CalendarCheck,
  ShoppingBag,
  Users,
  GraduationCap,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { Section, Container, SectionHeader } from '../ui';
import { useLocale } from '../context/LocaleContext';
import { useViewMode } from '../context/ViewModeContext';
import { Link } from '../lib/router';
import styles from './Keahlian.module.css';

interface CapabilityCard {
  id: string;
  slug: string;
  projectId: string;
  icon: React.ComponentType<{ size?: number }>;
  title: { id: string; en: string };
  descOwner: { id: string; en: string };
  descTech: { id: string; en: string };
  stack: string[];
  poster: string;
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
  },
  {
    id: 'accounting',
    slug: 'pembukuan',
    projectId: 'sokara-accounting',
    icon: Calculator,
    title: {
      id: 'Pembukuan rapi dan cocok',
      en: 'Bookkeeping that always balances',
    },
    descOwner: {
      id: 'Catatan keuangan otomatis seimbang dengan audit trail transparan dan validasi jurnal ketat.',
      en: 'Automated double-entry balancing with transparent audit trails and strict journal validation.',
    },
    descTech: {
      id: 'Validasi entri ganda, Decimal.js precision math, SHA-256 audit trail.',
      en: 'Double-entry validation, Decimal.js precision math, SHA-256 audit trail.',
    },
    stack: ['React 19', 'Zustand 5', 'Decimal.js'],
    poster: '/images/kasus/pembukuan/utama-800.webp',
  },
  {
    id: 'booking',
    slug: 'booking-spa',
    projectId: 'sokara-sanctuary',
    icon: CalendarCheck,
    title: {
      id: 'Booking tidak bentrok',
      en: 'Conflict-free appointment booking',
    },
    descOwner: {
      id: 'Jadwal terapis, ruangan, dan slot pelanggan terkunci otomatis tanpa risiko bentrok ganda.',
      en: 'Therapist schedules, private suites, and client slots lock automatically without double-booking.',
    },
    descTech: {
      id: 'Multi-resource availability validation, dynamic slot allocation.',
      en: 'Multi-resource availability validation, dynamic slot allocation.',
    },
    stack: ['Next.js', 'TypeScript', 'TailwindCSS'],
    poster: '/images/kasus/booking-spa/utama-800.webp',
  },
  {
    id: 'store',
    slug: 'toko-online',
    projectId: 'kavana-lifestyle',
    icon: ShoppingBag,
    title: {
      id: 'Toko online & checkout',
      en: 'Storefront with promos & checkout',
    },
    descOwner: {
      id: 'Katalog responsif, kalkulasi keranjang instan, kode promo, dan checkout WhatsApp.',
      en: 'Responsive catalog, instant cart math, coupon codes, and WhatsApp checkout.',
    },
    descTech: {
      id: 'Snapshot harga pesanan, server-side validation, WhatsApp order payload.',
      en: 'Order price snapshots, server-side validation, WhatsApp order payload.',
    },
    stack: ['Next.js 16', 'TypeScript', 'Prisma ORM'],
    poster: '/images/kasus/toko-online/utama-800.webp',
  },
  {
    id: 'hrms',
    slug: 'absensi-gaji',
    projectId: 'sokara-hrms',
    icon: Users,
    title: {
      id: 'Absensi, gaji, dan shift',
      en: 'HR, payroll & shift scheduling',
    },
    descOwner: {
      id: 'Kelola shift kerja, kalkulasi upah transparan, dan kelola arsip staf di satu sistem.',
      en: 'Manage work shifts, calculate transparent wages, and maintain unified records.',
    },
    descTech: {
      id: 'Role-based access control (RBAC), multi-tier wage calculator, shift matrix.',
      en: 'Role-based access control (RBAC), multi-tier wage calculator, shift matrix.',
    },
    stack: ['React', 'TypeScript', 'TailwindCSS'],
    poster: '/images/kasus/absensi-gaji/utama-800.webp',
  },
  {
    id: 'lms',
    slug: 'kelas-online',
    projectId: 'sokara-lms',
    icon: GraduationCap,
    title: {
      id: 'Kelas online & kuis',
      en: 'Online academy & learning modules',
    },
    descOwner: {
      id: 'Materi terstruktur dengan pelacakan progres siswa, modul bertahap, dan kuis mandiri.',
      en: 'Structured learning platform with progress tracking, modules, and self-quizzes.',
    },
    descTech: {
      id: 'Lesson progress tracker, state persistence, role hierarchy.',
      en: 'Lesson progress tracker, state persistence, role hierarchy.',
    },
    stack: ['Next.js', 'TypeScript', 'TailwindCSS'],
    poster: '/images/kasus/kelas-online/utama-800.webp',
  },
];

const PRINSIP_ITEMS = [
  {
    icon: WifiOff,
    titleId: 'Tetap jalan saat internet putus',
    titleEn: 'Runs offline when connection drops',
    descId: 'Kasir tetap bisa transaksi, jadwal karyawan dan jawaban ujian tidak hilang saat koneksi putus di tengah jalan.',
    descEn: 'Cash register keeps working, employee schedules and student quiz answers are preserved when internet drops.',
  },
  {
    icon: Calculator,
    titleId: 'Angka uang dihitung teliti',
    titleEn: 'Money calculated with high precision',
    descId: 'Hitungan rupiah, diskon, dan kode promo dihitung dengan Decimal.js tanpa membulatkan sembarangan.',
    descEn: 'Currency math, discounts, and promo vouchers calculated precisely using Decimal.js without random rounding.',
  },
  {
    icon: ShieldAlert,
    titleId: 'Salah input dicegah sebelum terjadi',
    titleEn: 'Input errors prevented before submit',
    descId: 'Catatan tidak seimbang ditolak otomatis, jadwal bentrok dicegah, dan nominal besar diisi lewat tombol cepat.',
    descEn: 'Unbalanced ledger entries rejected, schedule overlaps blocked, and large amounts guided with quick buttons.',
  },
];

export default function Keahlian() {
  const { locale } = useLocale();
  const isEn = locale === 'en';
  const { viewMode } = useViewMode();
  const isTech = viewMode === 'teknis';

  const [activePopover, setActivePopover] = useState<number | null>(null);

  const ubin1 = CAPABILITIES[0];
  const ubin2_4 = CAPABILITIES.slice(1, 4);
  const ubin5_6 = CAPABILITIES.slice(4, 6);

  const getHref = (slug: string) => (isEn ? `/en/contoh/${slug}` : `/contoh/${slug}`);

  return (
    <Section tone="putih" id="keahlian" data-snap="true" className={styles.sectionWrapper} aria-labelledby="keahlian-title">
      <Container>
        <div className={styles.headerWrap}>
          <SectionHeader
            title={isEn ? 'What I can build for you' : 'Yang bisa saya bangun'}
            lead={
              isEn
                ? 'Core business engines engineered for resilience, accuracy, and everyday ease.'
                : 'Pondasi aplikasi usaha yang dirancang tahan putus koneksi, teliti hitungan, dan mudah digunakan.'
            }
          />
        </div>

        {/* Bento Grid Desktop (12 Kolom x 2 Baris) */}
        <div className={styles.bentoGridDesktop}>
          {/* Ubin 1: 5 Kolom Besar (Offline First) */}
          <Link href={getHref(ubin1.slug)} className={styles.ubinBesar}>
            <div>
              <div className={styles.ubinTopRow}>
                <div className={styles.ubinIconWrap}>
                  <ubin1.icon size={18} />
                </div>
                <ArrowRight size={14} style={{ color: 'var(--biru)' }} />
              </div>
              <h3 className={styles.ubinTitle}>{isEn ? ubin1.title.en : ubin1.title.id}</h3>
              <p className={isTech ? styles.ubinTechDesc : styles.ubinDesc}>
                {isTech ? (isEn ? ubin1.descTech.en : ubin1.descTech.id) : (isEn ? ubin1.descOwner.en : ubin1.descOwner.id)}
              </p>
            </div>
            <div className={styles.ubinBesarImgWrap}>
              <img
                src={ubin1.poster}
                alt={isEn ? ubin1.title.en : ubin1.title.id}
                className={styles.ubinBesarImg}
                loading="lazy"
                width="400"
                height="250"
              />
            </div>
          </Link>

          {/* Kolom Kanan: 7 Kolom berisi 5 Ubin (Baris Atas 3, Baris Bawah 2) */}
          <div className={styles.ubinRightGrid}>
            <div className={styles.ubinRowTop}>
              {ubin2_4.map((item) => (
                <Link key={item.id} href={getHref(item.slug)} className={styles.ubinKecil}>
                  <div className={styles.ubinTopRow}>
                    <div className={styles.ubinIconWrap}>
                      <item.icon size={16} />
                    </div>
                    <ArrowRight size={13} style={{ color: 'var(--abu)' }} />
                  </div>
                  <div>
                    <h3 className={styles.ubinTitle}>{isEn ? item.title.en : item.title.id}</h3>
                    <p className={isTech ? styles.ubinTechDesc : styles.ubinDesc}>
                      {isTech ? (isEn ? item.descTech.en : item.descTech.id) : (isEn ? item.descOwner.en : item.descOwner.id)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className={styles.ubinRowBottom}>
              {ubin5_6.map((item) => (
                <Link key={item.id} href={getHref(item.slug)} className={styles.ubinKecil}>
                  <div className={styles.ubinTopRow}>
                    <div className={styles.ubinIconWrap}>
                      <item.icon size={16} />
                    </div>
                    <ArrowRight size={13} style={{ color: 'var(--abu)' }} />
                  </div>
                  <div>
                    <h3 className={styles.ubinTitle}>{isEn ? item.title.en : item.title.id}</h3>
                    <p className={isTech ? styles.ubinTechDesc : styles.ubinDesc}>
                      {isTech ? (isEn ? item.descTech.en : item.descTech.id) : (isEn ? item.descOwner.en : item.descOwner.id)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Pita 3 Prinsip Satu Baris */}
        <div className={styles.prinsipRibbon} role="region" aria-label={isEn ? 'Core engineering principles' : 'Prinsip kerja'}>
          {PRINSIP_ITEMS.map((p, idx) => {
            const Icon = p.icon;
            const isOpen = activePopover === idx;
            return (
              <div key={idx} style={{ position: 'relative' }}>
                <button
                  type="button"
                  className={`${styles.prinsipItem} ${isOpen ? styles.prinsipItemActive : ''}`}
                  onClick={() => setActivePopover(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <Icon size={16} className={styles.prinsipIcon} />
                  <span>{isEn ? p.titleEn : p.titleId}</span>
                </button>
                {isOpen && (
                  <div className={styles.prinsipPopover} role="tooltip">
                    {isEn ? p.descEn : p.descId}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bento Grid Mobile (Horizontal Scroll) */}
        <div className={styles.bentoGridMobile}>
          {CAPABILITIES.map((item) => (
            <Link key={item.id} href={getHref(item.slug)} className={styles.mobileUbinCard}>
              <div className={styles.ubinTopRow}>
                <div className={styles.ubinIconWrap}>
                  <item.icon size={18} />
                </div>
                <ArrowRight size={14} style={{ color: 'var(--biru)' }} />
              </div>
              <h3 className={styles.ubinTitle}>{isEn ? item.title.en : item.title.id}</h3>
              <p className={isTech ? styles.ubinTechDesc : styles.ubinDesc}>
                {isTech ? (isEn ? item.descTech.en : item.descTech.id) : (isEn ? item.descOwner.en : item.descOwner.id)}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
