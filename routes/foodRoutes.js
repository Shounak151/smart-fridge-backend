const express = require("express");
const router = express.Router();

const { addFood, getFoods, consumeFood, wasteFood } = require("../controllers/foodController");

router.post("/add", addFood);
router.get("/", getFoods);
router.post("/consume", consumeFood);
router.post("/waste", wasteFood);

module.exports = router;