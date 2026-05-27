import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function SuccessModal({ isOpen, onClose, title = "Thank You!", message = "Your support has been registered successfully." }) {
  const { t } = useLanguage();

  return (
    <div 
      className={`modal-overlay ${isOpen ? 'open' : ''}`} 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="successModalTitle"
    >
      <div 
        className="modal-window success-window" 
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          className="modal-close" 
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>
        <div className="success-icon-wrap">
          {isOpen && (
            <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
              <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
          )}
        </div>
        <h2 id="successModalTitle" className="success-title">{title}</h2>
        <p className="success-desc">{message}</p>
        <button 
          className="btn btn-primary btn-small" 
          onClick={onClose}
          style={{ width: '100%', marginTop: '10px' }}
        >
          {t('success.close')}
        </button>
      </div>
    </div>
  );
}
