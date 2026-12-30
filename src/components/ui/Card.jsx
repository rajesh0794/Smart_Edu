import React from 'react';
import './ui.css';

const Card = ({ children, title, className = '', style }) => {
  return (
    <div className={`ui-card ${className}`} style={style}>
      {title && (
        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.15rem', color: '#1F2937' }}>
          {title}
        </h3>
      )}
      {children}
    </div>
  );
};

export default Card;
