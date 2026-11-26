'use client';

import { useLocale } from 'next-intl';
import ScrollReveal from '@/components/ScrollReveal';

interface Step {
  step: string;
  title: string;
  badge: string;
  desc: string;
  deliverables: string[];
  icon: string;
}

export default function ProcessRoadmap() {
  const locale = useLocale();
  const isAm = locale === 'am';

  const steps: Step[] = [
    {
      step: '01',
      title: isAm ? 'ዳሰሳ እና የኔትወርክ ፍተሻ' : 'Discovery & Telecom Audit',
      badge: isAm ? 'ቀን 1 - 2' : 'DAY 1 - 2',
      icon: '🔍',
      desc: isAm
        ? 'በአዲስ አበባ እና በኢትዮጵያ ያለውን የገበያ ሁኔታ፣ የተፎካካሪዎችን የፍለጋ ቃላት፣ የሞባይል ተጠቃሚዎችን ባህሪ እና የኔትወርክ ሁኔታዎችን እንመረምራለን።'
        : 'We analyze your target market in Addis Ababa and Ethiopia, evaluating competitor search keywords, user mobile habits, and local connection constraints.',
      deliverables: isAm
        ? ['የገበያ እና የተፎካካሪዎች ጥናት', 'የባህሪያት እና የቴክኒክ ዝርዝር', 'ሀካባዊ የSEO እና ቁልፍ ቃላት እቅድ']
        : ['Addis Market & Competitor Audit', 'Feature Matrix & Tech Spec', 'Local SEO & Keywords Plan'],
    },
    {
      step: '02',
      title: isAm ? 'UI/UX እና የሞባይል ፕሮቶታይፕ' : 'UI/UX & Mobile Prototype',
      badge: isAm ? 'ቀን 3 - 5' : 'DAY 3 - 5',
      icon: '✨',
      desc: isAm
        ? 'የዲዛይን ቡድናችን ለሞባይል ስክሪኖች ተስማሚ የሆኑ ማራኪ የFigma ዲዛይኖችን ያዘጋጃል — በእንግሊዝኛ እና በአማርኛ የፊደል አጣጣል (Inter + Noto Sans Ethiopic)።'
        : 'Our design pod crafts pixel-perfect Figma mockups tailored for mobile screens, with dual English and Amharic typography (Inter + Noto Sans Ethiopic).',
      deliverables: isAm
        ? ['ተግባራዊ መስተጋብራዊ ፕሮቶታይፕ', 'ባለሁለት ቋንቋ የዲዛይን ስርዓት', 'ለሞባይል የተመቻቹ ስክሪኖች']
        : ['Clickable Interactive Prototype', 'Bilingual Design System', 'Mobile-First Viewports'],
    },
    {
      step: '03',
      title: isAm ? 'ከፍተኛ ፍጥነት ምህንድስና' : 'High-Velocity Engineering',
      badge: isAm ? 'ቀን 6 - 10' : 'DAY 6 - 10',
      icon: '⚡',
      desc: isAm
        ? '8ቱ የሶፍትዌር እና የኮምፒውተር ሳይንስ መሀንዲሶቻችን Next.js 16፣ TypeScript፣ የቴሌብር እና CBE API ክፍያዎችን በማካተት ጥራት ያለው ኮድ ይገነባሉ።'
        : 'Our 8 Software Engineers and Computer Scientists code your platform using Next.js 16, TypeScript, Telebirr/CBE API webhooks, and secure database schemas.',
      deliverables: isAm
        ? ['ጥራት ያለው የTypeScript ኮድ', 'የቴሌብር እና CBE ክፍያ API', 'ዝቅተኛ መዘግየት ያለው Turbopack']
        : ['Clean TypeScript Codebase', 'Telebirr & CBE Payment API', 'Turbopack Low-Latency Build'],
    },
    {
      step: '04',
      title: isAm ? 'Google Maps እና ሀካባዊ SEO' : 'Google Maps & Local SEO',
      badge: isAm ? 'ቀን 11 - 12' : 'DAY 11 - 12',
      icon: '📍',
      desc: isAm
        ? 'የእርስዎን Google Business Profile እናዘጋጃለን፣ የLocalBusiness መረጃዎችን እናካታለን፣ እንዲሁም በGoogle ፍለጋ ላይ ቀዳሚ እንዲሆኑ እናደርጋለን።'
        : 'We configure and optimize your Google Business Profile, implement Schema.org LocalBusiness metadata, and ensure your brand ranks for local search queries.',
      deliverables: isAm
        ? ['የGoogle Business ማረጋገጫ', 'የSchema.org JSON-LD ሜታዳታ', 'የአዲስ አበባ ቦሌ/ፒያሳ ጂኦታጎች']
        : ['Google Business Verification', 'Schema.org JSON-LD Meta', 'Addis Ababa Bole/Piassa Geotags'],
    },
    {
      step: '05',
      title: isAm ? 'ማስጀመር እና የ24/7 ሰርቨር ክትትል' : 'Edge Launch & 24/7 DevOps',
      badge: isAm ? 'ቀን 13 - 14' : 'DAY 13 - 14',
      icon: '🚀',
      desc: isAm
        ? 'በአዲስ አበባ ፈጣን ኤጅ ሰርቨር ላይ እናሰማራለን። የ24/7 ሰዓት የሰርቨር ክትትል፣ ዕለታዊ ባክአፕ እና ቀጣይነት ያለው የምህንድስና ድጋፍ እንሰጣለን።'
        : 'Deployment to high-speed global Edge CDN with Addis Ababa regional caching. We set up 24/7 uptime monitoring, daily backups, and ongoing engineering support.',
      deliverables: isAm
        ? ['ዝቅተኛ ዳታ ፍጆታ ያለው Brotli CDN', '99.9% አስተማማኝ የስራ ላይ ዝግጁነት', 'የቴሌግራም/ዋትስአፕ ቀጥታ እገዛ']
        : ['Low-Data Brotli Edge CDN', '99.9% Uptime Guarantee', 'Dedicated WhatsApp/Telegram Support'],
    },
  ];

  return (
    <div className="roadmap-grid">
      {steps.map((item, idx) => (
        <ScrollReveal key={item.step} delay={idx * 70}>
          <div className="roadmap-card" style={{ height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <span className="roadmap-step-badge">{item.step}</span>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  color: 'var(--brand-primary)',
                  background: 'rgba(37, 99, 235, 0.08)',
                  padding: '0.2rem 0.6rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid rgba(37, 99, 235, 0.2)',
                }}
              >
                {item.badge}
              </span>
            </div>

            <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{item.icon}</div>

            <h3
              style={{
                fontSize: '1.15rem',
                fontWeight: 800,
                color: 'var(--text-primary)',
                marginBottom: '0.65rem',
                lineHeight: 1.3,
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                fontSize: '0.86rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.65',
                marginBottom: '1.25rem',
                flexGrow: 1,
              }}
            >
              {item.desc}
            </p>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.85rem' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
                {isAm ? 'ዋና ዋና ውጤቶች:' : 'Key Deliverables:'}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {item.deliverables.map((deliv, dIdx) => (
                  <li key={dIdx} style={{ fontSize: '0.78rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <span style={{ color: '#10b981', fontWeight: 900 }}>✔</span>
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
