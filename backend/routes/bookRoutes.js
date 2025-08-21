// In backend/routes/bookRoutes.js

const express = require('express');
const router = express.Router();
const { getBooks, createBook, scrapeBookData } = require('../controllers/bookController');
const { protect } = require('../middleware/authMiddleware');

// The existing routes for getting the list and creating a book
router.route('/').get(protect, getBooks).post(protect, createBook);

// The new route specifically for scraping
router.post('/scrape', protect, scrapeBookData);

module.exports = router;