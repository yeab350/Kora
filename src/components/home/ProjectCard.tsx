interface ProjectCardProps {
  title: string;
  category: string;
  desc: string;
  tags: string[];
  icon: string;
}

export default function ProjectCard({
  title,
  category,
  desc,
  tags,
  icon,
}: ProjectCardProps) {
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
      {/* Branded project identifier instead of an unverified screenshot. */}
      <div
        style={{
          minHeight: '176px',
          aspectRatio: '16 / 7',
          background: 'linear-gradient(140deg, #0F2D6B 0%, #173D80 72%, #D97706 72%, #F59E0B 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '3rem',
          fontWeight: 800,
          color: '#FBBF24',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div aria-hidden="true" style={{ position: 'relative', zIndex: 1, textShadow: '0 4px 16px rgba(0,0,0,0.3)' }}>
          {icon}
        </div>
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
        {tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
