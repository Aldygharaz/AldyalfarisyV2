export interface DemoMeta {
  id: string;              // 'sokara-pos-evo'
  slug: string;            // 'kasir'
  origin: string;          // 'https://pos.aldyalfarisy.my.id'
  url: string;             // URL demo
  embeddable: boolean;     // true hanya setelah header frame-ancestors terpasang dan diuji
  hasBridge: boolean;      // true hanya setelah demo mengirim pesan 'ready'
  hasTour: boolean;        // true hanya setelah tur ?tur=1 benar-benar ada
}

export const DEMOS: readonly DemoMeta[] = [
  {
    id: 'sokara-pos-evo',
    slug: 'kasir',
    origin: 'https://pos.aldyalfarisy.my.id',
    url: 'https://pos.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
  },
  {
    id: 'kavana-lifestyle',
    slug: 'toko-online',
    origin: 'https://kavana.aldyalfarisy.my.id',
    url: 'https://kavana.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
  },
  {
    id: 'sokara-accounting',
    slug: 'pembukuan',
    origin: 'https://accounting.aldyalfarisy.my.id',
    url: 'https://accounting.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
  },
  {
    id: 'sokara-hrms',
    slug: 'absensi-gaji',
    origin: 'https://hrms.aldyalfarisy.my.id',
    url: 'https://hrms.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
  },
  {
    id: 'sokara-crm',
    slug: 'pelanggan',
    origin: 'https://crm.aldyalfarisy.my.id',
    url: 'https://crm.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
  },
  {
    id: 'sokara-sanctuary',
    slug: 'booking-spa',
    origin: 'https://sanctuary.aldyalfarisy.my.id',
    url: 'https://sanctuary.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
  },
  {
    id: 'sokara-lms',
    slug: 'kelas-online',
    origin: 'https://lms.aldyalfarisy.my.id',
    url: 'https://lms.aldyalfarisy.my.id/',
    embeddable: false,
    hasBridge: false,
    hasTour: false,
  },
] as const;

export function getDemoById(id: string): DemoMeta | undefined {
  return DEMOS.find((d) => d.id === id);
}

export function getDemoBySlug(slug: string): DemoMeta | undefined {
  return DEMOS.find((d) => d.slug === slug);
}
