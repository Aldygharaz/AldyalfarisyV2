import { renderToString } from 'react-dom/server';
import { metaHalaman } from './lib/metaHalaman';
import { content } from './locales/content';
import { ThemeProvider } from './context/ThemeContext';
import { LocaleProvider } from './context/LocaleContext';
import { SegmentProvider } from './context/SegmentContext';
import { OrderProvider } from './context/OrderContext';
import { RouterProvider, parsePath } from './lib/router';
import { getCaseStudy } from './lib/caseStudies';
import App from './App';
import CaseStudyPage from './pages/CaseStudyPage';
import NotFoundPage from './pages/NotFoundPage';

export interface RenderResult {
  html: string;
  head: string;
  title: string;
  lang: string;
}

// sama dengan daftar di src/sections/FAQ.tsx
const FAQ_TERATAS = ['biaya', 'harga-tidak-ditulis', 'lama', 'bermasalah', 'data'];
function faqTeratas(locale: 'id' | 'en') {
  const semua = content[locale].faq.groups.flatMap((g) => g.items as ReadonlyArray<{ id?: string; q: string; a: string }>);
  return FAQ_TERATAS.map((id) => semua.find((it) => it.id === id)).filter((it): it is { id?: string; q: string; a: string } => !!it);
}

const escHtml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function render(url: string, forcedLocale?: 'id' | 'en'): RenderResult {
  const route = parsePath(url);
  const locale = forcedLocale || route.locale;

  // putaran 18: judul, deskripsi, dan gambar pratinjau dari satu sumber (src/lib/metaHalaman.ts)
  const meta = metaHalaman({ ...route, locale });
  const pageTitle = escHtml(meta.title);
  const pageDesc = escHtml(meta.desc);
  const ogImage = meta.ogImage;
  const canonicalUrl = `https://www.aldyalfarisy.my.id${url.replace(/\/+$/, '') || '/'}`;


  let hrefId = 'https://www.aldyalfarisy.my.id/';
  let hrefEn = 'https://www.aldyalfarisy.my.id/en';
  let hrefDefault = 'https://www.aldyalfarisy.my.id/';

  // Putaran 20: data terstruktur dirapikan.
  // - Satu Person dan satu ProfessionalService dengan @id tetap, dipakai ulang di semua halaman (dulu
  //   ProfessionalService ditulis statis di index.html, berbahasa Indonesia juga di halaman EN).
  // - Halaman contoh memakai WebPage + CreativeWork, bukan SoftwareApplication (Google menandai
  //   SoftwareApplication tanpa harga dan rating sebagai data tidak valid).
  // - Tanpa harga, tanpa rating, tanpa ulasan: semuanya belum ada, jadi tidak ditulis.
  const SITUS = 'https://www.aldyalfarisy.my.id';
  const isEn = locale === 'en';
  const ORANG_ID = `${SITUS}/#aldy`;
  const LAYANAN_ID = `${SITUS}/#sokara`;
  const SITUS_ID = `${SITUS}/#situs`;

  const orang = {
    '@type': 'Person',
    '@id': ORANG_ID,
    name: 'Aldy Alfarisy',
    url: `${SITUS}/`,
    image: `${SITUS}/portrait-avatar.webp`,
    jobTitle: isEn ? 'Builder of apps and websites for businesses' : 'Pembuat aplikasi dan website untuk usaha',
    worksFor: { '@id': LAYANAN_ID },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bandung',
      addressRegion: 'Jawa Barat',
      addressCountry: 'ID',
    },
    sameAs: [
      'https://www.linkedin.com/in/aldyalfarisy/',
      'https://www.youtube.com/channel/UCiIKlj45e1euRR1Y-wxMz1w',
    ],
  };

  const layanan = {
    '@type': 'ProfessionalService',
    '@id': LAYANAN_ID,
    name: 'Sokara',
    url: isEn ? `${SITUS}/en` : `${SITUS}/`,
    image: `${SITUS}/og/beranda.png`,
    description: isEn
      ? 'Custom POS, bookkeeping, booking, staff scheduling apps, and websites for small and medium businesses.'
      : 'Jasa pembuatan aplikasi kasir, pembukuan, booking, jadwal karyawan, dan website untuk usaha kecil dan menengah.',
    email: 'aldyalfarisy24@gmail.com',
    telephone: '+6281410538887',
    founder: { '@id': ORANG_ID },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bandung',
      addressRegion: 'Jawa Barat',
      addressCountry: 'ID',
    },
    areaServed: { '@type': 'Country', name: 'Indonesia' },
    knowsLanguage: ['id', 'en'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: isEn ? 'Services' : 'Layanan',
      itemListElement: content[locale].packages.items.map((it) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: it.name, description: it.desc },
      })),
    },
  };

  const situs = {
    '@type': 'WebSite',
    '@id': SITUS_ID,
    name: 'Aldy Alfarisy | Sokara',
    url: `${SITUS}/`,
    inLanguage: ['id-ID', 'en'],
    publisher: { '@id': LAYANAN_ID },
  };

  let jsonLdGraph: Record<string, unknown>[] = [
    orang,
    layanan,
    situs,
    // putaran 18: diambil dari pertanyaan yang benar-benar tampil di bagian FAQ (5 teratas),
    // supaya isi untuk Google sama dengan isi halaman. Dulu jawabannya berbeda (2 sampai 4 minggu).
    {
      '@type': 'FAQPage',
      mainEntity: faqTeratas(locale).map((it) => ({
        '@type': 'Question',
        name: it.q,
        acceptedAnswer: { '@type': 'Answer', text: it.a },
      })),
    },
  ];

  if (route.name === 'case-study') {
    const caseData = getCaseStudy(route.slug);
    if (caseData) {
      hrefId = `${SITUS}/contoh/${caseData.slug}`;
      hrefEn = `${SITUS}/en/contoh/${caseData.slug}`;
      hrefDefault = hrefId;

      jsonLdGraph = [
        orang,
        layanan,
        situs,
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#halaman`,
          url: canonicalUrl,
          name: meta.title,
          description: meta.desc,
          inLanguage: isEn ? 'en' : 'id-ID',
          isPartOf: { '@id': SITUS_ID },
          primaryImageOfPage: ogImage,
          mainEntity: {
            '@type': 'CreativeWork',
            name: caseData.title[locale],
            description: caseData.summary[locale],
            url: caseData.link,
            creator: { '@id': ORANG_ID },
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: isEn ? 'Home' : 'Beranda',
              item: isEn ? `${SITUS}/en` : `${SITUS}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: caseData.title[locale],
              item: canonicalUrl,
            },
          ],
        },
      ];
    }
  }

  const jsonLdString = JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLdGraph });

  const head = `
    <title>${pageTitle}</title>
    <meta name="description" content="${pageDesc}" />
    <meta name="theme-color" content="#0F1B2D" />
    <meta name="color-scheme" content="light" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" hreflang="id" href="${hrefId}" />
    <link rel="alternate" hreflang="en" href="${hrefEn}" />
    <link rel="alternate" hreflang="x-default" href="${hrefDefault}" />
    <meta property="og:title" content="${pageTitle}" />
    <meta property="og:description" content="${pageDesc}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="twitter:title" content="${pageTitle}" />
    <meta property="twitter:description" content="${pageDesc}" />
    <meta property="twitter:image" content="${ogImage}" />
    <meta property="twitter:url" content="${canonicalUrl}" />
    <meta property="og:image:alt" content="${pageTitle}" />
    <meta property="og:locale" content="${locale === 'en' ? 'en_US' : 'id_ID'}" />
    <meta property="og:locale:alternate" content="${locale === 'en' ? 'id_ID' : 'en_US'}" />
    <script type="application/ld+json">${jsonLdString}</script>
  `.trim();

  let body = '';
  try {
    body = renderToString(
      <ThemeProvider attribute="class" forcedTheme="light" enableSystem={false}>
        <RouterProvider initialPath={url}>
          <LocaleProvider initialLocale={locale} routeLocale={locale}>
            <SegmentProvider>
              <OrderProvider>
                {route.name === 'case-study' ? (
                  <CaseStudyPage slug={route.slug} locale={locale} />
                ) : route.name === 'not-found' ? (
                  <NotFoundPage locale={locale} />
                ) : (
                  <App />
                )}
              </OrderProvider>
            </SegmentProvider>
          </LocaleProvider>
        </RouterProvider>
      </ThemeProvider>
    );
  } catch (err) {
    console.error('SSR renderToString error for url:', url, err);
    body = '';
  }

  return {
    html: body,
    head,
    title: pageTitle,
    lang: locale,
  };
}
