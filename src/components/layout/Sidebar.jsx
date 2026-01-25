import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Sidebar = ({ role }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItemStyle = {
    display: 'block',
    padding: '12px 15px',
    color: 'white',
    textDecoration: 'none',
    marginBottom: '5px',
    borderRadius: '5px',
    transition: 'background 0.2s'
  };

  return (
    <aside style={{
      width: '260px',
      background: '#004AAD',
      color: 'white',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem'
    }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '2rem', textAlign: 'center' }}>
        SmartEdu<span style={{ color: '#FFC107' }}>.</span>
      </div>

      <nav style={{ flex: 1 }}>
        <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', opacity: 0.7, marginBottom: '10px' }}>
          {role} Menu
        </div>
        
        {/* Admin Links */}
        {role === 'admin' && (
          <>
            <Link to="/admin" style={navItemStyle}>📊 Dashboard</Link>
            <Link to="/admin/users" style={navItemStyle}>👥 Manage Users</Link>
            <Link to="/admin/announcements" style={navItemStyle}>📢 Announcements</Link>
          </>
        )}

        {/* Principal Links */}
        {role === 'principal' && (
          <>
            <Link to="/principal" style={navItemStyle}>🏫 Overview</Link>
            <Link to="/principal/teachers" style={navItemStyle}>👨‍🏫 Staff</Link>
            <Link to="/principal/reports" style={navItemStyle}>📈 Reports</Link>
          </>
        )}

        {/* Parent Links */}
        {role === 'parent' && (
          <>
            <Link to="/parent" style={navItemStyle}>🏠 My Child</Link>
            <Link to="/parent/attendance" style={navItemStyle}>📅 Attendance</Link>
            <Link to="/parent/results" style={navItemStyle}>📝 Results</Link>
          </>
        )}
      </nav>

      <button 
        onClick={handleLogout}
        style={{
          background: 'rgba(255,255,255,0.1)',
          border: 'none',
          color: 'white',
          padding: '12px',
          borderRadius: '5px',
          cursor: 'pointer',
          width: '100%'
        }}
      >
        Sign Out
      </button>
    </aside>
  );
};

export default Sidebar;