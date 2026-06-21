const express = require('express');
const { body } = require('express-validator');
const bookingController = require('../controllers/BookingController');
const authMiddleware = require('../middleware/AuthMiddleware');
const validateInput = require('../middleware/ValidateInput');

const router = express.Router();

// POST /bookings
router.post(
  '/',
  authMiddleware,
  [
    body('showId').notEmpty().withMessage('Show ID is required'),
    body('seatsBooked')
      .isInt({ min: 1 })
      .withMessage('Seats booked must be a positive integer'),
  ],
  validateInput,
  bookingController.createBooking
);

// GET /bookings
router.get('/', authMiddleware, bookingController.getBookings);

// DELETE /bookings/:id
router.delete('/:id', authMiddleware, bookingController.deleteBooking);

module.exports = router;
