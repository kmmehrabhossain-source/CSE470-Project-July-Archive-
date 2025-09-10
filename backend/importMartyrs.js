const mongoose = require('mongoose');
const Martyr = require('./models/martyrModel');
const martyrs = require('./martyrs.json');
require('dotenv').config();

async function importData() {
  await mongoose.connect(process.env.MONGO_URI);
  await Martyr.deleteMany({});
  await Martyr.insertMany(martyrs);
  console.log('Martyrs imported!');
  process.exit();
}

importData();