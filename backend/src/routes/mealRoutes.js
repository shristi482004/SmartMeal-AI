// src/routes/mealRoutes.js
const express = require('express');
const router = express.Router();
const { generate, getMyPlans, getPlanById, toggleSave, toggleFavorite, deletePlan } = require('../controllers/mealController');
const { protect } = require('../middleware/authMiddleware');

// All routes require authentication
router.use(protect);

// POST /api/meals/generate — generate AI meal plan
router.post('/generate', generate);

// GET /api/meals — get all user's meal plans
router.get('/', getMyPlans);

// GET /api/meals/:id — get single plan
router.get('/:id', getPlanById);

// PUT /api/meals/:id/save — save plan with title
router.put('/:id/save', toggleSave);

// PUT /api/meals/:id/favorite — toggle favorite
router.put('/:id/favorite', toggleFavorite);

// DELETE /api/meals/:id — delete plan
router.delete('/:id', deletePlan);

module.exports = router;
