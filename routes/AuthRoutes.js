const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/AuthController');
const validateInput = require('../middleware/ValidateInput');

const router = express.Router();

// POST /auth/register
router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
    body('phone').notEmpty().withMessage('Phone is required'),
  ],
  validateInput,
  authController.register
);

// POST /auth/login
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validateInput,
  authController.login
);

// GET /auth/user/:id
const authMiddleware = require('../middleware/AuthMiddleware');
router.get(
  '/user/:id',
  authMiddleware,
  authController.getUserById
);

// PUT /auth/user/:id
router.put(
  '/user/:id',
  authMiddleware,
  [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('email').optional().isEmail().withMessage('Valid email is required'),
    body('phone').optional().notEmpty().withMessage('Phone cannot be empty'),
    body('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  validateInput,
  authController.updateUser
);

// DELETE /auth/user/:id
router.delete(
  '/user/:id',
  authMiddleware,
  authController.deleteUser
);

module.exports = router;
