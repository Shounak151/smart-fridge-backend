const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String, // Optional, since previous system seemed to use it for alerts
  },
  foodSaved: {
    type: Number,
    default: 0
  },
  foodWasted: {
    type: Number,
    default: 0
  },
  sustainabilityScore: {
    type: Number,
    default: 100 // Out of 100
  }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
