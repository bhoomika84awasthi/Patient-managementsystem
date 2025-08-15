import React, { useEffect, useState } from 'react';
import axios from 'axios';

function PatientList() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in to view patients.');
      window.location.href = '/login';
      return;
    }

    axios.get('http://localhost:5000/api/patients', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => setPatients(res.data))
      .catch(err => {
        console.error('❌ Failed to load patients:', err.message);
        alert('Session expired. Please log in again.');
        localStorage.clear();
        window.location.href = '/login';
      });
  }, []);

  return (
    <div className="container">
      <h2>👨‍⚕️ Patient List</h2>
      {patients.length === 0 ? (
        <p>No patients found.</p>
      ) : (
        <ul>
          {patients.map(p => (
            <li key={p._id}>
              <strong>{p.name}</strong> — {p.age} yrs — {p.gender}<br />
              📞 {p.contact} | 📍 {p.address}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PatientList;
