const mongoose = require('mongoose');

const breathingLogSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true 
  },
  technique: { type: String, required: true }, // Box or 4-7-8
  durationSeconds: { type: Number, default: 60 },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('BreathingLog', breathingLogSchema);