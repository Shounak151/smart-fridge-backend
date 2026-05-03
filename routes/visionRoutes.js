const express = require("express");
const router = express.Router();
const multer = require("multer");
const { scanFridgeImage } = require("../services/geminiService");

// Configure multer to use memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// 📸 Scan Fridge Endpoint
router.post("/scan", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image provided" });
    }

    const items = await scanFridgeImage(req.file.buffer, req.file.mimetype);

    res.json({
      message: "Scan complete",
      items
    });
  } catch (error) {
    console.error("❌ Vision Route Error:", error);
    res.status(500).json({ error: "Error scanning fridge image" });
  }
});

module.exports = router;
