/**
 * Portfolio page — Grid of project cards.
 * All cards are clearly marked as [PLACEHOLDER].
 * To replace: update the projects array and swap the placeholder div
 * for a real <Image> component with the project screenshot.
 */
import type { Metadata } from 'next';
import { useTranslations, useLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'portfolio' });
  return {
    title: `${t('title')} — Kora Digital`,
    description: 'See our web design, app development, and Google Business projects.',
  };
}

// Category filter options
const categories = ['All', 'Website', 'Web App', 'Mobile App', 'GMB', 'SEO'];

const allProjects = [
  {
    id: 'p1',
    titleKey: 'projects.0.title',
    categoryKey: 'projects.0.category',
    descKey: 'projects.0.description',
    tagsKey: 'projects.0.tags',
    category: 'E-Commerce + Mobile App',
    icon: '☕',
    color1: '#451a03',
    color2: '#9a3412',
  },
  {
    id: 'p2',
    titleKey: 'projects.1.title',
    categoryKey: 'projects.1.category',
    descKey: 'projects.1.description',
    tagsKey: 'projects.1.tags',
    category: 'Website + Booking Portal',
    icon: '💅',
    color1: '#831843',
    color2: '#be185d',
  },
  {
    id: 'p3',
    titleKey: 'projects.2.title',
    categoryKey: 'projects.2.category',
    descKey: 'projects.2.description',
    tagsKey: 'projects.2.tags',
    category: 'Website + GMB',
    icon: '🍽️',
    color1: '#7c2d12',
    color2: '#c2410c',
  },
  {
    id: 'p4',
    titleKey: 'projects.3.title',
    categoryKey: 'projects.3.category',
    descKey: 'projects.3.description',
    tagsKey: 'projects.3.tags',
    category: 'Web App',
    icon: '🌍',
    color1: '#064e3b',
    color2: '#065f46',
  },
  {
    id: 'p5',
    titleKey: 'projects.4.title',
    categoryKey: 'projects.4.category',
    descKey: 'projects.4.description',
    tagsKey: 'projects.4.tags',
    category: 'Website + SEO',
    icon: '🏥',
    color1: '#1e3a5f',
    color2: '#1d4ed8',
  },
  {
    id: 'p6',
    titleKey: 'projects.5.title',
    categoryKey: 'projects.5.category',
    descKey: 'projects.5.description',
    tagsKey: 'projects.5.tags',
    category: 'Web App',
    icon: '📚',
    color1: '#134e4a',
    color2: '#0f766e',
  },
];

function ProjectCard({ project, index }: { project: typeof allProjects[0]; index: number }) {
  const t = useTranslations('portfolio');
  const locale = useLocale();
  const isAm = locale === 'am';
  const proj = t.raw(`projects.${index}`) as {
    title: string;
    category: string;
    description: string;
    tags: string[];
    placeholder: boolean;
  };

  return (
    <ScrollReveal delay={index * 60}>
      <div
        className="tech-card"
        style={{
          overflow: 'hidden',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 'var(--radius-xl)',
        }}
      >
        {/* Image placeholder with cyber mesh */}
        <div
          style={{
            height: '230px',
            background: `linear-gradient(135deg, ${project.color1} 0%, ${project.color2} 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3.5rem',
            position: 'relative',
            flexShrink: 0,
            overflow: 'hidden',
          }}
        >
          {/* Subtle grid pattern */}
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
            {project.icon}
          </div>

          {proj.placeholder ? (
            <span
              className="placeholder-badge"
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                borderRadius: 'var(--radius-full)',
                padding: '0.2rem 0.6rem',
                fontSize: '0.65rem',
                zIndex: 1,
              }}
            >
              {isAm ? 'ምትካ' : 'Placeholder'}
            </span>
          ) : (
            <span
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                borderRadius: 'var(--radius-full)',
                padding: '0.25rem 0.65rem',
                fontSize: '0.68rem',
                fontWeight: 800,
                letterSpacing: '0.04em',
                background: 'rgba(16, 185, 129, 0.92)',
                color: '#ffffff',
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.35)',
                backdropFilter: 'blur(8px)',
                zIndex: 1,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <span>★</span>
              <span>{isAm ? 'የቀጥታ ስራ' : 'LIVE CLIENT WORK'}</span>
            </span>
          )}

          {/* Category pill */}
          <span
            style={{
              position: 'absolute',
              bottom: '12px',
              left: '12px',
              background: 'rgba(5, 13, 26, 0.75)',
              color: '#06b6d4',
              padding: '0.25rem 0.8rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.75rem',
              fontWeight: '700',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(6, 182, 212, 0.35)',
              zIndex: 1,
            }}
          >
            {proj.category}
          </span>
        </div>

        {/* Content */}
        <div style={{ padding: '1.75rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <h3
            style={{
              fontSize: '1.18rem',
              fontWeight: '700',
              color: 'var(--text-primary)',
              marginBottom: '0.65rem',
              letterSpacing: '-0.01em',
            }}
          >
            {proj.title}
          </h3>
          <p
            style={{
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.7',
              flex: 1,
              marginBottom: '1.25rem',
            }}
          >
            {proj.description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {proj.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function PortfolioPage() {
  const t = useTranslations('portfolio');
  const locale = useLocale();
  const isAm = locale === 'am';

  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Hero header */}
        <div className="hero-gradient" style={{ padding: 'clamp(5rem, 10vw, 8rem) 0 clamp(3rem, 6vw, 5rem)' }}>
          <div className="container-wide" style={{ textAlign: 'center' }}>
            <span className="section-badge">
              {isAm ? 'ሥራዎቻችን' : 'Portfolio'}
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: '900', color: 'var(--text-primary)', margin: '1rem 0' }}>
              {t('title')}
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto' }}>
              {t('subtitle')}
            </p>
          </div>
        </div>

        {/* Portfolio grid */}
        <section className="section">
          <div className="container-wide">
            {/* Verified Work banner */}
            <div style={{
              background: 'rgba(16, 185, 129, 0.06)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              borderRadius: '0.75rem',
              padding: '1rem 1.5rem',
              marginBottom: '2.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}>
              <span style={{ fontSize: '1.25rem' }}>✨</span>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: 0, fontWeight: '500' }}>
                {isAm ? (
                  <><strong>[የተረጋገጡ የቀጥታ ፕሮጀክቶች]</strong> ከላይ የተዘረዘሩት የኦንላይን ቡና መሸጫ መድረክ እና የጥፍር ሳሎን የቀጠሮ ማስያዣ ሲስተም በኮራ ዲጂታል የተገነቡ የቀጥታ የደንበኞቻችን ስራዎች ናቸው።</>
                ) : (
                  <><strong>[Verified Client Deployments]</strong> The featured Coffee E-Commerce &amp; Mobile App and Luxury Nail Studio Booking Portal are live client projects engineered by Kora Digital.</>
                )}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '2rem' }}>
              {allProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: 'var(--bg-secondary)', padding: 'clamp(3rem, 6vw, 5rem) 0', textAlign: 'center' }}>
          <div className="container-wide">
            <ScrollReveal>
              <h2 className="section-title">{isAm ? 'አዲስ ፕሮጀክት በልብዎ አለ?' : 'Have a project in mind?'}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto 2rem' }}>
                {isAm ? 'አብረን ምርጥ ነገር እንገንባ።' : "Let's build something great together."}
              </p>
              <Link href="/contact" className="btn btn-primary" id="portfolio-cta">
                {isAm ? 'ፕሮጀክትዎን ይጀምሩ →' : 'Start your project →'}
              </Link>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
