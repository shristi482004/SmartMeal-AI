// src/services/geminiService.js
// Add GEMINI_API_KEY to your .env file
// Get your key at: https://aistudio.google.com/app/apikey
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Generates a personalized 7-day Indian meal plan using Gemini.
 * @param {Object} prefs - User preferences object
 * @returns {Object} - Parsed JSON meal plan
 */
const generateMealPlan = async (prefs) => {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const prompt = `Generate a personalized 7-day Indian meal plan.
User profile:
- Weekly Budget: ₹${prefs.budget}
- Dietary Preference: ${prefs.diet}
- Meals per Day: ${prefs.mealsPerDay}
- Fitness Goal: ${prefs.goal}
- Allergens to Avoid: ${prefs.allergens?.join(', ') || 'None'}
- Cuisine Preference: ${prefs.cuisine}

Return ONLY valid JSON with no markdown, no explanation, no code fences. Use this exact structure:
{
  "mealPlan": [
    {
      "day": "Monday",
      "meals": [
        {
          "type": "Breakfast",
          "name": "string",
          "calories": 350,
          "protein": 18,
          "carbs": 45,
          "fat": 8,
          "cost": 55,
          "prepTime": "15 min",
          "difficulty": "Easy"
        }
      ]
    }
  ],
  "groceryList": {
    "Vegetables": ["item1", "item2"],
    "Grains & Pulses": ["item1"],
    "Dairy": ["item1"],
    "Spices": ["item1"],
    "Condiments": ["item1"]
  },
  "recipes": [
    {
      "name": "string",
      "prepTime": "20 min",
      "calories": 420,
      "protein": 22,
      "carbs": 48,
      "fat": 10,
      "difficulty": "Easy",
      "servings": 2,
      "ingredients": ["200g item"],
      "steps": ["Step 1.", "Step 2."],
      "allergens": []
    }
  ],
  "budgetSummary": {
    "totalEstimated": 1760,
    "savings": 240,
    "costPerMeal": 84,
    "weeklyBreakdown": "string describing cost breakdown"
  }
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  // Clean any accidental markdown fences
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
};

module.exports = { generateMealPlan };
