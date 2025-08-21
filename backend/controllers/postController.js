// In backend/controllers/postController.js

const Post = require('../models/postModel');

const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Server Error: Could not fetch posts' });
  }
};

const createPost = async (req, res) => {
  try {
    const { title, opinion, writtenBy } = req.body;

    if (!title || !opinion || !writtenBy) {
      // This ensures a JSON response with a message property
      return res.status(400).json({ message: 'Please add all fields' });
    }

    const post = await Post.create({
      title,
      opinion,
      writtenBy,
      user: req.user.id,
    });

    res.status(201).json(post);
  } catch (error) {
    // This is a general catch-all for any other unexpected errors
    res.status(500).json({ message: 'Server Error: Could not create post' });
  }
};

module.exports = {
  getPosts,
  createPost,
};