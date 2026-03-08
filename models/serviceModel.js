const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    price: {
      type: Number,
      required: true,
    },
    images: [String],

    // 🔥 THIS IS THE KEY
    category: {
      type: String,
      required: true, // makeup-artist, photography, catering
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);
