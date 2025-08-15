import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/auth/login', form)
      .then(res => {
        // ✅ Save token
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role);
        alert('✅ Login successful');
        navigate('/appointments'); // redirect to protected route
      })
      .catch(() => alert('❌ Login failed'));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>User Login</h2>
      <input name="username" placeholder="Username" onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
