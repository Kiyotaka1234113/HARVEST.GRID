import React from 'react';
import { Link } from 'react-router-dom';
import LiveCounter from '../components/LiveCounter';
import ImpactCalculator from '../components/ImpactCalculator';
import { BentoGrid, BentoCard } from '../components/BentoGrid';
import { useLanguage } from '../context/LanguageContext';
import { ShaderAnimation } from '../components/ui/shader-lines';

const PartnerBuildingIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M9 3v18M15 3v18M3 9h18M3 15h18" opacity="0.3" strokeDasharray="1 1" />
    <path d="M10 21v-4h4v4" strokeWidth="2" />
    <circle cx="6" cy="6" r="1" fill="currentColor" />
    <circle cx="12" cy="6" r="1" fill="currentColor" />
    <circle cx="18" cy="6" r="1" fill="currentColor" />
    <circle cx="6" cy="12" r="1" fill="currentColor" />
    <circle cx="18" cy="12" r="1" fill="currentColor" />
  </svg>
);

const RouteVehicleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 18a2 2 0 0 1-2-2V8a6 6 0 0 1 12 0v8a6 6 0 0 0 6 6h2" strokeDasharray="2 2" opacity="0.6" />
    <circle cx="4" cy="18" r="2" fill="currentColor" />
    <circle cx="20" cy="22" r="2" fill="currentColor" />
    <path d="M14 10l-3-3 7-2-2 7-2-2Z" fill="currentColor" />
  </svg>
);

const CollaborationIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="12" r="3" />
    <circle cx="16" cy="12" r="3" />
    <path d="M11 12h2M8 9a4 4 0 0 1 8 0M8 15a4 4 0 0 0 8 0" opacity="0.7" />
    <circle cx="12" cy="8" r="1" fill="currentColor" />
    <circle cx="12" cy="16" r="1" fill="currentColor" />
  </svg>
);

const GreenLeafIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 22C2 12 12 2 22 2c0 10-10 20-20 20Z" />
    <path d="M2 22l14-14M7 13c3-1 6-2 9-5M13 17c1-3 2-6 5-9" opacity="0.6" strokeDasharray="1 1" />
    <circle cx="16" cy="8" r="1.5" fill="currentColor" />
  </svg>
);

export default function Home() {
  const { t } = useLanguage();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '80px', paddingBottom: '80px' }}>
      

      {/* ── Hero Section ── */}
      <section
        className="section"
        style={{
          minHeight: '90vh',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          padding: '40px 0',
        }}
      >
        {/* WebGL Shader background — animated neon light lines */}
        <ShaderAnimation />

        {/* Dark gradient overlay — keeps text readable over the shader */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(135deg, rgba(5,7,6,0.88) 0%, rgba(5,7,6,0.70) 50%, rgba(5,7,6,0.55) 100%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        {/* Soft emerald orb — reinforces --neon-cyan brand accent on top of shader */}
        <div
          style={{
            position: 'absolute',
            top: '-10%',
            right: '-10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Hero content */}
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div
            className="reveal-on-scroll revealed"
            style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            <span
              style={{
                color: 'var(--neon-cyan)',
                textTransform: 'uppercase',
                fontWeight: 600,
                fontSize: '12px',
                letterSpacing: '0.25em',
                textShadow: 'var(--glow-cyan)',
              }}
            >
              {t('home.hero.overline')}
            </span>
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(42px, 8vw, 72px)',
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
              }}
            >
              {t('home.hero.title')} <br />
              <span style={{ color: 'var(--neon-magenta)', textShadow: 'var(--glow-magenta)' }}>
                {t('home.hero.titleAccent')}
              </span>
              .
            </h1>
            <p
              style={{
                fontSize: 'clamp(16px, 3vw, 19px)',
                color: 'var(--text-secondary)',
                maxWidth: '640px',
                lineHeight: 1.7,
              }}
            >
              {t('home.hero.desc')}
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '16px' }}>
              <Link to="/map" className="btn btn-primary">
                {t('home.hero.ctaMap')}
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                {t('home.hero.ctaPartner')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Statistics Counter Row */}
      <section className="container">
        <div style={{ marginBottom: '32px', textAlign: 'center' }}>
          <span style={{ color: 'var(--neon-cyan)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            {t('home.stats.overline')}
          </span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px', fontWeight: 600, color: 'var(--text-primary)', marginTop: '8px' }}>
            {t('home.stats.title')}
          </h2>
        </div>
        <LiveCounter />
      </section>

      {/* Interactive Savings/Contribution Calculator */}
      <section className="container" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px' }}>
        <style dangerouslySetInnerHTML={{__html: `
          @media (min-width: 1024px) {
            .home-calc-split {
              display: grid !important;
              grid-template-columns: 0.8fr 1.2fr !important;
              gap: 48px !important;
              align-items: center !important;
            }
          }
        `}} />
        <div className="home-calc-split" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div>
            <span style={{ color: 'var(--neon-magenta)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              {t('home.calc.overline')}
            </span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 600, color: 'var(--text-primary)', marginTop: '8px', lineHeight: 1.15 }}>
              {t('home.calc.title')}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginTop: '16px', lineHeight: 1.6 }}>
              {t('home.calc.desc')}
            </p>
          </div>
          
          <ImpactCalculator />
        </div>
      </section>

      {/* Grid Values (Bento Grid) */}
      <section className="container">
        <div style={{ marginBottom: '40px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span style={{ color: 'var(--neon-amber)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            {t('home.bento.overline')}
          </span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 600, color: 'var(--text-primary)' }}>
            {t('home.bento.title')}
          </h2>
        </div>

        <BentoGrid className="stagger-bento">
          <BentoCard
            spanCol={2}
            spanRow={1}
            accent="cyan"
            icon={<PartnerBuildingIcon />}
            title={t('home.bento.c1.title')}
            subtitle={t('home.bento.c1.sub')}
          />
          
          <BentoCard
            spanCol={1}
            spanRow={1}
            accent="magenta"
            icon={<RouteVehicleIcon />}
            title={t('home.bento.c2.title')}
            subtitle={t('home.bento.c2.sub')}
          />

          <BentoCard
            spanCol={1}
            spanRow={1}
            accent="amber"
            icon={<CollaborationIcon />}
            title={t('home.bento.c3.title')}
            subtitle={t('home.bento.c3.sub')}
          />

          <BentoCard
            spanCol={2}
            spanRow={1}
            accent="cyan"
            icon={<GreenLeafIcon />}
            title={t('home.bento.c4.title')}
            subtitle={t('home.bento.c4.sub')}
          />
        </BentoGrid>
      </section>

    </div>
  );
}
