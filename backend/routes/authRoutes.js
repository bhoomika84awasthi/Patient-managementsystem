// backend/routes/authRoutes.js

const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// 🔐 Login route
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  console.log("🔐 Login attempt:", username);

  const user = await User.findOne({ username });
  if (!user) {
    console.log("❌ User not found");
    return res.status(401).json({ message: 'User not found' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    console.log("❌ Password mismatch");
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  console.log("✅ Login success:", user.username);
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

  res.json({ token, role: user.role });
});

// 📝 Registration route
router.post('/register', async (req, res) => {
  try {
    const { username, password, role } = req.body;

    if (!username || !password || !role) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const newUser = new User({ username, password, role });
    await newUser.save();
    console.log("✅ User registered:", username);
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error("❌ Registration error:", err.message);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
