// src/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, login, getMe, updatePreferences } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { registerRules, loginRules, validate } = require('../validations/authValidation');

// POST /api/auth/register — create account (with input validation)
router.post('/register', registerRules, validate, register);

// POST /api/auth/login — login and get token (with input validation)
router.post('/login', loginRules, validate, login);

// GET /api/auth/me — get current user (protected)
router.get('/me', protect, getMe);

// PUT /api/auth/preferences — update preferences (protected)
router.put('/preferences', protect, updatePreferences);

module.exports = router;
