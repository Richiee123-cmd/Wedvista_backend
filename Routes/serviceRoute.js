const express = require("express");
const router = express.Router();

const vendorAuth = require("../middleware/vendorAuth");
const upload = require("../middleware/upload");

const {
  addService,
  getServicesByCategory,
  getMyServices,
  deleteService
} = require("../controller/serviceController");


// ⭐ Vendor add service
router.post("/", vendorAuth, upload.array("images", 5), addService);


// ⭐ User view services
router.get("/", getServicesByCategory);


// ⭐ Vendor view own services
router.get("/my", vendorAuth, getMyServices);


// ⭐ Vendor delete service
router.delete("/:id", vendorAuth, deleteService);

module.exports = router;
