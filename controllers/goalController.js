const Goal = require("../models/UserGoal");
const Food = require("../models/Food");
const { getFoodStatus } = require("../services/expiryService");
const { getMacroSuggestion } = require("../services/geminiService");

// ➕ Set Goal
exports.setGoal = async (req, res) => {
  try {
    const goal = new Goal(req.body);
    await goal.save();

    res.json({
      message: "Goal set successfully 🎯",
      goal
    });
  } catch (error) {
    res.status(500).json({ error: "Error setting goal" });
  }
};

// 🤖 Smart Suggestion
exports.getSuggestion = async (req, res) => {
  try {
    const { targetCalories, targetProtein, targetFat } = req.body;
    
    // Check if goal exists
    if (!targetCalories) {
      return res.status(400).json({ 
        error: "Please provide target calories.",
        selectedFoods: [],
        total: { calories: 0, protein: 0, fat: 0 }
      });
    }

    const goal = { targetCalories, targetProtein: targetProtein || 0, targetFat: targetFat || 0 };

    const foods = await Food.find();

    // Check if there are foods
    if (!foods || foods.length === 0) {
      return res.json({
        goal,
        selectedFoods: [],
        total: { calories: 0, protein: 0, fat: 0 }
      });
    }

    // Get exact quantities from AI Nutritionist
    const aiSuggestion = await getMacroSuggestion(goal, foods);

    if (!aiSuggestion || aiSuggestion.length === 0) {
      return res.json({
        goal,
        selectedFoods: [],
        total: { calories: 0, protein: 0, fat: 0 },
        message: "Could not generate AI suggestion right now."
      });
    }

    let totalCalories = 0;
    let totalProtein = 0;
    let totalFat = 0;

    aiSuggestion.forEach(item => {
      totalCalories += Number(item.calories) || 0;
      totalProtein += Number(item.protein) || 0;
      totalFat += Number(item.fat) || 0;
    });

    res.json({
      goal,
      selectedFoods: aiSuggestion,
      total: {
        calories: totalCalories.toFixed(1),
        protein: totalProtein.toFixed(1),
        fat: totalFat.toFixed(1)
      }
    });

  } catch (error) {
    console.error("Suggestion Error:", error);
    res.status(500).json({ error: "Error generating suggestion" });
  }
};