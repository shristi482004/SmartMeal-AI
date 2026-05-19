// src/routes/recipeRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { getRecipes, getRecipeById, createRecipe, toggleLike, addReview } = require('../controllers/recipeController');
const { protect } = require('../middleware/authMiddleware');

// Multer setup for image uploads (stores in /uploads folder temporarily)
// For production: use Cloudinary — see config/cloudinary.js
const upload = multer({ dest: 'uploads/' });

router.get('/', getRecipes);
router.get('/:id', getRecipeById);
router.post('/', protect, upload.single('image'), createRecipe);
router.put('/:id/like', protect, toggleLike);
router.post('/:id/reviews', protect, addReview);

module.exports = router;
