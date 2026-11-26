/**
 * Home page — Landing page with all major sections.
 * This is a Server Component that delegates interactive parts to Client Components.
 * Enhanced with full-width responsive architecture, edge-to-edge dual infinite marquees,
 * container-wide layouts (up to 1720px), and rich tech animations.
 */
import { useTranslations, useLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import HeroSection from '@/components/home/HeroSection';
import ServiceCard from '@/components/home/ServiceCard';
import ProjectCard from '@/components/home/ProjectCard';
import CostEstimator from '@/components/home/CostEstimator';
import ProcessRoadmap from '@/components/home/ProcessRoadmap';
import InfrastructureSection from '@/components/home/InfrastructureSection';
import CaseStudiesSection from '@/components/home/CaseStudiesSection';
import FaqSection from '@/components/home/FaqSection';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hero' });
  return {
    title: 'Kora Digital — Web Design, Apps & Google Business | Addis Ababa',
    description: t('subtitle'),
  };
}

export default function HomePage() {
  const t = useTranslations();
  const locale = useLocale();
  const isAm = locale === 'am';

  const serviceItems = [
    { id: 'web-design', key: 'web', icon: '🖥️' },
    { id: 'app-dev', key: 'app', icon: '📱' },
    { id: 'gmb', key: 'gmb', icon: '📍' },
    { id: 'seo', key: 'seo', icon: '📈' },
  ];

  const portfolioItems = isAm
    ? [
        {
          id: 'p1',
          title: 'የኦንላይን ቡና መሸጫ ድረ-ገጽ እና ሞባይል አፕ',
          category: 'ኢ-ኮሜርስ + ሞባይል አፕ',
          desc: 'የኢትዮጵያ ምርጥ ቡናዎችን በቀጥታ ለደንበኞች የሚያቀርብ ዘመናዊ ድረ-ገጽ እና የAndroid/iOS ሞባይል መተግበሪያ ከቴሌብር ክፍያ ጋር።',
          tags: ['Next.js 16', 'React Native', 'ቴሌብር', 'ኢ-ኮሜርስ', 'iOS / Android'],
          icon: '☕',
          color1: '#451a03',
          color2: '#9a3412',
          live: true,
        },
        {
          id: 'p2',
          title: 'የጥፍር ሳሎን ድረ-ገጽ እና የቀጠሮ ማስያዣ ሲስተም',
          category: 'ድረ-ገጽ + የቀጠሮ ፖርታል',
          desc: 'ለዘመናዊ የጥፍር ውበት ሳሎን የተሰራ ማራኪ ድረ-ገጽ እና ደንበኞች ሰዓት እና ባለሙያ መርጠው የሚያስይዙበት የቀጥታ የቀጠሮ ሲስተም።',
          tags: ['Next.js 16', 'የቀጠሮ ሲስተም', 'Calendar API', 'ሀካባዊ SEO'],
          icon: '💅',
          color1: '#831843',
          color2: '#be185d',
          live: true,
        },
        {
          id: 'p3',
          title: 'አዲስ ሬስቶራንት ሰንሰለት',
          category: 'ድረ-ገጽ + GMB',
          desc: 'ለ3 ቅርንጫፎች የሚሠራ ድረ-ገጽ እና የGoogle ቢዝነስ ፕሮፋይል ማሻሻያ።',
          tags: ['Next.js', 'GMB', 'Tailwind', 'ባለሁለት ቋንቋ'],
          icon: '🍽️',
          color1: '#7c2d12',
          color2: '#c2410c',
          live: false,
        },
      ]
    : [
        {
          id: 'p1',
          title: 'Specialty Coffee E-Commerce & Mobile App',
          category: 'E-Commerce + Mobile App',
          desc: 'Full-stack online coffee ordering platform with an accompanying iOS and Android mobile app and instant Telebirr/CBE Birr checkout.',
          tags: ['Next.js 16', 'React Native', 'Telebirr', 'E-Commerce', 'iOS / Android'],
          icon: '☕',
          color1: '#451a03',
          color2: '#9a3412',
          live: true,
        },
        {
          id: 'p2',
          title: 'Luxury Nail Studio & Booking Portal',
          category: 'Website + Booking Portal',
          desc: 'Chic salon brand website with an interactive appointment booking engine, real-time availability calendar, and SMS confirmations.',
          tags: ['Next.js 16', 'Online Booking', 'Calendar API', 'Local SEO'],
          icon: '💅',
          color1: '#831843',
          color2: '#be185d',
          live: true,
        },
        {
          id: 'p3',
          title: 'Addis Restaurant Chain',
          category: 'Website + GMB',
          desc: 'Multi-location restaurant website with Google Business optimization across 3 branches.',
          tags: ['Next.js', 'GMB', 'Tailwind', 'Bilingual'],
          icon: '🍽️',
          color1: '#7c2d12',
          color2: '#c2410c',
          live: false,
        },
      ];

  const techStackRow1 = [
    { name: 'Next.js 16', icon: '⚡' },
    { name: 'React 19', icon: '⚛️' },
    { name: 'TypeScript', icon: '📘' },
    { name: 'Flutter', icon: '📱' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'Python', icon: '🐍' },
    { name: 'PostgreSQL', icon: '🐘' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Tailwind CSS', icon: '🎨' },
    { name: 'Google Maps API', icon: '📍' },
    { name: 'Telebirr & CBE', icon: '💳' },
    { name: 'Figma', icon: '✨' },
  ];

  const techStackRow2 = isAm
    ? [
        { name: 'ባለሁለት ቋንቋ i18n (EN + አማ)', icon: '🌐' },
        { name: 'የኢትዮ ቴሌኮም ዝቅተኛ-ዳታ ካሽ', icon: '⚡' },
        { name: 'የGoogle Business Profile ማሻሻያ', icon: '⭐' },
        { name: 'ሀካባዊ የኢትዮጵያ SEO ስትራቴጂ', icon: '📈' },
        { name: 'ብጁ REST እና GraphQL APIs', icon: '🔌' },
        { name: 'ሙሉ-ስቱዲዮ የሶፍትዌር ምህንድስና', icon: '⚡' },
        { name: 'የAndroid እና iOS ሞባይል አፖች', icon: '📲' },
        { name: 'አስተማማኝ የክፍያ ውህደት (ቴሌብር / CBE)', icon: '🔒' },
      ]
    : [
        { name: 'Bilingual i18n (EN + አማ)', icon: '🌐' },
        { name: 'Ethio Telecom Low-Data Cache', icon: '⚡' },
        { name: 'Google Business Profile Optimization', icon: '⭐' },
        { name: 'Local Ethiopian SEO Strategy', icon: '📈' },
        { name: 'Custom REST & GraphQL APIs', icon: '🔌' },
        { name: 'Full-Stack Software Engineering', icon: '⚡' },
        { name: 'Android & iOS Cross-Platform Apps', icon: '📲' },
        { name: 'Secure Payment Integration', icon: '🔒' },
      ];

  const whyItems = t.raw('why.items') as Array<{ icon: string; title: string; description: string }>;

  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* ================================================================
            HERO SECTION (Full-Width with Cyber Grid, Scanner & Terminal)
        ================================================================ */}
        <HeroSection
          tagline={t('hero.tagline')}
          subtitle={t('hero.subtitle')}
          cta1={t('hero.cta1')}
          cta2={t('hero.cta2')}
        />

        {/* ================================================================
            FULL-WIDTH DUAL INFINITE MARQUEE TECH STACK
        ================================================================ */}
        <section
          style={{
            borderTop: '1px solid var(--border-color)',
            borderBottom: '1px solid var(--border-color)',
            background: 'var(--bg-secondary)',
            padding: '2.5rem 0',
            overflow: 'hidden',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '1.5rem', padding: '0 1rem' }}>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
              }}
            >
              {isAm
                ? 'በዘመናዊ ቴክኖሎጂዎች የተገነባ · ቀጣይነት ያለው ውህደት'
                : 'Engineered with Modern Technologies · Continuous Integration'}
            </span>
          </div>

          {/* Marquee Row 1 (Left Scrolling) */}
          <div className="marquee-wrapper" style={{ marginBottom: '0.85rem' }}>
            <div className="marquee-track">
              {techStackRow1.concat(techStackRow1).map((tech, idx) => (
                <div key={`${tech.name}-${idx}`} className="tech-chip">
                  <span>{tech.icon}</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Marquee Row 2 (Right Scrolling) */}
          <div className="marquee-wrapper">
            <div className="marquee-track-reverse">
              {techStackRow2.concat(techStackRow2).map((item, idx) => (
                <div key={`${item.name}-${idx}`} className="tech-chip" style={{ background: 'rgba(37, 99, 235, 0.06)', borderColor: 'rgba(37, 99, 235, 0.2)' }}>
                  <span>{item.icon}</span>
                  <span style={{ color: 'var(--text-primary)' }}>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            SERVICES OVERVIEW (Full Width Container-Wide)
        ================================================================ */}
        <section id="services-overview" className="section">
          <div className="container-wide">
            <ScrollReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span className="section-badge">{isAm ? 'የምናቀርባቸው አገልግሎቶች' : 'What we do'}</span>
              <h2 className="section-title">{t('services.title')}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {t('services.subtitle')}
              </p>
            </ScrollReveal>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                gap: '2rem',
              }}
            >
              {serviceItems.map((card, i) => (
                <ScrollReveal key={card.id} delay={i * 80}>
                  <ServiceCard
                    id={card.id}
                    icon={card.icon}
                    title={t(`services.items.${card.key}.title`)}
                    description={t(`services.items.${card.key}.description`)}
                    href={`/services#${card.id}`}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            INTERACTIVE PROJECT ESTIMATOR (Container-Wide, Real-Time Calculator)
        ================================================================ */}
        <section id="project-estimator" className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container-wide">
            <ScrollReveal style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <span className="section-badge">{t('estimator.badge')}</span>
              <h2 className="section-title">{t('estimator.title')}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {t('estimator.subtitle')}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <CostEstimator />
            </ScrollReveal>
          </div>
        </section>

        {/* ================================================================
            PROCESS ROADMAP (5-Step Engineering & Delivery Timeline)
        ================================================================ */}
        <section id="roadmap" className="section">
          <div className="container-wide">
            <ScrollReveal style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <span className="section-badge">{t('roadmap.badge')}</span>
              <h2 className="section-title">{t('roadmap.title')}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {t('roadmap.subtitle')}
              </p>
            </ScrollReveal>

            <ProcessRoadmap />
          </div>
        </section>

        {/* ================================================================
            ETHIO TELECOM LOW-DATA SPEED & LATENCY BENCHMARK
        ================================================================ */}
        <section id="performance-benchmark" className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container-wide">
            <ScrollReveal style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <span className="section-badge">{t('infrastructure.badge')}</span>
              <h2 className="section-title">{t('infrastructure.title')}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {t('infrastructure.subtitle')}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <InfrastructureSection />
            </ScrollReveal>
          </div>
        </section>

        {/* ================================================================
            WHY CHOOSE US (Full Width Tech Bento Grid)
        ================================================================ */}
        <section id="why-us" className="section">
          <div className="container-wide">
            <ScrollReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span className="section-badge">{isAm ? 'ለምን እኛን?' : 'Why us'}</span>
              <h2 className="section-title">{t('why.title')}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {t('why.subtitle')}
              </p>
            </ScrollReveal>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                gap: '1.75rem',
              }}
            >
              {whyItems.map((item, i) => (
                <ScrollReveal key={i} delay={i * 60}>
                  <div
                    className="tech-card"
                    style={{
                      padding: '2.25rem',
                      display: 'flex',
                      gap: '1.35rem',
                      alignItems: 'flex-start',
                      height: '100%',
                      borderRadius: 'var(--radius-xl)',
                    }}
                  >
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: 'var(--radius-lg)',
                        background: 'rgba(32, 86, 168, 0.12)',
                        border: '1px solid rgba(74, 130, 204, 0.28)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.85rem',
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <h3
                        style={{
                          fontSize: '1.15rem',
                          fontWeight: '700',
                          color: 'var(--text-primary)',
                          marginBottom: '0.6rem',
                        }}
                      >
                        {item.title}
                      </h3>
                      <p
                        style={{
                          fontSize: '0.92rem',
                          color: 'var(--text-secondary)',
                          lineHeight: '1.75',
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            FEATURED PROJECTS (Full Width Container-Wide)
        ================================================================ */}
        <section id="featured-projects" className="section">
          <div className="container-wide">
            <ScrollReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span className="section-badge">{isAm ? 'የሠራናቸው ሥራዎች' : 'Our work'}</span>
              <h2 className="section-title">{t('portfolio.title')}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {t('portfolio.subtitle')}
              </p>
            </ScrollReveal>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                gap: '2rem',
                marginBottom: '3.5rem',
              }}
            >
              {portfolioItems.map((project, i) => (
                <ScrollReveal key={project.id} delay={i * 80}>
                  <ProjectCard {...project} />
                </ScrollReveal>
              ))}
            </div>

            <div style={{ textAlign: 'center' }}>
              <Link
                href="/portfolio"
                className="btn btn-navy"
                id="view-all-projects"
                style={{
                  fontSize: '1rem',
                  padding: '0.95rem 2.5rem',
                  borderRadius: 'var(--radius-lg)',
                }}
              >
                {t('portfolio.viewAll')} →
              </Link>
            </div>
          </div>
        </section>

        {/* ================================================================
            VERIFIED CLIENT IMPACT & ETHIOPIAN CASE STUDIES
        ================================================================ */}
        <section id="case-studies" className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container-wide">
            <ScrollReveal style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <span className="section-badge">{t('testimonials.badge')}</span>
              <h2 className="section-title">{t('testimonials.title')}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {t('testimonials.subtitle')}
              </p>
            </ScrollReveal>

            <CaseStudiesSection />
          </div>
        </section>

        {/* ================================================================
            TEAM TEASER (8 Founders in Full Width Layout)
        ================================================================ */}
        <section id="team-teaser" className="section">
          <div className="container-wide">
            <ScrollReveal>
              <div
                className="team-spotlight-card"
                style={{
                  borderRadius: 'var(--radius-2xl)',
                  padding: 'clamp(2.5rem, 5vw, 4.5rem)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
                  gap: 'clamp(2.5rem, 4vw, 4rem)',
                  alignItems: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Cyber mesh background */}
                <div className="tech-grid-pattern" />

                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div className="live-indicator shimmer-badge" style={{ marginBottom: '1.25rem' }}>
                    <span className="live-dot" />
                    <span>{isAm ? '8 መሀንዲሶች · አዲስ አበባ' : '8 Engineers · Addis Ababa'}</span>
                  </div>
                  <h2
                    style={{
                      fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                      fontWeight: '800',
                      color: 'var(--text-primary)',
                      margin: '0.75rem 0 1.25rem',
                      lineHeight: '1.2',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {t('team.title')}
                  </h2>
                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      lineHeight: '1.8',
                      marginBottom: '2.5rem',
                      fontSize: '1.05rem',
                      maxWidth: '600px',
                    }}
                  >
                    {t('team.subtitle')}
                  </p>
                  <Link
                    href="/about"
                    className="btn btn-primary"
                    id="meet-team-cta"
                    style={{ borderRadius: 'var(--radius-lg)', padding: '0.85rem 2rem', fontSize: '0.98rem' }}
                  >
                    {isAm ? 'ቡድናችንን ይወቁ →' : 'Meet the team →'}
                  </Link>
                </div>

                {/* Avatar Badge Grid */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(4, 1fr)',
                      gap: '1rem',
                      maxWidth: '440px',
                      margin: '0 auto',
                    }}
                  >
                    {[
                      { role: 'SE', name: isAm ? 'የሶፍትዌር መሀንዲስ' : 'Software Engineer', color: '#1a4080' },
                      { role: 'CS', name: isAm ? 'ኮምፒውተር ሳይንስ' : 'Computer Science', color: '#065f46' },
                      { role: 'SE', name: isAm ? 'የሶፍትዌር መሀንዲስ' : 'Software Engineer', color: '#7c2d12' },
                      { role: 'CS', name: isAm ? 'ኮምፒውተር ሳይንስ' : 'Computer Science', color: '#4c1d95' },
                      { role: 'SE', name: isAm ? 'የሶፍትዌር መሀንዲስ' : 'Software Engineer', color: '#0f766e' },
                      { role: 'CS', name: isAm ? 'ኮምፒውተር ሳይንስ' : 'Computer Science', color: '#92400e' },
                      { role: 'SE', name: isAm ? 'የሶፍትዌር መሀንዲስ' : 'Software Engineer', color: '#1e3a5f' },
                      { role: 'CS', name: isAm ? 'ኮምፒውተር ሳይንስ' : 'Computer Science', color: '#14532d' },
                    ].map((member, i) => (
                      <div
                        key={i}
                        style={{
                          aspectRatio: '1',
                          borderRadius: 'var(--radius-lg)',
                          background: member.color,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1.5px solid rgba(255, 255, 255, 0.25)',
                          boxShadow: '0 6px 16px rgba(0, 0, 0, 0.35)',
                          transition: 'all 0.25s ease',
                          cursor: 'default',
                        }}
                        title={member.name}
                      >
                        <span style={{ fontSize: '1.6rem' }}>👨‍💻</span>
                        <span
                          style={{
                            fontSize: '0.68rem',
                            fontWeight: 800,
                            color: '#ffffff',
                            letterSpacing: '0.06em',
                            marginTop: '4px',
                          }}
                        >
                          {member.role}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <span style={{ fontSize: '0.84rem', color: '#cbd5e1', fontWeight: 600 }}>
                      {isAm
                        ? '🎓 4 የሶፍትዌር መሀንዲሶች + 4 የኮምፒውተር ሳይንቲስቶች በአዲስ አበባ'
                        : '🎓 4 Software Engineers + 4 Computer Scientists Based in Addis Ababa'}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ================================================================
            FREQUENTLY ASKED QUESTIONS (Interactive Accordion)
        ================================================================ */}
        <section id="faq" className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container-wide">
            <ScrollReveal style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <span className="section-badge">{t('faq.badge')}</span>
              <h2 className="section-title">{t('faq.title')}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {t('faq.subtitle')}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <FaqSection />
            </ScrollReveal>
          </div>
        </section>

        {/* ================================================================
            CONTACT CTA BANNER (Full Width Container-Wide)
        ================================================================ */}
        <section id="cta-banner" className="section" style={{ padding: 'clamp(3rem, 5vw, 5rem) 0' }}>
          <div className="container-wide">
            <ScrollReveal>
              <div
                style={{
                  background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 50%, #0284c7 100%)',
                  borderRadius: 'var(--radius-2xl)',
                  padding: 'clamp(2.5rem, 5vw, 4.5rem)',
                  textAlign: 'center',
                  boxShadow: '0 20px 50px -10px rgba(37, 99, 235, 0.4)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <h2
                  style={{
                    fontSize: 'clamp(2rem, 4.5vw, 3rem)',
                    fontWeight: '900',
                    color: '#ffffff',
                    marginBottom: '1rem',
                    letterSpacing: '-0.025em',
                  }}
                >
                  {t('cta.title')}
                </h2>
                <p
                  style={{
                    fontSize: '1.15rem',
                    color: 'rgba(255, 255, 255, 0.92)',
                    maxWidth: '640px',
                    margin: '0 auto 2.25rem',
                    lineHeight: '1.7',
                  }}
                >
                  {t('cta.subtitle')}
                </p>
                <Link
                  href="/contact"
                  className="btn"
                  id="cta-banner-btn"
                  style={{
                    fontSize: '1.05rem',
                    padding: '0.95rem 2.5rem',
                    borderRadius: 'var(--radius-xl)',
                    background: '#ffffff',
                    color: '#1d4ed8',
                    fontWeight: '800',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
                  }}
                >
                  {t('cta.button')} →
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
