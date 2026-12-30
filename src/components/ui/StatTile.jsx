import React from 'react';
import './ui.css';

const StatTile = ({ label, title, value, icon, color }) => {
  const displayLabel = label ?? title;
  return (
    <div
      className="stat-tile"
      style={{
        flex: '1 1 160px',
        minWidth: 0,
        borderLeft: color ? `4px solid ${color}` : undefined,
      }}
    >
      {icon && (
        <div
          className="stat-icon-wrapper"
          style={color ? { backgroundColor: `${color}18`, color, flexShrink: 0 } : { flexShrink: 0 }}
        >
          {icon}
        </div>
      )}
      <div className="stat-content" style={{ minWidth: 0 }}>
        <div className="stat-value" style={color ? { color } : undefined}>
          {value}
        </div>
        <div className="stat-label">{displayLabel}</div>
      </div>
    </div>
  );
};

export default StatTile;
