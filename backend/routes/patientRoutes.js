const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const verifyToken = require('../middleware/authMiddleware');
const { getAllPatients, createPatient } = require('../controllers/patientController');

// GET all patients (secured)
router.get('/', verifyToken, getAllPatients);

// POST new patient (secured)
router.post('/', verifyToken, createPatient);

// GET specific patient + their appointments
router.get('/:id/details', verifyToken, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    const appointments = await Appointment.find({ patient: req.params.id });

    res.json({ patient, appointments });
  } catch (err) {
    console.error('❌ Error fetching patient details:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
