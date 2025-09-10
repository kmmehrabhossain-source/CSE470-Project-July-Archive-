// @desc    Authenticate admin
// @route   POST /api/admin/login
// @access  Public
exports.loginAdmin = (req, res) => {
  const { password } = req.body;

  // IMPORTANT: In a real-world app, this should be a hashed password from a database.
  // For this project, a simple string comparison is okay.
  if (password === 'july123') {
    res.status(200).json({ message: 'Admin authenticated successfully' });
  } else {
    res.status(401).json({ message: 'Invalid password' });
  }
};
