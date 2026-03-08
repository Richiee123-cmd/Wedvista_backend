const express = require("express");
const router = express.Router();

const { adminLogin } = require("../controller/adminController");
const adminAuth = require("../middleware/adminAuth");

const User = require("../models/UserModel");
const Vendor = require("../models/vendorModel");
const Booking = require("../models/bookingModels");

// Admin Login
router.post("/login", adminLogin);

// Get All Users
router.get("/users", adminAuth, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

// Dashboard Stats
router.get("/dashboard-stats", adminAuth, async (req, res) => {
  try {
    const users = await User.countDocuments();
    const vendors = await Vendor.countDocuments();
    const bookings = await Booking.countDocuments();

    res.json({
      users,
      vendors,
      bookings,
    });
  } catch (error) {
    res.status(500).json({ message: "Dashboard data failed" });
  }
});

module.exports = router;
