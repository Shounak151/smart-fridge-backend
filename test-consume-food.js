const axios = require("axios");

const API_URL = "http://localhost:5000/api";

const testConsumeFood = async () => {
  try {
    console.log("🍽️ Testing Consume/Use Food Feature...\n");

    // Step 1: Add a food item
    console.log("📦 Step 1: Adding 5 eggs to the fridge...");
    
    const addResponse = await axios.post(`${API_URL}/food/add`, {
      name: "egg",
      quantity: 5,
      purchaseDate: new Date().toISOString(),
      userId: "user1"
    });

    const foodId = addResponse.data.food._id;
    console.log("✅ Added:", addResponse.data.food.name, `- Quantity: ${addResponse.data.food.quantity}`);

    // Step 2: Consume some food (partial)
    console.log("\n🍽️ Step 2: User consumed 2 eggs...");
    
    const consumeResponse = await axios.post(`${API_URL}/food/consume`, {
      foodId: foodId,
      quantityUsed: 2
    });

    console.log("✅", consumeResponse.data.message);
    console.log(`   Remaining: ${consumeResponse.data.food.quantity} eggs`);

    // Step 3: Get all foods to verify
    console.log("\n📋 Step 3: Checking fridge contents...");
    
    const getFoodsResponse = await axios.get(`${API_URL}/food`);
    const updatedFood = getFoodsResponse.data.find(f => f._id === foodId);
    
    if (updatedFood) {
      console.log(`✅ ${updatedFood.name} - Quantity: ${updatedFood.quantity}, Status: ${updatedFood.status}`);
    }

    // Step 4: Consume remaining food (complete)
    console.log("\n🍽️ Step 4: User consumed remaining 3 eggs...");
    
    const consumeCompleteResponse = await axios.post(`${API_URL}/food/consume`, {
      foodId: foodId,
      quantityUsed: 3
    });

    console.log("✅", consumeCompleteResponse.data.message);

    // Step 5: Verify it's deleted
    console.log("\n📋 Step 5: Checking fridge contents after complete consumption...");
    
    const finalFoodsResponse = await axios.get(`${API_URL}/food`);
    const deletedFood = finalFoodsResponse.data.find(f => f._id === foodId);
    
    if (!deletedFood) {
      console.log("✅ Food item has been removed from database!");
    } else {
      console.log("❌ Food item still exists");
    }

    console.log("\n✅ Test Complete!");

  } catch (error) {
    console.error("❌ Error:", error.response?.data || error.message);
  }
};

testConsumeFood();
