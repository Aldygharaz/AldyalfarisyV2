const fs = require('fs');

let fileStr = fs.readFileSync('src/locales/content.ts', 'utf8');

// 1. Remove keahlian from nav and footer in both id and en
fileStr = fileStr.replace(/\s*\{\s*"id":\s*"keahlian"[^}]+\},?/g, '');

// 2. Nav labels and brandSub
fileStr = fileStr.replace('"brandSub": "Sokara, aplikasi untuk usaha"', '"brandSub": "Aplikasi dan website untuk usaha"');
fileStr = fileStr.replace('"brandSub": "Sokara, apps for businesses"', '"brandSub": "Apps and websites for businesses"');
fileStr = fileStr.replace('"cta": "Tanya di WhatsApp"', '"cta": "Ngobrol di WhatsApp"');
fileStr = fileStr.replace('"cta": "Ask on WhatsApp"', '"cta": "Chat on WhatsApp"');

// 3. Hero content ID
fileStr = fileStr.replace(
  '"offer": "Saya bikin aplikasi dan website yang mengikuti cara kerja usaha Anda. Harga final jelas sebelum Anda bayar apa pun."',
  '"offer": "Saya Aldy dari Bandung. Saya bikinkan kasir, pembukuan, booking, absensi, atau website yang pas dengan cara kerja usaha Anda. Harganya saya tulis dulu, baru Anda putuskan."'
);
fileStr = fileStr.replace('"ctaPrimary": "Tanya di WhatsApp"', '"ctaPrimary": "Ngobrol di WhatsApp"');
fileStr = fileStr.replace('"ctaSecondary": "Coba sistemnya"', '"ctaSecondary": "Lihat contohnya"');
fileStr = fileStr.replace(
  '"reassurance": "Gratis ngobrol dulu. Kalau saya nggak bisa bantu, saya bilang."',
  '"reassurance": "Ngobrol dulu gratis. Kalau saya nggak bisa bantu, saya bilang terus terang."'
);

// Hero content EN
fileStr = fileStr.replace(
  '"offer": "I build apps and websites that follow how your business already works. The final price is clear before you pay anything."',
  '"offer": "I\'m Aldy from Bandung. I build cashiers, bookkeeping, bookings, attendance, or websites tailored to how your business runs. The price is quoted upfront before you decide."'
);
fileStr = fileStr.replace('"ctaPrimary": "Ask on WhatsApp"', '"ctaPrimary": "Chat on WhatsApp"');
fileStr = fileStr.replace('"ctaSecondary": "Try the systems"', '"ctaSecondary": "See examples"');
fileStr = fileStr.replace(
  '"reassurance": "Talking first is free. If I can\'t help, I\'ll say so."',
  '"reassurance": "Free to chat first. If I can\'t help, I\'ll be upfront about it."'
);

// Facts ID & EN
fileStr = fileStr.replace('"{title": "7 sistem", "desc": "bisa Anda coba sendiri"', '"{title": "7 contoh sistem", "desc": "bisa Anda coba sendiri"');
fileStr = fileStr.replace('"{title": "Usaha F&B", "desc": "pernah saya jalankan"', '"{title": "Pernah buka usaha F&B", "desc": "jadi saya paham repotnya"');
fileStr = fileStr.replace('"{title": "Harga final", "desc": "tertulis sebelum DP"', '"{title": "Harga tertulis", "desc": "sebelum Anda bayar DP"');

fileStr = fileStr.replace('{ "title": "7 sistem", "desc": "bisa Anda coba sendiri" }', '{ "title": "7 contoh sistem", "desc": "bisa Anda coba sendiri" }');
fileStr = fileStr.replace('{ "title": "Usaha F&B", "desc": "pernah saya jalankan" }', '{ "title": "Pernah buka usaha F&B", "desc": "jadi saya paham repotnya" }');
fileStr = fileStr.replace('{ "title": "Harga final", "desc": "tertulis sebelum DP" }', '{ "title": "Harga tertulis", "desc": "sebelum Anda bayar DP" }');

fileStr = fileStr.replace('{ "title": "7 systems", "desc": "you can try yourself" }', '{ "title": "7 sample systems", "desc": "ready to try yourself" }');
fileStr = fileStr.replace('{ "title": "An F&B business", "desc": "I used to run" }', '{ "title": "Ran an F&B business", "desc": "so I know the hustle" }');
fileStr = fileStr.replace('{ "title": "Final price", "desc": "in writing before the deposit" }', '{ "title": "Upfront pricing", "desc": "before any deposit" }');

// Masalah ID & EN
fileStr = fileStr.replace('"title": "Satu hari di usaha Anda"', '"title": "Kejadian yang sering bikin repot"');
fileStr = fileStr.replace(
  '"lead": "Pilih jenis usaha Anda. Ini gambaran umum yang sering terjadi, bukan cerita klien."',
  '"lead": "Pilih jenis usaha Anda, lalu lihat apa yang biasanya terjadi dari pagi sampai tutup."'
);
fileStr = fileStr.replace('"withSystem": "Dengan sistem yang pas"', '"withSystem": "Kalau pakai sistem yang pas"');

fileStr = fileStr.replace('"title": "A day in your business"', '"title": "Things that often cause hassle"');
fileStr = fileStr.replace(
  '"lead": "Pick your business type. These are common situations, not client stories."',
  '"lead": "Pick your business type, then see what usually happens from morning to close."'
);

// Work / Etalase
fileStr = fileStr.replace('"title": "Sistem yang sudah saya buat"', '"title": "Contoh sistem yang sudah jalan"');
fileStr = fileStr.replace(
  '"subtitle": "Semuanya contoh sistem. Tonton rekamannya, lalu coba demonya langsung di sini."',
  '"subtitle": "Ini sistem asli yang bisa Anda buka dan coba sendiri. Isinya data contoh, jadi aman diklik."'
);
fileStr = fileStr.replace('"title": "Systems I\'ve built"', '"title": "Working sample systems"');
fileStr = fileStr.replace(
  '"subtitle": "All of them are sample systems. Watch the recording, then try the live demo right here."',
  '"subtitle": "These are real systems you can open and try yourself. Loaded with sample data, so click away safely."'
);

// Process / Cara kerja
fileStr = fileStr.replace('"title": "Dari cerita Anda sampai sistem jalan"', '"title": "Cara kerjanya"');
fileStr = fileStr.replace(
  '"subtitle": "Empat langkah. Di tiap langkah Anda tahu lagi sampai mana."',
  '"subtitle": "Empat langkah. Anda selalu tahu sudah sampai mana."'
);
fileStr = fileStr.replace('"title": "From our first chat to a working system"', '"title": "How it works"');
fileStr = fileStr.replace(
  '"subtitle": "Four steps. At every step you know where things stand."',
  '"subtitle": "Four steps. You always know where things stand."'
);

// Process steps ID
fileStr = fileStr.replace(
  '"desc": "Saya tanya cara kerja Anda sehari-hari. Bagian mana yang paling capek? Di mana uang atau waktu sering bocor? Nggak perlu siapin apa-apa."',
  '"desc": "Ceritakan cara kerja usaha Anda dan bagian yang paling bikin capek. Nggak perlu siapkan apa-apa."'
);
fileStr = fileStr.replace(
  '"desc": "Sebelum dibangun, Anda lihat dulu gambaran tampilan dan alurnya. Kalau cocok, kita sepakati harga final, baru DP. Kalau nggak cocok, bilang saja."',
  '"desc": "Saya tunjukkan dulu tampilan dan alurnya. Kalau cocok, harganya kita tulis dan sepakati. Setelah itu baru DP."'
);
fileStr = fileStr.replace(
  '"desc": "Saya bangun dengan bantuan AI supaya lebih cepat. Versi awal yang bisa dicoba biasanya siap dalam 1 sampai 2 minggu."',
  '"desc": "Versi pertama biasanya bisa dicoba dalam 1 sampai 2 minggu. Anda coba, saya perbaiki."'
);
fileStr = fileStr.replace(
  '"desc": "Sistem dipasang dan tim Anda dilatih. Setelah berjalan, saya mendampingi 30 hari tanpa biaya tambahan."',
  '"desc": "Saya pasang dan ajari tim Anda sampai bisa. Sebulan pertama saya dampingi tanpa biaya tambahan."'
);

// Deliverables ID & EN
fileStr = fileStr.replace(
  `      "deliverables": [
        "Sistem yang sudah dipasang dan dicoba bersama tim Anda",
        "Pelatihan untuk tim Anda",
        "Pendampingan 30 hari setelah berjalan, tanpa biaya tambahan",
        "Kode, akun hosting, dan domain diserahkan ke Anda setelah pelunasan",
        "Catatan tertulis cara pakai dan cara sistemnya bekerja",
        "Balasan biasanya dalam satu hari kerja"
      ]`,
  `      "deliverables": [
        "Sistem yang sudah terpasang dan dicoba bersama tim Anda",
        "Pelatihan untuk tim",
        "Pendampingan 30 hari setelah berjalan",
        "Panduan cara pakai tertulis",
        "Kode, hosting, dan domain jadi milik Anda setelah lunas"
      ]`
);

// About ID
fileStr = fileStr.replace(
  `      "p1": "Tahun 2019, saya buka usaha F&B sendiri. Dari nol.",
      "p2": "Saya tahu rasanya ngitung kas tutup yang sering nggak pas. Nyusun jadwal karyawan sambil takut ada yang keluar. Pulang malam tanpa tahu hari itu untung atau nggak.",
      "p3": "Setelahnya saya belajar ekonomi, lalu jadi analis data untuk berbagai bisnis. Dari situ kelihatan polanya sama: masalahnya sering bukan di orangnya, tapi di alat yang dipakai. Sekarang saya yang bikin alatnya.",`,
  `      "p1": "Tahun 2019 saya buka usaha F&B sendiri. Saya tahu rasanya menghitung kas tiap malam dan selisihnya nggak ketemu, atau pusing mengatur jadwal karyawan.",
      "p2": "Setelah itu saya kuliah ekonomi dan bekerja mengolah data untuk beberapa usaha. Polanya selalu sama: orangnya sudah rajin, alatnya yang bikin repot.",
      "p3": "Sekarang saya yang bikin alatnya.",`
);

// Paket ID & EN
fileStr = fileStr.replace('"title": "Mulai dari yang paling Anda butuhkan"', '"title": "Pilih titik mulainya"');
fileStr = fileStr.replace(
  '"subtitle": "Harga dibahas di WhatsApp setelah saya dengar cara kerja usaha Anda. Harga final tertulis sebelum DP."',
  '"subtitle": "Harga saya kirim lewat WhatsApp setelah tahu kebutuhan Anda. Harganya tertulis, jadi nggak ada biaya kejutan."'
);
fileStr = fileStr.replace('"title": "Start from what you need most"', '"title": "Choose where to start"');
fileStr = fileStr.replace(
  '"subtitle": "Pricing is discussed on WhatsApp after I hear how your business runs. The final price is written down before any deposit."',
  '"subtitle": "I send pricing on WhatsApp once I understand your needs. It\'s in writing, so no surprise costs."'
);
fileStr = fileStr.replace('"choose": "Pilih paket ini"', '"choose": "Tanya harga"');
fileStr = fileStr.replace('"askPrice": "Tanya harga paket ini"', '"askPrice": "Tanya harga"');
fileStr = fileStr.replace('"contactPrice": "Hubungi saya untuk harga"', '"contactPrice": "Tanya harga"');

fileStr = fileStr.replace(
  '"payLine": "Cara bayar: DP baru diminta setelah gambaran solusi dan harga final disepakati. Kalau berhenti di tengah jalan, bagian yang belum dikerjakan dikembalikan."',
  '"payLine": "DP dibayar setelah harga disepakati. Kalau berhenti di tengah jalan, uang untuk bagian yang belum dikerjakan saya kembalikan. Detail"'
);
fileStr = fileStr.replace('"button": "Tanya program ini"', '"button": "Tanya programnya"');

// FAQ title & Q2
fileStr = fileStr.replace('"title": "Pertanyaan yang sering muncul"', '"title": "Pertanyaan yang sering ditanya"');
fileStr = fileStr.replace('"q": "Kenapa harganya tidak ditulis langsung di situs?"', '"q": "Kenapa harganya nggak ditulis di sini?"');

// Footer identity
fileStr = fileStr.replace(
  '"identity": "Aldy Alfarisy, pembuat aplikasi dan website untuk usaha. Bandung, Indonesia."',
  '"identity": "Aplikasi dan website untuk usaha. Dibuat oleh Aldy Alfarisy di Bandung."'
);
fileStr = fileStr.replace(
  '"identity": "Aldy Alfarisy, builder of apps and websites for businesses. Bandung, Indonesia."',
  '"identity": "Apps and websites for businesses. Built by Aldy Alfarisy in Bandung."'
);

// OrderFlow title & subtitle
fileStr = fileStr.replace('"title": "Ceritakan kebutuhan Anda, tanpa ribet"', '"title": "Apa yang paling bikin capek di usaha Anda?"');
fileStr = fileStr.replace(
  '"subtitle": "Pilih saja, nggak perlu ngetik panjang. Di akhir, ringkasannya langsung terkirim ke WhatsApp saya."',
  '"subtitle": "Ceritakan singkat saja. Saya balas dengan beberapa pertanyaan dan gambaran solusinya."'
);
fileStr = fileStr.replace('"otherBusiness": "Usaha lain / cara kerja khusus"', '"otherBusiness": "Usaha lain"');

// Replace forbidden words in content
// 1. promo code
fileStr = fileStr.replace(/KAVANA10/g, 'DISKON10');
// 2. dashboard in timeline
fileStr = fileStr.replace('analisis data dan dashboard untuk klien freelance', 'analisis data dan laporan usaha untuk klien freelance');
fileStr = fileStr.replace('data analysis and dashboards for freelance clients', 'data analysis and business reports for freelance clients');
// 3. slot
fileStr = fileStr.replace('slotnya kosong begitu saja', 'waktunya terbuang begitu saja');
fileStr = fileStr.replace('the slot just sits empty', 'the time just sits empty');
fileStr = fileStr.replace('otomatis dapat slot', 'otomatis dapat jadwalnya');
fileStr = fileStr.replace('gets the slot', 'gets the open time');
// 4. modul
fileStr = fileStr.replace('Beberapa modul yang saling terhubung', 'Beberapa bagian yang saling terhubung');
fileStr = fileStr.replace('Several connected modules', 'Several connected parts');
// 5. checkout
fileStr = fileStr.replace('saat checkout,', 'saat pembayaran dibuat,');
fileStr = fileStr.replace('at checkout,', 'on order,');
fileStr = fileStr.replace('checkout is slow', 'ordering is slow');
// 6. disinkronkan
fileStr = fileStr.replace('lalu disinkronkan, jadi papan terasa cepat', 'lalu diperbarui otomatis, jadi papan terasa cepat');

fs.writeFileSync('src/locales/content.ts', fileStr, 'utf8');
console.log('Successfully updated src/locales/content.ts');
