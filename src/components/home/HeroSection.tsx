/**
 * HeroSection — Client Component.
 * Full-width, high-tech responsive hero featuring:
 *  - Fully adaptive Light & Dark modes (light colors in light mode, deep cyber in dark mode)
 *  - Electric Blue & Cyan brand accent (zero yellow)
 *  - Natural, balanced widescreen layout with proportional columns
 *  - Interactive developer workstation with multi-tab switcher and real-time latency benchmark
 *  - Clean in-flow badges and panoramic metrics deck with zero overlap
 */
'use client';

import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import LiveParticleCanvas from './LiveParticleCanvas';

interface HeroSectionProps {
  tagline: string;
  subtitle: string;
  cta1: string;
  cta2: string;
}

export default function HeroSection({ tagline, subtitle, cta1, cta2 }: HeroSectionProps) {
  const locale = useLocale();
  const isAm = locale === 'am';
  const [activeTab, setActiveTab] = useState<'config' | 'deploy' | 'ethiopia'>('config');
  const [addisTime, setAddisTime] = useState<string>('09:42:15 AM');
  const [latency, setLatency] = useState<number>(18);
  const [benchmarking, setBenchmarking] = useState<boolean>(false);
  const [benchmarkResult, setBenchmarkResult] = useState<string | null>(null);

  // Live ticking Addis Ababa time (Africa/Addis_Ababa, UTC+3)
  useEffect(() => {
    const updateClock = () => {
      try {
        const timeStr = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Africa/Addis_Ababa',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setAddisTime(timeStr);
      } catch {
        setAddisTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Live latency jitter simulation for Ethio Telecom / Safaricom ET edge cache
  useEffect(() => {
    const jitter = setInterval(() => {
      const pings = [16, 17, 18, 19, 21, 15, 20];
      const nextPing = pings[Math.floor(Math.random() * pings.length)];
      setLatency(nextPing);
    }, 2800);
    return () => clearInterval(jitter);
  }, []);

  // Interactive benchmark runner
  const runBenchmark = () => {
    if (benchmarking) return;
    setBenchmarking(true);
    setBenchmarkResult(isAm ? 'የአዲስ አበባ ቦሌ POP ግንኙነት በመፈተሽ ላይ...' : 'Testing Addis Ababa Bole POP connection...');
    setTimeout(() => {
      setBenchmarkResult(isAm ? 'የNext.js 16 Edge ሀብቶች በኢትዮ ቴሌኮም ካሽ እየተደረጉ ነው...' : 'Caching Next.js 16 Edge assets via Ethio Telecom...');
    }, 700);
    setTimeout(() => {
      setBenchmarkResult(
        isAm
          ? `✔ ላተንሲ: ${latency}ms | TTFB: 24ms | ውጤት: 100/100 (እጅግ በጣም ጥሩ)`
          : `✔ Latency: ${latency}ms | TTFB: 24ms | Score: 100/100 (Optimal)`
      );
      setBenchmarking(false);
    }, 1500);
  };

  // Words to highlight in glowing electric blue/cyan gradient
  const highlightWords = new Set(['Digital', 'ዲጂታል', 'Future', 'Online', 'ኦንላይን', 'ኮራ']);

  return (
    <section
      id="hero"
      className="hero-gradient"
      style={{
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        padding: '0 0 clamp(3.5rem, 5vw, 5rem)',
        overflow: 'hidden',
        width: '100%',
        maxWidth: '100%',
        boxSizing: 'border-box',
      }}
      aria-label="Hero section"
    >
      {/* Live Interactive Particle Constellation Canvas */}
      <LiveParticleCanvas />

      {/* Laser Cyber Scanner Line */}
      <div className="cyber-scanner" />

      {/* Edge-to-edge Live System Telemetry Strip */}
      <div className="telemetry-strip">
        <div className="marquee-wrapper">
          <div className="marquee-track" style={{ animationDuration: '32s' }}>
            <span className="telemetry-item">
              <span className="live-dot" /> <strong style={{ color: '#10b981' }}>SYS_OK</strong>
            </span>
            <span className="telemetry-item">
              {isAm ? 'የአዲስ አበባ ሰዓት (UTC+3): ' : 'ADDIS CLOCK (UTC+3): '}
              <strong style={{ color: 'var(--brand-primary, #2563eb)', fontFamily: 'monospace' }}>{addisTime}</strong>
            </span>
            <span className="telemetry-item">
              {isAm ? 'ኤጅ ኖድ: ' : 'EDGE NODE: '}
              <span style={{ color: '#06b6d4' }}>{isAm ? 'ቦሌ፣ አዲስ አበባ (9.0222°N, 38.7468°E)' : 'BOLE, ADDIS ABABA (9.0222°N, 38.7468°E)'}</span>
            </span>
            <span className="telemetry-item">
              {isAm ? 'ላተንሲ: ' : 'LATENCY: '}
              <strong style={{ color: '#10b981' }}>{latency}ms</strong> {isAm ? '(የኢትዮ ቴሌኮም 5G/4G ካሽ)' : '(ETHIO TELECOM 5G/4G CACHED)'}
            </span>
            <span className="telemetry-item">
              {isAm ? 'ኢንጂነሪንግ: ' : 'ENGINEERING: '}
              <span style={{ color: 'var(--brand-primary, #2563eb)' }}>{isAm ? '8 የሶፍትዌር እና CS መሀንዲሶች ዝግጁ' : '8 SOFTWARE & CS ENGINEERS ACTIVE'}</span>
            </span>
            <span className="telemetry-item">
              TECH STACK: <span style={{ color: '#06b6d4' }}>NEXT.JS 16 + REACT 19 + TYPESCRIPT</span>
            </span>
            <span className="telemetry-item">
              {isAm ? 'ክፍያዎች: ' : 'PAYMENTS: '}
              <span style={{ color: '#10b981' }}>{isAm ? 'ቴሌብር እና CBE ብር ዝግጁ' : 'TELEBIRR & CBE BIRR READY'}</span>
            </span>
            <span className="telemetry-item">
              {isAm ? 'ባለሁለት ቋንቋ: ' : 'BILINGUAL: '}
              <span style={{ color: 'var(--brand-primary, #2563eb)' }}>{isAm ? 'እንግሊዝኛ + አማርኛ ሙሉ ድጋፍ' : 'ENGLISH + አማርኛ FULL PARITY'}</span>
            </span>

            {/* Duplicated for seamless loop */}
            <span className="telemetry-item">
              <span className="live-dot" /> <strong style={{ color: '#10b981' }}>SYS_OK</strong>
            </span>
            <span className="telemetry-item">
              {isAm ? 'የአዲስ አበባ ሰዓት (UTC+3): ' : 'ADDIS CLOCK (UTC+3): '}
              <strong style={{ color: 'var(--brand-primary, #2563eb)', fontFamily: 'monospace' }}>{addisTime}</strong>
            </span>
            <span className="telemetry-item">
              {isAm ? 'ኤጅ ኖድ: ' : 'EDGE NODE: '}
              <span style={{ color: '#06b6d4' }}>{isAm ? 'ቦሌ፣ አዲስ አበባ' : 'BOLE, ADDIS ABABA'}</span>
            </span>
            <span className="telemetry-item">
              {isAm ? 'ላተንሲ: ' : 'LATENCY: '}
              <strong style={{ color: '#10b981' }}>{latency}ms</strong> {isAm ? '(የኢትዮ ቴሌኮም 5G/4G ካሽ)' : '(ETHIO TELECOM 5G/4G CACHED)'}
            </span>
            <span className="telemetry-item">
              {isAm ? 'ኢንጂነሪንግ: ' : 'ENGINEERING: '}
              <span style={{ color: 'var(--brand-primary, #2563eb)' }}>{isAm ? '8 የሶፍትዌር እና CS መሀንዲሶች ዝግጁ' : '8 SOFTWARE & CS ENGINEERS ACTIVE'}</span>
            </span>
            <span className="telemetry-item">
              {isAm ? 'ክፍያዎች: ' : 'PAYMENTS: '}
              <span style={{ color: '#10b981' }}>{isAm ? 'ቴሌብር እና CBE ብር ዝግጁ' : 'TELEBIRR & CBE BIRR READY'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Cyber Grid Pattern Background */}
      <div className="tech-grid-pattern" />

      {/* Soft Luminous Ambient Glow Orbs */}
      <div
        className="hero-blob"
        style={{
          width: 'clamp(280px, 35vw, 550px)',
          height: 'clamp(280px, 35vw, 550px)',
          maxWidth: '100%',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.15) 0%, transparent 68%)',
          top: '0',
          right: '5%',
          pointerEvents: 'none',
        }}
      />
      <div
        className="hero-blob"
        style={{
          width: 'clamp(260px, 30vw, 480px)',
          height: 'clamp(260px, 30vw, 480px)',
          maxWidth: '100%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)',
          bottom: '5%',
          left: '5%',
          animationDelay: '4s',
          pointerEvents: 'none',
        }}
      />

      {/* Main Hero Container: Natural Proportion Layout */}
      <div
        className="container-wide"
        style={{
          position: 'relative',
          zIndex: 2,
          paddingTop: 'clamp(2.5rem, 5vw, 4rem)',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        {/* Upper Two-Column Split: Natural Proportions */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            alignItems: 'center',
            width: '100%',
            boxSizing: 'border-box',
          }}
        >
          {/* Left Column: Natural reading column */}
          <div style={{ maxWidth: '640px', width: '100%', boxSizing: 'border-box' }}>
            {/* Clean, Natural Status Badge */}
            <div className="animate-fade-up" style={{ marginBottom: '1.25rem' }}>
              <div className="section-badge" style={{ margin: 0, padding: '0.4rem 1rem', display: 'inline-flex' }}>
                <span className="live-dot" />
                <span>{isAm ? 'የቴክኖሎጂ ስታርትአፕ · አዲስ አበባ፣ ኢትዮጵያ' : 'Tech Startup · Addis Ababa, Ethiopia'}</span>
              </div>
            </div>

            {/* Main Headline — Natural Font Size & Contrast */}
            <h1
              className="animate-fade-up delay-100"
              style={{
                fontSize: 'clamp(2.1rem, 3.6vw, 3.35rem)',
                fontWeight: '900',
                color: 'var(--text-primary)',
                lineHeight: '1.2',
                marginBottom: '1.25rem',
                letterSpacing: '-0.025em',
                wordBreak: 'break-word',
                maxWidth: '620px',
              }}
            >
              {tagline.split(' ').map((word, i) => {
                const isHighlight = highlightWords.has(word.replace(/[^a-zA-Z\u1200-\u137F]/g, ''));
                return (
                  <span key={i} className={isHighlight ? 'gradient-text' : ''}>
                    {word}{' '}
                  </span>
                );
              })}
            </h1>

            {/* Subtitle with Natural Reading Length */}
            <p
              className="animate-fade-up delay-200"
              style={{
                fontSize: 'clamp(1rem, 1.25vw, 1.15rem)',
                color: 'var(--text-secondary)',
                lineHeight: '1.75',
                marginBottom: '2rem',
                maxWidth: '540px',
              }}
            >
              {subtitle}
            </p>

            {/* Action Buttons */}
            <div
              className="animate-fade-up delay-300"
              style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}
            >
              <Link
                href="/services"
                className="btn btn-primary"
                id="hero-cta-services"
                style={{
                  fontSize: '1rem',
                  padding: '0.85rem 2.2rem',
                }}
              >
                {cta1} →
              </Link>
              <Link
                href="/contact"
                className="btn btn-outline"
                id="hero-cta-contact"
                style={{
                  fontSize: '1rem',
                  padding: '0.85rem 2.2rem',
                }}
              >
                {cta2}
              </Link>
            </div>
          </div>

          {/* Right Column: Clean, High-Tech Developer Workstation */}
          <div className="animate-fade-up delay-200" style={{ maxWidth: '620px', width: '100%', boxSizing: 'border-box', justifySelf: 'center' }}>
            <div
              className="tech-terminal"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                background: '#0a1526',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: '0 16px 36px -8px rgba(0,0,0,0.4)',
                overflow: 'hidden',
              }}
            >
              {/* Terminal Window Header Bar with Interactive Tabs */}
              <div
                className="terminal-header"
                style={{
                  padding: '0.75rem 1rem',
                  background: '#060d18',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.65rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div className="terminal-dots">
                    <span className="terminal-dot red" />
                    <span className="terminal-dot yellow" style={{ background: '#06b6d4' }} />
                    <span className="terminal-dot green" />
                  </div>
                  {/* File Tabs */}
                  <div style={{ display: 'flex', gap: '3px', background: 'rgba(255,255,255,0.06)', padding: '2px', borderRadius: '6px' }}>
                    {(['config', 'deploy', 'ethiopia'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                          background: activeTab === tab ? '#1e3a8a' : 'transparent',
                          color: activeTab === tab ? '#ffffff' : '#94a3b8',
                          border: 'none',
                          padding: '0.25rem 0.65rem',
                          borderRadius: '4px',
                          fontSize: '0.72rem',
                          fontFamily: 'monospace',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          fontWeight: activeTab === tab ? 700 : 500,
                        }}
                      >
                        {tab === 'config' && 'kora.config.ts'}
                        {tab === 'deploy' && 'deploy.sh'}
                        {tab === 'ethiopia' && 'cluster.et.ts'}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <button
                    onClick={runBenchmark}
                    disabled={benchmarking}
                    style={{
                      fontSize: '0.7rem',
                      background: benchmarking ? 'rgba(37, 99, 235, 0.25)' : 'rgba(16, 185, 129, 0.2)',
                      color: benchmarking ? '#60a5fa' : '#10b981',
                      border: '1px solid currentColor',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '4px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    {benchmarking
                      ? (isAm ? '⚡ በመፈተሽ ላይ...' : '⚡ BENCHMARKING...')
                      : (isAm ? '⚡ ፍጥነት ፈትሽ' : '⚡ TEST LATENCY')}
                  </button>
                  <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontFamily: 'monospace' }}>UTC+3</span>
                </div>
              </div>

              {/* Dynamic Code Content */}
              <div className="terminal-body" style={{ padding: '1.25rem', minHeight: '230px', fontSize: '0.85rem', fontFamily: 'monospace', lineHeight: 1.6 }}>
                {benchmarkResult && (
                  <div
                    style={{
                      marginBottom: '0.75rem',
                      padding: '0.55rem 0.75rem',
                      background: 'rgba(37, 99, 235, 0.15)',
                      border: '1px solid rgba(56, 189, 248, 0.4)',
                      borderRadius: 'var(--radius-md)',
                      color: '#93c5fd',
                      fontSize: '0.8rem',
                    }}
                  >
                    {benchmarkResult}
                  </div>
                )}

                {activeTab === 'config' && (
                  <>
                    <p style={{ margin: 0, color: '#64748b' }}>// Kora Digital Architecture Engine v2.0</p>
                    <p style={{ margin: '0.35rem 0 0', color: '#38bdf8' }}>
                      <span style={{ color: '#818cf8' }}>export const</span> system = {`{`}
                    </p>
                    <p style={{ margin: '0.15rem 0 0 1.25rem', color: '#cbd5e1' }}>
                      founders: <span style={{ color: '#38bdf8' }}>&apos;8 CS &amp; SE Engineers&apos;</span>,
                    </p>
                    <p style={{ margin: '0.15rem 0 0 1.25rem', color: '#cbd5e1' }}>
                      headquarters: <span style={{ color: '#38bdf8' }}>&apos;Addis Ababa, Ethiopia&apos;</span>,
                    </p>
                    <p style={{ margin: '0.15rem 0 0 1.25rem', color: '#cbd5e1' }}>
                      languages: [<span style={{ color: '#10b981' }}>&apos;en&apos;</span>, <span style={{ color: '#10b981' }}>&apos;am&apos; (አማርኛ)</span>],
                    </p>
                    <p style={{ margin: '0.15rem 0 0 1.25rem', color: '#cbd5e1' }}>
                      payments: [<span style={{ color: '#60a5fa' }}>&apos;Telebirr&apos;</span>, <span style={{ color: '#60a5fa' }}>&apos;CBE Birr&apos;</span>, <span style={{ color: '#60a5fa' }}>&apos;Stripe&apos;</span>],
                    </p>
                    <p style={{ margin: '0.15rem 0 0', color: '#38bdf8' }}>{`};`}</p>
                    <div
                      style={{
                        margin: '0.75rem 0',
                        padding: '0.55rem 0.75rem',
                        background: 'rgba(5, 13, 26, 0.75)',
                        borderRadius: 'var(--radius-md)',
                        borderLeft: '3px solid #10b981',
                      }}
                    >
                      <div style={{ color: '#10b981', fontWeight: 600 }}>{isAm ? '✔ Next.js 16 + React 19 + TypeScript ዝግጁ' : '✔ Next.js 16 + React 19 + TypeScript ready'}</div>
                      <div style={{ color: '#10b981', fontWeight: 600 }}>{isAm ? '✔ Google Business Profile እና Maps SEO ተዋህዷል' : '✔ Google Business Profile & Maps SEO integrated'}</div>
                      <div style={{ color: '#10b981', fontWeight: 600 }}>{isAm ? '✔ ለኢትዮጵያ ሞባይል ኢንተርኔት Edge CDN ካሽ የተደረገ' : '✔ Edge CDN cached for Ethiopian mobile internet'}</div>
                    </div>
                  </>
                )}

                {activeTab === 'deploy' && (
                  <>
                    <p style={{ margin: 0, color: '#64748b' }}># Execution log: deploy-production.sh</p>
                    <p style={{ margin: '0.25rem 0 0', color: '#38bdf8' }}>&gt; npx kora-cli build --optimize-low-data</p>
                    <p style={{ margin: '0.15rem 0 0', color: '#10b981' }}>[11:05:12] Compiling 15 routes with Turbopack... DONE (638ms)</p>
                    <p style={{ margin: '0.15rem 0 0', color: '#10b981' }}>[11:05:14] Generating bilingual static pre-renders (en, am)... 15/15</p>
                    <p style={{ margin: '0.15rem 0 0', color: '#60a5fa' }}>[11:05:15] Compressing assets for 2G/3G/4G bandwidth (Brotli level 11)</p>
                    <p style={{ margin: '0.15rem 0 0', color: '#10b981' }}>[11:05:16] CDN Edge deployed: Addis Ababa POP (Latency: {latency}ms)</p>
                    <p style={{ margin: '0.35rem 0 0', color: '#38bdf8' }}>
                      &gt; echo <span style={{ color: '#10b981' }}>&quot;🚀 Production status: ONLINE &amp; HEALTHY&quot;</span>
                    </p>
                  </>
                )}

                {activeTab === 'ethiopia' && (
                  <>
                    <p style={{ margin: 0, color: '#64748b' }}>// Ethiopia Regional Optimization Engine</p>
                    <p style={{ margin: '0.25rem 0 0', color: '#38bdf8' }}>
                      <span style={{ color: '#818cf8' }}>const</span> regionalConfig = {`{`}
                    </p>
                    <p style={{ margin: '0.15rem 0 0 1.25rem', color: '#cbd5e1' }}>
                      telecom: <span style={{ color: '#10b981' }}>&apos;Ethio Telecom &amp; Safaricom ET Ready&apos;</span>,
                    </p>
                    <p style={{ margin: '0.15rem 0 0 1.25rem', color: '#cbd5e1' }}>
                      dataSaverMode: <span style={{ color: '#38bdf8' }}>true</span>,
                    </p>
                    <p style={{ margin: '0.15rem 0 0 1.25rem', color: '#cbd5e1' }}>
                      localPaymentWebhooks: <span style={{ color: '#10b981' }}>&apos;Active (Telebirr + CBE)&apos;</span>,
                    </p>
                    <p style={{ margin: '0.15rem 0 0 1.25rem', color: '#cbd5e1' }}>
                      ethiopicFontRendering: <span style={{ color: '#10b981' }}>&apos;Noto Sans Ethiopic Subsets Preloaded&apos;</span>,
                    </p>
                    <p style={{ margin: '0.25rem 0 0', color: '#38bdf8' }}>{`};`}</p>
                  </>
                )}

                <p style={{ margin: '0.5rem 0 0', color: '#94a3b8' }}>
                  &gt; <span style={{ color: '#38bdf8' }}>kora</span>.start({`{ client: `}<span style={{ color: '#10b981' }}>&quot;Your Business&quot;</span>{`, live: `}<span style={{ color: '#10b981' }}>true</span>{` }`})
                  <span className="terminal-cursor" style={{ background: '#38bdf8' }} />
                </p>
              </div>

              {/* Terminal Footer with Live Performance Metrics */}
              <div
                style={{
                  padding: '0.75rem 1.15rem',
                  background: '#060d18',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.65rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: '#cbd5e1' }}>
                  <span style={{ color: '#10b981', fontWeight: 800 }}>● 99/100</span> {isAm ? 'የገጽ ፍጥነት (PageSpeed)' : 'PageSpeed'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: '#cbd5e1' }}>
                  <span style={{ color: '#38bdf8', fontWeight: 800 }}>● 0.4s</span> {isAm ? 'የመጀመሪያ እይታ (FCP)' : 'First Contentful Paint'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: '#cbd5e1' }}>
                  <span style={{ color: '#60a5fa', fontWeight: 800 }}>● 100%</span> {isAm ? 'የSEO ጤናማነት' : 'SEO Health'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: '#cbd5e1' }}>
                  <span style={{ color: '#a855f7', fontWeight: 800 }}>● 0ms</span> {isAm ? 'መረጋጋት (CLS)' : 'CLS (Stability)'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            PANORAMIC METRICS DECK — Natural Responsive Sizing & Adaptive Mode
        ================================================================ */}
        <div
          className="animate-fade-up delay-400"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
            gap: '1.25rem',
            width: '100%',
            marginTop: 'clamp(2.5rem, 5vw, 3.75rem)',
          }}
        >
          {(isAm
            ? [
                {
                  number: '8',
                  label: 'ባለሙያ መስራቾች',
                  desc: '4 የሶፍትዌር መሀንዲሶች + 4 የኮምፒውተር ሳይንቲስቶች በአዲስ አበባ',
                  tag: '100% የራሳችን ቡድን',
                  icon: '👨‍💻',
                },
                {
                  number: '100%',
                  label: 'ለኢትዮጵያ የተገነባ',
                  desc: 'ለሀገር ውስጥ ሞባይል ፍጥነት፣ ለቴሌብር እና CBE ብር ክፍያዎች የተመቻቸ',
                  tag: 'ዝቅተኛ ዳታ ፍጆታ',
                  icon: '⚡',
                },
                {
                  number: '4+',
                  label: 'ዋና ዲጂታል መስኮች',
                  desc: 'ዘመናዊ ድረ-ገጾች፣ ድር እና ሞባይል አፖች፣ የGoogle ቢዝነስ አስተዳደር፣ ሀካባዊ SEO',
                  tag: 'ሙሉ ስቱዲዮ',
                  icon: '🚀',
                },
                {
                  number: '24/7',
                  label: 'ቀጣይነት ያለው ክትትል',
                  desc: 'የማያቋርጥ የሰርቨር ክትትል፣ ፈጣን ዝማኔዎች እና የደንበኞች ቀጥታ እገዛ',
                  tag: 'ቀጥታ ክትትል',
                  icon: '🛡️',
                },
              ]
            : [
                {
                  number: '8',
                  label: 'Expert Co-Founders',
                  desc: '4 Software Engineers + 4 Computer Scientists based in Addis Ababa',
                  tag: '100% IN-HOUSE',
                  icon: '👨‍💻',
                },
                {
                  number: '100%',
                  label: 'Ethiopian-Engineered',
                  desc: 'Optimized for local mobile speeds, Telebirr & CBE payments',
                  tag: 'LOW-DATA CACHE',
                  icon: '⚡',
                },
                {
                  number: '4+',
                  label: 'Core Digital Disciplines',
                  desc: 'Modern Websites, Web & Mobile Apps, GMB Management, Local SEO',
                  tag: 'FULL STACK',
                  icon: '🚀',
                },
                {
                  number: '24/7',
                  label: 'Active Infrastructure',
                  desc: 'Continuous uptime monitoring, instant updates & client assistance',
                  tag: 'LIVE MONITOR',
                  icon: '🛡️',
                },
              ]
          ).map((item, idx) => (
            <div
              key={idx}
              className="tech-card"
              style={{
                padding: '1.4rem 1.6rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: 'var(--radius-xl)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                <span style={{ fontSize: '1.4rem' }}>{item.icon}</span>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    color: 'var(--brand-primary, #2563eb)',
                    background: 'rgba(37, 99, 235, 0.08)',
                    padding: '0.2rem 0.55rem',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid rgba(37, 99, 235, 0.2)',
                  }}
                >
                  {item.tag}
                </span>
              </div>
              <div>
                <div style={{ fontSize: '2.2rem', fontWeight: '900', color: 'var(--brand-primary, #2563eb)', lineHeight: 1, marginBottom: '0.35rem' }}>
                  {item.number}
                </div>
                <div style={{ fontSize: '0.98rem', color: 'var(--text-primary)', fontWeight: '800', marginBottom: '0.2rem' }}>
                  {item.label}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
