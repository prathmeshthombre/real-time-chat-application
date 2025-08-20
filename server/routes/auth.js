const express = require('express');
const router = express.Router();

// In-memory user store (for demo only)
const users = [];

// Register route
router.post('/register', (req, res) => {
  const { username, password } = req.body;
  const userExists = users.find(u => u.username === username);
  if (userExists) return res.status(400).json({ message: 'User already exists' });

  users.push({ username, password });
  res.status(201).json({ message: 'Registered successfully' });
});

// Login route
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  res.status(200).json({ message: 'Login successful', username });
});

module.exports = router;
