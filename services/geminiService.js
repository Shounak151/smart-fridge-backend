const { GoogleGenAI } = require('@google/genai');

const apiKey = process.env.GEMINI_API_KEY;
// Using a placeholder if it's missing just so it doesn't crash immediately, but the user needs to set it.
const ai = new GoogleGenAI({ apiKey: apiKey || "YOUR_API_KEY" });

const getChefRecommendation = async (foods) => {
  try {
    if (!apiKey) {
        console.warn("⚠️ GEMINI_API_KEY not found in .env. Falling back to simple response.");
        return [
            { title: "Gemini Key Missing", description: "Please add GEMINI_API_KEY to your .env file to use the AI Chef.", ingredients: [] }
        ];
    }

    // Format the prompt with the list of foods and their expiry status
    const foodListStr = foods.map(f => `- ${f.name} (Qty: ${f.quantity}) [Status: ${f.status}]`).join('\n');
    
    const prompt = `You are a world-class personal AI Chef. Your goal is to help me cook meals using the ingredients currently in my smart fridge, prioritizing items that are expiring soon (HIGH or MEDIUM status) so I can reduce food waste.

Here is what is currently in my fridge:
${foodListStr}

Please suggest exactly 3 specific recipes I can make right now using these ingredients:
- 2 simple, "daily basis" meals for everyday eating.
- 1 "fancy" or elevated meal for a special dinner.

For each recipe, provide:
1. A catchy title
2. A short paragraph describing the dish and why it's a great use of my current ingredients (especially highlighting the expiring ones).
3. A list of ingredients used from my fridge.
4. (Optional) Basic instructions.

Format your response as a valid JSON array of objects, like this:
[
  {
    "title": "...",
    "description": "...",
    "ingredients": ["..."],
    "instructions": "..."
  }
]
Only return the raw JSON array, without any markdown formatting blocks like \`\`\`json.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text.trim();
    // In case the model accidentally includes markdown blocks, strip them
    const cleanJson = text.replace(/^```json/g, '').replace(/```$/g, '').trim();
    
    return JSON.parse(cleanJson);

  } catch (error) {
    console.error("❌ Gemini API Error:", error.message);
    return [];
  }
};

const scanFridgeImage = async (imageBuffer, mimeType) => {
    try {
        if (!apiKey) {
            console.warn("⚠️ GEMINI_API_KEY not found.");
            return ["apple", "milk", "cheese"]; // fallback mock
        }

        const prompt = `You are an AI assistant built into a smart fridge. 
Please look at this image of the inside of my fridge and identify the food items you can clearly see. 
Return ONLY a valid JSON array of strings containing the names of the food items you identified. 
Example: ["milk", "eggs", "apples", "carrots"]
Do not return any markdown formatting blocks.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                {
                    inlineData: {
                        data: imageBuffer.toString("base64"),
                        mimeType: mimeType
                    }
                },
                prompt
            ]
        });

        const text = response.text.trim();
        const cleanJson = text.replace(/^```json/g, '').replace(/```$/g, '').trim();
        
        return JSON.parse(cleanJson);

    } catch (error) {
        console.error("❌ Gemini Vision API Error:", error.message);
        return [];
    }
};

const getMacroSuggestion = async (goal, foods) => {
    try {
        if (!apiKey) {
            console.warn("⚠️ GEMINI_API_KEY not found.");
            return [];
        }

        const foodListStr = foods.map(f => `- ${f.name} (Available Qty: ${f.quantity}) | Per 1 unit: ${f.nutrition?.calories || 0} cal, ${f.nutrition?.protein || 0}g protein, ${f.nutrition?.fat || 0}g fat`).join('\n');
        
        const prompt = `You are an AI sports nutritionist. My daily macro goals are:
Calories: ${goal.targetCalories} kcal
Protein: ${goal.targetProtein} g
Fat: ${goal.targetFat} g

Here is what is currently in my fridge:
${foodListStr}

Please calculate the exact quantity of each food item I should eat to get as close to these macro goals as possible. Do NOT exceed the "Available Qty" for any item. 
Return ONLY a valid JSON array of objects, like this:
[
  {
    "name": "food name",
    "recommendedQuantity": 2,
    "calories": 190,
    "protein": 1,
    "fat": 0.6
  }
]
Only return the raw JSON array, without any markdown formatting blocks.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        const text = response.text.trim();
        const cleanJson = text.replace(/^```json/g, '').replace(/```$/g, '').trim();
        
        return JSON.parse(cleanJson);

    } catch (error) {
        console.error("❌ Gemini Macro API Error:", error.message);
        return [];
    }
};

module.exports = { getChefRecommendation, scanFridgeImage, getMacroSuggestion };
