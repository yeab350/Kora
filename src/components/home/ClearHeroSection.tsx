'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Logo from '@/components/Logo';

interface HeroSectionProps {
  tagline: string;
  subtitle: string;
  cta1: string;
  cta2: string;
}

export default function ClearHeroSection({ tagline, subtitle, cta1, cta2 }: HeroSectionProps) {
  const locale = useLocale();
  const t = useTranslations();

  return (
    <section
      id="hero"
      className="hero-gradient"
      style={{ padding: 'clamp(4rem, 8vw, 7rem) 0', overflow: 'hidden' }}
      aria-label={locale === 'am' ? 'ዋና ክፍል' : 'Introduction'}
    >
      <div
        className="container-wide"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: 'clamp(2rem, 5vw, 4.5rem)',
          alignItems: 'center',
        }}
      >
        <div>
          <span className="section-badge">
            {locale === 'am' ? 'አዲስ አበባ፣ ኢትዮጵያ' : 'Addis Ababa, Ethiopia'}
          </span>
          <h1
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
              fontWeight: 900,
              color: 'var(--text-primary)',
              lineHeight: 1.12,
              margin: '1.25rem 0',
              maxWidth: '680px',
            }}
          >
            {tagline}
          </h1>
          <p
            style={{
              fontSize: '1.08rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
              maxWidth: '620px',
              marginBottom: '2rem',
            }}
          >
            {subtitle}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <Link href="/services" className="btn btn-primary" id="hero-cta-services">
              {cta1} →
            </Link>
            <Link href="/contact" className="btn btn-outline" id="hero-cta-contact">
              {cta2}
            </Link>
          </div>
        </div>

        <div
          aria-label={locale === 'am' ? 'ስለ ስኬት ሶሉሽንስ' : 'About Siket Solutions'}
          style={{
            minHeight: '320px',
            borderRadius: 'var(--radius-xl)',
            background: 'linear-gradient(145deg, #0F2D6B 0%, #173D80 68%, #D97706 68%, #F59E0B 100%)',
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <div style={{ background: '#ffffff', padding: '1.1rem 1.25rem', borderRadius: '6px', width: 'fit-content', maxWidth: '100%' }}>
            <Logo style={{ color: '#0F2D6B', height: '34px', width: 'auto', maxWidth: '100%' }} />
          </div>
          <div style={{ color: '#ffffff', maxWidth: '390px' }}>
            <p style={{ color: '#FBBF24', fontSize: '0.82rem', fontWeight: 800, marginBottom: '0.5rem' }}>
              {locale === 'am' ? 'የመስራች ቡድን' : 'FOUNDING TEAM'}
            </p>
            <p style={{ fontSize: '1.2rem', lineHeight: 1.6, margin: 0 }}>
              {t('team.subtitle')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
