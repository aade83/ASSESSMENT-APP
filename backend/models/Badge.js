const mongoose = require('mongoose');

const badgeSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true 
  },
  badgeType: { type: String, required: true }, // e.g., "7-Day Streak", "Goal Master"
  icon: String,
  dateEarned: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Badge', badgeSchema);