const express = require("express");
const router = express.Router();
const { triggerManualAlert, resetAlerts } = require("../services/alertService");
const Food = require("../models/Food");
const { getFoodStatus } = require("../services/expiryService");

// Manual trigger alert for a user
router.post("/trigger", async (req, res) => {
  try {
    const { userId, phoneNumber } = req.body;

    if (!userId || !phoneNumber) {
      return res.status(400).json({ error: "userId and phoneNumber required" });
    }

    const result = await triggerManualAlert(userId, phoneNumber);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user notifications for expiring food
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) return res.status(400).json({ error: "userId required" });

    const foods = await Food.find({ userId });
    const notifications = foods
      .map(food => {
        const status = getFoodStatus(food.expiryDate);
        return {
          foodId: food._id,
          name: food.name,
          quantity: food.quantity,
          expiryDate: food.expiryDate,
          status,
        };
      })
      .filter(food => food.status !== "SAFE ✅");

    res.json({ notifications });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Reset all alerts (admin only)
router.post("/reset", async (req, res) => {
  try {
    const result = await resetAlerts();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
