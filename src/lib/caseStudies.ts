import { getDemoBySlug } from './demos';

export interface ScreenNote {
  x: number; // Persentase X 0-100
  y: number; // Persentase Y 0-100
  text: { id: string; en: string };
}

export interface CaseStudyScreen {
  src: string;
  alt: { id: string; en: string };
  caption: { id: string; en: string };
  notes: ScreenNote[];
}

export interface CaseStudyData {
  id: string;
  slug: string;
  demoKey: 'pos' | 'kavana' | 'accounting' | 'hrms' | 'crm' | 'sanctuary' | 'lms';
  title: { id: string; en: string };
  caseTitle: { id: string; en: string };
  role: { id: string; en: string };
  summary: { id: string; en: string };
  businessType: { id: string; en: string };
  videoWebm: string;
  videoMp4: string;
  poster: string;
  poster800: string;
  link: string;
  domain: string;
  situation: { id: string; en: string };
  made: { id: string; en: string };
  aftermath: { id: string; en: string };
  suitable: { id: string; en: string };
  techDetails: { id: string; en: string };
  techDecision: { id: string; en: string };
  stack: readonly string[];
  metrics: { id: string[]; en: string[] };
  screens: CaseStudyScreen[];
  tryIt: { id: string[]; en: string[] };
  related: string[]; // slugs
}

const posDemo = getDemoBySlug('kasir')!;
const kavanaDemo = getDemoBySlug('toko-online')!;
const accountingDemo = getDemoBySlug('pembukuan')!;
const hrmsDemo = getDemoBySlug('absensi-gaji')!;
const crmDemo = getDemoBySlug('pelanggan')!;
const sanctuaryDemo = getDemoBySlug('booking-spa')!;
const lmsDemo = getDemoBySlug('kelas-online')!;

export const CASE_STUDIES: Record<string, CaseStudyData> = {
  kasir: {
    id: posDemo.id,
    slug: 'kasir',
    demoKey: 'pos',
    title: { id: 'Kasir offline', en: 'Offline POS' },
    caseTitle: {
      id: 'Kasir yang tetap jalan walau internet mati',
      en: 'POS cashier that runs even when the internet dies',
    },
    role: { id: 'Untuk toko, minimarket, kafe', en: 'For retail stores, marts, cafes' },
    summary: {
      id: 'Kasir yang tetap jalan walau internet mati',
      en: 'POS that keeps operating even without internet',
    },
    businessType: { id: 'Toko dan Minimarket', en: 'Retail & Supermarket' },
    videoWebm: posDemo.video.webm,
    videoMp4: posDemo.video.mp4,
    poster: posDemo.gambar.utama,
    poster800: posDemo.gambar.utama800,
    link: posDemo.url,
    domain: posDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Jam makan siang, antrean mengular. Terus internet putus. Kasir cuma bisa mandangin layar, pelanggan mulai gelisah, dan Anda berdiri di belakang sambil berharap sinyalnya balik.',
      en: 'Lunch rush, line out the door, then internet dies. The cashier stares at a frozen screen while customers get impatient and you hope the connection returns.',
    },
    made: {
      id: 'Kasir yang jalan penuh di perangkatnya sendiri. Ada internet atau tidak, transaksi jalan terus. Barcode di-scan langsung tercatat, tidak perlu klik kolom pencarian dulu. Kalau stok kurang, ada tombol satu klik untuk membetulkan.',
      en: 'A cashier running entirely on local device. Offline or online, transactions never halt. Barcodes scan straight into the cart without focusing search inputs.',
    },
    aftermath: {
      id: 'Jam ramai jadi lebih tenang. Kasir baru juga lebih cepat paham, karena sistemnya menuntun, bukan menyalahkan.',
      en: 'Peak hours become calm. New cashiers learn in minutes because the interface guides rather than blames.',
    },
    suitable: {
      id: 'Toko, minimarket, kafe, warung makan.',
      en: 'Retail stores, supermarkets, cafes, restaurants.',
    },
    techDetails: {
      id: 'Offline-First PWA; React 19, Zustand, IndexedDB, TailwindCSS; global barcode scanner listener; Poka-Yoke Auto-Fix Restock.',
      en: 'Offline-First PWA; React 19, Zustand, IndexedDB, TailwindCSS; global barcode scanner listener; Poka-Yoke Auto-Fix Restock.',
    },
    techDecision: {
      id: 'Semua data disimpan di IndexedDB lokal perangkat kasir dan disinkronkan ke server saat internet kembali terhubung.',
      en: 'All transaction data is committed to local IndexedDB first and synced to the cloud whenever connectivity returns.',
    },
    stack: ['React 19', 'Zustand', 'IndexedDB', 'PWA', 'Tailwind CSS'],
    metrics: {
      id: ['Scan langsung tercatat', 'Jalan tanpa internet', 'Tanpa nunggu server'],
      en: ['Scans go straight in', 'Works without internet', 'No waiting on a server'],
    },
    screens: [],
    tryIt: {
      id: [
        'Ketik atau scan nama barang di keranjang belanja.',
        'Coba matikan koneksi internet laptop/HP Anda, transaksi tetap bisa dibayar.',
        'Klik tombol selesaikan transaksi untuk mencetak struk.',
      ],
      en: [
        'Search or scan an item directly into the register cart.',
        'Turn off your internet connection; transactions still complete smoothly.',
        'Complete the checkout to see receipt generation.',
      ],
    },
    related: ['toko-online', 'pembukuan'],
  },
  'toko-online': {
    id: kavanaDemo.id,
    slug: 'toko-online',
    demoKey: 'kavana',
    title: { id: 'Toko online', en: 'Online store' },
    caseTitle: {
      id: 'Toko online dengan harga pesanan yang terkunci',
      en: 'Online store with immutable price order snapshots',
    },
    role: { id: 'Dari daftar akun sampai nomor resi', en: 'From customer signup to courier tracking' },
    summary: {
      id: 'Toko online yang lengkap sampai pengiriman',
      en: 'End-to-end commerce with realistic checkout & shipping',
    },
    businessType: { id: 'Brand dan Toko Online', en: 'E-Commerce Brands' },
    videoWebm: kavanaDemo.video.webm,
    videoMp4: kavanaDemo.video.mp4,
    poster: kavanaDemo.gambar.utama,
    poster800: kavanaDemo.gambar.utama800,
    link: kavanaDemo.url,
    domain: kavanaDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Banyak toko online contoh cuma berhenti di etalase. Barang bisa dipilih, tapi bayar dan kirimnya tidak lengkap. Jadi susah membayangkan rasanya menjalankan toko online yang sungguhan.',
      en: 'Most demo stores stop at catalog browsing. Missing payments, discounts, and dispatch workflows make it hard to evaluate real operations.',
    },
    made: {
      id: 'Toko online yang bisa dicoba dari awal sampai akhir: daftar akun, pakai kode promo, bayar (simulasi), baca email konfirmasi, sampai pesanan dikirim lengkap dengan nomor resi.',
      en: 'A full-cycle store: signup, promo validation, simulated payment gateway, automated confirmation emails, and delivery dispatch with tracking IDs.',
    },
    aftermath: {
      id: 'Anda bisa merasakan sendiri bagaimana toko online berjalan sebelum memutuskan membangun. Nggak perlu membayangkan.',
      en: 'You experience realistic store fulfillment firsthand before investing capital.',
    },
    suitable: {
      id: 'Brand lokal, toko fashion, produk gaya hidup, distributor D2C.',
      en: 'Lifestyle brands, apparel stores, boutique retailers, direct-to-consumer merchants.',
    },
    techDetails: {
      id: 'Next.js 16, TypeScript, Tailwind CSS, Prisma ORM, SQLite; state machine pembayaran deterministik; snapshot harga pesanan; isomorphic evaluatePromo.',
      en: 'Next.js 16, TypeScript, Tailwind CSS, Prisma ORM, SQLite; deterministic payment state machine; order price snapshots; isomorphic evaluatePromo.',
    },
    techDecision: {
      id: 'Harga barang disalin ke baris pesanan saat checkout, sehingga perubahan harga di masa depan tidak merusak laporan lama.',
      en: 'Item prices are cloned immutably into order line items during checkout to preserve historic reporting integrity.',
    },
    stack: ['Next.js 16', 'TypeScript', 'Prisma', 'SQLite', 'Tailwind CSS'],
    metrics: {
      id: ['Dari daftar sampai kirim', 'Kode promo akurat', 'Bayar & resi disimulasikan'],
      en: ['End-to-end order flow', 'Accurate promo engine', 'Simulated payments & tracking'],
    },
    screens: [],
    tryIt: {
      id: [
        'Pilih salah satu produk dan masukkan ke keranjang belanja.',
        'Gunakan kode promo KAVANA10 atau GRATISONGKIR pada halaman checkout.',
        'Pilih metode pembayaran simulasi (QRIS atau Virtual Account) untuk menyelesaikan pembelian.',
      ],
      en: [
        'Add any lifestyle item to your cart.',
        'Apply promo coupon code KAVANA10 or GRATISONGKIR at checkout.',
        'Choose a simulated payment method (QRIS or Virtual Account) to complete order.',
      ],
    },
    related: ['kasir', 'pembukuan'],
  },
  pembukuan: {
    id: accountingDemo.id,
    slug: 'pembukuan',
    demoKey: 'accounting',
    title: { id: 'Pembukuan', en: 'Accounting' },
    caseTitle: {
      id: 'Pembukuan yang menolak catatan tidak seimbang',
      en: 'Double-entry accounting that rejects unbalanced ledgers',
    },
    role: { id: 'Cocok untuk distributor dan grosir', en: 'Tailored for distributors and wholesalers' },
    summary: {
      id: 'Pembukuan yang hitung sendiri dan tolak selisih',
      en: 'Rigorous balance tracking with automatic anomaly defense',
    },
    businessType: { id: 'Distributor dan Grosir', en: 'Distributors & Wholesalers' },
    videoWebm: accountingDemo.video.webm,
    videoMp4: accountingDemo.video.mp4,
    poster: accountingDemo.gambar.utama,
    poster800: accountingDemo.gambar.utama800,
    link: accountingDemo.url,
    domain: accountingDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Tutup buku. Angka kasir, gudang, dan catatan akuntan tidak ada yang sama. Semalaman mencari selisihnya, dan Anda mulai khawatir dengan hasilnya.',
      en: 'Month-end closing. Warehouse numbers, cashier totals, and accountant sheets disagree. Hunting discrepancies overnight causes endless anxiety.',
    },
    made: {
      id: 'Tiap penjualan dan pembelian langsung masuk pembukuan. Kalau ada catatan yang tidak seimbang, langsung ditolak dan ditunjukkan salahnya di mana sebelum sempat jadi masalah. Catatan tersimpan tidak bisa diubah diam-diam.',
      en: 'Sales and purchases route straight to ledger entries. Any unbalanced debit-credit is blocked at entry with clear diagnostics.',
    },
    aftermath: {
      id: 'Untung bersih bulan ini bisa dilihat tanpa menunggu tanggal 10, jadi Anda lebih jarang menebak-nebak.',
      en: 'Net margins are visible daily without waiting until the 10th of next month.',
    },
    suitable: {
      id: 'Distributor, toko grosir, retail dengan gudang terpisah.',
      en: 'Wholesale distributors, trading companies, retail businesses with warehouse inventories.',
    },
    techDetails: {
      id: 'React 19, Zustand 5, Decimal.js (standar PSAK), SHA-256 chain buku besar; double-entry di browser; validasi keseimbangan debit dan kredit.',
      en: 'React 19, Zustand 5, Decimal.js (PSAK standards), SHA-256 ledger chaining; client-side double entry balance validation.',
    },
    techDecision: {
      id: 'Setiap entri buku besar divalidasi presisi desimal tanpa pembulatan mengambang javascript (IEEE 754) supaya angka tidak bergeser karena pembulatan.',
      en: 'Every journal entry uses fixed-point decimal arithmetic to avoid JavaScript floating point errors.',
    },
    stack: ['React 19', 'Zustand 5', 'Decimal.js', 'SHA-256 Ledger', 'Tailwind CSS'],
    metrics: {
      id: ['Selisih ditolak seketika', 'Catatan terkunci aman', 'Lancar ribuan baris'],
      en: ['Unbalanced journals blocked', 'Tamper-evident ledger', 'Unbalanced entries are rejected'],
    },
    screens: [],
    tryIt: {
      id: [
        'Buka menu Jurnal Umum dan buat transaksi baru.',
        'Coba masukkan angka debit dan kredit yang tidak seimbang untuk melihat pencegahannya.',
        'Buka laporan Laba Rugi untuk melihat pembaruan angka secara langsung.',
      ],
      en: [
        'Open General Journal and start a new transaction.',
        'Try typing unequal debit and credit numbers to see the validation defense in action.',
        'Review the Profit & Loss statement to see live automated financial reports.',
      ],
    },
    related: ['kasir', 'pelanggan'],
  },
  'absensi-gaji': {
    id: hrmsDemo.id,
    slug: 'absensi-gaji',
    demoKey: 'hrms',
    title: { id: 'Absensi dan gaji', en: 'HR & Payroll' },
    caseTitle: {
      id: 'Absensi dan gaji dalam satu sistem terpadu',
      en: 'Attendance, shift schedules, and payroll in one clean hub',
    },
    role: { id: 'Cocok untuk usaha dengan banyak shift', en: 'Designed for shift-intensive businesses' },
    summary: {
      id: 'Jadwal karyawan yang menjaga mereka tetap sehat',
      en: 'Shift scheduling that prevents burnout and speeds up payroll',
    },
    businessType: { id: 'Resto, Kafe, dan Klinik', en: 'F&B, Clinics, Multi-shift Retail' },
    videoWebm: hrmsDemo.video.webm,
    videoMp4: hrmsDemo.video.mp4,
    poster: hrmsDemo.gambar.utama,
    poster800: hrmsDemo.gambar.utama800,
    link: hrmsDemo.url,
    domain: hrmsDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Menyusun shift itu rumit dan sering ada yang kecewa. Suatu hari karyawan andalan resign karena tiga minggu berturut-turut kebagian shift malam tanpa Anda sadari.',
      en: 'Scheduling shifts is tedious. Key team members quit after weeks of grueling night shifts that slipped under management radar.',
    },
    made: {
      id: 'Sistem yang menyusun jadwal dan memberi peringatan sebelum ada karyawan kelelahan, sekaligus usulan tukar shift satu klik. Jadwal tersimpan di perangkat sehingga tidak hilang saat koneksi terputus.',
      en: 'Smart roster system that alerts before staff burnout and suggests optimal 1-click swaps. Offline fallback keeps schedules safe during network drops.',
    },
    aftermath: {
      id: 'Karyawan lebih merasa diperhatikan dan keluhan jadwal berkurang drastis.',
      en: 'Employees feel valued, roster conflicts vanish, and payroll runs in minutes.',
    },
    suitable: {
      id: 'Restoran, kafe, klinik, salon, minimarket, pabrik.',
      en: 'Restaurants, hospitality, medical clinics, salons, manufacturing teams.',
    },
    techDetails: {
      id: 'React, TypeScript, TailwindCSS, Zustand; atomic selectors; persistensi memori lokal; Poka-Yoke Smart Suggestion penyeimbang beban kerja.',
      en: 'React, TypeScript, TailwindCSS, Zustand; atomic selectors; local persistence; Poka-Yoke workload balancer algorithms.',
    },
    techDecision: {
      id: 'Perhitungan jam kerja dan lembur langsung dikaitkan ke rekap slip gaji tanpa entri ulang di spreadsheet.',
      en: 'Overtime and clock-in logs integrate directly into net payroll computation without spreadsheet transfers.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Workload Engine'],
    metrics: {
      id: ['Bereskan jadwal 1 klik', 'Deteksi kelelahan dini', 'Data aman saat offline'],
      en: ['1-click roster balancing', 'Fatigue warning system', 'Offline resilient cache'],
    },
    screens: [],
    tryIt: {
      id: [
        'Buka tab Roster Shift dan coba geser shift seorang karyawan.',
        'Lihat notifikasi peringatan jika ada jam kerja yang melebihi batas kesehatan.',
        'Buka tab Penggajian untuk melihat kalkulasi slip gaji otomatis.',
      ],
      en: [
        'Explore the Shift Roster matrix and drag an employee assignment.',
        'Observe the automated workload warning if a staff member exceeds fair hours.',
        'Check the Payroll module to review auto-calculated salary slips.',
      ],
    },
    related: ['kasir', 'booking-spa'],
  },
  pelanggan: {
    id: crmDemo.id,
    slug: 'pelanggan',
    demoKey: 'crm',
    title: { id: 'Pelanggan (CRM)', en: 'Customer CRM' },
    caseTitle: {
      id: 'Data pelanggan dan tindak lanjut penjualan yang rapi',
      en: 'Pipeline sales tracking without tedious manual typing',
    },
    role: { id: 'Cocok untuk tim penjualan dan B2B', en: 'Built for sales agents and B2B client deals' },
    summary: {
      id: 'Pantau calon pelanggan tanpa ribet mengetik',
      en: 'Visual sales pipeline cards with rapid milestone buttons',
    },
    businessType: { id: 'Distributor, B2B, dan Jasa', en: 'Distributors, B2B & Agencies' },
    videoWebm: crmDemo.video.webm,
    videoMp4: crmDemo.video.mp4,
    poster: crmDemo.gambar.utama,
    poster800: crmDemo.gambar.utama800,
    link: crmDemo.url,
    domain: crmDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Tim penjualan enggan memperbarui data karena harus mengetik nominal besar satu demi satu. Lama-lama data basi, dan Anda tidak tahu kesepakatan mana yang sebenarnya hampir selesai.',
      en: 'Sales reps dislike updating software when entering numbers requires countless form fields. Deadlines stall and deal stages go unmonitored.',
    },
    made: {
      id: 'Papan kartu kanban yang tinggal digeser dari tahap ke tahap. Nominal terisi rapi dengan tombol cepat (+10 Juta, +50 Juta) dan aksi follow-up langsung.',
      en: 'Fluid Kanban pipeline board. Fast preset incremental buttons (+10M, +50M) let reps update deal values in seconds on mobile.',
    },
    aftermath: {
      id: 'Tim penjualan rajin mengupdate dan Anda melihat posisi transaksi bisnis secara nyata.',
      en: 'The sales team actively updates deal statuses, giving managers real visibility into cash forecast.',
    },
    suitable: {
      id: 'Perusahaan distributor, konsultan, agensi, penyedia jasa B2B.',
      en: 'B2B wholesalers, agencies, corporate consulting, project service teams.',
    },
    techDetails: {
      id: 'React, TypeScript, TailwindCSS, Drag & Drop KanBan; optimistic UI updates; preset incremental value handlers.',
      en: 'React, TypeScript, TailwindCSS, Drag & Drop Kanban; optimistic UI updates; preset incremental value handlers.',
    },
    techDecision: {
      id: 'Update stage dilakukan optimistik seketika di browser agar perpindahan kartu secepat aplikasi desktop lokal.',
      en: 'Optimistic pipeline updates deliver instantaneous drag-and-drop feedback without waiting on network roundtrips.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Optimistic UI', 'Kanban'],
    metrics: {
      id: ['Nominal tombol cepat', 'Geser kartu langsung', 'Riwayat lengkap 1 layar'],
      en: ['Quick-add value buttons', 'Direct drag updates', 'Unified interaction history'],
    },
    screens: [],
    tryIt: {
      id: [
        'Geser salah satu kartu calon klien dari kolom "Penawaran" ke "Negosiasi".',
        'Buka detail prospek dan gunakan tombol cepat untuk menambah nilai kesepakatan.',
        'Lihat total estimasi nilai penjualan di bagian atas kolom terhitung seketika.',
      ],
      en: [
        'Drag a prospective client card from "Proposal" to "Negotiation".',
        'Open deal details and tap the quick value button to increment contract volume.',
        'Watch the top column revenue tally recalibrate dynamically.',
      ],
    },
    related: ['pembukuan', 'toko-online'],
  },
  'booking-spa': {
    id: sanctuaryDemo.id,
    slug: 'booking-spa',
    demoKey: 'sanctuary',
    title: { id: 'Booking spa', en: 'Spa booking' },
    caseTitle: {
      id: 'Booking yang memeriksa terapis, ruangan, dan antrean',
      en: 'Appointment booking verifying therapists, treatment rooms & waitlists',
    },
    role: { id: 'Untuk klinik kecantikan, spa, dan studio', en: 'Engineered for clinics, wellness spas, aesthetic studios' },
    summary: {
      id: 'Booking yang memeriksa terapis, ruangan, dan antrean',
      en: 'Conflict-free appointment scheduling for multi-resource services',
    },
    businessType: { id: 'Klinik, Salon, dan Spa', en: 'Clinics, Salons & Wellness Spas' },
    videoWebm: sanctuaryDemo.video.webm,
    videoMp4: sanctuaryDemo.video.mp4,
    poster: sanctuaryDemo.gambar.utama,
    poster800: sanctuaryDemo.gambar.utama800,
    link: sanctuaryDemo.url,
    domain: sanctuaryDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Terapis atau ruangan bentrok, tamu terpaksa menunggu lama. Saat ada tamu membatalkan janji mendadak, slot kosong terbuang begitu saja padahal ada orang lain yang mau.',
      en: 'Room overlaps force VIP guests to wait in lobbies. Late client cancellations leave treatment suites idle while waitlisted patrons miss out.',
    },
    made: {
      id: 'Sistem booking yang mengecek ketersediaan terapis, ruangan, dan peralatan sekaligus sehingga bentrok dicegah di awal. Jika ada pembatalan, tamu dalam daftar tunggu otomatis mendapat tawaran.',
      en: 'Multi-resource calendar engine that checks therapist, room, and equipment simultaneously. Cancelled bookings instantly offer open slots to waitlisted guests.',
    },
    aftermath: {
      id: 'Ruang perawatan beroperasi optimal tanpa ada tamu yang saling menunggu di kasir.',
      en: 'Treatment suites run at peak occupancy and rooms and therapists are checked before a booking is saved.',
    },
    suitable: {
      id: 'Klinik kecantikan, spa, salon premium, studio yoga/fitness, pusat fisioterapi.',
      en: 'Aesthetic clinics, wellness sanctuaries, luxury hair studios, sports rehab centers.',
    },
    techDetails: {
      id: 'React 19, TypeScript, TailwindCSS; constraint solver ketersediaan terapis & ruangan; waitlist automated re-allocation.',
      en: 'React 19, TypeScript, TailwindCSS; multi-resource constraint solver; automated waitlist re-allocation.',
    },
    techDecision: {
      id: 'Algoritma booking memeriksa irisan slot waktu terapis DAN ruangan sebelum mengonfirmasi jadwal.',
      en: 'Booking algorithms run mathematical intersection sets across both staff and room availability to prevent double-booking.',
    },
    stack: ['React 19', 'TypeScript', 'Constraint Engine', 'Tailwind CSS'],
    metrics: {
      id: ['Bentrok dicegah awal', 'Antrean terisi otomatis', 'Jadwal staf tertata'],
      en: ['Rooms and therapists checked', 'Automated waitlist fills', 'Streamlined staff shifts'],
    },
    screens: [],
    tryIt: {
      id: [
        'Pilih salah satu jadwal terapis yang tersedia di kalender.',
        'Coba buat janji baru pada jam yang sama di ruangan yang sudah terisi untuk melihat pencegahan bentrok.',
        'Lihat konfirmasi booking yang rapi.',
      ],
      en: [
        'Select an available time slot on the therapist calendar.',
        'Attempt to double-book an already occupied room to observe conflict prevention.',
        'View the confirmed booking summary.',
      ],
    },
    related: ['absensi-gaji', 'pelanggan'],
  },
  'kelas-online': {
    id: lmsDemo.id,
    slug: 'kelas-online',
    demoKey: 'lms',
    title: { id: 'Kelas online', en: 'Online academy' },
    caseTitle: {
      id: 'Kelas online untuk sekolah, pelatihan, dan kursus',
      en: 'Online learning platform with offline-resilient exam submissions',
    },
    role: { id: 'Untuk sekolah, kursus, dan lembaga pelatihan', en: 'For academies, training centers, private tutors' },
    summary: {
      id: 'Kelas online dengan ujian yang aman saat koneksi putus',
      en: 'E-learning system with client-side exam caching and multi-role portals',
    },
    businessType: { id: 'Sekolah dan Kursus', en: 'Schools, Tutors & Academies' },
    videoWebm: lmsDemo.video.webm,
    videoMp4: lmsDemo.video.mp4,
    poster: lmsDemo.gambar.utama,
    poster800: lmsDemo.gambar.utama800,
    link: lmsDemo.url,
    domain: lmsDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Saat ujian atau kuis online, koneksi siswa putus di tengah jalan dan semua jawaban yang sudah dikerjakan hilang. Siswa panik, guru kerepotan mengulang ujian.',
      en: 'During online quizzes, student connections drop and half-completed tests vanish. Students panic and teachers waste hours rescheduling.',
    },
    made: {
      id: 'Platform kelas yang menyimpan progres jawaban ujian di perangkat siswa lewat PWA offline-first. Jika internet putus, siswa tetap bisa melanjutkan sampai selesai dan jawaban disinkronkan saat terhubung kembali.',
      en: 'PWA learning hub that auto-saves student quiz answers in local storage. Students finish exams without panic, syncing scores upon reconnection.',
    },
    aftermath: {
      id: 'Pelaksanaan ujian berjalan tertib tanpa drama koneksi putus.',
      en: 'Exam sessions run smoothly and answers are saved on the device as you go.',
    },
    suitable: {
      id: 'Sekolah swasta, bimbingan belajar, kursus keterampilan, corporate training.',
      en: 'Private schools, tutoring academies, vocational training, corporate education.',
    },
    techDetails: {
      id: 'React, TypeScript, TailwindCSS, PWA Offline ServiceWorker; IndexedDB quiz state caching; empat tingkatan peran pengguna (Admin, Guru, Siswa, Orang Tua).',
      en: 'React, TypeScript, TailwindCSS, PWA ServiceWorker; IndexedDB quiz caching; four role boundaries (Admin, Teacher, Student, Parent).',
    },
    techDecision: {
      id: 'Setiap butir jawaban kuis dicatat per-detik di IndexedDB lokal sebelum dikirim ke server.',
      en: 'Quiz responses commit locally to IndexedDB every second before attempting cloud delivery.',
    },
    stack: ['React', 'TypeScript', 'PWA', 'IndexedDB', 'Tailwind CSS'],
    metrics: {
      id: ['Jawaban ujian tidak hilang', 'Empat peran terpisah', 'Materi video lancar'],
      en: ['Answers saved on device', 'Four clean role tiers', 'Smooth lesson playback'],
    },
    screens: [],
    tryIt: {
      id: [
        'Buka salah satu modul kursus yang tersedia.',
        'Mulai kuis interaktif dan pilih jawaban pilihan ganda.',
        'Lihat indikator penyimpanan otomatis yang mengamankan jawaban Anda.',
      ],
      en: [
        'Open any available study course module.',
        'Launch the interactive quiz and submit multiple choice answers.',
        'Notice the local auto-save status keeping your progress safe.',
      ],
    },
    related: ['kasir', 'absensi-gaji'],
  },
};

export function getCaseStudy(slug: string): CaseStudyData | undefined {
  return CASE_STUDIES[slug];
}

export function getAllCaseStudies(): CaseStudyData[] {
  return Object.values(CASE_STUDIES);
}
