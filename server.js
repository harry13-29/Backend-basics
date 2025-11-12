// server.js

const express = require('express');
const app = express();
const PORT = 5000;

// -------------------------------
// Middleware 1: Logging Middleware
// -------------------------------
const loggerMiddleware = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
};

// Apply the logger middleware globally
app.use(loggerMiddleware);

// -------------------------------
// Middleware 2: Bearer Token Authentication
// -------------------------------
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ message: 'Missing Authorization header' });
  }

  const token = authHeader.split(' ')[1]; // Format: "Bearer mysecrettoken"

  if (token === 'mysecrettoken') {
    next(); // Token valid → continue to protected route
  } else {
    return res.status(403).json({ message: 'Invalid or missing Bearer token' });
  }
};

// -------------------------------
// Routes
// -------------------------------

// Public Route
app.get('/public', (req, res) => {
  res.json({ message: 'This is a public route — accessible by anyone.' });
});

// Protected Route (requires valid Bearer token)
app.get('/protected', authMiddleware, (req, res) => {
  res.json({
    message: 'Access granted! You have reached the protected route.',
    status: 'Success',
  });
});

// Default route
app.get('/', (req, res) => {
  res.send('Middleware and Bearer Token Authentication API is running 🚀');
});

// -------------------------------
// Start Server
// -------------------------------
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
