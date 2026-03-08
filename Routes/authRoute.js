const express = require("express");
const { registerUser, loginUser,googleAuth } = require("../controller/authController");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/google",googleAuth)

module.exports = router;
