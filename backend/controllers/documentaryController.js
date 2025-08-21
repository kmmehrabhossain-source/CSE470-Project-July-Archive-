// In backend/controllers/documentaryController.js

const Documentary = require('../models/documentaryModel');

const getDocumentaries = async (req, res) => {
  const documentaries = await Documentary.find().sort({ createdAt: -1 });
  res.status(200).json(documentaries);
};

const createDocumentary = async (req, res) => {
  const { title, madeBy, link } = req.body;

  if (!title || !madeBy || !link) {
    res.status(400).json({ message: 'Please add all fields' });
    return;
  }

  const documentary = await Documentary.create({
    title,
    madeBy,
    link,
    user: req.user.id,
  });

  res.status(201).json(documentary);
};

module.exports = {
  getDocumentaries,
  createDocumentary,
};