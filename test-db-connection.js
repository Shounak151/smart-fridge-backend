const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

console.log("Testing MongoDB connection...");
console.log("MONGO_URI:", process.env.MONGO_URI ? "Set (hidden for security)" : "NOT SET");

const connectDB = async () => {
  try {
    console.log("Attempting to connect...");
    
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 5000,
    });
    
    console.log("✅ MongoDB Connected successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ DB Connection Error:");
    console.error("Error Message:", error.message);
    console.error("Error Code:", error.code);
    process.exit(1);
  }
};

connectDB();
