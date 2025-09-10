const express = require('express');
const router = express.Router();
const { getMartyrs } = require('../controllers/martyrController');

router.get('/', getMartyrs);

module.exports = router;