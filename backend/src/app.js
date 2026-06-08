const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const { errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Security Middlewares
app.use(helmet()); // Sets various HTTP headers for security
app.use(cors()); // Enables Cross-Origin Resource Sharing

// Logging Middleware
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Static Folder for uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Root Route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to Sentinel Vision Ledger API' });
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));
app.use('/api/teachers', require('./routes/teacherRoutes'));
// app.use('/api/blockchain', require('./routes/blockchainRoutes'));
// app.use('/api/analytics', require('./routes/analyticsRoutes'));

// Error Handling Middleware
app.use(errorHandler);

module.exports = app;
