// In backend/controllers/userController.js

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/userModel'); // We need our User model

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
const registerUser = async (req, res) => {
  try {
    // Get the name, email, and password from the request body
    const { name, email, password } = req.body;

    // --- 1. Validation ---
    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Please add all fields');
    }

    // --- 2. Check if user already exists ---
    const userExists = await User.findOne({ email });

    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    // --- 3. Hash the password ---
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // --- 4. Create the user in the database ---
    const user = await User.create({
      name,
      email,
      password: hashedPassword, // Store the hashed password, not the original
    });

    // --- 5. Respond with user data if created successfully ---
    if (user) {
      res.status(201).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id), // Send a token back for login
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) {
    // This sends back the error message we created above
    res.json({ message: error.message });
  }
};


// ==========================================================
// NEW LOGIN FUNCTION ADDED HERE
// ==========================================================
// @desc    Authenticate a user (Login)
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });

        // Check if user exists and if passwords match
        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user.id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            res.status(400);
            throw new Error('Invalid credentials');
        }
    } catch (error) {
        res.json({ message: error.message });
    }
};


// --- Helper function to generate a JWT ---
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// --- Update exports to include the new function ---
module.exports = {
  registerUser,
  loginUser, // <-- THIS IS NEW
};