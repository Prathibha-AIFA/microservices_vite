const express = require('express');
const router = express.Router();
const Focus = require('../models/Focus');

// GET current timer state
router.get('/', async (req, res) => {
  try {
    const focus = await Focus.findOne(); // assume single document for simplicity
    res.json(focus || { timer: 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST / PUT timer state (start / update timer)
router.post('/', async (req, res) => {
  try {
    let focus = await Focus.findOne();
    if (!focus) {
      focus = new Focus({ timer: req.body.timer || 0 });
    } else {
      focus.timer = req.body.timer;
    }
    const savedFocus = await focus.save();
    res.json(savedFocus);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE reset timer
router.delete('/', async (req, res) => {
  try {
    await Focus.deleteMany();
    res.json({ message: 'Timer reset' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
