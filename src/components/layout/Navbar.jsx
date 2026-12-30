import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getDashboardPath } from '../../utils/roles';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, role, logout } = useAuth();

  const isActive = (path) => location.pathname === path;

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    navigate('/login');
  };

  const closeMenu = () => setMenuOpen(false);
  const dashboardPath = role && role !== 'guest' ? getDashboardPath(role) : null;

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand" onClick={closeMenu}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#4CAF4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 17L12 22L22 17" stroke="#4CAF4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 12L12 17L22 12" stroke="#4CAF4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span>SmartEdu</span>
      </Link>

      <button
        type="button"
        className="nav-toggle"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <div className={`nav-links${menuOpen ? ' open' : ''}`}>
        <Link to="/" className={`nav-item${isActive('/') ? ' active' : ''}`} onClick={closeMenu}>Home</Link>
        <Link to="/about" className={`nav-item${isActive('/about') ? ' active' : ''}`} onClick={closeMenu}>About us</Link>
        <Link to="/student-awards" className={`nav-item${isActive('/student-awards') ? ' active' : ''}`} onClick={closeMenu}>Student Awards</Link>
        <Link to="/gallery" className={`nav-item${isActive('/gallery') ? ' active' : ''}`} onClick={closeMenu}>Gallery</Link>
        <Link to="/calendar" className={`nav-item${isActive('/calendar') ? ' active' : ''}`} onClick={closeMenu}>Academic Calendar</Link>
        <Link to="/contact" className={`nav-item${isActive('/contact') ? ' active' : ''}`} onClick={closeMenu}>Contact</Link>

        {user ? (
          <div className="nav-auth-group">
            {dashboardPath && (
              <Link to={dashboardPath} className="nav-btn" onClick={closeMenu}>
                Dashboard
              </Link>
            )}
            <button type="button" className="nav-btn nav-btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="nav-btn" onClick={closeMenu}>
            Login <span>→</span>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
