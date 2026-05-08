const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 5000,
    });
    console.log("✅ MongoDB Connected!");
  } catch (error) {
    console.error("❌ DB Connection Error:", error.message);
    console.error("💡 Make sure your IP is whitelisted in MongoDB Atlas:");
    console.error("   https://cloud.mongodb.com/ → Network Access → Add IP Address");
    process.exit(1);
  }
};

module.exports = connectDB;