// src/controllers/recipeController.js
const Recipe = require('../models/Recipe');
const Review = require('../models/Review');

// @desc    Get all community recipes
// @route   GET /api/recipes
// @access  Public
const getRecipes = async (req, res) => {
  try {
    const { tag, difficulty, sort } = req.query;
    const filter = { isCommunity: true };
    if (tag) filter.tags = tag;
    if (difficulty) filter.difficulty = difficulty;

    const sortOption = sort === 'popular' ? { likes: -1 } : { createdAt: -1 };
    const recipes = await Recipe.find(filter).populate('author', 'name').sort(sortOption);
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single recipe with reviews
// @route   GET /api/recipes/:id
// @access  Public
const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate('author', 'name');
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    const reviews = await Review.find({ recipe: recipe._id }).populate('user', 'name');
    res.json({ ...recipe.toObject(), reviews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a community recipe
// @route   POST /api/recipes
// @access  Private
const createRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.create({
      ...req.body,
      author: req.user._id,
      isCommunity: true,
      image: req.file?.path || '',
    });
    res.status(201).json(recipe);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Toggle like on a recipe
// @route   PUT /api/recipes/:id/like
// @access  Private
const toggleLike = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });

    const liked = recipe.likes.includes(req.user._id);
    if (liked) {
      recipe.likes = recipe.likes.filter(id => id.toString() !== req.user._id.toString());
    } else {
      recipe.likes.push(req.user._id);
    }
    await recipe.save();
    res.json({ likes: recipe.likes.length, liked: !liked });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a review to a recipe
// @route   POST /api/recipes/:id/reviews
// @access  Private
const addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const review = await Review.create({
      recipe: req.params.id,
      user: req.user._id,
      rating,
      comment,
    });
    await review.populate('user', 'name');
    res.status(201).json(review);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'You have already reviewed this recipe' });
    }
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRecipes, getRecipeById, createRecipe, toggleLike, addReview };
