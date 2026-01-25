// src/pages/error/NotFound.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../../styles/error.css";

const NotFound = () => {
  return (
    <div className="error-page container">
      <div className="error-card">
        <div className="error-visual">404</div>

        <div className="error-body">
          <h1>Page Not Found</h1>
          <p className="small">
            The page you are looking for might have been removed, had its name changed,
            or is temporarily unavailable.
          </p>

          <div className="error-actions">
            <Link to="/" className="btn">Go to Home</Link>
            <Link to="/contact" className="btn secondary">Contact Support</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
