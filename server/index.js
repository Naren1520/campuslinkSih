const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json({ extended: false }));

const PORT = process.env.PORT || 5001;

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Smart Campus Portal Backend Running' });
});

// Example API endpoints
app.get('/api/announcements', (req, res) => {
  res.json([
    { id: 1, title: 'Welcome to Fall Semester 2025', content: 'Classes begin September 1st' },
    { id: 2, title: 'Campus WiFi Upgrade', content: 'Network maintenance scheduled for next weekend' }
  ]);
});

app.get('/api/events', (req, res) => {
  res.json([
    { id: 1, title: 'Freshers Welcome', date: '2025-09-30', location: 'Main Auditorium' },
    { id: 2, title: 'Tech Symposium', date: '2025-10-15', location: 'Engineering Block' }
  ]);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
