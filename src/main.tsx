import { createRoot } from 'react-dom/client';
import { ArrowLeft } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import '@fontsource-variable/jost';
import '@fontsource-variable/inter';
import './ui/tokens.css';
import './index.css';
import App from './App.tsx';
import ErrorBoundary from './ErrorBoundary.tsx';
import { LocaleProvider } from './context/LocaleContext.tsx';
import { initAnalytics } from './lib/analytics';
import { RouterProvider, useRouter } from './lib/router';
import CaseStudyPage from './pages/CaseStudyPage';
import { Section, Container } from './ui';
import { Button } from './ui/Button';

initAnalytics();

function RootRouter() {
  const { route, navigate } = useRouter();

  if (route.name === 'case-study') {
    return <CaseStudyPage slug={route.slug} locale={route.locale} />;
  }

  if (route.name === 'not-found') {
    const isEn = route.locale === 'en';
    return (
      <Section tone="kertas" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Container style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '100px 20px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '56px', fontWeight: 800, margin: '0 0 16px', color: 'var(--tinta)' }}>404</h1>
          <p style={{ color: 'var(--abu)', maxWidth: '440px', margin: '0 0 28px', fontSize: '17px', lineHeight: 1.6 }}>
            {isEn ? 'The page you are looking for does not exist.' : 'Halaman yang Anda cari tidak ditemukan.'}
          </p>
          <Button variant="utama" size="normal" onClick={() => navigate(isEn ? '/en' : '/')}>
            <ArrowLeft size={16} />
            <span>{isEn ? 'Back to Home' : 'Kembali ke Beranda'}</span>
          </Button>
        </Container>
      </Section>
    );
  }

  return <App />;
}

const rootEl = document.getElementById('root')!;
createRoot(rootEl).render(
  <ErrorBoundary>
    <ThemeProvider attribute="class" forcedTheme="light" enableSystem={false}>
      <RouterProvider>
        <LocaleProvider>
          <RootRouter />
        </LocaleProvider>
      </RouterProvider>
    </ThemeProvider>
  </ErrorBoundary>
);
