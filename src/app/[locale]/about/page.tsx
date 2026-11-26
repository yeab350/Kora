/**
 * About / Team page.
 * Sections:
 *  1. Page hero
 *  2. Company story
 *  3. Mission statement
 *  4. Core values
 *  5. 8 team member cards (photo placeholder, name, role)
 *
 * PLACEHOLDER: Replace each team member's name, role, and photo in:
 *  - messages/en.json → team.members[0..7]
 *  - messages/am.json → team.members[0..7]
 *  - public/team/ directory → add team-1.jpg through team-8.jpg
 */
import type { Metadata } from 'next';
import { useTranslations, useLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return {
    title: `About Us — Kora Digital`,
    description: t('mission'),
  };
}

// Team member avatar colors (one per member, will be replaced with real photos)
const avatarColors = [
  '#1a4080', '#065f46', '#7c2d12', '#4c1d95',
  '#0f766e', '#92400e', '#1e3a5f', '#14532d',
];

const avatarEmojis = ['👨‍💻', '👨‍💻', '🎨', '⚙️', '📊', '📈', '☁️', '📋'];

function TeamMemberCard({ index }: { index: number }) {
  const t = useTranslations('team');
  const locale = useLocale();
  const isAm = locale === 'am';
  const member = t.raw(`members.${index}`) as {
    name: string;
    role: string;
    dept: string;
    placeholder: boolean;
  };

  return (
    <ScrollReveal delay={index * 50}>
      <div
        className="tech-card"
        style={{
          padding: '2.25rem 1.75rem',
          textAlign: 'center',
          height: '100%',
          borderRadius: 'var(--radius-xl)',
        }}
      >
        {/* Photo placeholder with Tech Border Glow */}
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1.25rem' }}>
          <div
            style={{
              width: '96px',
              height: '96px',
              borderRadius: 'var(--radius-full)',
              background: `linear-gradient(135deg, ${avatarColors[index]} 0%, ${avatarColors[(index + 2) % 8]} 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              margin: '0 auto',
              border: '3px solid rgba(37, 99, 235, 0.4)',
              boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
            }}
          >
            {avatarEmojis[index]}
          </div>
          {member.placeholder && (
            <span
              className="placeholder-badge"
              style={{
                position: 'absolute',
                bottom: '-6px',
                left: '50%',
                transform: 'translateX(-50%)',
                fontSize: '0.62rem',
                whiteSpace: 'nowrap',
                borderRadius: 'var(--radius-full)',
              }}
            >
              {isAm ? 'ፎቶ' : 'Photo'}
            </span>
          )}
        </div>

        <h3
          style={{
            fontSize: '1.05rem',
            fontWeight: '700',
            color: 'var(--text-primary)',
            marginBottom: '0.35rem',
            marginTop: '0.5rem',
          }}
        >
          {member.name}
        </h3>
        <p
          style={{
            fontSize: '0.85rem',
            color: 'var(--brand-primary, #2563eb)',
            fontWeight: '600',
            marginBottom: '0.75rem',
          }}
        >
          {member.role}
        </p>
        <span
          className="tag"
          style={{
            fontSize: '0.75rem',
            fontWeight: '600',
          }}
        >
          {member.dept}
        </span>
      </div>
    </ScrollReveal>
  );
}

function ValuesSection() {
  const t = useTranslations('about');
  const values = t.raw('values') as Array<{ title: string; description: string }>;
  const icons = ['⭐', '🤝', '💡', '🏘️'];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginTop: '3rem' }}>
      {values.map((value, i) => (
        <ScrollReveal key={i} delay={i * 80}>
          <div
            className="tech-card"
            style={{
              padding: '2rem',
              height: '100%',
              borderRadius: 'var(--radius-xl)',
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: 'var(--radius-lg)',
                background: 'rgba(37, 99, 235, 0.08)',
                border: '1px solid rgba(37, 99, 235, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                marginBottom: '1rem',
              }}
            >
              {icons[i]}
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{value.title}</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>{value.description}</p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}

function TeamSection() {
  const t = useTranslations('team');
  const locale = useLocale();
  const isAm = locale === 'am';

  return (
    <section id="team" className="section">
      <div className="container-wide">
        <ScrollReveal style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-badge">{isAm ? 'ቡድናችን' : 'The team'}</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            {t('title')}
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            {t('subtitle')}
          </p>

          {/* Placeholder notice */}
          <div style={{
            background: 'rgba(37, 99, 235, 0.06)',
            border: '1px dashed rgba(37, 99, 235, 0.3)',
            borderRadius: '0.75rem',
            padding: '1rem 1.5rem',
            marginTop: '1.5rem',
            display: 'inline-flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
            maxWidth: '600px',
            textAlign: 'left',
          }}>
            <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>ℹ️</span>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
              {isAm ? (
                <><strong>[የማሳያ ይዘት]</strong> የመስራቾችን ስም፣ የስራ ድርሻ እና ፎቶዎች በ<code>messages/am.json</code> ውስጥ ማስተካከል ይቻላል።</>
              ) : (
                <><strong>[PLACEHOLDER]</strong> Replace team member names, roles, and photos in <code>messages/en.json</code>. Add real photos to <code>public/team/team-1.jpg</code> through <code>team-8.jpg</code>.</>
              )}
            </p>
          </div>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.25rem' }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <TeamMemberCard key={i} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  const t = useTranslations('about');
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
              {isAm ? 'ስለ እኛ' : 'About us'}
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: '900', color: 'var(--text-primary)', margin: '1rem 0' }}>
              {t('title')}
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto' }}>
              {t('subtitle')}
            </p>
          </div>
        </div>

        {/* Story section */}
        <section className="section">
          <div className="container-wide">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '4rem',
              alignItems: 'center',
            }}>
              <ScrollReveal>
                <span className="section-badge">{isAm ? 'የእኛ ታሪክ' : 'Our story'}</span>
                <h2 className="section-title" style={{ marginTop: '1rem' }}>{t('title')}</h2>
                {t('story').split('\n\n').map((para, i) => (
                  <p key={i} style={{ fontSize: '0.97rem', color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '1rem' }}>
                    {para}
                  </p>
                ))}
              </ScrollReveal>

              {/* Stats card */}
              <ScrollReveal delay={100}>
                <div
                  className="tech-card"
                  style={{
                    borderRadius: '1.5rem',
                    padding: '2.5rem',
                  }}
                >
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '2rem', color: 'var(--brand-primary, #2563eb)' }}>
                    {isAm ? 'በአሃዞች' : 'By the Numbers'}
                  </h3>
                  {[
                    { number: '8', label: isAm ? 'መስራቾች' : 'Co-founders', emoji: '👥' },
                    { number: '4', label: isAm ? 'የሶፍትዌር መሀንዲሶች' : 'Software Engineers', emoji: '💻' },
                    { number: '4', label: isAm ? 'የኮምፒውተር ሳይንቲስቶች' : 'Computer Scientists', emoji: '🔬' },
                    { number: '2025', label: isAm ? 'የተመሰረተበት' : 'Founded', emoji: '📅' },
                    { number: isAm ? 'አዲስ አበባ' : 'Addis Ababa', label: isAm ? 'ዋና መሥሪያ ቤት' : 'HQ Location', emoji: '📍' },
                  ].map((stat) => (
                    <div key={stat.label} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '0.85rem 0',
                      borderBottom: '1px solid var(--border-color)',
                    }}>
                      <span style={{ fontSize: '1.5rem' }}>{stat.emoji}</span>
                      <div>
                        <span style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--brand-primary, #2563eb)' }}>{stat.number}</span>
                        <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>{stat.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Mission section */}
        <section className="section" style={{ background: 'var(--bg-secondary)' }}>
          <div className="container-wide" style={{ textAlign: 'center' }}>
            <ScrollReveal>
              <span className="section-badge">{isAm ? 'ተልዕኳችን' : 'Our mission'}</span>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                {isAm ? 'የምንኖርበት ዓላማ' : 'Why we exist'}
              </h2>
              <blockquote style={{
                fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                fontStyle: 'italic',
                fontWeight: '500',
                color: 'var(--text-primary)',
                maxWidth: '720px',
                margin: '2rem auto',
                padding: '2rem',
                borderLeft: '4px solid var(--brand-primary, #2563eb)',
                background: 'var(--bg-card)',
                borderRadius: '0 1rem 1rem 0',
                textAlign: 'left',
              }}>
                &ldquo;{t('mission')}&rdquo;
              </blockquote>
            </ScrollReveal>
            <ValuesSection />
          </div>
        </section>

        {/* Team section */}
        <TeamSection />
      </main>
      <Footer />
    </>
  );
}
