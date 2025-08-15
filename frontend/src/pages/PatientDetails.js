import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function PatientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login');
      navigate('/login');
      return;
    }

    axios.get(`http://localhost:5000/api/patients/${id}/details`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => setData(res.data))
    .catch(err => {
      alert('Failed to load patient data');
      console.error(err);
    });
  }, [id, navigate]);

  if (!data) return <p>Loading...</p>;

  const { patient, appointments } = data;

  return (
    <div className="container">
      <h2>🧑 Patient Details</h2>
      <p><strong>Name:</strong> {patient.name}</p>
      <p><strong>Age:</strong> {patient.age}</p>
      <p><strong>Gender:</strong> {patient.gender}</p>

      <h3 style={{ marginTop: '2rem' }}>🩺 Appointments</h3>
      <ul>
        {appointments.map(app => (
          <li key={app._id} style={{ marginBottom: '1rem' }}>
            <p><strong>Doctor:</strong> {app.doctor}</p>
            <p><strong>Date:</strong> {new Date(app.date).toLocaleString()}</p>
            <p><strong>Status:</strong> {app.status}</p>
            <p><strong>Problem (Notes):</strong> {app.notes || 'No notes provided'}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PatientDetails;
