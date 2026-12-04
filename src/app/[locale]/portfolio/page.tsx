/** Portfolio page with the team's supplied project descriptions. */
import type { Metadata } from 'next';
import { useTranslations, useLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import ProjectCard from '@/components/home/ProjectCard';
import { localeAlternates, siteName } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'portfolio' });
  const seo = await getTranslations({ locale, namespace: 'seo' });
  const isAm = locale === 'am';
  const title = t('title');
  const brandedTitle = `${title} | ${siteName(locale)}`;
  const description = seo('portfolioDescription');
  return {
    title,
    description,
    openGraph: {
      type: 'website',
      locale: isAm ? 'am_ET' : 'en_US',
      alternateLocale: isAm ? ['en_US'] : ['am_ET'],
      title: brandedTitle,
      description,
      siteName: siteName(locale),
      url: `/${locale}/portfolio`,
    },
    alternates: localeAlternates('/portfolio', locale),
  };
}

const projectMarks = ['HB', 'SM'];

export default function PortfolioPage() {
  const t = useTranslations('portfolio');
  const locale = useLocale();
  const isAm = locale === 'am';
  const projects = t.raw('projects') as Array<{
    title: string;
    category: string;
    description: string;
    tags: string[];
  }>;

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
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '2rem' }}>
              {projects.map((project, index) => (
                <ScrollReveal key={project.title} delay={index * 60}>
                  <ProjectCard
                    title={project.title}
                    category={project.category}
                    desc={project.description}
                    tags={project.tags}
                    icon={projectMarks[index]}
                  />
                </ScrollReveal>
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
