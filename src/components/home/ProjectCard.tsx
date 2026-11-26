/**
 * ProjectCard — Client Component for portfolio preview on home page.
 * Upgraded with tech-card styling, rounded corners, cyber mesh overlay,
 * and pill-shaped tags.
 */
'use client';

import { useLocale } from 'next-intl';

interface ProjectCardProps {
  id: string;
  title: string;
  category: string;
  desc: string;
  tags: string[];
  icon: string;
  color1: string;
  color2: string;
  live?: boolean;
}

export default function ProjectCard({
  id: _id,
  title,
  category,
  desc,
  tags,
  icon,
  color1,
  color2,
  live,
}: ProjectCardProps) {
  const locale = useLocale();
  const isAm = locale === 'am';
  return (
    <div
      className="tech-card"
      style={{
        overflow: 'hidden',
        borderRadius: 'var(--radius-xl)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Project preview area with gradient & cyber grid */}
      <div
        style={{
          height: '210px',
          background: `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '3.25rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle grid lines */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.3))' }}>
          {icon}
        </div>

        {live ? (
          <span
            style={{
              position: 'absolute',
              top: '14px',
              right: '14px',
              borderRadius: 'var(--radius-full)',
              padding: '0.25rem 0.65rem',
              fontSize: '0.68rem',
              fontWeight: 800,
              letterSpacing: '0.04em',
              background: 'rgba(16, 185, 129, 0.95)',
              color: '#ffffff',
              boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)',
              backdropFilter: 'blur(8px)',
              zIndex: 1,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
            }}
          >
            <span>★</span>
            <span>{isAm ? 'የቀጥታ ስራ' : 'LIVE PROJECT'}</span>
          </span>
        ) : (
          <span
            className="placeholder-badge"
            style={{
              position: 'absolute',
              top: '14px',
              right: '14px',
              borderRadius: 'var(--radius-full)',
              padding: '0.2rem 0.6rem',
              fontSize: '0.68rem',
              letterSpacing: '0.04em',
              zIndex: 1,
            }}
          >
            {isAm ? 'የተጠናቀቀ ሥራ' : 'case study'}
          </span>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '1.75rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: '700',
              color: 'var(--brand-primary, #2563eb)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            {category}
          </span>
        </div>

        <h3
          style={{
            fontSize: '1.2rem',
            fontWeight: '700',
            marginBottom: '0.65rem',
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
          }}
        >
          {title}
        </h3>

        <p
          style={{
            fontSize: '0.9rem',
            color: 'var(--text-secondary)',
            lineHeight: '1.65',
            flex: 1,
            marginBottom: '1.25rem',
          }}
        >
          {desc}
        </p>

        {/* Tech tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
