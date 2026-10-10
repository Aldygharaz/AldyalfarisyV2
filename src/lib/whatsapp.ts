import { content, type Locale } from '../locales/content';
import type { SegmentId } from '../context/SegmentContext';
import type { PackageId } from '../context/OrderContext';
import { WA_PHONE, EMAIL, waUrl } from './kontak';

export { WA_PHONE, EMAIL, waUrl };

// Link WhatsApp dengan pesan pembuka yang sudah terisi.
// Tanpa segmen: pakai pesan umum dari nav.waUrl.
// Dengan segmen: pesan menyebut jenis usaha + penanda kecil (web-<segmen>)
// supaya Aldy bisa menghitung chat yang datang dari website.
export function buildWaUrl(locale: Locale, segment: SegmentId | null): string {
  if (!segment) return content[locale].nav.waUrl;
  const seg = content[locale].segments;
  const item = seg.items.find((i) => i.id === segment);
  if (!item) return content[locale].nav.waUrl;
  const text = `${seg.waTemplate.replace('{usaha}', item.waName)} (web-${item.id})`;
  return `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(text)}`;
}

// Gulir halus ke sebuah section. Di layar sentuh pakai guliran bawaan browser,
// karena Lenis tidak selalu menuntaskan guliran jauh di perangkat sentuh.
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as {
    lenis?: { scrollTo: (target: HTMLElement, opts?: { duration?: number; offset?: number }) => void; resize?: () => void };
  }).lenis;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  if (lenis && !coarse) {
    lenis.resize?.();
    lenis.scrollTo(el, { duration: 1.2, offset: -24 });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Paket yang disarankan dari kebutuhan yang dipilih. Ini hanya saran awal yang
// jujur (bukan dorongan ke paket termahal): hanya website -> Website Usaha,
// satu kebutuhan aplikasi -> Aplikasi Usaha, dua atau lebih -> Sistem Lengkap.
export function recommendPackage(needIds: string[], kinds: Record<string, string>): PackageId | null {
  const apps = needIds.filter((n) => kinds[n] === 'app').length;
  const webs = needIds.filter((n) => kinds[n] === 'web').length;
  if (apps >= 2) return 'lengkap';
  if (apps === 1) return 'aplikasi';
  if (webs >= 1) return 'website';
  return null;
}

interface OrderMessageInput {
  locale: Locale;
  segment: SegmentId | null;
  needs: string[];
  pkg: PackageId | null;
  problem: string;
  timing?: string | null;
}

export interface SmartWaOptions {
  sumber: string;
  demo?: string;
  usaha?: string;
  kebutuhan?: string;
  paket?: string;
  customText?: string;
  locale?: Locale;
}

// Simpan konteks interaksi pengunjung
export function catatKonteksWa(key: 'demo' | 'usaha' | 'hitung' | 'paket', value: string) {
  try {
    sessionStorage.setItem(`sokara_wa_${key}`, value);
  } catch {
    // Abaikan jika private mode / SSR
  }
}

export function ambilKonteksWa(key: 'demo' | 'usaha' | 'hitung' | 'paket'): string | null {
  try {
    return sessionStorage.getItem(`sokara_wa_${key}`);
  } catch {
    return null;
  }
}

export function susunPesanWa(opts: SmartWaOptions): string {
  const { sumber, demo, usaha, kebutuhan, paket, customText, locale = 'id' } = opts;
  if (customText) return customText;

  const isEn = locale === 'en';
  if (demo) {
    return isEn
      ? `Hello Aldy, I just checked out the ${demo} demo on your website. Could you build something similar for my business? (web-kasus-${sumber})`
      : `Halo Aldy, saya baru lihat contoh ${demo} di web Anda. Bisa dibuat yang mirip untuk usaha saya? (web-kasus-${sumber})`;
  }
  if (paket) {
    return isEn
      ? `Hello Aldy, I am interested in the ${paket} package. May I get a written price quote? (web-${sumber})`
      : `Halo Aldy, saya tertarik dengan paket ${paket}. Boleh minta gambaran harga tertulisnya? (web-${sumber})`;
  }
  if (usaha) {
    const kebutuhanPart = kebutuhan
      ? (isEn ? ` My requirement: ${kebutuhan}.` : ` Kebutuhan saya: ${kebutuhan}.`)
      : '';
    return isEn
      ? `Hello Aldy, I run a ${usaha} business.${kebutuhanPart} I'd like to ask about a suitable system for my business. (web-${sumber})`
      : `Halo Aldy, saya punya usaha ${usaha}.${kebutuhanPart} Saya mau tanya sistem yang cocok untuk usaha saya. (web-${sumber})`;
  }
  return isEn
    ? `Hello Aldy, I am a business owner. I'd like to ask about custom software or a website for my business. (web-${sumber})`
    : `Halo Aldy, saya pemilik usaha. Saya mau tanya soal sistem atau website untuk usaha saya. (web-${sumber})`;
}

// Buka WhatsApp pintar (QR modal di desktop, direct link di HP)
export function bukaWhatsApp(opts: SmartWaOptions) {
  const text = susunPesanWa(opts);

  // Catat analitik Vercel jika tersedia
  try {
    const w = window as unknown as { va?: (type: string, data: { name: string; data: Record<string, string> }) => void };
    if (typeof w.va === 'function') {
      w.va('event', { name: 'wa_klik', data: { sumber: opts.sumber } });
    }
  } catch {
    // abaikan analitik error
  }

  const isDesktop = typeof window !== 'undefined' &&
    window.innerWidth >= 1024 &&
    window.matchMedia('(pointer: fine)').matches;

  if (isDesktop) {
    window.dispatchEvent(
      new CustomEvent('open-wa-modal', {
        detail: {
          text,
          phone: WA_PHONE,
          source: opts.sumber,
        },
      })
    );
  } else {
    const url = `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

export function buildPackageWaUrl(locale: Locale, packageId: PackageId, segment: SegmentId | null): string {
  const c = content[locale];
  const pkgItem = c.packages.items.find((p) => p.id === packageId);
  const pkgName = pkgItem ? pkgItem.name : packageId;
  const segItem = segment ? c.segments.items.find((i) => i.id === segment) : null;
  const usaha = segItem ? segItem.waName : (locale === 'en' ? 'my business' : 'saya');
  const text = locale === 'en'
    ? `Hello Aldy, I am interested in the ${pkgName} package for ${usaha}. May I get a price estimate? (web-paket-${packageId})`
    : `Halo Aldy, saya tertarik paket ${pkgName} untuk usaha ${usaha}. Boleh minta gambaran harganya? (web-paket-${packageId})`;
  return `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(text)}`;
}

// Pesan WhatsApp berisi ringkasan alur pesan, sesuai template di plan.
export function buildOrderWaUrl({ locale, segment, needs, pkg, problem, timing }: OrderMessageInput): string {
  const c = content[locale];
  const wa = c.orderFlow.wa;
  const lines: string[] = [];

  const segItem = segment ? c.segments.items.find((i) => i.id === segment) : null;
  lines.push(segItem ? wa.greeting.replace('{usaha}', segItem.waName) : wa.greetingOther);

  const needLabels = needs
    .map((id) => c.orderFlow.needs.find((n) => n.id === id)?.label)
    .filter(Boolean)
    .map((l) => (l as string).toLowerCase());
  if (needLabels.length) lines.push(wa.needs.replace('{needs}', needLabels.join(', ')));

  if (timing) {
    lines.push(locale === 'en' ? `Timing: ${timing}.` : `Waktu mulai: ${timing}.`);
  }

  const pkgItem = pkg ? c.packages.items.find((p) => p.id === pkg) : null;
  if (pkgItem) {
    lines.push(wa.packageChat.replace('{paket}', pkgItem.name));
  }

  const trimmed = problem.trim().slice(0, 300);
  if (trimmed) lines.push(wa.problem.replace('{masalah}', trimmed));

  lines.push(`(web-${segment ?? 'lain'}-${pkg ?? 'belum'})`);
  return `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(lines.join('\n'))}`;
}
