import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import '../../styles/error.css';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="error-shell">
      <Navbar />
      <div className="error-page container">
        <div className="error-card">
          <div className="error-visual small-visual" aria-hidden="true">🔒</div>

          <div className="error-body">
            <h1>Unauthorized Access</h1>
            <p className="small">
              You don&apos;t have permission to view this page. Please log in with the correct account
              or contact the administrator if you believe this is an error.
            </p>

            <div className="error-actions">
              <button type="button" className="btn" onClick={() => navigate(-1)}>Go Back</button>
              <Link to="/login" className="btn secondary">Login</Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Unauthorized;
