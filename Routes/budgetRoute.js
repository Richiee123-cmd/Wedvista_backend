const express = require("express");
const router = express.Router();

const userAuth = require("../middleware/userAuth");
const {
  getUserBudget,
  saveBudget
} = require("../controller/budgetController");

router.get("/", userAuth, getUserBudget);
router.post("/", userAuth, saveBudget);

module.exports = router;
