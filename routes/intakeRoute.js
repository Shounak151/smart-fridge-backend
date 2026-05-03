const express = require("express");
const router = express.Router();

const intakeController = require("../controllers/intakeController");

router.post("/consume", intakeController.consumeFood);

module.exports = router;