const express = require("express");
const router = express.Router();

const { setGoal, getSuggestion } = require("../controllers/goalController");

router.post("/set", setGoal);
router.post("/suggest", getSuggestion);

module.exports = router;
