const express = require('express');
const { body } = require('express-validator');
const movieController = require('../controllers/MovieController');
const authMiddleware = require('../middleware/AuthMiddleware');
const validateInput = require('../middleware/ValidateInput');

const router = express.Router();

// POST /movies
router.post(
  '/',
  authMiddleware,
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('genre').notEmpty().withMessage('Genre is required'),
    body('duration')
      .isInt({ min: 1 })
      .withMessage('Duration must be a positive integer'),
    body('releaseDate').isISO8601().withMessage('Valid release date is required'),
    body('language').notEmpty().withMessage('Language is required'),
    body('rating')
      .isFloat({ min: 0, max: 10 })
      .withMessage('Rating must be between 0 and 10'),
  ],
  validateInput,
  movieController.createMovie
);

// GET /movies
router.get('/', movieController.getMovies);

// GET /movies/:id
router.get('/:id', movieController.getMovieById);

// DELETE /movies/:id
router.delete(
  '/:id',
  authMiddleware,
  movieController.deleteMovie
);

module.exports = router;
