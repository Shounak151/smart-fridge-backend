const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
  targetCalories: Number,
  targetProtein: Number,
  targetFat: Number
});

module.exports = mongoose.model("Goal", goalSchema);