const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  time: String,
  event: String
}, { timestamps: true });

module.exports = mongoose.model('Schedule', scheduleSchema);
