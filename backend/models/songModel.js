// In backend/models/songModel.js

const mongoose = require('mongoose');

const songSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: [true, 'Please add a song title'],
    },
    singer: {
      type: String,
      required: [true, 'Please add a singer name'],
    },
    youtubeLink: {
      type: String,
      required: [true, 'Please add a YouTube link'],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Song', songSchema);