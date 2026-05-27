import React from 'react';

export default function Skeleton({ width = '100%', height = '20px', variant = 'rect', style = {} }) {
  const isCircle = variant === 'circle';
  const borderRadius = isCircle ? '50%' : 'var(--radius-sm)';
  
  return (
    <div
      className="skeleton-shimmer"
      style={{
        width,
        height,
        borderRadius,
        ...style
      }}
    />
  );
}

// Reusable card skeleton structure
export function CardSkeleton() {
  return (
    <div className="bento-card" style={{ gap: '16px' }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <Skeleton variant="circle" width="40px" height="40px" />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Skeleton width="40%" height="16px" />
          <Skeleton width="70%" height="12px" />
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', margin: '16px 0' }}>
        <Skeleton width="100%" height="14px" />
        <Skeleton width="90%" height="14px" />
        <Skeleton width="75%" height="14px" />
      </div>
      <Skeleton width="30%" height="32px" style={{ borderRadius: 'var(--radius-sm)' }} />
    </div>
  );
}
