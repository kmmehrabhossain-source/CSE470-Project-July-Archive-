// In backend/models/documentaryModel.js

const mongoose = require('mongoose');

const documentarySchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: [true, 'Please add a title'],
    },
    madeBy: {
      type: String,
      required: [true, 'Please add who made this'],
    },
    link: {
      type: String,
      required: [true, 'Please add a link'],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Documentary', documentarySchema);