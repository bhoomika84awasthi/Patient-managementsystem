import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PatientList from './pages/PatientList';
import PatientForm from './pages/PatientForm';
import AppointmentList from './pages/AppointmentList';
import Login from './pages/Login';
import Register from './pages/Register';
import AddAppointment from './pages/AddAppointment';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/patients" element={<PatientList />} />
        <Route path="/patients/new" element={<PatientForm />} />
        <Route path="/appointments" element={<AppointmentList />} />
        <Route path="/appointments/new" element={<AddAppointment />} />
      </Routes>
    </Router>
  );
}

export default App;
