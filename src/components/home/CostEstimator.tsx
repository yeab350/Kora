'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';

interface ProjectTypeOption {
  id: string;
  name: string;
  icon: string;
  baseDays: number;
  startingPrice: string;
  desc: string;
}

interface AddonOption {
  id: string;
  name: string;
  icon: string;
  extraDays: number;
  highlight?: string;
}

export default function CostEstimator() {
  const t = useTranslations('estimator');
  const locale = useLocale();
  const isAm = locale === 'am';

  const projectTypes: ProjectTypeOption[] = [
    {
      id: 'website',
      name: isAm ? 'ብጁ የቢዝነስ ድረ-ገጽ' : 'Custom Business Website',
      icon: '🖥️',
      baseDays: 10,
      startingPrice: '25,000 ETB / $450',
      desc: isAm
        ? 'ብጁ ዲዛይን፣ ለSEO የተመቻቸ፣ ሞባይል-ተስማሚ እና እጅግ ፈጣን ካሽ።'
        : 'Bespoke design, SEO-optimized, mobile-first, and ultra-fast caching.',
    },
    {
      id: 'ecommerce',
      name: isAm ? 'የኢ-ኮሜርስ / የሸቀጥ መድረክ' : 'E-Commerce Platform',
      icon: '🛍️',
      baseDays: 16,
      startingPrice: '45,000 ETB / $800',
      desc: isAm
        ? 'የዕቃዎች ዝርዝር፣ የቴሌብር ክፍያ፣ የትዕዛዝ ክትትል እና የዕቃ መቆጣጠሪያ።'
        : 'Product catalog, Telebirr checkout, order tracking & inventory management.',
    },
    {
      id: 'webapp',
      name: isAm ? 'ብጁ የድር መተግበሪያ' : 'Custom Web Application',
      icon: '⚡',
      baseDays: 20,
      startingPrice: '60,000 ETB / $1,100',
      desc: isAm
        ? 'ሙሉ-ስቱዲዮ ዳሽቦርድ፣ ደህንነቱ የተጠበቀ መግቢያ፣ ዳታቤዝ እና ብጁ REST APIs።'
        : 'Full-stack dashboard, secure authentication, database & custom REST APIs.',
    },
    {
      id: 'mobile',
      name: isAm ? 'የ Android እና iOS ሞባይል አፕ' : 'Android & iOS Mobile App',
      icon: '📱',
      baseDays: 25,
      startingPrice: '75,000 ETB / $1,350',
      desc: isAm
        ? 'የማሳወቂያ መልእክቶች እና ያለ ኢንተርኔት የሚሠራ የሁለቱም መድረኮች ሞባይል አፕ።'
        : 'Cross-platform native mobile app with push notifications & offline storage.',
    },
    {
      id: 'gmb-seo',
      name: isAm ? 'Google Maps እና የፍለጋ የበላይነት' : 'Google Maps & SEO Dominance',
      icon: '📍',
      baseDays: 7,
      startingPrice: '15,000 ETB / $280',
      desc: isAm
        ? 'ማረጋገጫ፣ የቁልፍ ቃላት ደረጃ ማሻሻያ እና የተጠቃሚዎች ሪቪው ማሰባሰብ።'
        : 'Verification, citation cleanup, keyword ranking & review generation.',
    },
  ];

  const addonList: AddonOption[] = [
    {
      id: 'telebirr',
      name: isAm ? 'የቴሌብር እና CBE ብር ክፍያ ውህደት' : 'Telebirr & CBE Payment Gateway',
      icon: '💳',
      extraDays: 3,
      highlight: isAm ? 'ከፍተኛ ፍላጎት' : 'High Demand',
    },
    {
      id: 'bilingual',
      name: isAm ? 'እንግሊዝኛ + አማርኛ ባለሁለት ቋንቋ' : 'Bilingual English + አማርኛ Parity',
      icon: '🌐',
      extraDays: 2,
    },
    {
      id: 'ethio-cache',
      name: isAm ? 'የኢትዮ ቴሌኮም ዝቅተኛ ዳታ ፍጆታ ካሽ' : 'Ethio Telecom Low-Data Edge Cache',
      icon: '⚡',
      extraDays: 1,
      highlight: isAm ? 'ለአዲስ አበባ የተመቻቸ' : 'Addis Optimized',
    },
    {
      id: 'cms',
      name: isAm ? 'ቀላል የአስተዳዳሪ መቆጣጠሪያ ዳሽቦርድ' : 'Self-Serve Admin Dashboard',
      icon: '📊',
      extraDays: 4,
    },
    {
      id: 'analytics',
      name: isAm ? 'የደንበኞች መስተጋብር እና የትንታኔ ሪፖርት' : 'Conversion Tracking & Heatmaps',
      icon: '📈',
      extraDays: 1,
    },
  ];

  const [selectedType, setSelectedType] = useState<string>('website');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['telebirr', 'bilingual', 'ethio-cache']);
  const [speed, setSpeed] = useState<'standard' | 'rush'>('standard');

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentType = projectTypes.find((p) => p.id === selectedType) || projectTypes[0];
  const addonsDays = selectedAddons.reduce((acc, curr) => {
    const item = addonList.find((a) => a.id === curr);
    return acc + (item ? item.extraDays : 0);
  }, 0);

  const totalDays = Math.max(5, speed === 'rush' ? Math.round((currentType.baseDays + addonsDays) * 0.65) : currentType.baseDays + addonsDays);

  return (
    <div className="estimator-container">
      {/* Left: Interactive Selectors */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* Step 1: Project Type */}
        <div>
          <h3
            style={{
              fontSize: '1.15rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <span>{t('typeTitle')}</span>
          </h3>
          <div className="selector-grid">
            {projectTypes.map((type) => {
              const isActive = selectedType === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setSelectedType(type.id)}
                  className={`selector-option ${isActive ? 'active' : ''}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <span style={{ fontSize: '1.6rem' }}>{type.icon}</span>
                    {isActive && (
                      <span
                        style={{
                          fontSize: '0.72rem',
                          background: 'var(--brand-primary)',
                          color: '#ffffff',
                          fontWeight: 800,
                          padding: '0.15rem 0.5rem',
                          borderRadius: 'var(--radius-full)',
                        }}
                      >
                        {isAm ? 'የተመረጠ' : 'Selected'}
                      </span>
                    )}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '0.96rem', marginBottom: '0.25rem' }}>
                      {type.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                      {type.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Add-ons */}
        <div>
          <h3
            style={{
              fontSize: '1.15rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <span>{t('addonsTitle')}</span>
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '0.75rem' }}>
            {addonList.map((addon) => {
              const isChecked = selectedAddons.includes(addon.id);
              return (
                <div
                  key={addon.id}
                  onClick={() => toggleAddon(addon.id)}
                  style={{
                    padding: '0.9rem 1.15rem',
                    borderRadius: 'var(--radius-lg)',
                    border: isChecked ? '1.5px solid var(--brand-primary)' : '1px solid var(--border-color)',
                    background: isChecked ? 'rgba(37, 99, 235, 0.06)' : 'var(--bg-card)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--brand-primary)', cursor: 'pointer' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span>{addon.icon}</span>
                      <span>{addon.name}</span>
                    </div>
                    {addon.highlight && (
                      <span style={{ fontSize: '0.68rem', color: '#10b981', fontWeight: 800, textTransform: 'uppercase' }}>
                        ★ {addon.highlight}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 3: Speed preference */}
        <div>
          <h3
            style={{
              fontSize: '1.15rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              marginBottom: '1rem',
            }}
          >
            {t('speedTitle')}
          </h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {[
              {
                id: 'standard',
                label: isAm ? 'መደበኛ የጊዜ ሰሌዳ' : 'Standard Delivery',
                sub: isAm ? 'በደረጃ የተከፋፈለ ጥራት' : 'Calculated milestones',
                icon: '⏱️',
              },
              {
                id: 'rush',
                label: isAm ? 'ፈጣን የ7-ቀን ስፕሪንት' : 'Priority Sprint (Fast-Track)',
                sub: isAm ? 'የተመደበ ልዩ የምህንድስና ቡድን' : 'Dedicated engineering pod',
                icon: '🚀',
              },
            ].map((spd) => (
              <button
                key={spd.id}
                type="button"
                onClick={() => setSpeed(spd.id as 'standard' | 'rush')}
                style={{
                  flex: '1 1 200px',
                  padding: '0.85rem 1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  border: speed === spd.id ? '2px solid var(--brand-primary)' : '1px solid var(--border-color)',
                  background: speed === spd.id ? 'rgba(37, 99, 235, 0.08)' : 'var(--bg-card)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                }}
              >
                <span style={{ fontSize: '1.4rem' }}>{spd.icon}</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--text-primary)' }}>{spd.label}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{spd.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Real-time Calculated Scope Receipt */}
      <div className="cost-receipt">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-primary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {isAm ? 'የቀጥታ ግምት' : 'Real-Time Estimate'}
            </span>
            <h4 style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-primary)', margin: '0.2rem 0 0' }}>
              {t('receiptTitle')}
            </h4>
          </div>
          <div style={{ fontSize: '2rem' }}>⚡</div>
        </div>

        {/* Selected Package Banner */}
        <div
          style={{
            padding: '1rem 1.25rem',
            background: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {isAm ? 'የተመረጠው አገልግሎት' : 'Selected Discipline'}
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
            <span>{currentType.icon}</span>
            <span>{currentType.name}</span>
          </div>
        </div>

        {/* Delivery & Investment Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.75rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(37, 99, 235, 0.05)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(37, 99, 235, 0.15)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{t('estTime')}</div>
            <div style={{ fontSize: '1.55rem', fontWeight: 900, color: 'var(--brand-primary)', marginTop: '0.25rem' }}>
              ~{totalDays} {isAm ? 'ቀናት' : 'Days'}
            </div>
            <div style={{ fontSize: '0.72rem', color: '#10b981', fontWeight: 700, marginTop: '0.2rem' }}>
              {isAm ? '✔ ሳምንታዊ ማሳያዎች' : '✔ Weekly Demos'}
            </div>
          </div>

          <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.05)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{t('estInvestment')}</div>
            <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#10b981', marginTop: '0.35rem', lineHeight: 1.2 }}>
              {currentType.startingPrice}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              {isAm ? 'በደረጃ የሚከፈል' : 'Milestone-based'}
            </div>
          </div>
        </div>

        {/* Included Deliverables List */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.85rem' }}>
            {t('includesLabel')}
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              <span style={{ color: '#10b981', fontWeight: 900 }}>✓</span>
              <span>{isAm ? '8 የአዲስ አበባ የሶፍትዌር እና CS መሀንዲሶች' : '8 Dedicated Addis Ababa Software & CS Engineers'}</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              <span style={{ color: '#10b981', fontWeight: 900 }}>✓</span>
              <span>Next.js 16 + React 19 + TypeScript {isAm ? 'የኮድ መዋቅር' : 'production codebase'}</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              <span style={{ color: '#10b981', fontWeight: 900 }}>✓</span>
              <span>{isAm ? 'የGoogle Business Profile ሀካባዊ SEO እና የMaps ኦዲት' : 'Google Business Profile local SEO setup & Maps audit'}</span>
            </li>
            {selectedAddons.map((aid) => {
              const a = addonList.find((item) => item.id === aid);
              if (!a) return null;
              return (
                <li key={aid} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.86rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                  <span style={{ color: '#2563eb', fontWeight: 900 }}>+</span>
                  <span>{a.name} ({a.icon})</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* CTA Button linking to contact */}
        <Link
          href={`/contact?service=${selectedType}&speed=${speed}`}
          className="btn btn-primary"
          style={{
            width: '100%',
            justifyContent: 'center',
            padding: '1rem',
            fontSize: '1rem',
            borderRadius: 'var(--radius-xl)',
            fontWeight: 800,
          }}
        >
          {t('lockQuote')} →
        </Link>
        <p style={{ textAlign: 'center', fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: 0 }}>
          {isAm ? 'ቅድመ ግዴታ የለም · በ24 ሰዓት ውስጥ ምላሽ እንሰጣለን' : 'No upfront commitment · Response within 24 hours guaranteed'}
        </p>
      </div>
    </div>
  );
}
