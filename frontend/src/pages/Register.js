import React, { useState } from 'react';
import axios from 'axios';

function Register() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    role: 'receptionist'
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/auth/register', form)
      .then(() => alert('✅ User registered! You can now log in.'))
      .catch(err => {
  const message = err?.response?.data?.message || err.message || 'Registration failed';
  alert('❌ ' + message);
});

  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register New User</h2>
      <input name="username" placeholder="Username" onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
      <select name="role" onChange={handleChange}>
  <option value="admin">Admin</option>
  <option value="doctor">Doctor</option>
  <option value="receptionist">Receptionist</option>
</select>

      <button type="submit">Register</button>
    </form>
  );
}

export default Register;
