const Food = require("../models/Food");
const User = require("../models/User");
const GroceryList = require("../models/GroceryList");
const { getFoodStatus } = require("../services/expiryService");
const { getNutrition } = require("../services/nutritionService");
const mongoose = require("mongoose");

// ➕ ADD FOOD
exports.addFood = async (req, res) => {
  try {
    console.log("📥 Add Food Request:", req.body);
    const { userId, name, quantity, purchaseDate } = req.body;

    // Validate required fields
    if (!name || !quantity || !purchaseDate) {
      return res.status(400).json({ 
        error: "Missing required fields: name, quantity, purchaseDate",
        received: { name, quantity, purchaseDate }
      });
    }

    // Expiry logic (basic)
    const expiryDays = {
      milk: 5,
      egg: 10,
      tomato: 4
    };

    let expiryDate = new Date(purchaseDate);
    expiryDate.setDate(expiryDate.getDate() + (expiryDays[name] || 3));

    // 🔥 Get nutrition from API (with timeout)
    let nutrition = { calories: 0, protein: 0, fat: 0 };
    try {
      console.log("🍎 Fetching nutrition data...");
      nutrition = await getNutrition(`${quantity} ${name}`);
      console.log("✅ Nutrition data received:", nutrition);
    } catch (nutritionError) {
      console.warn("⚠️ Nutrition API failed:", nutritionError.message);
      // Continue without nutrition data
    }

    // Save to DB
    const food = new Food({
      userId,
      name,
      quantity,
      purchaseDate,
      expiryDate,
      nutrition
    });

    const savedFood = await food.save();
    console.log("✅ Food saved to DB:", savedFood._id);

    res.json({
      message: "Food added successfully ✅",
      food: savedFood
    });

  } catch (error) {
    console.error("❌ Add Food Error:", error.message);
    console.error("Stack:", error.stack);
    res.status(500).json({ 
      error: error.message || "Error adding food",
      details: process.env.NODE_ENV === "development" ? error.stack : undefined
    });
  }
};

// 📋 GET ALL FOODS (with status)
exports.getFoods = async (req, res) => {
  try {
    const { userId } = req.query;
    const filter = userId ? { userId } : {};
    const foods = await Food.find(filter);

    const updatedFoods = foods.map(food => ({
      ...food._doc,
      status: getFoodStatus(food.expiryDate)
    }));

    res.json(updatedFoods);

  } catch (error) {
    res.status(500).json({ error: "Error fetching foods" });
  }
};

// 🍴 CONSUME FOOD
exports.consumeFood = async (req, res) => {
  try {
    const { foodId, quantityConsumed, userId } = req.body;

    const food = await Food.findById(foodId);
    if (!food) {
      return res.status(404).json({ error: "Food not found" });
    }

    // Analytics: Update User's sustainability score & food saved
    const activeUserId = userId || food.userId;
    if (activeUserId && mongoose.Types.ObjectId.isValid(activeUserId)) {
      try {
        const user = await User.findById(activeUserId);
        if (user) {
          user.foodSaved += quantityConsumed;
          user.sustainabilityScore = Math.min(100, user.sustainabilityScore + (quantityConsumed * 2));
          await user.save();
        }
      } catch (err) {
        console.warn("Could not update user stats:", err.message);
      }
    }

    food.quantity -= quantityConsumed;
    food.consumedQuantity += quantityConsumed;
    food.consumptionHistory.push({ amount: quantityConsumed });

    if (food.quantity <= 0) {
      // Auto Grocery List feature
      const groceryUserId = userId || food.userId;
      if (groceryUserId) {
        const existingItem = await GroceryList.findOne({ userId: groceryUserId, name: food.name, isPurchased: false });
        if (existingItem) {
          existingItem.quantity += 1;
          await existingItem.save();
        } else {
          await new GroceryList({ userId: groceryUserId, name: food.name, quantity: 1 }).save();
        }
      }

      await Food.findByIdAndDelete(foodId);
      res.json({ message: "Food consumed completely, removed from fridge, and added to grocery list ✅" });
    } else {
      await food.save();
      res.json({ message: "Food consumed ✅", food });
    }

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error consuming food" });
  }
};

// 🗑️ WASTE FOOD (When food is thrown away)
exports.wasteFood = async (req, res) => {
  try {
    const { foodId, quantityWasted, userId } = req.body;

    const food = await Food.findById(foodId);
    if (!food) {
      return res.status(404).json({ error: "Food not found" });
    }

    // Analytics: Update User's sustainability score & food wasted
    const activeUserId = userId || food.userId;
    if (activeUserId && mongoose.Types.ObjectId.isValid(activeUserId)) {
      try {
        const user = await User.findById(activeUserId);
        if (user) {
          user.foodWasted += quantityWasted;
          user.sustainabilityScore = Math.max(0, user.sustainabilityScore - (quantityWasted * 5));
          await user.save();
        }
      } catch (err) {
        console.warn("Could not update user stats:", err.message);
      }
    }

    food.quantity -= quantityWasted;

    if (food.quantity <= 0) {
      // Auto Grocery List feature (since they might need to buy it again)
      const groceryUserId = userId || food.userId;
      if (groceryUserId) {
        const existingItem = await GroceryList.findOne({ userId: groceryUserId, name: food.name, isPurchased: false });
        if (existingItem) {
          existingItem.quantity += 1;
          await existingItem.save();
        } else {
          await new GroceryList({ userId: groceryUserId, name: food.name, quantity: 1 }).save();
        }
      }

      await Food.findByIdAndDelete(foodId);
      res.json({ message: "Food wasted, removed from fridge, and added to grocery list ❌" });
    } else {
      await food.save();
      res.json({ message: "Food partially wasted ❌", food });
    }

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error wasting food" });
  }
};