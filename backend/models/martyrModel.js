const mongoose = require('mongoose');

const martyrSchema = new mongoose.Schema({
  name: String,
  picture: String,
  occupation: String,
  district: String,
  dateOfShahadah: String
});

module.exports = mongoose.model('Martyr', martyrSchema);