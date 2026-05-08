const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone
    });

    if (user) {
      res.status(201).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: "30d",
  });
};

const getUserStats = async (req, res) => {
  try {
    const mongoose = require("mongoose");
    let user = null;
    
    if (mongoose.Types.ObjectId.isValid(req.params.userId)) {
      user = await User.findById(req.params.userId);
      
      // If user is not found, let's create a demo user with this ID
      // so the hardcoded frontend ID works smoothly out of the box.
      if (!user) {
        user = await User.create({
          _id: req.params.userId,
          name: "Demo User",
          email: "demo_" + Date.now() + "@example.com",
          password: "password123"
        });
      }
    }

    if (user) {
      res.json({
        name: user.name,
        foodSaved: user.foodSaved,
        foodWasted: user.foodWasted,
        sustainabilityScore: user.sustainabilityScore
      });
    } else {
      res.status(404).json({ message: "User not found or invalid ID" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserStats,
};
