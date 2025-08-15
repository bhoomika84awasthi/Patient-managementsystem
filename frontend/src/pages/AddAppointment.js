import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AddAppointment() {
  const [form, setForm] = useState({
    patient: '',
    doctor: '',
    date: '',
    status: 'pending',
    notes: ''
  });

  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:5000/api/patients', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setPatients(res.data))
    .catch(err => console.error('❌ Error loading patients:', err));
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    axios.post('http://localhost:5000/api/appointments', form, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(() => alert('✅ Appointment added'))
    .catch(err => alert(`❌ Error: ${err.response?.data?.message || err.message}`));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Appointment</h2>

      <select name="patient" onChange={handleChange} required>
        <option value="">Select Patient</option>
        {patients.map(p => (
          <option key={p._id} value={p._id}>{p.name}</option>
        ))}
      </select>

      <input name="doctor" placeholder="Doctor Name" onChange={handleChange} required />
      <input type="datetime-local" name="date" onChange={handleChange} required />

      <select name="status" onChange={handleChange}>
        <option value="pending">Pending</option>
        <option value="confirmed">Confirmed</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <textarea name="notes" placeholder="Symptoms or Notes" onChange={handleChange} />
      <button type="submit">Save Appointment</button>
    </form>
  );
}

export default AddAppointment;
