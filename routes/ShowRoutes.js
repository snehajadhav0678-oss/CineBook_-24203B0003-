const express = require('express');
const { body } = require('express-validator');
const showController = require('../controllers/ShowController');
const authMiddleware = require('../middleware/AuthMiddleware');
const validateInput = require('../middleware/ValidateInput');

const router = express.Router();

// POST /shows
router.post(
  '/',
  authMiddleware,
  [
    body('movieId').notEmpty().withMessage('Movie ID is required'),
    body('showTime').isISO8601().withMessage('Valid show time is required'),
    body('theater').notEmpty().withMessage('Theater is required'),
    body('seats').isInt({ min: 1 }).withMessage('Seats must be a positive integer'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  ],
  validateInput,
  showController.createShow
);

// GET /shows
router.get('/', showController.getShows);

module.exports = router;
