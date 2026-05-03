const axios = require("axios");

const API_URL = "http://localhost:5000/api";

const testSMSAlert = async () => {
  try {
    console.log("🔔 Testing SMS Alert System...\n");

    // Step 1: Add a food item that expires today (ROTTEN status)
    console.log("📦 Step 1: Adding milk that expires TODAY (ROTTEN)...");
    
    // Set purchase date to 5 days ago so milk expires today
    const purchaseDate = new Date();
    purchaseDate.setDate(purchaseDate.getDate() - 5);
    
    const addFoodResponse = await axios.post(`${API_URL}/food/add`, {
      name: "milk",
      quantity: 1,
      purchaseDate: purchaseDate.toISOString(),
      userId: "user1"
    });

    console.log("✅ Food added:", addFoodResponse.data.food._id);
    console.log("📅 Expiry Date:", addFoodResponse.data.food.expiryDate);

    // Step 2: Get all foods to check status
    console.log("\n📋 Step 2: Checking food status...");
    
    const getFoodsResponse = await axios.get(`${API_URL}/food`);
    const addedFood = getFoodsResponse.data[getFoodsResponse.data.length - 1];
    
    console.log("Status:", addedFood.status);

    // Step 3: Trigger manual alert
    console.log("\n📱 Step 3: Triggering SMS alert...");
    
    const alertResponse = await axios.post(`${API_URL}/alerts/trigger`, {
      userId: "user1",
      phoneNumber: "+919836696437"
    });

    console.log(alertResponse.data);
    console.log("\n✅ SMS Alert Test Complete! Check your phone for SMS.");

  } catch (error) {
    console.error("❌ Error:", error.response?.data || error.message);
  }
};

testSMSAlert();
