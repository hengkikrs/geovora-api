const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Rute untuk menerima permintaan login (POST)
router.post("/login", authController.login);

module.exports = router;
