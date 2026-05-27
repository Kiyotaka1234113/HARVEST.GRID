import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

// Reusable CountUp component with Intersection Observer
function CountUp({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (elementRef.current) {
      const rect = elementRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        setHasStarted(true);
        return;
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasStarted) {
        setHasStarted(true);
      }
    }, { threshold: 0.05 });

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime;
    let animationFrameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const currentCount = eased * target;
      
      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [hasStarted, target, duration]);

  return (
    <span ref={elementRef}>
      {Math.floor(count).toLocaleString()}{suffix}
    </span>
  );
}

const FoodIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 5px rgba(16, 185, 129, 0.4))' }}>
    <path d="M4 11h16M4 15h16M4 19h16M4 7h16" opacity="0.3" strokeDasharray="1 2" />
    <path d="M3 5h18v14a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V5Z" />
    <circle cx="12" cy="13" r="3.5" fill="var(--neon-cyan)" />
    <path d="M12 9.5c0-2 1.5-3 3-3" />
  </svg>
);

const MealsIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--neon-magenta)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 5px rgba(249, 115, 22, 0.4))' }}>
    <path d="M9 3v3M12 2v4M15 3v3" opacity="0.8" />
    <path d="M3 10h18v2a9 9 0 0 1-18 0v-2Z" />
    <path d="M7 19h10v2H7z" opacity="0.7" />
    <line x1="6" y1="13" x2="18" y2="13" strokeDasharray="2 2" opacity="0.4" />
  </svg>
);

const VolunteersIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--neon-amber)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 5px rgba(245, 158, 11, 0.4))' }}>
    <path d="M12 12v4M8 14l4-2 4 2" opacity="0.4" />
    <path d="M18 21a6 6 0 0 0-12 0" />
    <circle cx="12" cy="10" r="4" fill="var(--neon-amber)" />
    <circle cx="6" cy="14" r="1.5" fill="var(--neon-amber)" />
    <circle cx="18" cy="14" r="1.5" fill="var(--neon-amber)" />
  </svg>
);

export default function LiveCounter() {
  const { t } = useLanguage();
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

  return (
    <div 
      ref={containerRef}
      className={`bento-grid reveal-on-scroll ${isRevealed ? 'revealed' : ''}`}
      style={{
        width: '100%'
      }}
    >
      {/* Stat Card 1 */}
      <div 
        className="bento-card"
        style={{
          textAlign: 'center',
          padding: '40px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div className="hud-icon-container" style={{ height: '40px', marginBottom: '8px' }}>
          <FoodIcon />
        </div>
        <h3 
          style={{ 
            fontFamily: 'var(--font-heading)', 
            fontSize: 'var(--text-stat)', 
            fontWeight: 700, 
            color: 'var(--neon-cyan)',
            textShadow: 'var(--glow-cyan)',
            lineHeight: 1.1
          }}
        >
          <CountUp target={25480} suffix={" " + t('calc.label.kg')} />
        </h3>
        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '12px' }}>
          {t('counter.food')}
        </span>
      </div>

      {/* Stat Card 2 */}
      <div 
        className="bento-card"
        style={{
          textAlign: 'center',
          padding: '40px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div className="hud-icon-container" style={{ height: '40px', marginBottom: '8px' }}>
          <MealsIcon />
        </div>
        <h3 
          style={{ 
            fontFamily: 'var(--font-heading)', 
            fontSize: 'var(--text-stat)', 
            fontWeight: 700, 
            color: 'var(--neon-magenta)',
            textShadow: 'var(--glow-magenta)',
            lineHeight: 1.1
          }}
        >
          <CountUp target={85320} />
        </h3>
        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '12px' }}>
          {t('counter.meals')}
        </span>
      </div>

      {/* Stat Card 3 */}
      <div 
        className="bento-card"
        style={{
          textAlign: 'center',
          padding: '40px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gridColumn: 'span 1'
        }}
      >
        <div className="hud-icon-container" style={{ height: '40px', marginBottom: '8px' }}>
          <VolunteersIcon />
        </div>
        <h3 
          style={{ 
            fontFamily: 'var(--font-heading)', 
            fontSize: 'var(--text-stat)', 
            fontWeight: 700, 
            color: 'var(--neon-amber)',
            textShadow: 'var(--glow-amber)',
            lineHeight: 1.1
          }}
        >
          <CountUp target={1240} />
        </h3>
        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '12px' }}>
          {t('counter.volunteers')}
        </span>
      </div>

    </div>
  );
}
