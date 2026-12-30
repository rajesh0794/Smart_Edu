import React, { useState, useEffect } from 'react'; // Import useEffect
import { useLocation } from 'react-router-dom';     // Import useLocation
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import './contact.css';

const Contact = () => {
  // --- HOOKS ---
  const location = useLocation(); // To receive data from Footer

  // --- STATE ---
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    purpose: '',
    message: ''
  });
  
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // --- AUTO-FILL LOGIC ---
  useEffect(() => {
    // Check if we were redirected here with an email in the state
    if (location.state && location.state.emailFromFooter) {
      setFormData(prevData => ({
        ...prevData,
        email: location.state.emailFromFooter
      }));
    }
  }, [location.state]); // Run this whenever the location state changes

  // --- CONFIGURATION ---
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyPRp2zNDH8Rtg7-l93qrkkHyZWtSrVImv81zsfTrLAPUuh6kKfzFXW7CAT0L33T-wcMw/exec";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const email = formData.email.trim();
    if (!name || !phone || !email) {
      setStatus('Please fill in Name, Phone, and Email.');
      return;
    }

    setSubmitting(true);
    setStatus('Submitting...');

    const data = new URLSearchParams();
    data.append('Name', name);
    data.append('Phone', phone);
    data.append('Email', email);
    data.append('Purpose', formData.purpose.trim());
    data.append('Message', formData.message.trim());

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: data,
        mode: 'no-cors'
      });
      setStatus('Success! Your inquiry has been sent.');
      setFormData({ name: '', phone: '', email: '', purpose: '', message: '' });
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('Error sending message. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <Navbar />

      {/* --- 1. HERO SECTION --- */}
      <header className="contact-hero">
        <div className="hero-content text-center">
          <h1>
            Improve, and <br />
            Succeed Smarter <br />
            with <span className="text-dark-green">SmartEdu.</span>
          </h1>
        </div>
      </header>

      {/* --- 2. MAIN CONTENT SECTION (Map | Info | Form) --- */}
      <div className="contact-main-section">
        <div className="contact-content-wrapper">
          
          {/* LEFT: Google Map */}
          <div className="map-column">
             <iframe 
               title="School Location"
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.001696423076!2d77.59456271482206!3d12.971598718391325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1625050000000!5m2!1sen!2sin" 
               width="100%" 
               height="100%" 
               style={{ border: 0, borderRadius: '15px' }} 
               allowFullScreen="" 
               loading="lazy">
             </iframe>
          </div>

          {/* CENTER: Address Info */}
          <div className="info-column text-center">
            <div className="info-logo">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#4CAF4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                <path d="M2 17L12 22L22 17" />
                <path d="M2 12L12 17L22 12" />
              </svg>
              <h2>SmartEdu</h2>
            </div>
            <div className="info-text">
              <p>(As per XYZ State Private Universities Act<br/>No.10 of 2021 and<br/>G.O.Ms.No.20, Higher Education Department)</p>
              <p>Knowledge Park, Tech City Road, Demo<br/>Nagar, Bengaluru, Karnataka – 560100</p>
              <p>📧 Email: smartedutech@gmail.com</p>
              <p>📞 Phone: +91-90000-12345 / <br/>+91-98888-54321</p>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="form-column">
            <h2>Get in Touch!</h2>
            <form onSubmit={handleSubmit} className="clean-form">
              
              <div className="form-group">
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
              </div>

              <div className="form-group">
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone No" required />
              </div>

              <div className="form-group">
                {/* Email field now gets populated automatically if sent from footer */}
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email ID" required />
              </div>

              <div className="form-group">
                <input type="text" name="purpose" value={formData.purpose} onChange={handleChange} placeholder="Purpose" />
              </div>

              <div className="form-group">
                <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Enter Message" rows="4"></textarea>
              </div>

              <button type="submit" className="send-btn-green" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send'}
              </button>
              
              {status && <p className="status-message">{status}</p>}
            </form>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;