const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema({
  // This connects the assessment to a specific User ID in the database
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true 
  },
  assessmentName: String,
  score: Number,
  category: String,
  dateTaken: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Assessment', assessmentSchema);