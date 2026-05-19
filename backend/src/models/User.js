// src/models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
    },
    // Dietary preferences stored in profile
    preferences: {
      diet: { type: String, default: 'Balanced' },
      goal: { type: String, default: 'Healthy Lifestyle' },
      cuisine: { type: String, default: 'Mixed' },
      allergens: [{ type: String }],
      mealsPerDay: { type: Number, default: 3 },
      weeklyBudget: { type: Number, default: 2000 },
    },
    bookmarkedRecipes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' }],
    avatar: { type: String, default: '' },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  // Salt rounds: 12 is industry standard (higher = more secure but slower)
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
