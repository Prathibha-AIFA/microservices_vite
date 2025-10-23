const express = require('express');
const router = express.Router();
const Schedule = require('../models/Schedule');

// GET all schedule entries
router.get('/', async (req, res) => {
  try {
    const schedule = await Schedule.find();
    res.json(schedule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new schedule entry
router.post('/', async (req, res) => {
  try {
    const schedule = new Schedule({ time: req.body.time, event: req.body.event });
    const savedSchedule = await schedule.save();
    res.json(savedSchedule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update schedule entry
router.put('/:id', async (req, res) => {
  try {
    const updatedSchedule = await Schedule.findByIdAndUpdate(
      req.params.id,
      { time: req.body.time, event: req.body.event },
      { new: true }
    );
    res.json(updatedSchedule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE schedule entry
router.delete('/:id', async (req, res) => {
  try {
    await Schedule.findByIdAndDelete(req.params.id);
    res.json({ message: 'Schedule entry deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
