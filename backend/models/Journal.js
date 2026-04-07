const mongoose = require('mongoose');

const journalSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true 
  },
  mood: { type: String, required: true }, // Emoji or label
  note: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Journal', journalSchema);