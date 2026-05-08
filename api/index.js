const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// 🔗 MongoDB Connection with Serverless Optimization
let isConnected = false;

const connectDB = async () => {
  // If already connected, return early
  if (isConnected) {
    console.log("✅ Using existing MongoDB connection");
    return;
  }

  try {
    console.log("🔄 Attempting MongoDB connection...");
    
    if (!process.env.MONGO_URI) {
      throw new Error("❌ MONGO_URI environment variable not set");
    }

    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      minPoolSize: 2,
    });

    isConnected = true;
    console.log("✅ MongoDB Connected Successfully");
    
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    isConnected = false;
    throw error;
  }
};

// Connect immediately on startup
connectDB().catch(err => {
  console.error("Initial connection failed:", err.message);
  // Don't throw - let routes handle reconnection
});

// Middleware to ensure DB connection before each request
app.use(async (req, res, next) => {
  if (!isConnected) {
    try {
      await connectDB();
    } catch (error) {
      console.error("Connection failed on middleware:", error.message);
      // Try one more time
      try {
        await connectDB();
      } catch (retryError) {
        return res.status(503).json({ 
          error: "Database connection failed",
          details: "MongoDB is not responding. Please try again in a moment."
        });
      }
    }
  }
  next();
});

app.use("/api/food", require("../routes/foodRoutes"));
app.use("/api/goal", require("../routes/goalRoutes"));
app.use("/api/recipes", require("../routes/recipeRoutes"));

// 🏥 Health Check Endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Backend Running",
    mongoConnected: mongoose.connection.readyState === 1,
    mongoState: ["disconnected", "connected", "connecting", "disconnecting"][mongoose.connection.readyState],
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

// Error handler
app.use((err, req, res, next) => {
  console.error("Global error:", err);
  res.status(500).json({ 
    error: "Server error",
    message: process.env.NODE_ENV === "development" ? err.message : "An error occurred"
  });
});

module.exports = app;
