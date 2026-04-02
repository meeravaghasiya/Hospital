const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Doctor Routes Working");
});

module.exports = router;
