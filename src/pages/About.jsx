import React from 'react';
import { BentoGrid, BentoCard } from '../components/BentoGrid';
import { useLanguage } from '../context/LanguageContext';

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

const CollaborationIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="12" r="3" />
    <circle cx="16" cy="12" r="3" />
    <path d="M11 12h2M8 9a4 4 0 0 1 8 0M8 15a4 4 0 0 0 8 0" opacity="0.7" />
    <circle cx="12" cy="8" r="1" fill="currentColor" />
    <circle cx="12" cy="16" r="1" fill="currentColor" />
  </svg>
);

const KitchenHubIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20M2 12h20" strokeDasharray="2 2" opacity="0.4" />
    <circle cx="12" cy="12" r="8" strokeDasharray="4 2" />
    <circle cx="12" cy="12" r="3" fill="currentColor" />
    <path d="M12 2l3 3M12 2L9 5M12 22l3-3M12 22l-3-3" />
  </svg>
);

const GreenLeafIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 22C2 12 12 2 22 2c0 10-10 20-20 20Z" />
    <path d="M2 22l14-14M7 13c3-1 6-2 9-5M13 17c1-3 2-6 5-9" opacity="0.6" strokeDasharray="1 1" />
    <circle cx="16" cy="8" r="1.5" fill="currentColor" />
  </svg>
);

export default function About() {
  const { t } = useLanguage();

  const milestones = [
    { year: '2023', title: t('about.ms.m1.title'), desc: t('about.ms.m1.desc') },
    { year: '2024', title: t('about.ms.m2.title'), desc: t('about.ms.m2.desc') },
    { year: '2025', title: t('about.ms.m3.title'), desc: t('about.ms.m3.desc') },
    { year: '2026', title: t('about.ms.m4.title'), desc: t('about.ms.m4.desc') }
  ];

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '80px', padding: '60px 0 100px' }}>
      
      {/* Narrative Section */}
      <section style={{ maxWidth: '720px' }}>
        <span style={{ color: 'var(--neon-cyan)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          {t('about.overline')}
        </span>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, color: 'var(--text-primary)', marginTop: '8px', lineHeight: 1.1 }}>
          {t('about.title')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', marginTop: '16px', lineHeight: 1.7 }}>
          {t('about.desc')}
        </p>
      </section>

      {/* Bento Grid Benefits */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <div>
          <span style={{ color: 'var(--neon-magenta)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            {t('about.collab.overline')}
          </span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 600, color: 'var(--text-primary)', marginTop: '8px' }}>
            {t('about.collab.title')}
          </h2>
        </div>

        <BentoGrid className="stagger-bento">
          {/* Card 1: Restaurants */}
          <BentoCard
            spanCol={2}
            spanRow={1}
            accent="cyan"
            icon={<PartnerBuildingIcon />}
            title={t('about.collab.c1.title')}
            subtitle={t('about.collab.c1.sub')}
          />

          {/* Card 2: Volunteers */}
          <BentoCard
            spanCol={1}
            spanRow={1}
            accent="magenta"
            icon={<CollaborationIcon />}
            title={t('about.collab.c2.title')}
            subtitle={t('about.collab.c2.sub')}
          />

          {/* Card 3: Shelters */}
          <BentoCard
            spanCol={1}
            spanRow={1}
            accent="amber"
            icon={<KitchenHubIcon />}
            title={t('about.collab.c3.title')}
            subtitle={t('about.collab.c3.sub')}
          />

          {/* Card 4: Environmental */}
          <BentoCard
            spanCol={2}
            spanRow={1}
            accent="cyan"
            icon={<GreenLeafIcon />}
            title={t('about.collab.c4.title')}
            subtitle={t('about.collab.c4.sub')}
          />
        </BentoGrid>
      </section>

      {/* Progress Milestones */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <div>
          <span style={{ color: 'var(--neon-cyan)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            {t('about.ms.overline')}
          </span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 600, color: 'var(--text-primary)', marginTop: '8px' }}>
            {t('about.ms.title')}
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
          {milestones.map((ms, idx) => (
            <div 
              key={ms.year} 
              className="glass-panel" 
              style={{ 
                display: 'flex', 
                gap: '24px', 
                padding: '24px 32px', 
                borderRadius: 'var(--radius-md)', 
                border: '1px solid var(--border-color)',
                alignItems: 'flex-start',
                background: 'color-mix(in srgb, var(--bg-surface) 30%, transparent)'
              }}
            >
              <div 
                style={{ 
                  fontFamily: 'var(--font-heading)', 
                  fontSize: '24px', 
                  fontWeight: 700, 
                  color: idx % 2 === 0 ? 'var(--neon-cyan)' : 'var(--neon-magenta)',
                  textShadow: idx % 2 === 0 ? 'var(--glow-cyan)' : 'var(--glow-magenta)',
                  minWidth: '70px'
                }}
              >
                {ms.year}
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '17px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  {ms.title}
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                  {ms.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
