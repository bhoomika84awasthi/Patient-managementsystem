import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AppointmentList() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      alert('⚠️ You must be logged in to view appointments.');
      window.location.href = '/login';
      return;
    }

    axios.get('http://localhost:5000/api/appointments', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => setAppointments(res.data))
      .catch(err => {
        console.error('❌ Fetch error:', err.response?.data || err.message);
        alert('Session expired or unauthorized. Please log in again.');
        localStorage.clear();
        window.location.href = '/login';
      });
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    const token = localStorage.getItem('token');

    try {
      const response = await axios.put(
        `http://localhost:5000/api/appointments/${id}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const updated = response.data;
      setAppointments(prev =>
        prev.map(app => (app._id === updated._id ? updated : app))
      );
      alert('✅ Status updated successfully.');
    } catch (err) {
      console.error('❌ Update error:', err.response?.data || err.message);
      alert('❌ Failed to update status. Make sure you are logged in.');
    }
  };

  return (
    <div className="container">
      <h2>📋 Appointment List</h2>

      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        appointments.map(app => (
          <div key={app._id} className="card" style={{ marginBottom: '1rem' }}>
            <p><strong>Patient:</strong> {app.patient?.name || 'N/A'}</p>
            <p><strong>Doctor:</strong> {app.doctor}</p>
            <p><strong>Date:</strong> {new Date(app.date).toLocaleString()}</p>

            <label htmlFor={`status-${app._id}`}><strong>Status:</strong></label>
            <select
              id={`status-${app._id}`}
              value={app.status}
              onChange={(e) => handleStatusChange(app._id, e.target.value)}
              style={{ marginLeft: '10px' }}
            >
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
}

export default AppointmentList;
