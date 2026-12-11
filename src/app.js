const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Import Route Files
const studentRoutes = require('./routes/student.routes');
const courseRoutes = require('./routes/course.routes');
const trainerRoutes = require('./routes/trainer.routes');
const taskRoutes = require('./routes/task.routes');

// Register Routes
app.use('/api/students', studentRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/trainers', trainerRoutes);
app.use('/api/tasks', taskRoutes);

// Root Route
app.get('/', (req, res) => {
  res.send('Backend Server Running');
});

module.exports = app;