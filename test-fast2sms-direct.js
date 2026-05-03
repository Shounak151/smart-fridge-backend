const axios = require("axios");
require("dotenv").config();

const testFast2SMS = async () => {
  try {
    const FAST2SMS_API_KEY = process.env.FAST2SMS_API_KEY;
    const phoneNumber = "+919836696437";
    const message = "🚨 TEST: This is a test SMS from Smart Fridge Alert System!";

    console.log("🔑 API Key:", FAST2SMS_API_KEY ? "✅ Loaded" : "❌ Missing");
    console.log("📱 Phone:", phoneNumber);
    console.log("📨 Message:", message);
    console.log("\n📤 Sending SMS via Fast2SMS...\n");

    const response = await axios.get("https://www.fast2sms.com/dev/bulkV2", {
      params: {
        authorization: FAST2SMS_API_KEY,
        message: message,
        numbers: phoneNumber,
        route: "otp"
      }
    });

    console.log("✅ Response Status:", response.status);
    console.log("📝 Response Data:", JSON.stringify(response.data, null, 2));

  } catch (error) {
    console.error("❌ Error:", error.response?.data || error.message);
  }
};

testFast2SMS();
