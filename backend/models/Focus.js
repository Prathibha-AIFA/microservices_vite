const mongoose = require('mongoose');

const focusSchema = new mongoose.Schema({
  timer: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Focus', focusSchema);
