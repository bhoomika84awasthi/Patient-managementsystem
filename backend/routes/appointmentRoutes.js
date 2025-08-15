const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const verifyToken = require('../middleware/authMiddleware');

// GET all appointments (protected)
router.get('/', verifyToken, async (req, res) => {
  try {
    const appointments = await Appointment.find().populate('patient');
    res.json(appointments);
  } catch (err) {
    console.error('❌ Failed to fetch appointments:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST new appointment (protected)
router.post('/', verifyToken, async (req, res) => {
  try {
    const { patient, doctor, date, status, notes } = req.body;
    console.log('📥 Appointment payload:', { patient, doctor, date, status, notes });

    const appointment = new Appointment({
      patient,
      doctor,
      date: new Date(date), // Ensure valid Date object
      status,
      notes
    });

    await appointment.save();
    res.status(201).json({ message: '✅ Appointment created', appointment });
  } catch (err) {
    console.error('❌ Error creating appointment:', err.message);
    res.status(500).json({ message: err.message });
  }
});

// PUT update appointment status
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    console.error('❌ Failed to update status:', err.message);
    res.status(500).json({ error: 'Failed to update status' });
  }
});

module.exports = router;
