const dns = require("dns");

dns.setServers(["1.1.1.1"]);

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const app = express();
connectDB();


app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./Routes/authRoute"));
app.use("/api/admin", require("./Routes/adminRoute"));

app.use("/api/vendor", require("./Routes/vendorRoute"));

app.use("/api/services", require("./Routes/serviceRoute"));

app.use("/api/bookings", require("./Routes/bookingRoute"));

app.use("/uploads", express.static("uploads"));

app.use("/api/budget", require("./Routes/budgetRoute"));



app.get("/", (req, res) => {
  res.send("Wedding Planner Backend Running ✅");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
