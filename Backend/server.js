// server.js

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");

// Load environment variables
dotenv.config();

// Initialize express
const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: "*"})); // You can restrict origin later for security

// Connect to MongoDB
(async () => {
  try {
    await connectDB();
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1); // Stop server if DB not connected
  }
})();

// Default Route
app.get("/", (req, res) => {
  res.send("🚀 API is running...");
});

// API Routes
app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/doctors", require("./src/routes/doctorRoutes"));
app.use("/api/appointments", require("./src/routes/appointmentRoutes"));

// Handle 404 errors
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err.stack);
  res.status(500).json({ message: "Server Error", error: err.message });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`⚡ Server running at http://localhost:${PORT}`);
});
