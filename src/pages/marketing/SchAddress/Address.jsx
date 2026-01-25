import React from 'react';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import './address.css';

const Address = () => {
  
  // Google Maps Link (Searching for the address mentioned in the page)
  const GOOGLE_MAPS_LINK = "https://www.google.com/maps/search/?api=1&query=Knowledge+Park,+Tech+City+Road,+Bengaluru,+Karnataka";

  return (
    <div className="address-page">
      <Navbar />

      {/* --- 1. HERO SECTION --- */}
      <header className="address-hero">
        <div className="hero-content text-center">
          <h1>
            Improve, and <br />
            Succeed Smarter <br />
            with <span className="text-dark-green">SmartEdu.</span>
          </h1>
        </div>
      </header>

      {/* --- 2. MAIN ADDRESS CONTENT --- */}
      <div className="address-main-section">
        <div className="address-card">
          
          {/* LEFT SIDE: Google Map Embed */}
          <div className="map-container">
             <iframe 
               title="School Location"
               // This is the embed view
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.89!2d77.59!3d12.97!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDU4JzEzLjIiTiA3N8KwMzUnMzcuMyJF!5e0!3m2!1sen!2sin!4v1631234567890!5m2!1sen!2sin" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen="" 
               loading="lazy">
             </iframe>
          </div>

          {/* RIGHT SIDE: Text Info */}
          <div className="info-container text-center">
            
            <div className="school-branding">
              <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#4CAF4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                <path d="M2 17L12 22L22 17" />
                <path d="M2 12L12 17L22 12" />
              </svg>
              <h2>SmartEdu</h2>
            </div>

            <div className="official-details">
              <p className="legal-text">
                (As per XYZ State Private Universities Act<br/>
                No.10 of 2021 and<br/>
                G.O.Ms.No.20, Higher Education Department)
              </p>
              
              <div className="divider"></div>

              <div className="contact-details">
                <p><strong>Campus Address:</strong></p>
                <p>Knowledge Park, Tech City Road, Demo Nagar,<br/>Bengaluru, Karnataka – 560100</p>
                
                <p><strong>📧 Email:</strong> smartedutech@gmail.com</p>
                <p><strong>📞 Phone:</strong> +91-90000-12345 / +91-98888-54321</p>
              </div>
            </div>

            {/* --- UPDATED BUTTON TO LINK --- */}
            <a 
              href={GOOGLE_MAPS_LINK} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="direction-btn"
            >
              Get Directions
            </a>

          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Address;