const express = require("express");
const router = express.Router();
const { getGroceryList, addGroceryItem, updateGroceryItem, deleteGroceryItem } = require("../controllers/groceryController");

router.get("/:userId", getGroceryList);
router.post("/add", addGroceryItem);
router.put("/:id", updateGroceryItem);
router.delete("/:id", deleteGroceryItem);

module.exports = router;
