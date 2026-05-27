import React, { useState } from 'react';
import InteractiveMap from '../components/InteractiveMap';
import { useLanguage } from '../context/LanguageContext';

export default function Map() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');

  return (
    <div className="container" style={{ padding: '32px 0 60px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header info */}
      <div style={{ maxWidth: '640px' }}>
        <span style={{ color: 'var(--neon-cyan)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          {t('about.ms.overline')}
        </span>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, color: 'var(--text-primary)', marginTop: '8px', lineHeight: 1.1 }}>
          {t('map.title')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginTop: '12px', lineHeight: 1.6 }}>
          {t('map.desc')}
        </p>
      </div>

      {/* Interactive Map Filter tab list */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginTop: '12px' }}>
        <button
          onClick={() => setFilter('all')}
          className="btn btn-secondary btn-small"
          style={{
            background: filter === 'all' ? 'var(--neon-cyan)' : 'transparent',
            color: filter === 'all' ? 'var(--btn-active-text)' : 'var(--text-primary)',
            borderColor: filter === 'all' ? 'var(--neon-cyan)' : 'var(--border-color)',
            fontSize: '13px'
          }}
        >
          {t('map.filter.all')}
        </button>
        <button
          onClick={() => setFilter('collection')}
          className="btn btn-secondary btn-small"
          style={{
            background: filter === 'collection' ? 'var(--neon-cyan)' : 'transparent',
            color: filter === 'collection' ? 'var(--btn-active-text)' : 'var(--text-primary)',
            borderColor: filter === 'collection' ? 'var(--neon-cyan)' : 'var(--border-color)',
            fontSize: '13px'
          }}
        >
          <span className="glow-dot cyan" style={{ marginRight: '6px' }} />
          {t('map.filter.collection')}
        </button>
        <button
          onClick={() => setFilter('distribution')}
          className="btn btn-secondary btn-small"
          style={{
            background: filter === 'distribution' ? 'var(--neon-cyan)' : 'transparent',
            color: filter === 'distribution' ? 'var(--btn-active-text)' : 'var(--text-primary)',
            borderColor: filter === 'distribution' ? 'var(--neon-cyan)' : 'var(--border-color)',
            fontSize: '13px'
          }}
        >
          <span className="glow-dot magenta" style={{ marginRight: '6px' }} />
          {t('map.filter.distribution')}
        </button>
      </div>

      {/* The Interactive Map component */}
      <InteractiveMap filter={filter} />

    </div>
  );
}
