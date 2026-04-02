const express = require("express");
const router = express.Router();

// Temporary test route to check if auth route works
router.get("/", (req, res) => {
  res.send("Auth Routes Working");
});

// Add a POST /register route to create/register users
router.post("/register", (req, res) => {
  // For now, just send back what you receive
  // Later, you will connect this to your controller and database
  console.log("Register request body:", req.body);
  res.json({ message: "Register route hit!", data: req.body });
});

module.exports = router;
