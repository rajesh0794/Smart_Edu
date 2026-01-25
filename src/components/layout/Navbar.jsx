import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* 1. Logo (Green Icon + Text) */}
      <Link to="/" className="nav-brand">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#4CAF4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 17L12 22L22 17" stroke="#4CAF4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 12L12 17L22 12" stroke="#4CAF4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span>SmartEdu</span>
      </Link>

      {/* 2. Navigation Links (Grey Text) */}
      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/about" className="nav-item">About us</Link>
        <Link to="/student-awards" className="nav-item">Student Awards</Link>
        <Link to="/gallery" className="nav-item">Gallery</Link>
        <Link to="/calendar" className="nav-item">Academic Calendar</Link>
        
        {/* 3. Login Button (Green BG) */}
        <Link to="/login" className="nav-btn">
          Login 
          <span>→</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;