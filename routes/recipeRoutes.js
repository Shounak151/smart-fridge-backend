const express = require("express");
const router = express.Router();

const { getRecipeSuggestion } = require("../controllers/recipeController");

router.get("/suggest", getRecipeSuggestion);

module.exports = router;