const express = require('express');
const router = express.Router();
const { createSuggestion, getSuggestions } = require('../controllers/suggestionController');
const { protect } = require('../middleware/authMiddleware');

// Any logged-in user can create a suggestion
router.post('/', protect, createSuggestion);

// Only a protected route can get all suggestions
// (We will handle admin access on the frontend)
router.get('/', protect, getSuggestions);

module.exports = router;