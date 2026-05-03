const axios = require("axios");

const getRecipes = async (ingredients) => {
  try {
    // Check if we have an API key
    const apiKey = process.env.SPOONACULAR_API_KEY || process.env.NUTRITION_API_KEY;
    
    if (!apiKey) {
      console.error("❌ No API key found for recipes");
      return [];
    }

    console.log("🍳 Calling Recipe API with ingredients:", ingredients);

    const response = await axios.get(
      "https://api.spoonacular.com/recipes/findByIngredients",
      {
        params: {
          ingredients: ingredients.join(","),
          number: 5,
          apiKey: apiKey
        }
      }
    );

    console.log("✅ Recipes received:", response.data.length);

    return response.data.map(recipe => ({
      id: recipe.id,
      title: recipe.title,
      image: recipe.image
    }));

  } catch (error) {
    console.error("❌ Recipe API Error:", error.message);
    return [];
  }
};
const getChefRecommendation = async (foods) => {
  try {
    const apiKey = process.env.SPOONACULAR_API_KEY || process.env.NUTRITION_API_KEY;
    
    if (!apiKey) {
      console.warn("⚠️ SPOONACULAR_API_KEY not found.");
      return [
        { title: "Spoonacular Key Missing", description: "Please add SPOONACULAR_API_KEY to your .env file.", ingredients: [] }
      ];
    }

    const ingredients = foods.map(f => f.name);
    console.log("🍳 Calling Spoonacular API with ingredients:", ingredients);

    // 1. Get recipes by ingredients
    const response = await axios.get(
      "https://api.spoonacular.com/recipes/findByIngredients",
      {
        params: {
          ingredients: ingredients.join(","),
          number: 3,
          ranking: 2, // Maximize used ingredients
          ignorePantry: true,
          apiKey: apiKey
        }
      }
    );

    if (!response.data || response.data.length === 0) {
      return [];
    }

    // 2. Fetch full details for these recipes to get instructions
    const recipeIds = response.data.map(r => r.id).join(",");
    const detailsResponse = await axios.get(
      "https://api.spoonacular.com/recipes/informationBulk",
      {
        params: {
          ids: recipeIds,
          apiKey: apiKey
        }
      }
    );

    console.log("✅ Spoonacular Recipes received:", detailsResponse.data.length);

    // 3. Format to match what the frontend expects (title, description, ingredients, instructions)
    return detailsResponse.data.map(recipe => {
      // Find the matching original response to get used/missed ingredients info
      const basicInfo = response.data.find(r => r.id === recipe.id) || {};
      
      const usedCount = basicInfo.usedIngredientCount || 0;
      const missedCount = basicInfo.missedIngredientCount || 0;
      
      let desc = recipe.summary ? recipe.summary.replace(/<[^>]*>?/gm, '') : "A delicious recipe."; // strip HTML
      // Truncate summary if it's too long
      if (desc.length > 200) desc = desc.substring(0, 197) + "...";
      
      desc += `\n(Uses ${usedCount} of your ingredients, needs ${missedCount} more).`;

      // Format ingredients list
      const ingredientsList = recipe.extendedIngredients 
        ? recipe.extendedIngredients.map(ing => ing.original)
        : [];

      // Format instructions
      let instructionsText = "No instructions provided.";
      if (recipe.instructions) {
        instructionsText = recipe.instructions.replace(/<[^>]*>?/gm, ''); // strip HTML
      } else if (recipe.sourceUrl) {
        instructionsText = `Please view instructions at: ${recipe.sourceUrl}`;
      }

      return {
        title: recipe.title,
        description: desc,
        ingredients: ingredientsList,
        instructions: instructionsText
      };
    });

  } catch (error) {
    console.error("❌ Recipe API Error:", error.response?.data || error.message);
    return [];
  }
};

module.exports = { getRecipes, getChefRecommendation };