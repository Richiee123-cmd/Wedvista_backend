const express = require("express");
const router = express.Router();

const userAuth = require("../middleware/userAuth");
const vendorAuth = require("../middleware/vendorAuth");
const { getUserBookings } = require("../controller/bookingController");

const {
  createBooking,
  getVendorBookings,
  updateBookingStatus,
  createCheckoutSession,
  confirmPayment
} = require("../controller/bookingController");

// USER → CREATE BOOKING
router.post("/", userAuth,createBooking);

router.post("/create-checkout/:id",userAuth,createCheckoutSession);

router.get("/confirm-payment/:id",userAuth,confirmPayment)

// VENDOR → VIEW BOOKINGS
router.get("/vendor", vendorAuth, getVendorBookings);

router.get("/user", userAuth, getUserBookings);

// VENDOR → UPDATE STATUS
router.put("/:id", vendorAuth, updateBookingStatus);

module.exports = router;
