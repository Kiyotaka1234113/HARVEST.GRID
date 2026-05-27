import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

// Form 1: Volunteer Sign-up Form Component
function VolunteerForm({ onSubmitSuccess }) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('driver');
  const [schedule, setSchedule] = useState('flexible');

  const [touched, setTouched] = useState({ name: false, email: false });

  const isNameValid = name.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isFormValid = isNameValid && isEmailValid;

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true });

    if (!isFormValid) return;

    onSubmitSuccess({
      title: t('success.volunteer.title'),
      message: t('success.volunteer.msg', { name, email })
    });

    setName('');
    setEmail('');
    setTouched({ name: false, email: false });
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="glass-panel"
      style={{
        padding: '28px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        background: 'color-mix(in srgb, var(--bg-surface) 30%, transparent)'
      }}
      noValidate
    >
      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)' }}>
        {t('contact.vol.title')}
      </h3>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
        {t('contact.vol.desc')}
      </p>

      {/* Name */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label htmlFor="volName" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>{t('contact.vol.name')}</label>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            id="volName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => setTouched(prev => ({ ...prev, name: true }))}
            placeholder="e.g. Thomas Wayne"
            className="input-field"
            style={{
              padding: '10px 14px',
              borderColor: touched.name && !isNameValid ? 'var(--danger)' : isNameValid ? 'var(--success)' : 'var(--border-color)'
            }}
            required
          />
          {isNameValid && <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--success)' }}>✓</span>}
        </div>
        {touched.name && !isNameValid && <span style={{ fontSize: '11px', color: 'var(--danger)' }}>{t('contact.vol.err.name')}</span>}
      </div>

      {/* Email */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label htmlFor="volEmail" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>{t('contact.vol.email')}</label>
        <div style={{ position: 'relative' }}>
          <input
            type="email"
            id="volEmail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(prev => ({ ...prev, email: true }))}
            placeholder="name@email.com"
            className="input-field"
            style={{
              padding: '10px 14px',
              borderColor: touched.email && !isEmailValid ? 'var(--danger)' : isEmailValid ? 'var(--success)' : 'var(--border-color)'
            }}
            required
          />
          {isEmailValid && <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--success)' }}>✓</span>}
        </div>
        {touched.email && !isEmailValid && <span style={{ fontSize: '11px', color: 'var(--danger)' }}>{t('contact.vol.err.email')}</span>}
      </div>

      {/* Role selection */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label htmlFor="volRole" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>{t('contact.vol.role')}</label>
        <select
          id="volRole"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="input-field"
          style={{ padding: '10px 14px', background: 'var(--bg-deep)' }}
        >
          <option value="driver">{t('contact.vol.role.driver')}</option>
          <option value="cook">{t('contact.vol.role.cook')}</option>
          <option value="sorter">{t('contact.vol.role.sorter')}</option>
          <option value="admin">{t('contact.vol.role.admin')}</option>
        </select>
      </div>

      {/* Schedule */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label htmlFor="volSchedule" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>{t('contact.vol.schedule')}</label>
        <select
          id="volSchedule"
          value={schedule}
          onChange={(e) => setSchedule(e.target.value)}
          className="input-field"
          style={{ padding: '10px 14px', background: 'var(--bg-deep)' }}
        >
          <option value="flexible">{t('contact.vol.sched.flexible')}</option>
          <option value="weekdays">{t('contact.vol.sched.weekdays')}</option>
          <option value="weekends">{t('contact.vol.sched.weekends')}</option>
          <option value="evenings">{t('contact.vol.sched.evenings')}</option>
        </select>
      </div>

      <button 
        type="submit" 
        className="btn btn-primary"
        style={{
          width: '100%',
          marginTop: '8px',
          opacity: isFormValid ? 1 : 0.65,
          cursor: isFormValid ? 'pointer' : 'not-allowed'
        }}
        disabled={!isFormValid && (touched.name || touched.email)}
      >
        {t('contact.vol.submit')}
      </button>
    </form>
  );
}

// Form 2: Food Donor Form Component (Restaurants, Bakeries, Supermarkets)
function ProviderForm({ onSubmitSuccess }) {
  const { t } = useLanguage();
  const [storeName, setStoreName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('cooked');
  const [weight, setWeight] = useState(20);

  const [touched, setTouched] = useState({ storeName: false, phone: false });

  const isStoreNameValid = storeName.trim().length >= 2;
  const isPhoneValid = /^[0-9+\s-]{8,15}$/.test(phone);
  const isFormValid = isStoreNameValid && isPhoneValid;

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ storeName: true, phone: true });

    if (!isFormValid) return;

    onSubmitSuccess({
      title: t('success.donor.title'),
      message: t('success.donor.msg', { storeName, weight })
    });

    setStoreName('');
    setPhone('');
    setTouched({ storeName: false, phone: false });
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="glass-panel"
      style={{
        padding: '28px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        background: 'color-mix(in srgb, var(--bg-surface) 30%, transparent)'
      }}
      noValidate
    >
      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)' }}>
        {t('contact.donor.title')}
      </h3>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
        {t('contact.donor.desc')}
      </p>

      {/* Business Name */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label htmlFor="donorName" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>{t('contact.donor.name')}</label>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            id="donorName"
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
            onBlur={() => setTouched(prev => ({ ...prev, storeName: true }))}
            placeholder="e.g. Greenway Bakery"
            className="input-field"
            style={{
              padding: '10px 14px',
              borderColor: touched.storeName && !isStoreNameValid ? 'var(--danger)' : isStoreNameValid ? 'var(--success)' : 'var(--border-color)'
            }}
            required
          />
          {isStoreNameValid && <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--success)' }}>✓</span>}
        </div>
        {touched.storeName && !isStoreNameValid && <span style={{ fontSize: '11px', color: 'var(--danger)' }}>{t('contact.donor.err.name')}</span>}
      </div>

      {/* Phone number */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label htmlFor="donorPhone" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>{t('contact.donor.phone')}</label>
        <div style={{ position: 'relative' }}>
          <input
            type="tel"
            id="donorPhone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={() => setTouched(prev => ({ ...prev, phone: true }))}
            placeholder="e.g. +7 701 555 1234"
            className="input-field"
            style={{
              padding: '10px 14px',
              borderColor: touched.phone && !isPhoneValid ? 'var(--danger)' : isPhoneValid ? 'var(--success)' : 'var(--border-color)'
            }}
            required
          />
          {isPhoneValid && <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--success)' }}>✓</span>}
        </div>
        {touched.phone && !isPhoneValid && <span style={{ fontSize: '11px', color: 'var(--danger)' }}>{t('contact.donor.err.phone')}</span>}
      </div>

      {/* Food Category */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label htmlFor="donorCategory" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>{t('contact.donor.category')}</label>
        <select
          id="donorCategory"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="input-field"
          style={{ padding: '10px 14px', background: 'var(--bg-deep)' }}
        >
          <option value="cooked">{t('contact.donor.cat.cooked')}</option>
          <option value="bakery">{t('contact.donor.cat.bakery')}</option>
          <option value="raw">{t('contact.donor.cat.raw')}</option>
          <option value="dairy">{t('contact.donor.cat.dairy')}</option>
        </select>
      </div>

      {/* Weight slider */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label htmlFor="donorWeight" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>{t('contact.donor.weight')}</label>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--neon-magenta)' }}>{weight} {t('calc.label.kg')}</span>
        </div>
        <input
          type="range"
          id="donorWeight"
          min="5"
          max="150"
          step="5"
          value={weight}
          onChange={(e) => setWeight(parseInt(e.target.value))}
          style={{ width: '100%', height: '5px', borderRadius: '3px', background: 'var(--bg-deep)', outline: 'none', appearance: 'none', WebkitAppearance: 'none' }}
        />
      </div>

      <button 
        type="submit" 
        className="btn btn-primary"
        style={{
          width: '100%',
          marginTop: '8px',
          opacity: isFormValid ? 1 : 0.65,
          cursor: isFormValid ? 'pointer' : 'not-allowed'
        }}
        disabled={!isFormValid && (touched.storeName || touched.phone)}
      >
        {t('contact.donor.submit')}
      </button>
    </form>
  );
}

export default function Contact({ onActionTriggered }) {
  const { t } = useLanguage();

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '40px', padding: '60px 0 100px' }}>
      
      {/* Header Info */}
      <section style={{ maxWidth: '640px' }}>
        <span style={{ color: 'var(--neon-cyan)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          {t('contact.overline')}
        </span>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, color: 'var(--text-primary)', marginTop: '8px' }}>
          {t('contact.title')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginTop: '12px', lineHeight: 1.6 }}>
          {t('contact.desc')}
        </p>
      </section>

      {/* Forms Grid */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 1024px) {
          .contact-forms-split {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
        }
      `}} />
      <div className="contact-forms-split" style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '100%', alignItems: 'stretch' }}>
        
        {/* Left Side: Volunteer Form */}
        <VolunteerForm onSubmitSuccess={onActionTriggered} />

        {/* Right Side: Donor Form */}
        <ProviderForm onSubmitSuccess={onActionTriggered} />

      </div>

      {/* Emergency Buttons / Hotline banner */}
      <div 
        className="glass-panel"
        style={{
          padding: '24px 32px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid color-mix(in srgb, var(--neon-magenta) 15%, transparent)',
          background: 'color-mix(in srgb, var(--neon-magenta) 4%, transparent)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          marginTop: '20px'
        }}
      >
        <div style={{ maxWidth: '600px' }}>
          <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '17px', fontWeight: 600, color: 'var(--text-primary)' }}>
            {t('contact.hotline.title')}
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {t('contact.hotline.desc')}
          </p>
        </div>
        <a 
          href="tel:+77771234567" 
          className="btn btn-primary"
          style={{
            background: 'var(--neon-magenta)',
            boxShadow: 'var(--glow-magenta)'
          }}
        >
          {t('contact.hotline.btn')}
        </a>
      </div>

    </div>
  );
}
