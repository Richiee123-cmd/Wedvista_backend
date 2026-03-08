const Vendor = require("../models/vendorModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER VENDOR
exports.registerVendor = async (req, res) => {
  try {
    const { name, email, password, serviceType } = req.body;

    const exists = await Vendor.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Vendor already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const vendor = await Vendor.create({
      name,
      email,
      password: hashedPassword,
      serviceType,
    });

    res.status(201).json({
      message: "Vendor registered. Waiting for admin approval",
      vendor,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// LOGIN VENDOR
exports.loginVendor = async (req, res) => {
  try {
    const { email, password } = req.body;

    const vendor = await Vendor.findOne({ email });
    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    if (vendor.status !== "approved") {
      return res.status(403).json({ message: "Vendor not approved yet" });
    }

    const isMatch = await bcrypt.compare(password, vendor.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: vendor._id, role: "vendor" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Vendor login successful",
      token,
      vendor,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ADMIN: APPROVE VENDOR
exports.approveVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );

    res.json({
      message: "Vendor approved successfully",
      vendor,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ADMIN: GET ALL VENDORS
exports.getAllVendors = async (req, res) => {
  const vendors = await Vendor.find();
  res.json(vendors);
};




exports.getVendorDashboard = async (req, res) => {
  try {
    if (!req.vendor || !req.vendor.id) {
      return res.status(400).json({
        message: "Vendor data missing in request",
      });
    }

    res.json({
      services: 0,
      bookings: 0,
      rating: 0,
      revenue: 0,
      vendorId: req.vendor.id,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET VENDOR PROFILE
exports.getVendorProfile = async (req, res) => {
  const vendor = await Vendor.findById(req.vendor.id).select("-password");
  res.json(vendor);
};

// UPDATE VENDOR PROFILE
exports.updateVendorProfile = async (req, res) => {
  const vendor = await Vendor.findByIdAndUpdate(
    req.vendor.id,
    req.body,
    { new: true }
  ).select("-password");

  res.json({
    message: "Profile updated successfully",
    vendor,
  });
};
