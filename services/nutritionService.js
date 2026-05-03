const axios = require("axios");

const getNutrition = async (foodQuery) => {
  try {
    console.log("🔍 Calling Nutrition API with:", foodQuery);
    console.log("📌 API Key:", process.env.NUTRITION_API_KEY);
    
    // Use FormData for form-encoded request
    const formData = new URLSearchParams();
    formData.append("ingredientList", foodQuery);
    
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
    console.log("✅ API Response received");

    // Check if response is empty or has no nutrition data
    if (!response.data || response.data.length === 0) {
      console.warn("⚠️ No data returned from API");
      return { calories: 0, protein: 0, fat: 0 };
    }

    // Check if nutrition data exists
    if (!response.data[0].nutrition || !response.data[0].nutrition.nutrients) {
      console.warn("⚠️ No nutrition data in API response");
      return { calories: 0, protein: 0, fat: 0 };
    }

    const nutrients = response.data[0].nutrition.nutrients;

    let result = {
      calories: 0,
      protein: 0,
      fat: 0
    };

    nutrients.forEach(n => {
      if (n.name === "Calories") result.calories = n.amount;
      if (n.name === "Protein") result.protein = n.amount;
      if (n.name === "Fat") result.fat = n.amount;
    });

    console.log("📊 Nutrition Result:", result);
    return result;

  } catch (error) {
    console.error("❌ Nutrition API error:", error.response?.data || error.message);
    console.error("Full error:", error);
    return { calories: 0, protein: 0, fat: 0 };
  }
};

module.exports = { getNutrition };