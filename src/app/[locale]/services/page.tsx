/**
 * Services page — Detailed breakdown of each service offering.
 * Each service gets its own full section with:
 *  - Icon and title
 *  - Description
 *  - Feature list with checkmarks
 *  - CTA to contact
 */
import type { Metadata } from 'next';
import { useTranslations, useLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { localeAlternates, siteName } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'services' });
  const seo = await getTranslations({ locale, namespace: 'seo' });
  return {
    title: t('title'),
    description: seo('servicesDescription'),
    openGraph: {
      type: 'website',
      locale: locale === 'am' ? 'am_ET' : 'en_US',
      alternateLocale: locale === 'am' ? ['en_US'] : ['am_ET'],
      title: `${t('title')} | ${siteName(locale)}`,
      description: seo('servicesDescription'),
      siteName: siteName(locale),
      url: `/${locale}/services`,
    },
    alternates: localeAlternates('/services', locale),
  };
}

const services = [
  {
    id: 'web-design',
    key: 'web',
    icon: '🖥️',
    color: 'var(--kd-navy-700)',
    accent: '#4a82cc',
  },
  {
    id: 'app-dev',
    key: 'app',
    icon: '📱',
    color: '#065f46',
    accent: '#10b981',
  },
  {
    id: 'gmb',
    key: 'gmb',
    icon: '📍',
    color: '#0e7490',
    accent: '#06b6d4',
  },
  {
    id: 'seo',
    key: 'seo',
    icon: '📈',
    color: '#4c1d95',
    accent: '#8b5cf6',
  },
];

function ServiceFeatures({ skey }: { skey: string }) {
  const t = useTranslations(`services.items.${skey}`);
  const features = t.raw('features') as string[];
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {features.map((feature, i) => (
        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
          <span style={{ color: '#10b981', fontWeight: '700', fontSize: '1.1rem', marginTop: '0.1rem', flexShrink: 0 }}>✓</span>
          <span style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

function ServiceSection({ service, index }: { service: typeof services[0]; index: number }) {
  const t = useTranslations(`services.items.${service.key}`);
  const locale = useLocale();
  const isAm = locale === 'am';
  const isEven = index % 2 === 0;

  return (
    <section
      id={service.id}
      className="section"
      style={{ background: isEven ? 'var(--bg-primary)' : 'var(--bg-secondary)' }}
    >
      <div className="container-wide">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3rem',
          alignItems: 'center',
        }}>
          {/* Content */}
          <ScrollReveal style={{ order: isEven ? 1 : 2 }}>
            <div>
              <div style={{
                width: '60px',
                height: '60px',
                background: 'rgba(37, 99, 235, 0.08)',
                border: '1.5px solid rgba(37, 99, 235, 0.2)',
                borderRadius: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.85rem',
                marginBottom: '1.25rem',
              }}>
                {service.icon}
              </div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '1rem' }}>
                {t('title')}
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.75', marginBottom: '1.75rem' }}>
                {t('description')}
              </p>
              <ServiceFeatures skey={service.key} />
              <div style={{ marginTop: '2rem' }}>
                <Link href="/contact" className="btn btn-primary" id={`${service.id}-cta`}>
                  {isAm ? 'የዋጋ ዝርዝር ያግኙ →' : 'Get a quote →'}
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Visual card */}
          <ScrollReveal delay={100} style={{ order: isEven ? 2 : 1 }}>
            <div
              className="service-visual-card"
              style={{
                borderRadius: 'var(--radius-2xl)',
                padding: '3rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '280px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Tech cyber grid pattern overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage:
                    'linear-gradient(to right, rgba(37, 99, 235, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.05) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                  pointerEvents: 'none',
                }}
              />
              <div style={{ fontSize: '5.5rem', opacity: 0.95, position: 'relative', zIndex: 1, filter: 'drop-shadow(0 10px 20px rgba(37,99,235,0.15))' }}>
                {service.icon}
              </div>
              {/* Decorative tech rings */}
              <div style={{ position: 'absolute', width: '220px', height: '220px', borderRadius: '50%', border: `2px solid rgba(37, 99, 235, 0.15)`, top: '-60px', right: '-60px' }} />
              <div style={{ position: 'absolute', width: '150px', height: '150px', borderRadius: '50%', border: `1.5px dashed rgba(6, 182, 212, 0.25)`, bottom: '-40px', left: '-40px' }} />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  const t = useTranslations('services');
  const locale = useLocale();
  const isAm = locale === 'am';

  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Page header */}
        <div
          className="hero-gradient"
          style={{ padding: 'clamp(5rem, 10vw, 8rem) 0 clamp(3rem, 6vw, 5rem)' }}
        >
          <div className="container-wide" style={{ textAlign: 'center' }}>
            <span className="section-badge">
              {isAm ? 'አገልግሎቶቻችን' : 'Our Services'}
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: '900', color: 'var(--text-primary)', margin: '1rem 0' }}>
              {t('title')}
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto' }}>
              {t('subtitle')}
            </p>
          </div>
        </div>

        {/* Service sections */}
        {services.map((service, index) => (
          <ServiceSection key={service.id} service={service} index={index} />
        ))}

        {/* Bottom CTA */}
        <section style={{ background: 'linear-gradient(135deg, #1e40af 0%, #2563eb 100%)', padding: 'clamp(3rem, 6vw, 5rem) 0' }}>
          <div className="container-wide" style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: '800', color: '#ffffff', marginBottom: '1rem' }}>
              {isAm ? 'የትኛው አገልግሎት እንደሚያስፈልግዎ እርግጠኛ አይደሉም?' : 'Not sure which service you need?'}
            </h2>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', marginBottom: '2rem' }}>
              {isAm
                ? 'ስለ ቢዝነስዎ ይንገሩን — ትክክለኛውን መነሻ እናማክርዎታለን።'
                : "Tell us about your business and we'll recommend the right starting point."}
            </p>
            <Link
              href="/contact"
              className="btn btn-pill"
              id="services-bottom-cta"
              style={{ background: '#ffffff', color: '#1e40af', fontWeight: '700', padding: '0.85rem 2.2rem', boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}
            >
              {isAm ? 'ያናግሩን →' : 'Talk to us →'}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
