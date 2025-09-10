// In backend/server.js

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false })); 

app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/songs', require('./routes/songRoutes'));
app.use('/api/documentaries', require('./routes/documentaryRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));
app.use('/api/books', require('./routes/bookRoutes'));
app.use('/api/martyrs', require('./routes/martyrRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));

// --- Add the new suggestion and admin routes ---
app.use('/api/suggestions', require('./routes/suggestionRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('SUCCESS: MongoDB Connection is successful!');
  } catch (error) {
    console.error('FAILED: MongoDB Connection has failed.');
    console.error(error.message);
    process.exit(1);
  }
};

connectDB();

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));