const axios = require("axios");
require("dotenv").config();

// Test the Nutrition API directly
const testNutritionAPI = async () => {
  try {
    console.log("🧪 Testing Nutrition API...");
    console.log("API Key:", process.env.NUTRITION_API_KEY);
    console.log("---");

    const formData = new URLSearchParams();
    formData.append("ingredientList", "1 cup milk");

    const response = await axios.post(
      "https://api.spoonacular.com/recipes/parseIngredients",
      formData,
      {
        params: {
          servings: 1,
          includeNutrition: true,
          apiKey: process.env.NUTRITION_API_KEY
        },
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        }
      }
    );

    console.log("✅ API Response Status:", response.status);
    console.log("📊 Response Data:", JSON.stringify(response.data, null, 2));

  } catch (error) {
    console.error("❌ API Error:");
    console.error("Status:", error.response?.status);
    console.error("Error Data:", error.response?.data);
    console.error("Message:", error.message);
  }
};

testNutritionAPI();
