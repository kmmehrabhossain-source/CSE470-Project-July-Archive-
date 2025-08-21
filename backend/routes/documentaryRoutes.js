// In backend/routes/documentaryRoutes.js

const express = require('express');
const router = express.Router();
const { getDocumentaries, createDocumentary } = require('../controllers/documentaryController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getDocumentaries).post(protect, createDocumentary);

module.exports = router;