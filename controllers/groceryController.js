const GroceryList = require("../models/GroceryList");

exports.getGroceryList = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) return res.status(400).json({ error: "User ID is required" });

    const list = await GroceryList.find({ userId });
    res.json(list);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error fetching grocery list" });
  }
};

exports.addGroceryItem = async (req, res) => {
  try {
    const { userId, name, quantity } = req.body;

    if (!userId || !name) {
      return res.status(400).json({ error: "userId and name are required" });
    }

    // Check if it already exists and is not purchased
    const existingItem = await GroceryList.findOne({ userId, name, isPurchased: false });
    if (existingItem) {
      existingItem.quantity += (quantity || 1);
      await existingItem.save();
      return res.json({ message: "Item quantity updated ✅", item: existingItem });
    }

    const item = new GroceryList({ userId, name, quantity: quantity || 1 });
    await item.save();

    res.json({ message: "Added to grocery list ✅", item });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error adding grocery item" });
  }
};

exports.updateGroceryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { isPurchased, quantity } = req.body;

    const item = await GroceryList.findById(id);
    if (!item) return res.status(404).json({ error: "Item not found" });

    if (isPurchased !== undefined) item.isPurchased = isPurchased;
    if (quantity !== undefined) item.quantity = quantity;

    await item.save();
    res.json({ message: "Item updated ✅", item });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error updating grocery item" });
  }
};

exports.deleteGroceryItem = async (req, res) => {
  try {
    const { id } = req.params;
    await GroceryList.findByIdAndDelete(id);
    res.json({ message: "Item deleted ✅" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error deleting grocery item" });
  }
};
