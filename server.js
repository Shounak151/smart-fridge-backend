const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// Load environment variables FIRST
dotenv.config();

const connectDB = require("./config/db");
const cron = require("node-cron");
const { checkAndSendAlerts } = require("./services/alertService");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// Routes (we'll add more later)
app.use("/api/food", require("./routes/foodRoutes"));
app.use("/api/goal", require("./routes/goalRoutes"));
app.use("/api/recipes", require("./routes/recipeRoutes"));
app.use("/api/alerts", require("./routes/alertRoutes"));
app.use("/api/intake", require("./routes/intakeRoute"));
app.use("/api/grocery", require("./routes/groceryRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/vision", require("./routes/visionRoutes"));

// 📱 SCHEDULE ALERT CHECK - Runs every 6 hours to check for expiring foods
cron.schedule("0 */6 * * *", async () => {
  console.log("🔔 Checking for expiring foods...");

  // You'll need to define userPhoneMap or fetch from database
  // Example: { "user1": "+1234567890", "user2": "+0987654321" }
  const userPhoneMap = process.env.USER_PHONE_MAP 
    ? JSON.parse(process.env.USER_PHONE_MAP) 
    : {};

  await checkAndSendAlerts(userPhoneMap);
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(5000, () => {
      console.log("Server running on port 5000 ");
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();