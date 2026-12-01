// Satu-satunya tempat yang menentukan judul tab, deskripsi, dan gambar pratinjau tiap halaman (putaran 18).
// Dipakai dua kali: di entry-server.tsx saat prerender, dan di main.tsx setiap rute berganti.
// Jangan menulis document.title atau meta description di komponen lain.
import { getCaseStudy } from './caseStudies';

type Locale = 'id' | 'en';
export interface MetaHalaman {
  title: string;
  desc: string;
  ogImage: string;
}

const SITUS = 'https://www.aldyalfarisy.my.id';
const BERANDA: Record<Locale, { title: string; desc: string }> = {
  // Putaran 20: kata yang dicari orang di depan ("jasa pembuatan aplikasi", "custom POS"), nama di belakang.
  id: {
    title: 'Jasa Pembuatan Aplikasi dan Website Usaha | Aldy Alfarisy',
    desc: 'Jasa pembuatan aplikasi kasir, pembukuan, booking, dan website usaha dari Bandung. Dibuat sesuai cara kerja Anda, harga tertulis sebelum DP. Coba 7 contohnya.',
  },
  en: {
    title: 'Custom POS, Business Apps and Websites | Aldy Alfarisy',
    desc: 'Custom POS, bookkeeping, booking apps, and websites for small businesses, built in Bandung. Written price before any deposit. Try 7 live demos.',
  },
};

export function metaHalaman(rute: { name: string; locale: Locale; slug?: string }): MetaHalaman {
  if (rute.name === 'case-study' && rute.slug) {
    const kasus = getCaseStudy(rute.slug);
    if (kasus) {
      return { title: kasus.seoTitle[rute.locale], desc: kasus.metaDesc[rute.locale], ogImage: `${SITUS}/og/${kasus.slug}.png` };
    }
  }
  return { ...BERANDA[rute.locale], ogImage: `${SITUS}/og/beranda.png` };
}

export function terapkanMeta(m: MetaHalaman): void {
  document.title = m.title;
  const pasang = (sel: string, nilai: string) => document.querySelector(sel)?.setAttribute('content', nilai);
  pasang('meta[name="description"]', m.desc);
  pasang('meta[property="og:title"]', m.title);
  pasang('meta[property="og:description"]', m.desc);
  pasang('meta[property="og:image"]', m.ogImage);
  pasang('meta[property="twitter:title"]', m.title);
  pasang('meta[property="twitter:description"]', m.desc);
}
