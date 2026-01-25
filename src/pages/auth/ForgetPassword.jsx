import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import './forgetPassword.css';

// Placeholder image for the "Oops" character
const OOPS_IMAGE_URL = "https://thumbs.dreamstime.com/b/cartoon-figure-oops-sign-25759026.jpg"; 

const ForgetPassword = () => {
  return (
    <div className="forgot-page">
      <Navbar />

      {/* --- HERO BANNER --- */}
      <header className="forgot-hero">
        <div className="hero-content text-center">
          <h1>
            Improve, and <br />
            Succeed Smarter <br />
            with <span className="text-dark-green">SmartEdu.</span>
          </h1>
        </div>
      </header>

      {/* --- MAIN CARD --- */}
      <div className="forgot-container">
        <div className="forgot-card">
          
          <h2 className="forgot-heading">Oops! Password Recovery</h2>
          
          <div className="forgot-content-split">
            {/* Left: Image */}
            <div className="forgot-image-side">
              <img src={OOPS_IMAGE_URL} alt="Oops" className="oops-img" />
            </div>

            {/* Right: Text & Instructions */}
            <div className="forgot-text-side">
              <p className="main-instruction">
                For security reasons, password recovery <br />
                is not available online. <br />
                Please contact your <strong>Class Teacher</strong> to <br />
                reset your password.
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

              {/* Back Button */}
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