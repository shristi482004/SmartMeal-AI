// src/controllers/mealController.js
const MealPlan = require('../models/MealPlan');
const { generateMealPlan } = require('../services/geminiService');

// @desc    Generate a new meal plan using Gemini AI
// @route   POST /api/meals/generate
// @access  Private
const generate = async (req, res) => {
  try {
    const prefs = req.body;

    // Call Gemini service to generate plan
    const planData = await generateMealPlan(prefs);

    // Save generated plan to DB linked to current user
    const mealPlan = await MealPlan.create({
      user: req.user._id,
      mealPlan: planData.mealPlan,
      groceryList: planData.groceryList,
      budgetSummary: planData.budgetSummary,
      preferences: prefs,
    });

    res.status(201).json({ ...planData, _id: mealPlan._id });
  } catch (error) {
    console.error('Gemini Error:', error.message);
    res.status(500).json({ message: 'Failed to generate meal plan. Check your Gemini API key.' });
  }
};

// @desc    Get all meal plans for the logged-in user
// @route   GET /api/meals
// @access  Private
const getMyPlans = async (req, res) => {
  try {
    const plans = await MealPlan.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single meal plan by ID
// @route   GET /api/meals/:id
// @access  Private
const getPlanById = async (req, res) => {
  try {
    const plan = await MealPlan.findById(req.params.id);
    if (!plan || plan.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Plan not found' });
    }
    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Save/unsave a meal plan with title
// @route   PUT /api/meals/:id/save
// @access  Private
const toggleSave = async (req, res) => {
  try {
    const plan = await MealPlan.findById(req.params.id);
    if (!plan || plan.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Plan not found' });
    }
    
    const { title } = req.body;
    if (title) {
      plan.title = title.trim();
      plan.isSaved = true;
    } else {
      plan.isSaved = !plan.isSaved;
    }
    
    await plan.save();
    res.json({ isSaved: plan.isSaved, title: plan.title });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Toggle favorite status of a meal plan
// @route   PUT /api/meals/:id/favorite
// @access  Private
const toggleFavorite = async (req, res) => {
  try {
    const plan = await MealPlan.findById(req.params.id);
    if (!plan || plan.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Plan not found' });
    }
    plan.isFavorite = !plan.isFavorite;
    await plan.save();
    res.json({ isFavorite: plan.isFavorite });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a meal plan
// @route   DELETE /api/meals/:id
// @access  Private
const deletePlan = async (req, res) => {
  try {
    const plan = await MealPlan.findById(req.params.id);
    if (!plan || plan.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Plan not found' });
    }
    await plan.deleteOne();
    res.json({ message: 'Plan deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { generate, getMyPlans, getPlanById, toggleSave, toggleFavorite, deletePlan };
