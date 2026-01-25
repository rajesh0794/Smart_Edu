import React from 'react';
import { Navigate } from 'react-router-dom';

// FIXED PATH: Go up 2 levels (../../) to find 'hooks'
import { useAuth } from '../../hooks/useAuth';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, role, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
        <h3>Loading...</h3>
      </div>
    );
  }

  // 1. If user is not logged in, redirect to Login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 2. If user is logged in but doesn't have the right role (e.g., Parent trying to see Admin)
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // 3. If everything is good, render the page
  return children;
};

export default ProtectedRoute;