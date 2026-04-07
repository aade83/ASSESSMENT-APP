const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true 
  },
  date: { 
    type: String, // Store as "YYYY-MM-DD" for easy daily lookup
    required: true 
  },
  checklist: [
    {
      task: String,
      completed: { type: Boolean, default: false }
    }
  ]
});

module.exports = mongoose.model('Goal', goalSchema);