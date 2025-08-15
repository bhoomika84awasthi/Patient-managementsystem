import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  // ✅ Only allow if logged in and role is 'receptionist'
  if (!token || role !== 'receptionist') {
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;
