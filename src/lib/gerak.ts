// Konstanta durasi dan easing resmi Master Plan Putaran 9 (E0)
export const GERAK = {
  durasi: {
    cepat: 180, // ms
    normal: 320, // ms
    lambat: 600, // ms
  },
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  css: {
    cepat: '180ms cubic-bezier(0.22, 1, 0.36, 1)',
    normal: '320ms cubic-bezier(0.22, 1, 0.36, 1)',
    lambat: '600ms cubic-bezier(0.22, 1, 0.36, 1)',
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
