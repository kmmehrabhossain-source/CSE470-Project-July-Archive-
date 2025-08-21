// In backend/routes/songRoutes.js

const express = require('express');
const router = express.Router();
const { getSongs, createSong } = require('../controllers/songController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getSongs).post(protect, createSong);

module.exports = router;