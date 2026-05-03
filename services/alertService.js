const axios = require("axios");
const Food = require("../models/Food");
const { getFoodStatus } = require("./expiryService");

// Check if Fast2SMS is configured
const FAST2SMS_API_KEY = process.env.FAST2SMS_API_KEY;
const FAST2SMS_ROUTE = process.env.FAST2SMS_ROUTE || "otp";

if (!FAST2SMS_API_KEY || FAST2SMS_API_KEY.includes("your_")) {
  console.warn("⚠️  Fast2SMS API key not configured. SMS alerts will not be sent.");
}

/**
 * Check for food items at risk and send SMS alerts
 * @param {Object} userPhoneMap - Map of userId to phone number (e.g., { "user1": "+1234567890" })
 */
const checkAndSendAlerts = async (userPhoneMap) => {
  try {
    const foods = await Food.find({ alertSent: false });

    for (const food of foods) {
      const status = getFoodStatus(food.expiryDate);

      // Send alert if HIGH or ROTTEN risk
      if (status.includes("⚠️") || status.includes("❌")) {
        const phoneNumber = userPhoneMap[food.userId];

        if (phoneNumber) {
          await sendAlert(phoneNumber, food, status);

          // Mark alert as sent
          food.alertSent = true;
          await food.save();

          console.log(`✅ Alert sent for ${food.name} to ${phoneNumber}`);
        } else {
          console.log(`⚠️ No phone number found for user ${food.userId}`);
        }
      }
    }
  } catch (error) {
    console.error("❌ Error checking alerts:", error);
  }
};

/**
 * Send SMS alert to user via Fast2SMS
 */
const sendAlert = async (phoneNumber, food, status) => {
  try {
    if (!FAST2SMS_API_KEY || FAST2SMS_API_KEY.includes("your_")) {
      console.log("❌ Fast2SMS not configured. Skipping SMS alert.");
      return;
    }

    const expiryDate = new Date(food.expiryDate).toLocaleDateString();

    const message = `🚨 FOOD ALERT: Your ${food.name} (Qty: ${food.quantity}) is ${status}! Expiry: ${expiryDate}. Use or discard soon!`;

    console.log(`📤 Sending SMS to ${phoneNumber} with message: ${message}`);
    console.log(`🔑 Using API Key: ${FAST2SMS_API_KEY.substring(0, 10)}...`);

    const response = await axios.get("https://www.fast2sms.com/dev/bulkV2", {
      params: {
        authorization: FAST2SMS_API_KEY,
        message: message,
        numbers: phoneNumber,
        route: FAST2SMS_ROUTE
      }
    });

    console.log("📨 Fast2SMS Response:", JSON.stringify(response.data, null, 2));

    if (response.data.return === true) {
      console.log(`✅ SMS sent to ${phoneNumber}: ${message}`);
    } else {
      console.error(`❌ Failed to send SMS - Fast2SMS Error: ${JSON.stringify(response.data)}`);
    }
  } catch (error) {
    console.error("❌ Error sending SMS:", error.response?.data || error.message);
  }
};

/**
 * Manual alert trigger endpoint
 */
const triggerManualAlert = async (userId, phoneNumber) => {
  try {
    const foods = await Food.find({ userId, alertSent: false });

    if (foods.length === 0) {
      return { success: false, message: "No pending alerts" };
    }

    for (const food of foods) {
      const status = getFoodStatus(food.expiryDate);
      if (status.includes("⚠️") || status.includes("❌")) {
        await sendAlert(phoneNumber, food, status);
        food.alertSent = true;
        await food.save();
      }
    }

    return { success: true, message: "Alerts sent successfully" };
  } catch (error) {
    console.error("❌ Error triggering alerts:", error);
    return { success: false, message: error.message };
  }
};

/**
 * Reset alerts (for testing or admin purposes)
 */
const resetAlerts = async () => {
  try {
    await Food.updateMany({}, { alertSent: false });
    return { success: true, message: "All alerts reset" };
  } catch (error) {
    console.error("❌ Error resetting alerts:", error);
    return { success: false, message: error.message };
  }
};

module.exports = {
  checkAndSendAlerts,
  sendAlert,
  triggerManualAlert,
  resetAlerts
};
