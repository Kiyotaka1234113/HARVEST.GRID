import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="glass-panel"
        style={{
          height: '44px',
          padding: '0 32px 0 16px',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border-color)',
          color: 'var(--text-primary)',
          fontSize: '13px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          cursor: 'pointer',
          appearance: 'none',
          WebkitAppearance: 'none',
          outline: 'none',
          transition: 'var(--transition-smooth)',
          boxShadow: 'var(--glow-surface)'
        }}
        aria-label="Select Language"
        title="Select Language"
      >
        <option value="en" style={{ background: 'var(--bg-surface)', color: 'var(--text-primary)' }}>EN</option>
        <option value="ru" style={{ background: 'var(--bg-surface)', color: 'var(--text-primary)' }}>RU</option>
        <option value="es" style={{ background: 'var(--bg-surface)', color: 'var(--text-primary)' }}>ES</option>
      </select>
      
      {/* Custom Chevron Indicator */}
      <div 
        style={{
          position: 'absolute',
          right: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          pointerEvents: 'none',
          color: 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <svg 
          width="10" 
          height="6" 
          viewBox="0 0 10 6" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.8" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M1 1L5 5L9 1" />
        </svg>
      </div>
    </div>
  );
}
