import React from 'react';
import './ui.css'; // Importing the unified CSS

const SectionHeading = ({ title, subtitle, align = 'center' }) => {
  return (
    <div className={`section-heading align-${align}`}>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;