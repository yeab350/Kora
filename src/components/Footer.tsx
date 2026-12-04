/**
 * Footer component.
 * Uses next-intl Link and router for locale-aware navigation.
 * Features:
 *  - Logo + tagline
 *  - Quick nav links
 *  - Language switcher
 *  - Copyright + legal links
 */
'use client';

import { Link, useRouter, usePathname } from '@/i18n/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { SITE_EMAIL } from '@/lib/site';
import Logo from './Logo';

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const contactEmail = SITE_EMAIL;

  const switchLocale = (newLocale: 'en' | 'am') => {
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`;
    router.replace(pathname, { locale: newLocale });
  };

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/services', label: t('nav.services') },
    { href: '/portfolio', label: t('nav.portfolio') },
    { href: '/about', label: t('nav.about') },
    { href: '/contact', label: t('nav.contact') },
  ];

  return (
    <footer className="footer" style={{ padding: '4rem 0 2rem' }}>
      <div className="container-wide">
        {/* Top section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem',
        }}>
          {/* Brand column */}
          <div>
            <Link href="/" aria-label="Siket Solutions home">
              <Logo style={{ color: '#ffffff', height: '32px', width: 'auto' }} />
            </Link>
            <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.7', marginTop: '1rem', maxWidth: '240px' }}>
              {t('footer.tagline')}
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h3 style={{ color: '#f1f5f9', fontSize: '0.85rem', fontWeight: '600', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              {locale === 'am' ? 'ገጾች' : 'Navigation'}
            </h3>
            <nav aria-label="Footer navigation">
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} style={{ color: '#64748b', fontSize: '0.9rem', transition: 'color 0.2s' }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact info */}
          <div>
            <h3 style={{ color: '#f1f5f9', fontSize: '0.85rem', fontWeight: '600', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              {t('contact.channels.title')}
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {contactEmail && (
                <li>
                  <a href={`mailto:${contactEmail}`} style={{ color: '#64748b', fontSize: '0.9rem' }}>
                    {contactEmail}
                  </a>
                </li>
              )}
              <li style={{ color: '#64748b', fontSize: '0.9rem' }}>
                {locale === 'am' ? '📍 አዲስ አበባ፣ ኢትዮጵያ' : '📍 Addis Ababa, Ethiopia'}
              </li>
            </ul>
          </div>

          {/* Language switcher column */}
          <div>
            <h3 style={{ color: '#f1f5f9', fontSize: '0.85rem', fontWeight: '600', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              {t('common.language')}
            </h3>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {(['en', 'am'] as const).map((loc) => (
                <button
                  key={loc}
                  id={`footer-lang-${loc}`}
                  onClick={() => switchLocale(loc)}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    background: locale === loc ? 'var(--kd-navy-700)' : 'rgba(255,255,255,0.06)',
                    color: locale === loc ? '#ffffff' : '#64748b',
                    border: `1.5px solid ${locale === loc ? 'var(--kd-navy-500)' : 'rgba(255,255,255,0.1)'}`,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {loc === 'en' ? '🇬🇧 English' : '🇪🇹 አማርኛ'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <p style={{ color: '#475569', fontSize: '0.85rem', margin: 0 }}>
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
