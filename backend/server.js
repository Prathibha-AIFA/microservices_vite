const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const tasksRouter = require('./routes/tasks');
const notesRouter = require('./routes/notes');
const scheduleRouter = require('./routes/schedule');
const focusRouter = require('./routes/focus');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/tasks', tasksRouter);
app.use('/notes', notesRouter);
app.use('/schedule', scheduleRouter);
app.use('/focus', focusRouter);

app.get('/', (req, res) => {
  res.send('Smart Daily Planner API is running 🚀');
});

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch(err => console.error('MongoDB connection error:', err));
