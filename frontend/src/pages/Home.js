import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Home() {
  const [patientCount, setPatientCount] = useState(0);
  const [appointmentCount, setAppointmentCount] = useState(0);
  const [appointmentsToday, setAppointmentsToday] = useState(0);
  const [recentPatients, setRecentPatients] = useState([]);
  const [expandedPatient, setExpandedPatient] = useState(null);
  const [patientAppointments, setPatientAppointments] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in');
      window.location.href = '/login';
      return;
    }

    axios.get('http://localhost:5000/api/patients', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      setPatientCount(res.data.length);
      setRecentPatients(res.data.slice(-5).reverse());
    });

    axios.get('http://localhost:5000/api/appointments', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      const all = res.data;
      const today = new Date().toISOString().split('T')[0];
      const active = all.filter(a => a.status.toLowerCase() !== 'cancelled');
      const todayCount = active.filter(a => a.date.startsWith(today)).length;
      setAppointmentCount(active.length);
      setAppointmentsToday(todayCount);
    });
  }, []);

  const togglePatientDetails = async (patientId) => {
    if (expandedPatient === patientId) {
      setExpandedPatient(null);
      return;
    }

    const token = localStorage.getItem('token');
    try {
      const res = await axios.get(`http://localhost:5000/api/patients/${patientId}/details`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setPatientAppointments(res.data.appointments);
      setExpandedPatient(patientId);
    } catch (err) {
      console.error('Error loading patient details:', err.message);
      alert('Could not load patient details');
    }
  };

  return (
    <div className="container">
      <h2>📊 Dashboard</h2>

      <div style={{ display: 'flex', gap: '20px', marginTop: '20px', flexWrap: 'wrap' }}>
        <div className="card"><h3>Total Patients</h3><p>{patientCount}</p></div>
        <div className="card"><h3>Total Appointments</h3><p>{appointmentCount}</p></div>
        <div className="card"><h3>Today’s Appointments</h3><p>{appointmentsToday}</p></div>
      </div>

      <div style={{ marginTop: '40px' }}>
        <h3>🧾 Recently Added Patients</h3>
        <ul>
          {recentPatients.map(p => (
            <li key={p._id}>
              <button
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#007bff',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
                onClick={() => togglePatientDetails(p._id)}
              >
                {p.name}
              </button>
              <span> – {p.age} yrs – {p.gender}</span>

              {expandedPatient === p._id && (
                <div style={{ marginTop: '10px', paddingLeft: '15px', borderLeft: '3px solid #007bff' }}>
                  <h4>Appointments:</h4>
                  {patientAppointments.length === 0 ? (
                    <p>No appointments found.</p>
                  ) : (
                    <ul>
                      {patientAppointments.map(a => (
                        <li key={a._id}>
                          🩺 <strong>Doctor:</strong> {a.doctor}<br />
                          📅 <strong>Date:</strong> {new Date(a.date).toLocaleString()}<br />
                          📌 <strong>Status:</strong> {a.status}<br />
                          📝 <strong>Problem:</strong> {a.notes || 'N/A'}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Home;
