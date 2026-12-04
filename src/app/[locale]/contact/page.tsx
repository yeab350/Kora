/** Contact page with a Formspree form and an email-composer fallback. */
'use client';

import { useState, Suspense, FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
const FORMSPREE_URL = FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : null;
const MAILTO_FALLBACK = CONTACT_EMAIL
  ? `mailto:${CONTACT_EMAIL}?subject=Contact%20Siket%20Solutions`
  : 'mailto:?subject=Contact%20Siket%20Solutions';

type FormState = 'idle' | 'sending' | 'success' | 'error';

function ContactFormFields() {
  const t = useTranslations('contact.form');
  const locale = useLocale();
  const isAm = locale === 'am';
  const searchParams = useSearchParams();
  const [state, setState] = useState<FormState>('idle');
  const service = searchParams.get('service');
  const serviceNames: Record<string, { en: string; am: string }> = {
    website: { en: 'website design', am: 'የድረ-ገጽ ዲዛይን' },
    ecommerce: { en: 'an online store', am: 'የመስመር ላይ መደብር' },
    webapp: { en: 'a web application', am: 'የድር መተግበሪያ' },
    mobile: { en: 'a mobile application', am: 'የሞባይል መተግበሪያ' },
    'gmb-seo': { en: 'Google Business Profile and local SEO', am: 'Google Business Profile እና አካባቢያዊ SEO' },
  };
  const serviceName = service ? serviceNames[service] : undefined;
  const initialMessage = serviceName
    ? isAm
      ? `ሰላም የስኬት ሶሉሽንስ ቡድን፣ ስለ ${serviceName.am} ማወቅ እፈልጋለሁ።`
      : `Hello Siket Solutions, I would like to ask about ${serviceName.en}.`
    : '';
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: initialMessage });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!FORMSPREE_URL) {
      setState('error');
      return;
    }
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
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          style={{ resize: 'vertical', minHeight: '140px' }}
        />
      </div>

      {state === 'error' && (
        <div style={{ padding: '0.85rem 1rem', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '0.5rem' }}>
          <p style={{ color: '#ef4444', fontSize: '0.88rem', margin: 0 }}>
            {t('error')}{' '}
            <a href={MAILTO_FALLBACK} style={{ textDecoration: 'underline', color: '#ef4444' }}>
              {isAm ? 'ኢሜይል መተግበሪያን ይክፈቱ' : 'Open your email app'}
            </a>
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
                <ScrollReveal delay={80}>
                  <div className="tech-card" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
                    <h2 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
                      {t('location.title')}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                      📍 {t('location.address')}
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
