require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");
const validateEnv = require("./config/env");

// 1. Validate Environment variables on bootup
validateEnv();

// 2. Initialize database connection
connectDB();

const app = express();

// 3. Mount global middlewares
app.use(cors({ origin: "*" })); // Allows connection from any client origin for testing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 4. Mount API modules routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/shops", require("./routes/shopRoutes"));
app.use("/api/inventory", require("./routes/inventoryRoutes"));
app.use("/api/sales", require("./routes/posRoutes"));
app.use("/api/customers", require("./routes/customerRoutes"));
app.use("/api/employees", require("./routes/employeeRoutes"));
app.use("/api/suppliers", require("./routes/supplierRoutes"));
app.use("/api/udhaar", require("./routes/udhaarRoutes"));
app.use("/api/subscriptions", require("./routes/subscriptionRoutes"));
app.use("/api/analytics", require("./routes/analyticsRoutes"));
app.use("/api/messages", require("./routes/messageRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// 5. Global Error Handler
app.use((err, req, res, next) => {
  console.error(`[Server Error] Error Handler Catch: ${err.message}`);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`================================================================`);
  console.log(`[ShopHub Backend] Booted and listening on Port: ${PORT}`);
  console.log(`================================================================`);
});

module.exports = server;
