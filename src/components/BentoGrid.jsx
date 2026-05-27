import React from 'react';

export function BentoGrid({ children, className = '' }) {
  return (
    <div className={`bento-grid ${className}`}>
      {children}
    </div>
  );
}

export function BentoCard({ 
  title, 
  subtitle, 
  spanCol = 1, 
  spanRow = 1, 
  accent = 'cyan', 
  icon, 
  children,
  className = '',
  style = {}
}) {
  const colClass = spanCol > 1 ? `span-col-${spanCol}` : '';
  const rowClass = spanRow > 1 ? `span-row-${spanRow}` : '';
  const accentClass = accent !== 'cyan' ? `accent-${accent}` : '';

  return (
    <div 
      className={`bento-card ${colClass} ${rowClass} ${accentClass} ${className}`}
      style={style}
    >
      {/* Top Header */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          {icon && (
            <div 
              style={{ 
                fontSize: '24px', 
                color: `var(--neon-${accent})`, 
                filter: `drop-shadow(0 0 8px var(--neon-${accent}))`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
                borderRadius: 'var(--radius-sm)',
                background: `color-mix(in srgb, var(--bg-subtle) 10%, transparent)`,
                border: '1px solid var(--border-color)'
              }}
            >
              {icon}
            </div>
          )}
          
          {/* Subtle Decorative Tag */}
          <span 
            style={{ 
              fontSize: '10px', 
              fontWeight: 600, 
              letterSpacing: '0.1em', 
              textTransform: 'uppercase', 
              color: `var(--neon-${accent}-dim)`,
              background: `color-mix(in srgb, var(--bg-subtle) 10%, transparent)`,
              padding: '4px 8px',
              borderRadius: '4px'
            }}
          >
            {accent}
          </span>
        </div>
        
        {title && (
          <h3 
            style={{ 
              fontFamily: 'var(--font-heading)', 
              fontSize: '22px', 
              fontWeight: 600, 
              color: 'var(--text-primary)',
              marginBottom: '8px',
              lineHeight: 1.2
            }}
          >
            {title}
          </h3>
        )}

        {subtitle && (
          <p 
            style={{ 
              fontSize: '14px', 
              color: 'var(--text-secondary)',
              lineHeight: 1.5,
              marginBottom: '20px'
            }}
          >
            {subtitle}
          </p>
        )}
      </div>

      {/* Main Inner Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {children}
      </div>
    </div>
  );
}
