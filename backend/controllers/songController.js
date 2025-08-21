// In backend/controllers/songController.js

const Song = require('../models/songModel');
const User = require('../models/userModel');

const getSongs = async (req, res) => {
  const songs = await Song.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.status(200).json(songs);
};

const createSong = async (req, res) => {
  if (!req.body.title || !req.body.singer || !req.body.youtubeLink) {
    res.status(400).json({ message: 'Please add all fields' });
    return;
  }

  const song = await Song.create({
    title: req.body.title,
    singer: req.body.singer,
    youtubeLink: req.body.youtubeLink,
    user: req.user.id,
  });

  res.status(201).json(song);
};

module.exports = {
  getSongs,
  createSong,
};