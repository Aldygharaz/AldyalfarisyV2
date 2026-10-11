// src/lib/kontak.ts
// Satu sumber kebenaran kontak Aldy Alfarisy

export const WA_PHONE = '6281410538887';
export const EMAIL = 'aldyalfarisy24@gmail.com';

export function waUrl(text: string): string {
  return `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(text)}`;
}

// Jam kerja Aldy (keputusan Bos 12 Oktober 2026). Ubah di sini kalau berubah.
export const JAM_KERJA = { hari: [1, 2, 3, 4, 5, 6], mulai: 9, selesai: 21, zona: 'Asia/Jakarta' } as const; // 0 = Minggu, 1 = Senin

export type StatusKerja = 'buka' | 'nanti-pagi' | 'besok' | 'senin';

export function statusJamKerja(sekarang = new Date()): StatusKerja {
  const f = new Intl.DateTimeFormat('en-US', { timeZone: JAM_KERJA.zona, weekday: 'short', hour: 'numeric', hourCycle: 'h23' });
  const p = Object.fromEntries(f.formatToParts(sekarang).map((x) => [x.type, x.value]));
  const hari = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  const jam = Number(p.hour);
  const hariKerja = (JAM_KERJA.hari as readonly number[]).includes(hari);
  if (hariKerja && jam >= JAM_KERJA.mulai && jam < JAM_KERJA.selesai) return 'buka';
  if (hariKerja && jam < JAM_KERJA.mulai) return 'nanti-pagi';
  // sudah lewat jam kerja, atau hari libur: cari hari kerja berikutnya
  const besok = (hari + 1) % 7;
  return (JAM_KERJA.hari as readonly number[]).includes(besok) ? 'besok' : 'senin';
}
