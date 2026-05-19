// src/controllers/communityController.js
// This controller handles community-specific actions beyond the recipe controller.
// It can be extended with posts, tips, challenges, etc.
const Recipe = require('../models/Recipe');

// @desc    Get trending community recipes (most liked this week)
// @route   GET /api/community/trending
// @access  Public
const getTrending = async (req, res) => {
  try {
    const recipes = await Recipe.find({ isCommunity: true })
      .sort({ likes: -1 })
      .limit(6)
      .populate('author', 'name');
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get recent community recipes
// @route   GET /api/community/recent
// @access  Public
const getRecent = async (req, res) => {
  try {
    const recipes = await Recipe.find({ isCommunity: true })
      .sort({ createdAt: -1 })
      .limit(12)
      .populate('author', 'name');
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getTrending, getRecent };
