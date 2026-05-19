// src/models/Recipe.js
const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    isAIGenerated: { type: Boolean, default: false },
    image: { type: String, default: '' },
    prepTime: String,
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    servings: Number,
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Easy' },
    ingredients: [String],
    steps: [String],
    allergens: [String],
    tags: [String],
    // Community fields
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    isCommunity: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Recipe', recipeSchema);
