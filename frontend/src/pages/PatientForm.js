import React, { useState } from 'react';
import axios from 'axios';

function PatientForm() {
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    contact: '',
    address: '',
    medicalHistory: []
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();

    const token = localStorage.getItem('token');
    if (!token) {
      alert('❌ No token found. Please login.');
      return;
    }

    axios.post('http://localhost:5000/api/patients', form, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(() => alert('✅ Patient added'))
    .catch(err => {
      console.error(err);
      alert('❌ Error: ' + (err.response?.data?.message || err.message));
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Patient</h2>
      <input name="name" placeholder="Full Name" onChange={handleChange} required />
      <input name="age" placeholder="Age" type="number" onChange={handleChange} required />
      <input name="gender" placeholder="Gender" onChange={handleChange} required />
      <input name="contact" placeholder="Contact Number" onChange={handleChange} required />
      <input name="address" placeholder="Address" onChange={handleChange} required />
      <button type="submit">Submit</button>
    </form>
  );
}

export default PatientForm;
