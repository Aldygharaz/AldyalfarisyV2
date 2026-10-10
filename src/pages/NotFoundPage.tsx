import { ArrowLeft } from 'lucide-react';
import { useRouter } from '../lib/router';
import { Section, Container } from '../ui';
import { Button } from '../ui/Button';

export default function NotFoundPage({ locale = 'id' }: { locale?: 'id' | 'en' }) {
  const { navigate } = useRouter();
  const isEn = locale === 'en';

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
