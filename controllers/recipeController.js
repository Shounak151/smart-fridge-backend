const Food = require("../models/Food");
const { getChefRecommendation } = require("../services/recipeService");
const { getFoodStatus } = require("../services/expiryService");

// 🍳 Get Recipe Suggestions (AI Personal Chef)
exports.getRecipeSuggestion = async (req, res) => {
  try {
    const { userId } = req.query;
    const filter = userId ? { userId } : {};
    const foods = await Food.find(filter);

    if (!foods || foods.length === 0) {
        return res.json({ recipes: [] });
    }

    // Attach expiry status so Gemini knows what to prioritize
    const foodsWithStatus = foods.map(food => ({
      name: food.name,
      quantity: food.quantity,
      status: getFoodStatus(food.expiryDate)
    }));

    const recipes = await getChefRecommendation(foodsWithStatus);

    res.json({
      recipes
    });

  } catch (error) {
    console.error("Recipe Controller Error:", error);
    res.status(500).json({ error: "Error fetching AI recipes" });
  }
};