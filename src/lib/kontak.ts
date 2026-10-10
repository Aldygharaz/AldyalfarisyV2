// src/lib/kontak.ts
// Satu sumber kebenaran kontak Aldy Alfarisy

export const WA_PHONE = '6281410538887';
export const EMAIL = 'aldyalfarisy24@gmail.com';

export function waUrl(text: string): string {
  return `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(text)}`;
}
