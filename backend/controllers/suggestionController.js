const Suggestion = require('../models/suggestionModel');

// @desc    Create a new suggestion
// @route   POST /api/suggestions
// @access  Private (users must be logged in)
exports.createSuggestion = async (req, res) => {
  try {
    if (!req.body.text) {
      res.status(400);
      throw new Error('Suggestion text is required');
    }
    const suggestion = await Suggestion.create({ text: req.body.text });
    res.status(201).json(suggestion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all suggestions
// @route   GET /api/suggestions
// @access  Private (meant for admin)
exports.getSuggestions = async (req, res) => {
  try {
    // Sort by newest first
    const suggestions = await Suggestion.find().sort({ createdAt: -1 });
    res.status(200).json(suggestions);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};