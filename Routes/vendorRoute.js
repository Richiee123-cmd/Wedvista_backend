const express = require("express");
const vendorAuth = require("../middleware/vendorAuth");

const {
  registerVendor,
  loginVendor,
  approveVendor,
  getAllVendors,
  getVendorDashboard,
  getVendorProfile,
  updateVendorProfile,
} = require("../controller/vendorController");

const router = express.Router();

// vendor
router.post("/register", registerVendor);
router.post("/login", loginVendor);
router.get("/profile", vendorAuth, getVendorProfile);
router.put("/profile", vendorAuth, updateVendorProfile);

// admin
router.get("/all", getAllVendors);
router.put("/approve/:id", approveVendor);

router.get("/dashboard", vendorAuth, getVendorDashboard);

module.exports = router;
