const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  userId: String, // To track which user owns this food

  name: {
    type: String,
    required: true
  },

  quantity: {
    type: Number,
    required: true
  },

  purchaseDate: {
    type: Date,
    required: true
  },

  expiryDate: {
    type: Date,
    required: true
  },

  nutrition: {
    calories: Number,
    protein: Number,
    fat: Number
  },

  // Track if alert already sent
  alertSent: {
    type: Boolean,
    default: false
  },

  // 🔥 NEW: total consumed amount
  consumedQuantity: {
    type: Number,
    default: 0
  },

  // 🔥 NEW: history of eating
  consumptionHistory: [
    {
      amount: Number,
      date: {
        type: Date,
        default: Date.now
      }
    }
  ]

}, { timestamps: true });

module.exports = mongoose.model("Food", foodSchema);