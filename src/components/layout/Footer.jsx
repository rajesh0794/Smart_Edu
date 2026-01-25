import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import './footer.css';

const Footer = () => {
  // --- STATE & NAVIGATION ---
  const [emailInput, setEmailInput] = useState('');
  const navigate = useNavigate();

  // --- CONFIGURATION ---
  const SUPPORT_PDF_LINK = "/assets/support-documents.pdf";

  // Function to handle the subscribe button click
  const handleSubscribe = () => {
    if (emailInput) {
      // Redirect to contact page and pass the email in 'state'
      navigate('/contact', { state: { emailFromFooter: emailInput } });
      setEmailInput(''); // Clear input after sending
    }
  };

  return (
    <footer className="footer-container">
      <div className="footer-content">
        
        {/* Column 1: Brand & Socials */}
        <div className="footer-column brand-column">
          <div className="footer-logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#4CAF4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="#4CAF4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="#4CAF4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>SmartEdu</span>
          </div>
          
          <div className="copyright-text">
            <p>Copyright © 2025 SmartEdu. All rights reserved.</p>
            <p className="tagline">Empowering Schools Through Technology</p>
          </div>

          <div className="social-icons">
            <a href="#!" aria-label="Instagram" className="social-icon">📷</a>
            <a href="#!" aria-label="Website" className="social-icon">🌐</a>
            <a href="#!" aria-label="Twitter" className="social-icon">🐦</a>
            <a href="#!" aria-label="YouTube" className="social-icon">▶️</a>
          </div>
        </div>

        {/* Column 2: School Info */}
        <div className="footer-column">
          <h4>School-info</h4>
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/calendar">School Calendar</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
            <li><Link to="/address">School Address</Link></li>
            <li><Link to="/contact">Email & Phone Numbers</Link></li>
          </ul>
        </div>

        {/* Column 3: Support */}
        <div className="footer-column">
          <h4>Support</h4>
          <ul>
            <li><a href={SUPPORT_PDF_LINK} download="SmartEdu-HelpCenter.pdf">Help center</a></li>
            <li><a href={SUPPORT_PDF_LINK} download="SmartEdu-Terms.pdf">Terms of service</a></li>
            <li><a href={SUPPORT_PDF_LINK} download="SmartEdu-Feedback.pdf">Feedback & Support</a></li>
            <li><a href={SUPPORT_PDF_LINK} download="SmartEdu-Privacy.pdf">Privacy policy</a></li>
            <li><a href={SUPPORT_PDF_LINK} download="SmartEdu-UserGuide.pdf">User Guide / Documentation</a></li>
            <li><a href={SUPPORT_PDF_LINK} download="SmartEdu-SupportCenter.pdf">Support Center</a></li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="footer-column newsletter-column">
          <h4>Stay up to date</h4>
          <div className="input-group">
            <input 
              type="email" 
              placeholder="Your email address" 
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)} // Update state on typing
            />
            <button aria-label="Subscribe" onClick={handleSubscribe}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;