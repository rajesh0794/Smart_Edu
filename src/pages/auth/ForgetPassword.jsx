import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import './forgetPassword.css';

const RecoveryIllustration = () => (
  <svg viewBox="0 0 180 180" width="180" height="180" role="img" aria-label="Password recovery">
    <circle cx="90" cy="90" r="82" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="4" />
    <rect x="52" y="82" width="76" height="58" rx="12" fill="#16a34a" />
    <path
      d="M66 82V66c0-13.3 10.7-24 24-24s24 10.7 24 24v16"
      fill="none"
      stroke="#14532d"
      strokeWidth="9"
      strokeLinecap="round"
    />
    <circle cx="90" cy="108" r="7" fill="#ffffff" />
    <rect x="87" y="110" width="6" height="14" rx="3" fill="#ffffff" />
  </svg>
);

const ForgetPassword = () => {
  return (
    <div className="forgot-page">
      <Navbar />

      <header className="forgot-hero">
        <div className="hero-content text-center">
          <h1>
            Improve, and <br />
            Succeed Smarter <br />
            with <span className="text-dark-green">SmartEdu.</span>
          </h1>
        </div>
      </header>

      <div className="forgot-container">
        <div className="forgot-card">
          <h2 className="forgot-heading">Password Recovery Help</h2>

          <div className="forgot-content-split">
            <div className="forgot-image-side">
              <RecoveryIllustration />
            </div>

            <div className="forgot-text-side">
              <p className="main-instruction">
                For security reasons, password recovery is not available online.
                Please contact your <strong>Class Teacher</strong> or the school
                administration office to reset your password.
              </p>

              <div className="contact-methods">
                <div className="method-row">
                  <span className="icon">📞</span>
                  <span>Contact your class teacher during school hours</span>
                </div>
                <div className="method-row">
                  <span className="icon">🏫</span>
                  <span>Visit the school administration office if needed</span>
                </div>
              </div>

              <Link to="/login" className="back-login-btn">
                Back to Login
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ForgetPassword;
