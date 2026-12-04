/**
 * ServiceCard — Interactive High-Tech Client Component.
 * Features:
 *  - Ambient top laser glow and card spotlight hover
 *  - Frosted glass icon container with glowing halo
 *  - Service category and capability list
 *  - Dynamic arrow transition on hover
 */
'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';

interface ServiceCardProps {
  id: string;
  icon: string;
  title: string;
  description: string;
  href: string;
  badge?: string;
  features?: string[];
}

export default function ServiceCard({
  id,
  icon,
  title,
  description,
  href,
  badge,
  features,
}: ServiceCardProps) {
  const locale = useLocale();
  const isAm = locale === 'am';

  const defaultFeatures: Record<string, { badge: string; list: string[] }> = isAm
    ? {
        'web-design': {
          badge: 'WEBSITES',
          list: ['ብጁ ዲዛይን', 'ለሞባይል የተመቻቸ', 'ለፍለጋ የተዘጋጀ'],
        },
        'app-dev': {
          badge: 'WEB + MOBILE APPS',
          list: ['የድር መተግበሪያዎች', 'የሞባይል መተግበሪያዎች', 'ከንግድ ፍላጎት ጋር የተዛመደ ልማት'],
        },
        'gmb': {
          badge: 'GOOGLE BUSINESS PROFILE',
          list: ['የመገለጫ ዝግጅት', 'የመገለጫ አስተዳደር', 'የአካባቢ መረጃ ማሻሻያ'],
        },
        'seo': {
          badge: 'LOCAL SEO',
          list: ['የአካባቢ ፍለጋ ማሻሻያ', 'የድረ-ገጽ ይዘት ማሻሻያ', 'የአፈጻጸም ሪፖርት'],
        },
      }
    : {
        'web-design': {
          badge: 'WEBSITES',
          list: ['Custom design', 'Mobile-first layouts', 'Search-ready structure'],
        },
        'app-dev': {
          badge: 'WEB + MOBILE APPS',
          list: ['Web applications', 'Mobile applications', 'Development for business needs'],
        },
        'gmb': {
          badge: 'GOOGLE BUSINESS PROFILE',
          list: ['Profile setup', 'Profile management', 'Local business information'],
        },
        'seo': {
          badge: 'LOCAL SEO',
          list: ['Local search optimization', 'Website content improvements', 'Performance reporting'],
        },
      };

  const currentMeta = defaultFeatures[id] || {
    badge: badge || (isAm ? 'የምህንድስና ጥራት' : 'ENGINEERING EXCELLENCE'),
    list: features || (isAm ? ['እቅድ ማውጣት', 'ልማት', 'ድጋፍ'] : ['Planning', 'Development', 'Support']),
  };

  return (
    <div
      className="tech-card"
      style={{
        padding: '1.85rem',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderRadius: 'var(--radius-xl)',
        background: 'var(--bg-card)',
        position: 'relative',
      }}
    >
      <div>
        {/* Top Header: Frosted Icon + Tech Spec Badge */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: 'var(--radius-lg)',
              background: 'rgba(37, 99, 235, 0.08)',
              border: '1.5px solid rgba(37, 99, 235, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.85rem',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.08)',
            }}
          >
            {icon}
          </div>

          <span
            style={{
              fontSize: '0.68rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: 'var(--brand-primary, #2563eb)',
              background: 'rgba(37, 99, 235, 0.08)',
              padding: '0.25rem 0.65rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(37, 99, 235, 0.2)',
              textTransform: 'uppercase',
            }}
          >
            {currentMeta.badge}
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: '1.35rem',
            fontWeight: '800',
            color: 'var(--text-primary)',
            marginBottom: '0.85rem',
            letterSpacing: '-0.015em',
            lineHeight: 1.3,
          }}
        >
          {title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: '0.96rem',
            color: 'var(--text-secondary)',
            lineHeight: '1.8',
            marginBottom: '1.65rem',
          }}
        >
          {description}
        </p>

        {/* Feature Checkpoints */}
        <div
          style={{
            padding: '1rem',
            background: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-md)',
            marginBottom: '2rem',
            border: '1px solid var(--border-color)',
          }}
        >
          {currentMeta.list.map((feat, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontSize: '0.84rem',
                color: 'var(--text-primary)',
                marginBottom: idx < currentMeta.list.length - 1 ? '0.5rem' : 0,
                fontWeight: 500,
              }}
            >
              <span style={{ color: '#10b981', fontWeight: 800, fontSize: '0.9rem' }}>✔</span>
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Learn More Action Button */}
      <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <Link
          href={href}
          id={`service-card-${id}`}
          style={{
            color: 'var(--brand-primary, #2563eb)',
            fontWeight: '800',
            fontSize: '0.95rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'gap 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.gap = '0.85rem';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.gap = '0.5rem';
          }}
        >
          <span>{isAm ? 'አገልግሎቱን ይመልከቱ' : 'Explore service'}</span>
          <span style={{ fontSize: '1.25rem' }}>→</span>
        </Link>
      </div>
    </div>
  );
}
