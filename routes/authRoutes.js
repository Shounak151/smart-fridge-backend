const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getUserStats } = require("../controllers/authController");

router.post("/signup", registerUser);
router.post("/login", loginUser);
router.get("/stats/:userId", getUserStats);

module.exports = router;
