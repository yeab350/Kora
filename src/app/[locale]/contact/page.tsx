/**
 * Contact page — Full contact form + channel links + map placeholder.
 * Form uses Formspree for submission (no paid backend).
 * PLACEHOLDER: Replace FORMSPREE_ID with your actual Formspree form ID from formspree.io.
 * Fallback: if Formspree fails, shows a mailto link.
 */
'use client';

import { useState, useEffect, Suspense, FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

// [PLACEHOLDER] Replace with your Formspree form ID from https://formspree.io
const FORMSPREE_ID = 'xplaceholder';
const FORMSPREE_URL = `https://formspree.io/f/${FORMSPREE_ID}`;

type FormState = 'idle' | 'sending' | 'success' | 'error';

function ContactFormFields() {
  const t = useTranslations('contact.form');
  const locale = useLocale();
  const isAm = locale === 'am';
  const searchParams = useSearchParams();
  const [state, setState] = useState<FormState>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  useEffect(() => {
    const service = searchParams.get('service');
    const speed = searchParams.get('speed');
    if (service) {
      const serviceNameMap: Record<string, { en: string; am: string }> = {
        website: { en: 'Custom Business Website', am: 'ብጁ የቢዝነስ ድረ-ገጽ' },
        ecommerce: { en: 'E-Commerce Platform', am: 'የኢ-ኮሜርስ / የሸቀጥ መድረክ' },
        webapp: { en: 'Custom Web Application', am: 'ብጁ የድር መተግበሪያ' },
        mobile: { en: 'Android & iOS Mobile App', am: 'የ Android እና iOS ሞባይል አፕ' },
        'gmb-seo': { en: 'Google Maps & SEO Dominance', am: 'Google Maps እና የፍለጋ የበላይነት' },
      };
      const formattedService = serviceNameMap[service] ? (isAm ? serviceNameMap[service].am : serviceNameMap[service].en) : service;
      const speedText = speed === 'rush' ? (isAm ? 'ፈጣን የ7-ቀን ስፕሪንት' : 'Priority 7-Day Sprint') : (isAm ? 'መደበኛ የጊዜ ሰሌዳ' : 'Standard Delivery');
      setFormData((prev) => ({
        ...prev,
        message: isAm
          ? `ሰላም የኮራ ዲጂታል ቡድን፣ ስለ ${formattedService} (${speedText}) መስራት እንፈልጋለን። እባክዎ ቀጣይ እርምጃዎችን እና የክፍያ ዝርዝሮችን ያጋሩን።`
          : `Hello Kora Digital team, I would like to get started with engineering our ${formattedService} (${speedText}). Please share next steps and milestone details.`,
      }));
    }
  }, [searchParams, isAm]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setState('sending');

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setState('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      setState('error');
    }
  };

  if (state === 'success') {
    return (
      <div style={{
        padding: '3rem 2rem',
        textAlign: 'center',
        background: 'rgba(16,185,129,0.08)',
        border: '1px solid rgba(16,185,129,0.25)',
        borderRadius: '1rem',
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
        <p style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-primary)' }}>{t('success')}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div>
        <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
          {t('name')} *
        </label>
        <input
          id="contact-name"
          type="text"
          required
          className="input"
          placeholder={isAm ? 'አበበ ግርማ' : 'Abebe Girma'}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div>
          <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
            {t('email')} *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            className="input"
            placeholder="you@company.et"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="contact-phone" style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
            {t('phone')}
          </label>
          <input
            id="contact-phone"
            type="tel"
            className="input"
            placeholder="+251 9__ __ __ __"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
          {t('message')} *
        </label>
        <textarea
          id="contact-message"
          required
          className="input"
          rows={5}
          placeholder={isAm ? 'በአዲስ አበባ ለሚገኘው ቢዝነሳችን ድረ-ገጽ እንፈልጋለን...' : 'I need a website for my restaurant in Addis Ababa...'}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          style={{ resize: 'vertical', minHeight: '140px' }}
        />
      </div>

      {state === 'error' && (
        <div style={{ padding: '0.85rem 1rem', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '0.5rem' }}>
          <p style={{ color: '#ef4444', fontSize: '0.88rem', margin: 0 }}>
            {t('error')}{' '}
            <a href="mailto:hello@koradigital.et" style={{ textDecoration: 'underline', color: '#ef4444' }}>hello@koradigital.et</a>
          </p>
        </div>
      )}

      <button
        id="contact-submit"
        type="submit"
        disabled={state === 'sending'}
        className="btn btn-primary"
        style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.9rem', opacity: state === 'sending' ? 0.7 : 1 }}
      >
        {state === 'sending' ? (
          <><span style={{ display: 'inline-block', animation: 'blob-float 0.8s ease-in-out infinite' }}>⏳</span> {t('sending')}</>
        ) : (
          <>{t('submit')} ✈️</>
        )}
      </button>

      {/* Placeholder notice for form ID */}
      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
        <span className="placeholder-badge">DEV NOTE</span> Replace <code>FORMSPREE_ID</code> in <code>contact/page.tsx</code> with your form ID from{' '}
        <a href="https://formspree.io" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brand-primary, #2563eb)' }}>formspree.io</a>
      </p>
    </form>
  );
}

function ContactForm() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading form...</div>}>
      <ContactFormFields />
    </Suspense>
  );
}

export default function ContactPage() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const isAm = locale === 'am';

  const channels = [
    {
      id: 'contact-telegram',
      icon: '✈️',
      label: t('channels.telegram'),
      value: t('channels.telegramHandle'),
      href: `https://t.me/${t('channels.telegramHandle').replace('@', '')}`,
      color: '#2196f3',
    },
    {
      id: 'contact-whatsapp',
      icon: '📱',
      label: t('channels.whatsapp'),
      value: t('channels.whatsappNumber'),
      href: `https://wa.me/${t('channels.whatsappNumber').replace(/\D/g, '')}`,
      color: '#25d366',
    },
    {
      id: 'contact-phone',
      icon: '📞',
      label: t('channels.phone'),
      value: t('channels.phoneNumber'),
      href: `tel:${t('channels.phoneNumber')}`,
      color: '#06b6d4',
    },
    {
      id: 'contact-email',
      icon: '📧',
      label: t('channels.email'),
      value: t('channels.emailAddress'),
      href: `mailto:${t('channels.emailAddress')}`,
      color: '#8b5cf6',
    },
  ];

  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Hero */}
        <div className="hero-gradient" style={{ padding: 'clamp(5rem, 10vw, 8rem) 0 clamp(3rem, 6vw, 5rem)' }}>
          <div className="container-wide" style={{ textAlign: 'center' }}>
            <span className="section-badge">
              {isAm ? 'ያግኙን' : 'Get in touch'}
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: '900', color: 'var(--text-primary)', margin: '1rem 0' }}>
              {t('title')}
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto' }}>
              {t('subtitle')}
            </p>
          </div>
        </div>

        <section className="section">
          <div className="container-wide">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '3rem',
              alignItems: 'start',
            }}>
              {/* Form */}
              <ScrollReveal>
                <div className="tech-card" style={{ padding: '2.5rem', borderRadius: 'var(--radius-xl)' }}>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    {isAm ? 'መልእክት ይላኩልን' : 'Send us a message'}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' }}>
                    {isAm ? 'በሥራ ቀናት በ24 ሰዓት ውስጥ ምላሽ እንሰጣለን።' : 'We reply within 24 hours on business days.'}
                  </p>
                  <ContactForm />
                </div>
              </ScrollReveal>

              {/* Sidebar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* Channel cards */}
                <ScrollReveal delay={80}>
                  <div className="tech-card" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
                    <h2 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
                      {t('channels.title')}
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {channels.map((channel) => (
                        <a
                          key={channel.id}
                          id={channel.id}
                          href={channel.href}
                          target={channel.id !== 'contact-phone' && channel.id !== 'contact-email' ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem',
                            borderRadius: 'var(--radius-lg)',
                            border: '1.5px solid var(--border-color)',
                            transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                            textDecoration: 'none',
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.borderColor = channel.color;
                            (e.currentTarget as HTMLElement).style.background = `${channel.color}15`;
                            (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-color)';
                            (e.currentTarget as HTMLElement).style.background = 'transparent';
                            (e.currentTarget as HTMLElement).style.transform = 'none';
                          }}
                        >
                          <div style={{
                            width: '46px',
                            height: '46px',
                            borderRadius: 'var(--radius-md)',
                            background: `${channel.color}20`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.4rem',
                            flexShrink: 0,
                          }}>
                            {channel.icon}
                          </div>
                          <div>
                            <div style={{ fontSize: '0.78rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                              {channel.label}
                            </div>
                            <div style={{ fontSize: '0.92rem', fontWeight: '600', color: 'var(--text-primary)', marginTop: '0.15rem' }}>
                              {channel.value}
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>

                {/* Map placeholder */}
                <ScrollReveal delay={160}>
                  <div className="tech-card" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
                    <h2 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                      {t('location.title')}
                    </h2>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                      📍 {t('location.address')}
                      <span className="placeholder-badge" style={{ marginLeft: '0.5rem' }}>{isAm ? 'ምትካ' : 'placeholder'}</span>
                    </p>
                    {/* Map embed placeholder */}
                    <div
                      className="map-placeholder"
                      style={{ height: '220px', borderRadius: '0.75rem' }}
                    >
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🗺️</div>
                        <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{isAm ? 'አዲስ አበባ፣ ኢትዮጵያ' : 'Addis Ababa, Ethiopia'}</div>
                        <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>
                          {isAm ? '[ምትካ — የGoogle Maps ካርታ እዚህ ይካተታል]' : '[PLACEHOLDER — embed Google Maps iframe here]'}
                        </div>
                        {/* 
                          TO REPLACE: Embed a Google Maps iframe:
                          <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!..."
                            width="100%" height="220" style={{border:0}} loading="lazy"
                          />
                        */}
                      </div>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
                      {t('location.detail')}
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
