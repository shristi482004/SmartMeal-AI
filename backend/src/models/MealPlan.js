// src/models/MealPlan.js
const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
  type: String,       // Breakfast, Lunch, Dinner, Snack
  name: String,
  calories: Number,
  protein: Number,
  carbs: Number,
  fat: Number,
  cost: Number,
  prepTime: String,
  difficulty: String,
});

const daySchema = new mongoose.Schema({
  day: String,
  meals: [mealSchema],
});

const mealPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: { type: String, default: null },
    mealPlan: [daySchema],
    groceryList: { type: Map, of: [String] },
    budgetSummary: {
      totalEstimated: Number,
      savings: Number,
      costPerMeal: Number,
      weeklyBreakdown: String,
    },
    preferences: {
      budget: Number,
      diet: String,
      goal: String,
      cuisine: String,
      allergens: [String],
      mealsPerDay: Number,
    },
    isSaved: { type: Boolean, default: false },
    isFavorite: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MealPlan', mealPlanSchema);
