const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  // Using String for userId to match the "69d3987" format you used in frontend
  userId: { 
    type: String, 
    required: true 
  },
  // Renamed to assessmentType to match your frontend <select> menu
  assessmentType: { 
    type: String, 
    required: true,
    enum: ['Technical Interview', 'Cognitive Ability', 'Coding Challenge', 'Behavioral Assessment']
  },
  date: { 
    type: String, 
    required: true 
  }, 
  // Renamed from timeSlot to time to match your frontend state
  time: { 
    type: String, 
    required: true 
  }, 
  // Status of the assessment (e.g., Scheduled, In Progress, Completed)
  status: { 
    type: String, 
    default: "Scheduled",
    enum: ['Scheduled', 'In Progress', 'Completed', 'Cancelled']
  },
  // Added a field for the assessment results later
  score: {
    type: Number,
    default: 0
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Booking', bookingSchema);