// In backend/controllers/bookController.js

const Book = require('../models/bookModel');
const axios = require('axios');
const cheerio = require('cheerio');

const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: 'Server Error: Could not fetch books' });
  }
};

const createBook = async (req, res) => {
  try {
    const { title, author, link, summary, imageUrl } = req.body;
    if (!title || !author || !link) {
      return res.status(400).json({ message: 'Please add all required fields' });
    }
    const book = await Book.create({
      title,
      author,
      link,
      summary,
      imageUrl,
      user: req.user.id,
    });
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: 'Server Error: Could not create book' });
  }
};

const scrapeBookData = async (req, res) => {
  const { url } = req.body;
  if (!url) { return res.status(400).json({ message: 'URL is required' }); }

  try {
    const response = await axios.get(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' }
    });
    const html = response.data;
    const $ = cheerio.load(html);

    const title = $('h1.bookTitle_bookName__B4CEH').text().trim();
    const author = $('p.bookTitle_authorName__HoSND a').text().trim();
    const imageUrl = $('img.lookInside_bookImage__a4vPG').attr('src');

    if (!title || !author) {
      return res.status(404).json({ message: 'Could not find title or author on the page.' });
    }

    res.status(200).json({ title, author, imageUrl });

  } catch (error) {
    console.error('Scraping failed:', error);
    res.status(500).json({ message: 'Failed to scrape data from the provided link.' });
  }
};

module.exports = {
  getBooks,
  createBook,
  scrapeBookData,
};