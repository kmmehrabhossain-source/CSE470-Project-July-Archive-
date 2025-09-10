const mongoose = require('mongoose');

const suggestionSchema = new mongoose.Schema({
  text: { 
    type: String, 
    required: [true, 'Suggestion text cannot be empty'] 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Suggestion', suggestionSchema);