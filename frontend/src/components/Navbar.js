import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="navbar" style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#005f73', color: 'white' }}>
      <div style={{ display: 'flex', gap: '15px' }}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/patients" style={linkStyle}>Patients</Link>
        <Link to="/patients/new" style={linkStyle}>Add Patient</Link>
        <Link to="/appointments" style={linkStyle}>Appointments</Link>
        <Link to="/appointments/new" style={linkStyle}>Add Appointment</Link>
      </div>

      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        {!isLoggedIn ? (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/register" style={linkStyle}>Register</Link>
          </>
        ) : (
          <button onClick={handleLogout} style={logoutButtonStyle}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontWeight: '500'
};

const logoutButtonStyle = {
  background: 'transparent',
  border: '1px solid white',
  padding: '5px 12px',
  borderRadius: '4px',
  color: 'white',
  cursor: 'pointer'
};

export default Navbar;
