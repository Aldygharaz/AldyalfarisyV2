export interface ProjectData {
  id: string;
  title: string;
  domain: string;
  summary: string;
  role: string;
  stack: readonly string[];
  metrics: readonly string[];
  link: string;
  video: string;
  mp4: string;
  poster: string;
  gambarPanjang?: string;
  situation: string;
  made: string;
  aftermath: string;
  suitable: string;
  note: string;
  techDetails: string;
}

export interface DemoMeta {
  id: string;              // 'sokara-pos-evo'
  slug: string;            // 'kasir'
  origin: string;          // 'https://pos.aldyalfarisy.my.id'
  url: string;             // URL demo
  embeddable: boolean;     // true hanya setelah header frame-ancestors terpasang dan diuji
  hasBridge: boolean;      // true hanya setelah demo mengirim pesan 'ready'
  hasTour: boolean;        // true hanya setelah tur ?tur=1 benar-benar ada
  name: { id: string; en: string };
  forWho: { id: string; en: string };
  title: { id: string; en: string };
  video: {
    webm: string;
    mp4: string;
    poster: string;
  };
  gambar: {
    utama: string;
    utama800: string;
    hp: string;
    panjang?: string;
    layar: string[];
  };
  stack: string[];
}

// Video pratinjau: taruh berkas di public/videos/, lalu isi video.webm dan video.mp4 dengan path-nya.
// Kalau kosong, frame menampilkan gambar dan efek geser.
export const DEMOS: readonly DemoMeta[] = [
  {
    id: 'sokara-pos-evo',
    slug: 'kasir',
    origin: 'https://pos.aldyalfarisy.my.id',
    url: 'https://pos.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
    name: { id: 'Kasir offline', en: 'Offline POS' },
    forWho: { id: 'Toko, minimarket, kafe', en: 'Shops, minimarkets, cafes' },
    title: {
      id: 'Kasir yang tetap jalan walau internet mati',
      en: 'A POS that keeps running when the internet drops',
    },
    video: {
      webm: '',
      mp4: '',
      poster: '/images/kasus/kasir/utama.webp',
    },
    gambar: {
      utama: '/images/kasus/kasir/utama.webp',
      utama800: '/images/kasus/kasir/utama-800.webp',
      hp: '/images/kasus/kasir/hp.webp',
      layar: [],
    },
    stack: ['React', 'TypeScript', 'IndexedDB', 'TailwindCSS'],
  },
  {
    id: 'kavana-lifestyle',
    slug: 'toko-online',
    origin: 'https://kavana.aldyalfarisy.my.id',
    url: 'https://kavana.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
    name: { id: 'Toko online', en: 'Online store' },
    forWho: { id: 'Brand yang jualan online', en: 'Brands selling online' },
    title: {
      id: 'Toko online dengan checkout WhatsApp rapi',
      en: 'Online storefront with seamless WhatsApp checkout',
    },
    video: {
      webm: '',
      mp4: '',
      poster: '/images/kasus/toko-online/utama.webp',
    },
    gambar: {
      utama: '/images/kasus/toko-online/utama.webp',
      utama800: '/images/kasus/toko-online/utama-800.webp',
      hp: '/images/kasus/toko-online/hp.webp',
      panjang: '/images/kasus/toko-online/panjang.webp',
      layar: [],
    },
    stack: ['Next.js 15', 'TypeScript', 'Prisma ORM', 'SQLite'],
  },
  {
    id: 'sokara-accounting',
    slug: 'pembukuan',
    origin: 'https://sokaraaccountingdemo.netlify.app',
    url: 'https://sokaraaccountingdemo.netlify.app/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
    name: { id: 'Pembukuan', en: 'Bookkeeping' },
    forWho: { id: 'Distributor dan grosir', en: 'Distributors and wholesalers' },
    title: {
      id: 'Buku besar dan laporan keuangan tanpa selisih',
      en: 'Ledger and financial statements without balancing errors',
    },
    video: {
      webm: '',
      mp4: '',
      poster: '/images/kasus/pembukuan/utama.webp',
    },
    gambar: {
      utama: '/images/kasus/pembukuan/utama.webp',
      utama800: '/images/kasus/pembukuan/utama-800.webp',
      hp: '/images/kasus/pembukuan/hp.webp',
      panjang: '/images/kasus/pembukuan/panjang.webp',
      layar: [],
    },
    stack: ['React', 'TypeScript', 'TailwindCSS'],
  },
  {
    id: 'sokara-hrms',
    slug: 'absensi-gaji',
    origin: 'https://hrms.aldyalfarisy.my.id',
    url: 'https://hrms.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
    name: { id: 'Absensi dan gaji', en: 'Attendance and payroll' },
    forWho: { id: 'Usaha dengan banyak karyawan dan shift', en: 'Businesses with shifts and staff' },
    title: {
      id: 'Absensi shift dan slip gaji otomatis',
      en: 'Shift attendance and automated payslip calculation',
    },
    video: {
      webm: '',
      mp4: '',
      poster: '/images/kasus/absensi-gaji/utama.webp',
    },
    gambar: {
      utama: '/images/kasus/absensi-gaji/utama.webp',
      utama800: '/images/kasus/absensi-gaji/utama-800.webp',
      hp: '/images/kasus/absensi-gaji/hp.webp',
      panjang: '/images/kasus/absensi-gaji/panjang.webp',
      layar: [],
    },
    stack: ['React', 'TypeScript', 'TailwindCSS'],
  },
  {
    id: 'sokara-crm',
    slug: 'pelanggan',
    origin: 'https://crm.aldyalfarisy.my.id',
    url: 'https://crm.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
    name: { id: 'Catatan pelanggan', en: 'Customer records' },
    forWho: { id: 'Tim penjualan', en: 'Sales teams' },
    title: {
      id: 'Riwayat pelanggan dan follow-up WhatsApp',
      en: 'Customer purchase history and WhatsApp follow-ups',
    },
    video: {
      webm: '',
      mp4: '',
      poster: '/images/kasus/pelanggan/utama.webp',
    },
    gambar: {
      utama: '/images/kasus/pelanggan/utama.webp',
      utama800: '/images/kasus/pelanggan/utama-800.webp',
      hp: '/images/kasus/pelanggan/hp.webp',
      layar: [],
    },
    stack: ['React', 'TypeScript', 'TailwindCSS'],
  },
  {
    id: 'sokara-sanctuary',
    slug: 'booking-spa',
    origin: 'https://spa.aldyalfarisy.my.id',
    url: 'https://spa.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
    name: { id: 'Booking spa dan salon', en: 'Spa and salon booking' },
    forWho: { id: 'Spa, salon, klinik', en: 'Spas, salons, clinics' },
    title: {
      id: 'Jadwal terapis dan ruangan tanpa bentrok',
      en: 'Therapist and treatment room booking without collisions',
    },
    video: {
      webm: '',
      mp4: '',
      poster: '/images/kasus/booking-spa/utama.webp',
    },
    gambar: {
      utama: '/images/kasus/booking-spa/utama.webp',
      utama800: '/images/kasus/booking-spa/utama-800.webp',
      hp: '/images/kasus/booking-spa/hp.webp',
      panjang: '/images/kasus/booking-spa/panjang.webp',
      layar: [],
    },
    stack: ['Next.js', 'TypeScript', 'TailwindCSS'],
  },
  {
    id: 'sokara-lms',
    slug: 'kelas-online',
    origin: 'https://lms.aldyalfarisy.my.id',
    url: 'https://lms.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
    name: { id: 'Kelas online', en: 'Online academy' },
    forWho: { id: 'Sekolah dan tempat kursus', en: 'Schools and course centers' },
    title: {
      id: 'Materi terstruktur dan kuis mandiri',
      en: 'Structured modules, progress tracking, and self-quizzes',
    },
    video: {
      webm: '',
      mp4: '',
      poster: '/images/kasus/kelas-online/utama.webp',
    },
    gambar: {
      utama: '/images/kasus/kelas-online/utama.webp',
      utama800: '/images/kasus/kelas-online/utama-800.webp',
      hp: '/images/kasus/kelas-online/hp.webp',
      panjang: '/images/kasus/kelas-online/panjang.webp',
      layar: [],
    },
    stack: ['Next.js', 'TypeScript', 'TailwindCSS'],
  },
] as const;

export function getDemoById(id: string): DemoMeta | undefined {
  return DEMOS.find((d) => d.id === id);
}

export function getDemoBySlug(slug: string): DemoMeta | undefined {
  return DEMOS.find((d) => d.slug === slug);
}
