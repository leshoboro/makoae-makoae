const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/students');
const lecturerRoutes = require('./routes/lecturers');
const facultyRoutes = require('./routes/faculty');
const reportRoutes = require('./routes/reports');
const courseRoutes = require('./routes/courses');

// Import middleware
const errorHandler = require('./middleware/errorMiddleware');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/lecturers', lecturerRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/courses', courseRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    message: 'LUCT System API is running', 
    timestamp: new Date().toISOString() 
  });
});

// Error handler middleware
app.use(errorHandler);

// Handle undefined routes
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(\Server is running on port \\);
  console.log(\Environment: \\);
});
