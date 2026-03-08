const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DBCONNECTIONSTRING);
    console.log(process.env.DBCONNECTIONSTRING)

    console.log("✅ MongoDB connected (local Compass)");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;

