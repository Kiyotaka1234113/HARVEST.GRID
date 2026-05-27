import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

const CalcBowlIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', marginRight: '10px', verticalAlign: 'middle', filter: 'drop-shadow(0 0 3px rgba(16,185,129,0.3))' }}>
    <path d="M3 12h18M3 12a9 9 0 0 0 18 0" />
    <path d="M8 7V3M12 7V2M16 7V3" opacity="0.6" strokeDasharray="1 1" />
  </svg>
);

const CalcTruckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', marginRight: '10px', verticalAlign: 'middle', filter: 'drop-shadow(0 0 3px rgba(16,185,129,0.3))' }}>
    <rect x="1" y="3" width="14" height="11" rx="2" />
    <polygon points="15 8 19 8 22 11 22 14 15 14" />
    <circle cx="5.5" cy="17.5" r="2.5" />
    <circle cx="16.5" cy="17.5" r="2.5" />
  </svg>
);

const CalcPeopleIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', marginRight: '12px', verticalAlign: 'middle', filter: 'drop-shadow(0 0 4px rgba(16, 185, 129, 0.4))' }}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" opacity="0.7" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" opacity="0.7" />
  </svg>
);

const CalcLeafIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--neon-magenta)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', marginRight: '12px', verticalAlign: 'middle', filter: 'drop-shadow(0 0 4px rgba(249, 115, 22, 0.4))' }}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 8a7 7 0 0 1-9 10Z" />
    <path d="M9.8 6.1C10.5 9 12 11.5 16 13.5" opacity="0.8" />
  </svg>
);

export default function ImpactCalculator() {
  const { t } = useLanguage();
  const [donateType, setDonateType] = useState('funds'); // 'funds' or 'food'
  const [inputValue, setInputValue] = useState(25);      // $ amount or kg amount
  const [isRevealed, setIsRevealed] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        setIsRevealed(true);
        return;
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.05 });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Calculations
  const mealsCount = donateType === 'funds' ? inputValue * 3 : inputValue * 2;
  const foodSaved = donateType === 'funds' ? inputValue * 1.5 : inputValue;
  const secondaryMetric = donateType === 'funds' 
    ? Math.floor(inputValue / 5) 
    : (inputValue * 2.5).toFixed(1); // CO2 kg offset

  return (
    <div 
      ref={containerRef}
      className={`glass-panel reveal-on-scroll ${isRevealed ? 'revealed' : ''}`}
      style={{
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        padding: '32px',
        boxShadow: 'var(--glow-surface)',
        width: '100%',
        background: 'color-mix(in srgb, var(--bg-surface) 30%, transparent)'
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }}>
        
        {/* Toggle + Sliders Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Toggle Type */}
          <div>
            <span style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
              {t('calc.tabs.title')}
            </span>
            <div style={{ display: 'flex', gap: '10px', background: 'var(--bg-deep)', padding: '6px', borderRadius: 'var(--radius-sm)' }}>
              <button
                onClick={() => { setDonateType('funds'); setInputValue(25); }}
                className="btn"
                style={{
                  flex: 1,
                  background: donateType === 'funds' ? 'var(--bg-surface)' : 'transparent',
                  color: donateType === 'funds' ? 'var(--neon-cyan)' : 'var(--text-secondary)',
                  border: donateType === 'funds' ? '1px solid var(--border-color)' : '1px solid transparent',
                  borderRadius: 'calc(var(--radius-sm) - 4px)',
                  boxShadow: donateType === 'funds' ? 'var(--glow-surface)' : 'none',
                  padding: '10px 0'
                }}
              >
                {t('calc.tab.funds')}
              </button>
              <button
                onClick={() => { setDonateType('food'); setInputValue(50); }}
                className="btn"
                style={{
                  flex: 1,
                  background: donateType === 'food' ? 'var(--bg-surface)' : 'transparent',
                  color: donateType === 'food' ? 'var(--neon-magenta)' : 'var(--text-secondary)',
                  border: donateType === 'food' ? '1px solid var(--border-color)' : '1px solid transparent',
                  borderRadius: 'calc(var(--radius-sm) - 4px)',
                  boxShadow: donateType === 'food' ? 'var(--glow-surface)' : 'none',
                  padding: '10px 0'
                }}
              >
                {t('calc.tab.food')}
              </button>
            </div>
          </div>

          {/* Slider input */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {donateType === 'funds' ? t('calc.slider.funds') : t('calc.slider.food')}
              </span>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', fontWeight: 700, color: donateType === 'funds' ? 'var(--neon-cyan)' : 'var(--neon-magenta)', textShadow: donateType === 'funds' ? 'var(--glow-cyan)' : 'var(--glow-magenta)' }}>
                {donateType === 'funds' ? `$${inputValue}` : `${inputValue} ${t('calc.label.kg')}`}
              </span>
            </div>
            <input 
              type="range"
              min={donateType === 'funds' ? 5 : 10}
              max={donateType === 'funds' ? 250 : 500}
              step={donateType === 'funds' ? 5 : 10}
              value={inputValue}
              onChange={(e) => setInputValue(parseInt(e.target.value))}
              style={{
                width: '100%',
                height: '6px',
                borderRadius: '3px',
                background: 'var(--bg-deep)',
                outline: 'none',
                appearance: 'none',
                WebkitAppearance: 'none'
              }}
              className="calculator-slider"
              aria-label="Contribution slider value"
            />
          </div>

        </div>

        {/* Dynamic Outputs Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', background: 'var(--bg-deep)', padding: '28px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{t('calc.res.meals')}</span>
              <div style={{ fontSize: '24px', fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}>
                <CalcBowlIcon />
                <span>{mealsCount} {t('calc.label.hotMeals')}</span>
              </div>
            </div>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{t('calc.res.waste')}</span>
              <div style={{ fontSize: '24px', fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}>
                <CalcTruckIcon />
                <span>{foodSaved} {t('calc.label.kg')}</span>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              {donateType === 'funds' ? t('calc.res.families') : t('calc.res.co2')}
            </span>
            <div style={{ fontSize: '32px', fontFamily: 'var(--font-heading)', fontWeight: 700, color: donateType === 'funds' ? 'var(--neon-cyan)' : 'var(--neon-magenta)', textShadow: donateType === 'funds' ? 'var(--glow-cyan)' : 'var(--glow-magenta)', display: 'flex', alignItems: 'center', marginTop: '4px' }}>
              {donateType === 'funds' ? (
                <>
                  <CalcPeopleIcon />
                  <span>{secondaryMetric} {t('calc.label.families')}</span>
                </>
              ) : (
                <>
                  <CalcLeafIcon />
                  <span>{secondaryMetric} {t('calc.label.kgCo2')}</span>
                </>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
