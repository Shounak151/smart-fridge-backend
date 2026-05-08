const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("../config/db");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// 🔗 Middleware to ensure DB connection before each request
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("DB Connection failed:", error.message);
    res.status(500).json({ error: error.message });
  }
});

app.use("/api/food", require("../routes/foodRoutes"));
app.use("/api/goal", require("../routes/goalRoutes"));
app.use("/api/recipes", require("../routes/recipeRoutes"));

// 🏥 Health Check Endpoint
app.get("/api/health", (req, res) => {
  const mongoose = require("mongoose");
  res.json({
    status: "ok",
    message: "Backend Running ✅",
    mongoConnected: mongoose.connection.readyState === 1,
    mongoState: ["disconnected", "connected", "connecting", "disconnecting"][mongoose.connection.readyState],
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString()
  });
});

// 🔍 Diagnostic Endpoint
app.get("/api/diagnostics", (req, res) => {
  const mongoose = require("mongoose");
  res.json({
    backend: {
      status: "running",
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || "development"
    },
    database: {
      connected: mongoose.connection.readyState === 1,
      state: ["disconnected", "connected", "connecting", "disconnecting"][mongoose.connection.readyState],
      host: mongoose.connection.host || "not connected"
    },
    environment: {
      MONGO_URI: !!process.env.MONGO_URI ? "✅ Set" : "❌ Missing",
      NUTRITION_API_KEY: !!process.env.NUTRITION_API_KEY ? "✅ Set" : "❌ Missing",
      NODE_ENV: process.env.NODE_ENV || "development"
    }
  });
});

// Root endpoint
app.get("/", (req, res) => {
  const mongoose = require("mongoose");
  res.json({
    message: "Backend Running ✅",
    mongoConnected: mongoose.connection.readyState === 1,
    version: "1.0.0"
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found", path: req.path });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Global error handler:", err.message);
  res.status(500).json({ 
    error: "Server error",
    message: process.env.NODE_ENV === "development" ? err.message : "An error occurred",
    timestamp: new Date().toISOString()
  });
});

module.exports = app;
