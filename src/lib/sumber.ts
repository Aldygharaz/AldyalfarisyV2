// Penanda sumber pengunjung untuk chat WhatsApp (putaran 18).
// Contoh: pengunjung membuka /?dari=tiktok lalu menekan tombol hero -> pesan berakhir "(web-hero-tiktok)".
// Disimpan di sessionStorage (hilang saat tab ditutup), bukan cookie, dan tidak dikirim ke layanan lain.
const KUNCI = 'sokara_dari';

export function catatSumberDariUrl(): void {
  try {
    const q = new URLSearchParams(window.location.search);
    const mentah = q.get('dari') || q.get('utm_source') || '';
    const bersih = mentah.toLowerCase().replace(/[^a-z-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 20);
    if (bersih) sessionStorage.setItem(KUNCI, bersih);
  } catch {
    // mode privat atau sessionStorage diblokir: lewati saja
  }
}

export function ambilSumber(): string {
  try {
    return sessionStorage.getItem(KUNCI) || '';
  } catch {
    return '';
  }
}

// "(web-hero)" -> "(web-hero-tiktok)". Tidak menggandakan kalau akhiran sudah ada.
export function tempelSumber(teks: string, sumber: string = ambilSumber()): string {
  if (!sumber) return teks;
  return teks.replace(/\(web-([a-z-]+)\)/, (asli, isi: string) => (isi.endsWith('-' + sumber) ? asli : `(web-${isi}-${sumber})`));
}

// Dipasang sekali di main.tsx. Mengubah href tautan WhatsApp tepat saat diklik (fase capture),
// jadi HTML hasil prerender tetap sama dengan render pertama di browser (tanpa hydration mismatch).
export function pasangPenandaSumber(): void {
  catatSumberDariUrl();
  document.addEventListener(
    'click',
    (e) => {
      const sumber = ambilSumber();
      if (!sumber) return;
      const a = (e.target as Element | null)?.closest?.('a[href*="api.whatsapp.com/send"]') as HTMLAnchorElement | null;
      if (!a) return;
      try {
        const [depan, belakang] = a.href.split('text=');
        if (!belakang) return;
        const [teksTersandi, ...sisa] = belakang.split('&');
        const teks = tempelSumber(decodeURIComponent(teksTersandi), sumber);
        a.href = `${depan}text=${encodeURIComponent(teks)}${sisa.length ? '&' + sisa.join('&') : ''}`;
      } catch {
        // tautan aneh: biarkan apa adanya
      }
    },
    true,
  );
}
