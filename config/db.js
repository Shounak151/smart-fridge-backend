const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
  // If already connected, return early
  if (isConnected) {
    console.log("✅ Using existing MongoDB connection");
    return;
  }

  if (!process.env.MONGO_URI) {
    throw new Error("❌ MONGO_URI environment variable is missing");
  }

  try {
    console.log("🔄 Connecting to MongoDB...");
    
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      minPoolSize: 2,
    });
    
    isConnected = true;
    console.log("✅ MongoDB Connected Successfully!");
    
  } catch (error) {
    console.error("❌ DB Connection Error:", error.message);
    console.error("💡 Make sure your IP is whitelisted in MongoDB Atlas:");
    console.error("   https://cloud.mongodb.com/ → Network Access → Add 0.0.0.0/0");
    console.error("💡 Also verify MONGO_URI environment variable is set correctly");
    isConnected = false;
    throw error;
  }
};

module.exports = connectDB;