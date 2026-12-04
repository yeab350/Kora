/**
 * Navbar — Sticky top navigation.
 * Uses next-intl's Link and routing for proper locale-aware navigation.
 * Features:
 *  - Logo
 *  - Desktop nav links (locale-aware via next-intl Link)
 *  - Language switcher (EN / አማ)
 *  - Dark mode toggle
 *  - Mobile hamburger menu
 *  - Scroll-based shadow effect
 */
'use client';

import { useState, useEffect } from 'react';
import { Link, useRouter, usePathname } from '@/i18n/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useTheme } from './ThemeProvider';
import Logo from './Logo';

interface NavLink {
  href: string;
  label: string;
  id: string;
}

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Nav links — href is locale-agnostic, next-intl Link handles the prefix
  const navLinks: NavLink[] = [
    { href: '/', label: t('home'), id: 'nav-home' },
    { href: '/services', label: t('services'), id: 'nav-services' },
    { href: '/portfolio', label: t('portfolio'), id: 'nav-portfolio' },
    { href: '/about', label: t('about'), id: 'nav-about' },
    { href: '/contact', label: t('contact'), id: 'nav-contact' },
  ];

  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  // Language switch — next-intl router handles locale prefix automatically
  const switchLocale = (newLocale: 'en' | 'am') => {
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`;
    router.replace(pathname, { locale: newLocale });
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav
        className={`navbar ${isScrolled ? 'scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container-wide">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
            {/* Logo */}
            <Link href="/" aria-label="Siket Solutions — Home">
              <Logo style={{ color: 'var(--text-primary)', height: '32px', width: 'auto' }} />
            </Link>

            {/* Desktop Nav Links */}
            <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  id={link.id}
                  href={link.href}
                  style={{
                    padding: '0.5rem 0.85rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.9rem',
                    fontWeight: isActive(link.href) ? '700' : '500',
                    color: isActive(link.href) ? 'var(--brand-primary, #2563eb)' : 'var(--text-primary)',
                    transition: 'color 0.2s',
                    display: 'block',
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side: language + theme + CTA */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              {/* Language Switcher with Pill Styling */}
              <div
                style={{
                  display: 'flex',
                  borderRadius: 'var(--radius-full)',
                  padding: '3px',
                  background: 'var(--bg-secondary)',
                  border: '1.5px solid var(--border-color)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                {(['en', 'am'] as const).map((loc) => (
                  <button
                    key={loc}
                    id={`lang-switch-${loc}`}
                    onClick={() => switchLocale(loc)}
                    aria-pressed={locale === loc}
                    style={{
                      padding: '0.35rem 0.85rem',
                      fontSize: '0.8rem',
                      fontWeight: '700',
                      borderRadius: 'var(--radius-full)',
                      background: locale === loc ? 'linear-gradient(135deg, var(--kd-navy-700), var(--kd-navy-800))' : 'transparent',
                      color: locale === loc ? '#ffffff' : 'var(--text-secondary)',
                      boxShadow: locale === loc ? '0 2px 8px rgba(0,0,0,0.25)' : 'none',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    {loc === 'en' ? 'EN' : 'አማ'}
                  </button>
                ))}
              </div>

              {/* Theme toggle — Rounded Full Pill */}
              <button
                id="theme-toggle"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                style={{
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--bg-secondary)',
                  border: '1.5px solid var(--border-color)',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  color: 'var(--text-primary)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>

              {/* CTA Button — desktop only with Rounded-Lg */}
              <Link
                href="/contact"
                id="nav-cta"
                className="btn btn-primary"
                style={{
                  padding: '0.6rem 1.35rem',
                  fontSize: '0.88rem',
                  borderRadius: 'var(--radius-lg)',
                }}
              >
                {t('getStarted')}
              </Link>

              {/* Mobile hamburger */}
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                aria-label="Toggle mobile menu"
                aria-expanded={isMobileOpen}
                className="mobile-hamburger"
                style={{
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    style={{
                      display: 'block',
                      width: '22px',
                      height: '2px',
                      background: 'var(--text-primary)',
                      borderRadius: '2px',
                      transition: 'all 0.3s ease',
                      transform: isMobileOpen
                        ? i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                        : i === 1 ? 'scaleX(0)'
                        : 'rotate(-45deg) translate(5px, -5px)'
                        : 'none',
                    }}
                  />
                ))}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`mobile-menu ${isMobileOpen ? 'open' : ''}`}
        aria-hidden={!isMobileOpen}
        style={{ paddingTop: '72px' }}
      >
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingTop: '2rem' }}>
          {navLinks.map((link, idx) => (
            <Link
              key={link.id}
              href={link.href}
              style={{
                display: 'block',
                padding: '1rem 1.25rem',
                fontSize: '1.15rem',
                fontWeight: isActive(link.href) ? '700' : '500',
                color: isActive(link.href) ? 'var(--brand-primary, #2563eb)' : 'var(--text-primary)',
                borderRadius: '0.75rem',
                background: isActive(link.href) ? 'var(--bg-secondary)' : 'transparent',
                borderLeft: isActive(link.href) ? '3px solid var(--brand-primary, #2563eb)' : '3px solid transparent',
                animation: `fade-up 0.4s ease-out ${idx * 0.05}s both`,
              }}
            >
              {link.label}
            </Link>
          ))}

          {/* Mobile CTA */}
          <div style={{ marginTop: '1.5rem', padding: '0 0.25rem' }}>
            <Link
              href="/contact"
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', display: 'flex' }}
            >
              {t('getStarted')}
            </Link>
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-hamburger { display: none !important; }
          #nav-cta { display: flex !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          #nav-cta { display: none !important; }
        }
      `}</style>
    </>
  );
}
