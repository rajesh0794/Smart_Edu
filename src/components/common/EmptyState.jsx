import React from "react";
import "./emptyState.css";

const EmptyState = ({
  title = "No Data Available",
  description = "There is nothing to show here right now.",
  icon = "📂",
}) => {
  return (
    <div className="empty-container">
      <div className="empty-icon">{icon}</div>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-desc">{description}</p>
    </div>
  );
};

export default EmptyState;
