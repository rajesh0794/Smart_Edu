import React from 'react';
import './ui.css'; // Importing the unified CSS

const Card = ({ children, className = '' }) => {
  return (
    <div className={`ui-card ${className}`}>
      {children}
    </div>
  );
};

export default Card;