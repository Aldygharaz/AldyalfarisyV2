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
  id: {
    title: 'Aldy Alfarisy | Aplikasi dan Website untuk Usaha',
    desc: 'Saya buatkan kasir, pembukuan, jadwal karyawan, sampai toko online sesuai cara kerja usaha Anda. Ngobrol langsung dengan saya, tanpa perantara. Harga jelas sebelum bayar.',
  },
  en: {
    title: 'Aldy Alfarisy | Apps and Websites for Businesses',
    desc: 'I build POS systems, bookkeeping, staff schedules, and online stores that fit how your business runs. Talk to me directly, no middleman. Clear pricing before you pay.',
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
