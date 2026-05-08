const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// 🔗 MongoDB Connection
const connectDB = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      console.log("✅ MongoDB already connected");
      return;
    }
    
    console.log("🔄 Connecting to MongoDB...");
    console.log("🔑 MONGO_URI exists:", !!process.env.MONGO_URI);
    
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });
    
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    throw error;
  }
};

// Connect on startup
connectDB().catch(err => console.error("DB Connection failed:", err.message));

app.use("/api/food", require("../routes/foodRoutes"));
app.use("/api/goal", require("../routes/goalRoutes"));
app.use("/api/recipes", require("../routes/recipeRoutes"));

// 🏥 Health Check Endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Backend Running",
    mongoConnected: mongoose.connection.readyState === 1,
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString()
  });
});

// 🔍 Diagnostic Endpoint
app.get("/api/diagnostics", (req, res) => {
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
  res.json({
    message: "Backend Running ✅",
    mongoConnected: mongoose.connection.readyState === 1
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found", path: req.path });
});

module.exports = app;
