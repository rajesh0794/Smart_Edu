import React from 'react';
import './ui.css'; // Importing the unified CSS

const StatTile = ({ label, value, icon }) => {
  return (
    <div className="stat-tile">
      <div className="stat-icon-wrapper">
        {icon}
      </div>
      <div className="stat-content">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
};

export default StatTile;