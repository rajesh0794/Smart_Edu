import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ fullScreen = false, message = 'Loading...' }) => {
  return (
    <div
      className={`spinner-container${fullScreen ? ' fullscreen' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={message}
      style={{ flexDirection: 'column', gap: '12px' }}
    >
      <div className="spinner" />
      {message && (
        <span style={{ color: '#4A5568', fontSize: '0.95rem', fontWeight: 500 }}>
          {message}
        </span>
      )}
    </div>
  );
};

export default LoadingSpinner;
