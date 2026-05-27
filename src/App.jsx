import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';

import LanguageSwitcher from './components/LanguageSwitcher';
import SuccessModal from './components/SuccessModal';
import { useLanguage } from './context/LanguageContext';

// Pages
import Home from './pages/Home';
import Map from './pages/Map';
import About from './pages/About';
import Contact from './pages/Contact';

const LogoIcon = ({ size = 24 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="var(--neon-cyan)" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    style={{ filter: 'drop-shadow(0 0 4px rgba(16, 185, 129, 0.4))' }}
  >
    <rect x="3" y="3" width="18" height="18" rx="4" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.4" />
    <line x1="12" y1="3" x2="12" y2="21" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
    <line x1="3" y1="12" x2="21" y2="12" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
    <path d="M12 5L19 12L12 19L5 12Z" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="3" fill="var(--neon-cyan)" />
  </svg>
);

export default function App() {
  const location = useLocation();
  const { t } = useLanguage();
  const [successOpen, setSuccessOpen] = useState(false);
  const [successData, setSuccessData] = useState({ title: '', message: '' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll to Top on Page navigation and Clean up old Light Theme sessions
  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
    document.body.classList.remove('light-theme');
    localStorage.removeItem('theme-mode');
  }, [location.pathname]);

  const handleActionTriggered = ({ title, message }) => {
    setSuccessData({ title, message });
    setSuccessOpen(true);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const emailInput = e.target.querySelector('input[type="email"]');
    if (emailInput && emailInput.value) {
      handleActionTriggered({
        title: t('success.subscribe.title'),
        message: t('success.subscribe.msg', { email: emailInput.value })
      });
      emailInput.value = '';
    }
  };

  const handleDonateCTA = () => {
    handleActionTriggered({
      title: t('success.donate.title'),
      message: t('success.donate.msg')
    });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      
      {/* Dynamic Header Navbar */}
      <nav 
        className="glass-panel"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          borderBottom: '1px solid var(--border-color)',
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)'
        }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <LogoIcon size={26} />
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '0.04em' }}>
              HARVEST<span style={{ color: 'var(--neon-cyan)' }}>.GRID</span>
            </span>
          </Link>

          {/* Links: Desktop */}
          <style dangerouslySetInnerHTML={{__html: `
            .nav-link-item {
              font-family: var(--font-body);
              font-size: 14px;
              font-weight: 500;
              color: var(--text-secondary);
              letter-spacing: 0.04em;
              text-transform: uppercase;
              padding: 6px 4px;
              position: relative;
            }
            .nav-link-item:hover, .nav-link-item.active {
              color: var(--text-primary);
            }
            .nav-link-item.active::after {
              content: '';
              position: absolute;
              bottom: -4px;
              left: 0;
              right: 0;
              height: 2px;
              background: var(--neon-cyan);
              box-shadow: var(--glow-cyan);
            }
            @media (max-width: 767px) {
              .desktop-nav { display: none !important; }
              .mobile-nav-toggle { display: flex !important; }
            }
          `}} />
          
          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <Link to="/" className={`nav-link-item ${location.pathname === '/' ? 'active' : ''}`}>{t('nav.home')}</Link>
            <Link to="/map" className={`nav-link-item ${location.pathname === '/map' ? 'active' : ''}`}>{t('nav.locations')}</Link>
            <Link to="/about" className={`nav-link-item ${location.pathname === '/about' ? 'active' : ''}`}>{t('nav.about')}</Link>
            <Link to="/contact" className={`nav-link-item ${location.pathname === '/contact' ? 'active' : ''}`}>{t('nav.getInvolved')}</Link>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <LanguageSwitcher />

            <button onClick={handleDonateCTA} className="btn btn-primary btn-small desktop-nav">
              {t('nav.donate')}
            </button>
            
            {/* Mobile Hamburger toggle */}
            <button 
              className="mobile-nav-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                display: 'none',
                flexDirection: 'column',
                gap: '5px',
                padding: '8px',
                cursor: 'pointer',
                zIndex: 1001
              }}
              aria-label="Toggle menu"
            >
              <span style={{ width: '22px', height: '2px', background: 'var(--text-primary)', transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none', transition: 'transform 0.3s' }}></span>
              <span style={{ width: '22px', height: '2px', background: 'var(--text-primary)', opacity: mobileMenuOpen ? 0 : 1, transition: 'opacity 0.2s' }}></span>
              <span style={{ width: '22px', height: '2px', background: 'var(--text-primary)', transform: mobileMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none', transition: 'transform 0.3s' }}></span>
            </button>
          </div>

        </div>

        {/* Mobile Drawer menu */}
        {mobileMenuOpen && (
          <div 
            className="glass-panel"
            style={{
              position: 'fixed',
              top: '72px',
              left: 0,
              right: 0,
              bottom: 0,
              background: 'var(--bg-void)',
              display: 'flex',
              flexDirection: 'column',
              padding: '40px 24px',
              gap: '24px',
              zIndex: 999
            }}
          >
            <Link to="/" className={`nav-link-item ${location.pathname === '/' ? 'active' : ''}`} style={{ fontSize: '20px' }}>{t('nav.home')}</Link>
            <Link to="/map" className={`nav-link-item ${location.pathname === '/map' ? 'active' : ''}`} style={{ fontSize: '20px' }}>{t('nav.locations')}</Link>
            <Link to="/about" className={`nav-link-item ${location.pathname === '/about' ? 'active' : ''}`} style={{ fontSize: '20px' }}>{t('nav.about')}</Link>
            <Link to="/contact" className={`nav-link-item ${location.pathname === '/contact' ? 'active' : ''}`} style={{ fontSize: '20px' }}>{t('nav.getInvolved')}</Link>
            <button onClick={() => { setMobileMenuOpen(false); handleDonateCTA(); }} className="btn btn-primary" style={{ marginTop: '20px' }}>
              {t('nav.donate')}
            </button>
          </div>
        )}
      </nav>

      {/* Pages Container */}
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<Map />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact onActionTriggered={handleActionTriggered} />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer 
        className="glass-panel"
        style={{
          borderTop: '1px solid var(--border-color)',
          padding: '60px 0 40px',
          background: 'var(--bg-footer)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)'
        }}
      >
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px' }}>
          <style dangerouslySetInnerHTML={{__html: `
            @media (min-width: 768px) {
              .footer-grid-split {
                display: grid !important;
                grid-template-columns: 1.2fr 0.8fr !important;
                gap: 48px !important;
              }
            }
          `}} />
          <div className="footer-grid-split" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            
            {/* Brand details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <LogoIcon size={24} />
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>
                  HARVEST<span style={{ color: 'var(--neon-cyan)' }}>.GRID</span>
                </span>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', maxWidth: '400px', lineHeight: 1.6 }}>
                {t('footer.desc')}
              </p>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                © {new Date().getFullYear()} Harvest Grid Campaign. All rights reserved.
              </span>
            </div>

            {/* Newsletter */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 600 }}>
                {t('footer.subscribe')}
              </h4>
              <form onSubmit={handleNewsletterSubmit} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <input 
                  type="email" 
                  className="input-field" 
                  placeholder={t('footer.placeholder')} 
                  style={{ flex: 1, minWidth: '160px', padding: '10px 14px', fontSize: '13px' }}
                  required
                />
                <button type="submit" className="btn btn-primary btn-small" style={{ padding: '10px 18px' }}>
                  {t('footer.subscribeBtn')}
                </button>
              </form>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                {t('footer.privacy')}
              </span>
            </div>

          </div>
        </div>
      </footer>

      {/* Success Confirmation Modal */}
      <SuccessModal 
        isOpen={successOpen} 
        onClose={() => setSuccessOpen(false)}
        title={successData.title}
        message={successData.message}
      />

    </div>
  );
}
