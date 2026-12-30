import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Sidebar.css';

const Sidebar = ({ role }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    setMobileOpen(false);
    await logout();
    navigate('/login');
  };

  const linkClass = (path, exact = false) => {
    const active = exact
      ? location.pathname === path || location.pathname === `${path}/`
      : location.pathname.startsWith(path);
    return `dash-sidebar-link${active ? ' active' : ''}`;
  };

  const close = () => setMobileOpen(false);

  return (
    <aside className="dash-sidebar">
      <div className="dash-sidebar-header">
        <div>
          <Link to="/" className="dash-sidebar-brand" onClick={close}>
            SmartEdu<span>.</span>
          </Link>
          {user?.email && <div className="dash-sidebar-email">{user.email}</div>}
        </div>
        <button
          type="button"
          className="dash-sidebar-toggle"
          aria-label="Toggle sidebar menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      <div className={`dash-sidebar-body${mobileOpen ? ' open' : ''}`}>
        <nav className="dash-sidebar-nav">
          <div className="dash-sidebar-section-label">{role} Menu</div>

          {role === 'admin' && (
            <>
              <Link to="/admin/dashboard" className={linkClass('/admin/dashboard', true)} onClick={close}>
                📊 Dashboard
              </Link>
              <Link to="/admin/users" className={linkClass('/admin/users')} onClick={close}>
                👥 Manage Users
              </Link>
              <Link to="/admin/announcements" className={linkClass('/admin/announcements')} onClick={close}>
                📢 Announcements
              </Link>
            </>
          )}

          {role === 'principal' && (
            <>
              <Link to="/principal/dashboard" className={linkClass('/principal/dashboard', true)} onClick={close}>
                🏫 Overview
              </Link>
              <Link to="/principal/teachers" className={linkClass('/principal/teachers')} onClick={close}>
                👨‍🏫 Staff Directory
              </Link>
              <Link to="/principal/reports" className={linkClass('/principal/reports')} onClick={close}>
                📈 Reports
              </Link>
            </>
          )}

          {role === 'parent' && (
            <Link to="/Dashboard/Parent" className={linkClass('/Dashboard/Parent')} onClick={close}>
              🏠 My Child
            </Link>
          )}

          {role === 'teacher' && (
            <Link to="/Dashboard/Teacher" className={linkClass('/Dashboard/Teacher')} onClick={close}>
              📚 My Classroom
            </Link>
          )}

          <div className="dash-sidebar-divider" />
          <Link to="/" className={linkClass('/', true)} onClick={close}>
            ← Back to Home
          </Link>
        </nav>

        <button type="button" className="dash-sidebar-logout" onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
