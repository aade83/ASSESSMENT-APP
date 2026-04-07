const mongoose = require('mongoose');

const thoughtSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  originalThought: { 
    type: String, 
    required: true 
  },
  distortionType: { 
    type: String, 
    required: true 
  },
  balancedThought: { 
    type: String, 
    required: true 
  },
  date: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Thought', thoughtSchema);