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
  // putaran 18: judul tab dan deskripsi untuk Google dan pratinjau tautan
  seoTitle: { id: string; en: string };
  metaDesc: { id: string; en: string };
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
    seoTitle: { id: 'Aplikasi Kasir Offline untuk Toko dan Kafe | Aldy Alfarisy', en: 'Offline POS App for Shops and Cafes | Aldy Alfarisy' },
    metaDesc: {
      id: 'Contoh kasir yang tetap mencatat penjualan walau internet mati. Scan barcode langsung masuk. Coba demonya, lalu ngobrol soal versi untuk toko Anda.',
      en: 'A sample POS that keeps recording sales when the internet drops. Barcodes scan straight in. Try the demo, then talk to me about a version for your shop.',
    },
    id: posDemo.id,
    slug: 'kasir',
    demoKey: 'pos',
    title: { id: 'Kasir offline', en: 'Offline POS' },
    caseTitle: {
      id: 'Kasir yang tetap jalan walau internet mati',
      en: 'A POS that keeps working when the internet goes down',
    },
    role: { id: 'Untuk toko, minimarket, kafe', en: 'For shops, minimarkets, cafes' },
    summary: {
      id: 'Kasir yang tetap jalan walau internet mati',
      en: 'A POS that keeps working when the internet goes down',
    },
    businessType: { id: 'Toko dan Minimarket', en: 'Shops and minimarkets' },
    videoWebm: posDemo.video.webm,
    videoMp4: posDemo.video.mp4,
    poster: posDemo.gambar.utama,
    poster800: posDemo.gambar.utama800,
    link: posDemo.url,
    domain: posDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Jam makan siang, antrean mengular. Terus internet putus. Kasir cuma bisa mandangin layar, pelanggan mulai gelisah, dan Anda berdiri di belakang sambil berharap sinyalnya balik.',
      en: 'Lunch rush, a long line. Then the internet drops. Your cashier can only stare at the screen, customers get restless, and you stand behind the counter hoping the signal comes back.',
    },
    made: {
      id: 'Kasir yang jalan penuh di perangkatnya sendiri. Ada internet atau nggak, transaksi jalan terus. Barcode di-scan langsung tercatat, nggak perlu klik kolom pencarian dulu. Kalau stok kurang, ada tombol satu klik untuk membetulkan.',
      en: 'A POS that runs fully on its own device. Internet or no internet, sales keep going. Scanned barcodes go straight in, no need to click the search box first. If stock runs short, one button fixes it.',
    },
    aftermath: {
      id: 'Jam ramai jadi lebih tenang. Kasir baru juga lebih cepat paham, karena sistemnya menuntun, bukan menyalahkan.',
      en: 'Rush hour gets calmer. New cashiers pick it up faster, because the system guides them instead of blaming them.',
    },
    suitable: {
      id: 'Toko, minimarket, kafe, warung makan.',
      en: 'Shops, minimarkets, cafes, small restaurants.',
    },
    techDetails: {
      id: 'Offline-First PWA; React 19, Zustand, IndexedDB, TailwindCSS; global barcode scanner listener; Poka-Yoke Auto-Fix Restock.',
      en: 'Offline-First PWA; React 19, Zustand, IndexedDB, TailwindCSS; global barcode scanner listener; Poka-Yoke Auto-Fix Restock.',
    },
    techDecision: {
      id: 'Semua data disimpan di IndexedDB lokal perangkat kasir dan dikirim ke server saat internet kembali terhubung.',
      en: 'All transaction data is committed to local IndexedDB first and sent to the cloud whenever connectivity returns.',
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
        'Type or scan an item into the cart.',
        'Turn off the internet on your laptop or phone. The sale can still be paid.',
        'Click the finish button to print the receipt.',
      ],
    },
    related: ['toko-online', 'pembukuan'],
  },
  'toko-online': {
    seoTitle: { id: 'Website Toko Online untuk Brand Lokal | Aldy Alfarisy', en: 'Online Store Website for Local Brands | Aldy Alfarisy' },
    metaDesc: {
      id: 'Contoh toko online yang bisa dicoba dari daftar akun, kode promo, bayar, sampai nomor resi. Lihat cara kerjanya sebelum Anda memutuskan membangun.',
      en: 'A sample online store you can try end to end: sign up, promo code, payment, and a tracking number. See how it works before you decide to build one.',
    },
    id: kavanaDemo.id,
    slug: 'toko-online',
    demoKey: 'kavana',
    title: { id: 'Toko online', en: 'Online store' },
    caseTitle: {
      id: 'Toko online yang bisa dicoba sampai pesanan dikirim',
      en: 'An online store you can try all the way to delivery',
    },
    role: { id: 'Brand yang jualan online', en: 'Brands selling online' },
    summary: {
      id: 'Toko online yang lengkap sampai pengiriman',
      en: 'An online store that goes all the way to delivery',
    },
    businessType: { id: 'Brand dan Toko Online', en: 'Brands and online stores' },
    videoWebm: kavanaDemo.video.webm,
    videoMp4: kavanaDemo.video.mp4,
    poster: kavanaDemo.gambar.utama,
    poster800: kavanaDemo.gambar.utama800,
    link: kavanaDemo.url,
    domain: kavanaDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Banyak toko online contoh cuma berhenti di etalase. Barang bisa dipilih, tapi bayar dan kirimnya nggak lengkap. Jadi susah membayangkan rasanya menjalankan toko online yang sungguhan.',
      en: 'Many sample online stores stop at the product page. You can pick items, but paying and shipping are missing. So it\'s hard to picture what running a real online store feels like.',
    },
    made: {
      id: 'Toko online yang bisa dicoba dari awal sampai akhir: daftar akun, pakai kode promo, bayar (simulasi), baca email konfirmasi, sampai pesanan dikirim lengkap dengan nomor resi.',
      en: 'An online store you can try from start to finish: create an account, use a promo code, pay (simulated), read the confirmation email, and see the order shipped with a tracking number.',
    },
    aftermath: {
      id: 'Anda bisa merasakan sendiri bagaimana toko online berjalan sebelum memutuskan membangun. Nggak perlu membayangkan.',
      en: 'You can feel how an online store runs before you decide to build one. No guessing.',
    },
    suitable: {
      id: 'Brand lokal, toko fashion, produk gaya hidup, brand yang jualan langsung ke pembeli.',
      en: 'Local brands, fashion stores, lifestyle products, brands that sell directly to buyers.',
    },
    techDetails: {
      id: 'Next.js 16, TypeScript, Tailwind CSS, Prisma ORM, SQLite; state machine pembayaran deterministik; snapshot harga pesanan; isomorphic evaluatePromo.',
      en: 'Next.js 16, TypeScript, Tailwind CSS, Prisma ORM, SQLite; deterministic payment state machine; order price snapshots; isomorphic evaluatePromo.',
    },
    techDecision: {
      id: 'Harga barang disalin ke baris pesanan saat pembayaran dibuat, sehingga perubahan harga di masa depan nggak merusak laporan lama.',
      en: 'Item prices are cloned immutably into order line items during order completion to preserve historic reporting integrity.',
    },
    stack: ['Next.js 16', 'TypeScript', 'Prisma', 'SQLite', 'Tailwind CSS'],
    metrics: {
      id: ['Dari daftar sampai kirim', 'Kode promo akurat', 'Bayar dan resi disimulasikan'],
      en: ['From sign-up to shipping', 'Promo codes calculated right', 'Payment and tracking simulated'],
    },
    screens: [],
    tryIt: {
      id: [
        'Pilih salah satu produk dan masukkan ke keranjang belanja.',
        'Gunakan kode promo KAVANA10 atau GRATISONGKIR pada halaman pembayaran.',
        'Pilih metode pembayaran simulasi (QRIS atau Virtual Account) untuk menyelesaikan pembelian.',
      ],
      en: [
        'Pick a product and add it to the cart.',
        'Use promo code KAVANA10 or GRATISONGKIR on the payment page.',
        'Choose a simulated payment method (QRIS or Virtual Account) to finish the order.',
      ],
    },
    related: ['kasir', 'pembukuan'],
  },
  pembukuan: {
    seoTitle: { id: 'Aplikasi Pembukuan Distributor dan Grosir | Aldy Alfarisy', en: 'Bookkeeping App for Distributors | Aldy Alfarisy' },
    metaDesc: {
      id: 'Contoh pembukuan yang langsung mencatat penjualan dan pembelian, dan menolak catatan yang nggak seimbang. Untung bersih bisa dilihat tanpa menunggu akhir bulan.',
      en: 'A sample bookkeeping system that records sales and purchases as they happen and rejects entries that don\'t balance. See net profit without waiting for month end.',
    },
    id: accountingDemo.id,
    slug: 'pembukuan',
    demoKey: 'accounting',
    title: { id: 'Pembukuan', en: 'Bookkeeping' },
    caseTitle: {
      id: 'Pembukuan yang menolak catatan nggak seimbang',
      en: 'Bookkeeping that refuses entries that don\'t balance',
    },
    role: { id: 'Distributor dan grosir', en: 'Distributors and wholesalers' },
    summary: {
      id: 'Pembukuan yang hitung sendiri dan tolak selisih',
      en: 'Bookkeeping that adds up on its own and rejects mismatches',
    },
    businessType: { id: 'Distributor dan Grosir', en: 'Distributors and wholesalers' },
    videoWebm: accountingDemo.video.webm,
    videoMp4: accountingDemo.video.mp4,
    poster: accountingDemo.gambar.utama,
    poster800: accountingDemo.gambar.utama800,
    link: accountingDemo.url,
    domain: accountingDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Tutup buku. Angka kasir, gudang, dan catatan akuntan nggak ada yang sama. Semalaman mencari selisihnya, dan Anda mulai khawatir dengan hasilnya.',
      en: 'Closing the books. The cashier, the warehouse, and the accountant all have different numbers. You spend the night hunting for the gap, and you start to worry about what you\'ll find.',
    },
    made: {
      id: 'Tiap penjualan dan pembelian langsung masuk pembukuan. Kalau ada catatan yang nggak seimbang, langsung ditolak dan ditunjukkan salahnya di mana sebelum sempat jadi masalah. Catatan tersimpan nggak bisa diubah diam-diam.',
      en: 'Every sale and purchase goes straight into the books. If an entry doesn\'t balance, it is rejected right away and the system shows where the mistake is, before it becomes a problem. Saved entries can\'t be changed quietly.',
    },
    aftermath: {
      id: 'Untung bersih bulan ini bisa dilihat tanpa menunggu tanggal 10, jadi Anda lebih jarang menebak-nebak.',
      en: 'You can see this month\'s net profit without waiting for the 10th of next month, so there\'s less guessing.',
    },
    suitable: {
      id: 'Distributor, toko grosir, retail dengan gudang terpisah.',
      en: 'Distributors, wholesale shops, retailers with a separate warehouse.',
    },
    techDetails: {
      id: 'React 19, Zustand 5, Decimal.js (standar PSAK), SHA-256 chain buku besar; double-entry di browser; pengecekan keseimbangan debit dan kredit.',
      en: 'React 19, Zustand 5, Decimal.js (PSAK standards), SHA-256 ledger chaining; client-side double entry balance validation.',
    },
    techDecision: {
      id: 'Setiap entri buku besar dicek presisi desimal tanpa pembulatan mengambang javascript (IEEE 754) supaya angka nggak bergeser karena pembulatan.',
      en: 'Every journal entry uses fixed-point decimal arithmetic to avoid JavaScript floating point errors.',
    },
    stack: ['React 19', 'Zustand 5', 'Decimal.js', 'SHA-256 Ledger', 'Tailwind CSS'],
    metrics: {
      id: ['Selisih ditolak seketika', 'Catatan terkunci aman', 'Lancar ribuan baris'],
      en: ['Mismatches rejected instantly', 'Saved entries locked', 'Smooth with thousands of rows'],
    },
    screens: [],
    tryIt: {
      id: [
        'Buka menu Jurnal Umum dan buat transaksi baru.',
        'Coba masukkan angka debit dan kredit yang nggak seimbang untuk melihat pencegahannya.',
        'Buka laporan Laba Rugi untuk melihat pembaruan angka secara langsung.',
      ],
      en: [
        'Open the General Journal menu and create a new transaction.',
        'Try entering debit and credit amounts that don\'t match to see how it stops you.',
        'Open the Profit and Loss report to see the numbers update right away.',
      ],
    },
    related: ['kasir', 'pelanggan'],
  },
  'absensi-gaji': {
    seoTitle: { id: 'Aplikasi Absensi, Jadwal Shift, dan Gaji | Aldy Alfarisy', en: 'Attendance, Shift, and Payroll App | Aldy Alfarisy' },
    metaDesc: {
      id: 'Contoh sistem jadwal shift, absensi, dan gaji. Ada peringatan sebelum karyawan kebagian shift berat terus, dan tukar shift cukup satu klik.',
      en: 'A sample shift schedule, attendance, and payroll system. It warns you before someone gets too many hard shifts, and swapping a shift takes one click.',
    },
    id: hrmsDemo.id,
    slug: 'absensi-gaji',
    demoKey: 'hrms',
    title: { id: 'Absensi dan gaji', en: 'Attendance and payroll' },
    caseTitle: {
      id: 'Absensi dan gaji dalam satu sistem terpadu',
      en: 'Attendance and payroll in one system',
    },
    role: { id: 'Usaha dengan banyak karyawan dan shift', en: 'Businesses with many staff and shifts' },
    summary: {
      id: 'Jadwal karyawan yang menjaga mereka tetap sehat',
      en: 'Staff schedules that keep your team from burning out',
    },
    businessType: { id: 'Resto, Kafe, dan Klinik', en: 'Restaurants, cafes, and clinics' },
    videoWebm: hrmsDemo.video.webm,
    videoMp4: hrmsDemo.video.mp4,
    poster: hrmsDemo.gambar.utama,
    poster800: hrmsDemo.gambar.utama800,
    link: hrmsDemo.url,
    domain: hrmsDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Menyusun shift itu rumit dan sering ada yang kecewa. Suatu hari karyawan andalan resign karena tiga minggu berturut-turut kebagian shift malam tanpa disadari.',
      en: 'Building shift schedules is complicated, and someone always ends up unhappy. Then one day your best employee quits after three weeks of night shifts nobody noticed.',
    },
    made: {
      id: 'Sistem yang menyusun jadwal dan memberi peringatan sebelum ada karyawan kelelahan, sekaligus usulan tukar shift satu klik. Jadwal tersimpan di perangkat sehingga nggak hilang saat koneksi terputus.',
      en: 'A system that builds the schedule and warns you before anyone gets worn out, with one-click shift swap suggestions. Schedules are saved on the device, so they aren\'t lost when the connection drops.',
    },
    aftermath: {
      id: 'Karyawan merasa lebih diperhatikan, dan jadwal yang berat ketahuan sebelum jadi masalah.',
      en: 'Your staff feel looked after, and heavy schedules get caught before they become a problem.',
    },
    suitable: {
      id: 'Restoran, kafe, klinik, salon, minimarket, pabrik.',
      en: 'Restaurants, cafes, clinics, salons, minimarkets, factories.',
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
      en: ['Fix the schedule in 1 click', 'Early burnout warning', 'Data safe when offline'],
    },
    screens: [],
    tryIt: {
      id: [
        'Buka tab Roster Shift dan coba geser shift seorang karyawan.',
        'Lihat notifikasi peringatan jika ada jam kerja yang melebihi batas kesehatan.',
        'Buka tab Penggajian untuk melihat kalkulasi slip gaji otomatis.',
      ],
      en: [
        'Open the Shift Roster tab and try moving an employee\'s shift.',
        'Watch for the warning when someone\'s hours go past a healthy limit.',
        'Open the Payroll tab to see payslips calculated automatically.',
      ],
    },
    related: ['kasir', 'booking-spa'],
  },
  pelanggan: {
    seoTitle: { id: 'Aplikasi Catatan Pelanggan untuk Tim Sales | Aldy Alfarisy', en: 'Customer Records App for Sales Teams | Aldy Alfarisy' },
    metaDesc: {
      id: 'Contoh catatan pelanggan untuk tim sales: kartu tinggal digeser dari tahap ke tahap, nominal diisi dengan tombol cepat. Anda tahu kesepakatan mana yang hampir jadi.',
      en: 'A sample customer tracker for sales teams: drag a card from stage to stage and fill in amounts with quick buttons. You can see which deals are close.',
    },
    id: crmDemo.id,
    slug: 'pelanggan',
    demoKey: 'crm',
    title: { id: 'Catatan pelanggan', en: 'Customer records' },
    caseTitle: {
      id: 'Data pelanggan dan tindak lanjut penjualan yang rapi',
      en: 'Tidy customer records and sales follow-ups',
    },
    role: { id: 'Tim penjualan', en: 'Sales teams' },
    summary: {
      id: 'Pantau calon pelanggan tanpa ribet mengetik',
      en: 'Track potential customers without tedious typing',
    },
    businessType: { id: 'Distributor, Agensi, dan Jasa', en: 'Distributors, agencies, and services' },
    videoWebm: crmDemo.video.webm,
    videoMp4: crmDemo.video.mp4,
    poster: crmDemo.gambar.utama,
    poster800: crmDemo.gambar.utama800,
    link: crmDemo.url,
    domain: crmDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Tim penjualan enggan memperbarui data karena harus mengetik nominal besar satu demi satu. Lama-lama data basi, dan Anda nggak tahu kesepakatan mana yang sebenarnya hampir selesai.',
      en: 'Your sales team avoids updating the data because they have to type large amounts one by one. The data goes stale, and you can\'t tell which deals are actually close to closing.',
    },
    made: {
      id: 'Papan kartu yang tinggal digeser dari tahap ke tahap. Nominal terisi rapi dengan tombol cepat (+10 Juta, +50 Juta) dan aksi follow-up langsung.',
      en: 'A board of cards you simply drag from stage to stage. Amounts are filled in with quick buttons (+10 million, +50 million), with follow-up actions right there.',
    },
    aftermath: {
      id: 'Tim penjualan lebih mau mengisi data, dan Anda bisa melihat kesepakatan mana yang sedang berjalan.',
      en: 'Your sales team is more willing to update the data, and you can see which deals are in progress.',
    },
    suitable: {
      id: 'Distributor, konsultan, agensi, penyedia jasa untuk perusahaan.',
      en: 'Distributors, consultants, agencies, companies that sell to other businesses.',
    },
    techDetails: {
      id: 'React, TypeScript, TailwindCSS, Drag & Drop KanBan; optimistic UI updates; preset incremental value handlers.',
      en: 'React, TypeScript, TailwindCSS, Drag & Drop Kanban; optimistic UI updates; preset incremental value handlers.',
    },
    techDecision: {
      id: 'Update stage dilakukan seketika di browser agar perpindahan kartu secepat aplikasi desktop lokal.',
      en: 'Optimistic pipeline updates deliver instantaneous drag-and-drop feedback without waiting on network roundtrips.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Optimistic UI', 'Kanban'],
    metrics: {
      id: ['Nominal tombol cepat', 'Geser kartu langsung', 'Riwayat lengkap 1 layar'],
      en: ['Quick amount buttons', 'Drag cards directly', 'Full history on one screen'],
    },
    screens: [],
    tryIt: {
      id: [
        'Geser salah satu kartu calon klien dari kolom "Penawaran" ke "Negosiasi".',
        'Buka detail prospek dan gunakan tombol cepat untuk menambah nilai kesepakatan.',
        'Lihat total estimasi nilai penjualan di bagian atas kolom terhitung seketika.',
      ],
      en: [
        'Drag a prospect card from the "Proposal" column to "Negotiation".',
        'Open the prospect details and use the quick buttons to raise the deal value.',
        'Watch the estimated sales total at the top of the column update right away.',
      ],
    },
    related: ['pembukuan', 'toko-online'],
  },
  'booking-spa': {
    seoTitle: { id: 'Aplikasi Booking Spa, Salon, dan Klinik | Aldy Alfarisy', en: 'Booking App for Spas, Salons, and Clinics | Aldy Alfarisy' },
    metaDesc: {
      id: 'Contoh sistem booking spa dan salon yang mengecek terapis, ruangan, dan alat sekaligus, jadi jadwal nggak bentrok. Ada daftar tunggu kalau tamu membatalkan.',
      en: 'A sample spa and salon booking system that checks therapists, rooms, and equipment together, so bookings don\'t clash. A waitlist fills cancelled slots.',
    },
    id: sanctuaryDemo.id,
    slug: 'booking-spa',
    demoKey: 'sanctuary',
    title: { id: 'Booking spa dan salon', en: 'Spa and salon booking' },
    caseTitle: {
      id: 'Booking yang memeriksa terapis, ruangan, dan antrean',
      en: 'Bookings that check therapists, rooms, and the waitlist',
    },
    role: { id: 'Spa, salon, klinik', en: 'Spas, salons, clinics' },
    summary: {
      id: 'Booking yang memeriksa terapis, ruangan, dan antrean',
      en: 'Bookings that check therapists, rooms, and the waitlist',
    },
    businessType: { id: 'Klinik, Salon, dan Spa', en: 'Clinics, salons, and spas' },
    videoWebm: sanctuaryDemo.video.webm,
    videoMp4: sanctuaryDemo.video.mp4,
    poster: sanctuaryDemo.gambar.utama,
    poster800: sanctuaryDemo.gambar.utama800,
    link: sanctuaryDemo.url,
    domain: sanctuaryDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Terapis atau ruangan bentrok, tamu terpaksa menunggu lama. Saat ada tamu membatalkan janji mendadak, waktu kosong terbuang begitu saja padahal ada orang lain yang mau.',
      en: 'A therapist or room gets double-booked and guests wait a long time. When someone cancels at the last minute, the empty slot goes to waste even though someone else wanted it.',
    },
    made: {
      id: 'Sistem booking yang mengecek ketersediaan terapis, ruangan, dan peralatan sekaligus sehingga bentrok dicegah di awal. Jika ada pembatalan, tamu dalam daftar tunggu otomatis mendapat jadwalnya.',
      en: 'A booking system that checks therapists, rooms, and equipment at the same time, so clashes are stopped at the start. When someone cancels, the next guest on the waitlist gets the slot automatically.',
    },
    aftermath: {
      id: 'Ruang perawatan berjalan lancar tanpa bentrok dan tanpa tamu yang saling menunggu di kasir.',
      en: 'Treatment rooms run smoothly, with no clashes and no guests waiting on each other at the front desk.',
    },
    suitable: {
      id: 'Klinik kecantikan, spa, salon, studio yoga dan kebugaran, tempat fisioterapi.',
      en: 'Beauty clinics, spas, salons, yoga and fitness studios, physiotherapy clinics.',
    },
    techDetails: {
      id: 'React 19, TypeScript, TailwindCSS; constraint solver ketersediaan terapis & ruangan; waitlist automated re-allocation.',
      en: 'React 19, TypeScript, TailwindCSS; multi-resource constraint solver; automated waitlist re-allocation.',
    },
    techDecision: {
      id: 'Algoritma booking memeriksa irisan waktu terapis DAN ruangan sebelum mengonfirmasi jadwal.',
      en: 'Booking algorithms run mathematical intersection sets across both staff and room availability to prevent double-booking.',
    },
    stack: ['React 19', 'TypeScript', 'Constraint Engine', 'Tailwind CSS'],
    metrics: {
      id: ['Bentrok dicegah awal', 'Antrean terisi otomatis', 'Jadwal staf tertata'],
      en: ['Clashes stopped early', 'Waitlist fills gaps', 'Staff schedule in order'],
    },
    screens: [],
    tryIt: {
      id: [
        'Pilih salah satu jadwal terapis yang tersedia di kalender.',
        'Coba buat janji baru pada jam yang sama di ruangan yang sudah terisi untuk melihat pencegahan bentrok.',
        'Lihat konfirmasi booking yang rapi.',
      ],
      en: [
        'Pick an available therapist slot on the calendar.',
        'Try booking the same time in a room that\'s already taken to see the clash prevented.',
        'See the tidy booking confirmation.',
      ],
    },
    related: ['absensi-gaji', 'pelanggan'],
  },
  'kelas-online': {
    seoTitle: { id: 'Aplikasi Kelas Online untuk Sekolah dan Kursus | Aldy Alfarisy', en: 'Online Class App for Schools and Courses | Aldy Alfarisy' },
    metaDesc: {
      id: 'Contoh kelas online untuk sekolah dan kursus. Jawaban ujian tersimpan di perangkat siswa, jadi nggak hilang kalau internet putus di tengah jalan.',
      en: 'A sample online class platform for schools and courses. Exam answers are saved on the student\'s device, so they aren\'t lost if the internet drops midway.',
    },
    id: lmsDemo.id,
    slug: 'kelas-online',
    demoKey: 'lms',
    title: { id: 'Kelas online', en: 'Online academy' },
    caseTitle: {
      id: 'Kelas online untuk sekolah, pelatihan, dan kursus',
      en: 'Online classes for schools, training, and courses',
    },
    role: { id: 'Sekolah dan tempat kursus', en: 'Schools and learning centers' },
    summary: {
      id: 'Kelas online dengan ujian yang aman saat koneksi putus',
      en: 'Online classes where exams stay safe when the connection drops',
    },
    businessType: { id: 'Sekolah dan Kursus', en: 'Schools and courses' },
    videoWebm: lmsDemo.video.webm,
    videoMp4: lmsDemo.video.mp4,
    poster: lmsDemo.gambar.utama,
    poster800: lmsDemo.gambar.utama800,
    link: lmsDemo.url,
    domain: lmsDemo.origin.replace(/^https?:\/\//, ''),
    situation: {
      id: 'Saat ujian atau kuis online, koneksi siswa putus di tengah jalan dan semua jawaban yang sudah dikerjakan hilang. Siswa panik, guru kerepotan mengulang ujian.',
      en: 'During an online exam or quiz, a student\'s connection drops halfway and every answer is gone. Students panic, and teachers scramble to redo the exam.',
    },
    made: {
      id: 'Platform kelas yang menyimpan jawaban ujian di perangkat siswa. Kalau internet putus, siswa tetap bisa melanjutkan sampai selesai, dan jawabannya terkirim sendiri saat tersambung lagi.',
      en: 'A class platform that saves exam answers on the student\'s device. If the internet drops, students can keep going to the end, and the answers send themselves once they\'re back online.',
    },
    aftermath: {
      id: 'Pelaksanaan ujian berjalan tertib tanpa drama koneksi putus.',
      en: 'Exams run in an orderly way, without connection drama.',
    },
    suitable: {
      id: 'Sekolah swasta, bimbingan belajar, kursus keterampilan, pelatihan karyawan.',
      en: 'Private schools, tutoring centers, skills courses, staff training.',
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
      id: ['Jawaban ujian nggak hilang', 'Empat peran terpisah', 'Materi video lancar'],
      en: ['Exam answers aren\'t lost', 'Four separate roles', 'Smooth video lessons'],
    },
    screens: [],
    tryIt: {
      id: [
        'Buka salah satu materi kursus yang tersedia.',
        'Mulai kuis interaktif dan pilih jawaban pilihan ganda.',
        'Lihat indikator penyimpanan otomatis yang mengamankan jawaban Anda.',
      ],
      en: [
        'Open one of the available course lessons.',
        'Start the interactive quiz and choose multiple-choice answers.',
        'Look for the auto-save indicator keeping your answers safe.',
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
