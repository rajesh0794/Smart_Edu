// src/pages/error/Unauthorized.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/error.css";

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="error-page container">
      <div className="error-card">
        <div className="error-visual small-visual">🔒</div>

        <div className="error-body">
          <h1>Unauthorized</h1>
          <p className="small">
            You don't have permission to view this page. Please log in with the correct account
            or contact the administrator if you believe this is an error.
          </p>

          <div className="error-actions">
            <button className="btn" onClick={() => navigate(-1)}>Go Back</button>
            <Link to="/login" className="btn secondary">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
