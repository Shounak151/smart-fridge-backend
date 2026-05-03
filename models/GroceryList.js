const mongoose = require("mongoose");

const groceryListSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    default: 1
  },
  isPurchased: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model("GroceryList", groceryListSchema);
