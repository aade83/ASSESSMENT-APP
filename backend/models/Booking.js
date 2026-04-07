const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: String,
  userEmail: String,
  date: { type: String, required: true }, // e.g., "2026-04-10"
  timeSlot: { type: String, required: true }, // e.g., "10:00 AM"
  type: { type: String, default: "Video Call" },
  status: { type: String, default: "Confirmed" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);