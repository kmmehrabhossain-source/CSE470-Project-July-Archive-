// In backend/models/postModel.js

const mongoose = require('mongoose');

const postSchema = mongoose.Schema(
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
    opinion: {
      type: String,
      required: [true, 'Please add an opinion'],
    },
    writtenBy: {
      type: String,
      required: [true, 'Please add who wrote this'],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Post', postSchema);