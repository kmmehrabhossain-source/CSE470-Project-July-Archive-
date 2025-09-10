const express = require('express');
const router = express.Router();
const { createEvent, getEvents, getEventById } = require('../controllers/eventController');

router.post('/', createEvent);      // Submit event
router.get('/', getEvents);         // Get all events
router.get('/:id', getEventById);   // Get one event

module.exports = router;