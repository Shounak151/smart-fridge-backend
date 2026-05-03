const Food = require("../models/Food");

// 🍽️ Consume Food
exports.consumeFood = async (req, res) => {
  try {
    const { foodId, amount } = req.body;

    const food = await Food.findById(foodId);

    if (!food) {
      return res.status(404).json({ error: "Food not found" });
    }

    // Reduce quantity
    food.quantity -= amount;

    // If finished → delete
    if (food.quantity <= 0) {
      await Food.findByIdAndDelete(foodId);
      return res.json({ message: "Food finished and removed ❌" });
    }

    await food.save();

    res.json({
      message: "Food consumed ✅",
      remaining: food.quantity
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error consuming food" });
  }
};