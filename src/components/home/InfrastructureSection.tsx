'use client';

import { useLocale } from 'next-intl';
import ScrollReveal from '@/components/ScrollReveal';

export default function InfrastructureSection() {
  const locale = useLocale();
  const isAm = locale === 'am';

  const comparisons = isAm
    ? [
        {
          metric: 'የመጀመሪያ ይዘት እይታ ፍጥነት (3G ሞባይል)',
          kora: '0.42 ሰከንድ',
          generic: '3.80 ሰከንድ',
          diff: '9 እጥፍ ፈጣን',
          koraPct: 15,
          genericPct: 90,
          koraColor: '#10b981',
        },
        {
          metric: 'የመጀመሪያ ገጽ ዳታ መጠን (ዳታ ቆጣቢ)',
          kora: '85 KB (Brotli-11)',
          generic: '2,400 KB (ያልተመቻቸ)',
          diff: '96% ዳታ ቁጠባ',
          koraPct: 10,
          genericPct: 95,
          koraColor: '#38bdf8',
        },
        {
          metric: 'የGoogle Lighthouse የብቃት ውጤት',
          kora: '99 / 100',
          generic: '48 / 100',
          diff: 'ከፍተኛ 1% ደረጃ',
          koraPct: 99,
          genericPct: 48,
          koraColor: '#2563eb',
        },
        {
          metric: 'የቦሌ አዲስ አበባ ሰርቨር ምላሽ ፍጥነት',
          kora: '18 ms',
          generic: '280 ms (የባህር ማዶ ሰርቨር)',
          diff: '15 እጥፍ ፈጣን',
          koraPct: 12,
          genericPct: 85,
          koraColor: '#06b6d4',
        },
      ]
    : [
        {
          metric: 'First Contentful Paint (3G Mobile)',
          kora: '0.42 seconds',
          generic: '3.80 seconds',
          diff: '9x Faster',
          koraPct: 15,
          genericPct: 90,
          koraColor: '#10b981',
        },
        {
          metric: 'Initial Page Payload (Data Saver)',
          kora: '85 KB (Brotli-11)',
          generic: '2,400 KB (Unoptimized)',
          diff: '96% Data Saved',
          koraPct: 10,
          genericPct: 95,
          koraColor: '#38bdf8',
        },
        {
          metric: 'Google Lighthouse Performance Score',
          kora: '99 / 100',
          generic: '48 / 100',
          diff: 'Top 1% Tier',
          koraPct: 99,
          genericPct: 48,
          koraColor: '#2563eb',
        },
        {
          metric: 'Addis Ababa Bole POP Roundtrip Latency',
          kora: '18 ms',
          generic: '280 ms (Overseas Server)',
          diff: '15x Lower Ping',
          koraPct: 12,
          genericPct: 85,
          koraColor: '#06b6d4',
        },
      ];

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1.5px solid var(--border-color)',
        borderRadius: 'var(--radius-2xl)',
        padding: 'clamp(2rem, 4vw, 3.5rem)',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))', gap: '3rem', alignItems: 'center' }}>
        {/* Left Column: Technical Narrative */}
        <div>
          <div className="section-badge" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
            <span className="live-dot" />
            <span>{isAm ? 'የኢትዮ ቴሌኮም እና ሳፋሪኮም ዝግጁ' : 'Ethio Telecom & Safaricom Ready'}</span>
          </div>

          <h3
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
              fontWeight: 900,
              color: 'var(--text-primary)',
              lineHeight: 1.25,
              marginBottom: '1rem',
              letterSpacing: '-0.02em',
            }}
          >
            {isAm
              ? 'ፍጥነት በአዲስ አበባ ለምን ዋነኛ የውድድር ብልጫዎ ሆነ?'
              : 'Why Speed is Your #1 Competitive Advantage in Addis Ababa'}
          </h3>

          <p
            style={{
              fontSize: '1rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.8',
              marginBottom: '1.5rem',
            }}
          >
            {isAm
              ? 'ከ82% በላይ የሚሆኑት ኢትዮጵያውያን ኢንተርኔት የሚጠቀሙት በስማርትፎን እና በኢትዮ ቴሌኮም ወይም ሳፋሪኮም የዳታ ጥቅል ነው። ድረ-ገጽዎ ለመከፈት ከ3 ሰከንድ በላይ ከፈጀ፣ ከግማሽ በላይ የሚሆኑ ጎብኚዎች ስልክ ቁጥርዎን ወይም ሜኑዎን ሳያዩ ወደ ሌላ ተፎካካሪ ይሄዳሉ።'
              : 'Over 82% of Ethiopian online consumers navigate businesses using smartphones on Ethio Telecom or Safaricom mobile data bundles. If your website takes more than 3 seconds to render, over half your visitors bounce to a competitor before seeing your phone number or menu.'}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {(isAm
              ? [
                  'በBrotli የተጨመቁ ፋይሎች ለደንበኞችዎ አነስተኛ የሞባይል ዳታ ፍጆታን ያስገኛሉ',
                  'ከአንድ ሰከንድ በታች የሆነ የገጽ ከፈታ ፍጥነት ፈጣን የሞባይል ተሞክሮን ያረጋግጣል',
                  'ሀካባዊ የGoogle Business መረጃዎች በቀጥታ ከካርታው ወደ ስልክ ጥሪ ይመራሉ',
                  'የቴሌብር እና CBE ብር ፈጣን ክፍያ ውህደት የደንበኞችን የግዢ ፍጥነት ያሳድጋል',
                ]
              : [
                  'Brotli-compressed assets consume less mobile balance for your customers',
                  'Sub-second First Contentful Paint ensures instantaneous mobile loading',
                  'Local Ethiopian Google Business schema drives calls directly from Maps',
                  'Telebirr and CBE Birr instant webhook checkout eliminates purchase friction',
                ]
            ).map((bullet, bIdx) => (
              <div key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <span style={{ color: '#10b981', fontWeight: 900, fontSize: '1.1rem', flexShrink: 0 }}>✓</span>
                <span style={{ fontSize: '0.92rem', color: 'var(--text-primary)', fontWeight: 600 }}>{bullet}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Comparative Metrics Bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {comparisons.map((item, idx) => (
            <ScrollReveal key={idx} delay={idx * 60}>
              <div
                style={{
                  padding: '1.25rem 1.5rem',
                  borderRadius: 'var(--radius-xl)',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {item.metric}
                  </span>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 900,
                      color: '#10b981',
                      background: 'rgba(16, 185, 129, 0.12)',
                      padding: '0.2rem 0.55rem',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid rgba(16, 185, 129, 0.25)',
                    }}
                  >
                    ★ {item.diff}
                  </span>
                </div>

                {/* Kora Digital Bar */}
                <div style={{ marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.25rem' }}>
                    <span style={{ fontWeight: 800, color: 'var(--brand-primary)' }}>
                      ⚡ {isAm ? 'የኮራ ዲጂታል ቴክኖሎጂ መዋቅር' : 'Kora Digital Architecture'}
                    </span>
                    <strong style={{ color: 'var(--text-primary)' }}>{item.kora}</strong>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'rgba(0,0,0,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${item.koraPct}%`, height: '100%', background: item.koraColor, borderRadius: '4px' }} />
                  </div>
                </div>

                {/* Generic Slow Site Bar */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                    <span>{isAm ? 'የተለመደ ዝግተኛ ድረ-ገጽ / ከባድ CMS' : 'Standard Template / Heavy CMS'}</span>
                    <span>{item.generic}</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: 'rgba(0,0,0,0.06)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${item.genericPct}%`, height: '100%', background: '#94a3b8', borderRadius: '3px' }} />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
