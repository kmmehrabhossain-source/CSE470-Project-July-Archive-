// In backend/routes/userRoutes.js

const express = require('express');
const router = express.Router();
// --- Import both functions ---
const { registerUser, loginUser } = require('../controllers/userController');

// This route handles POST requests to /api/users
router.post('/', registerUser);

// --- This new route handles POST requests to /api/users/login ---
router.post('/login', loginUser);

module.exports = router;