// src/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
require("dotenv").config();

const verifyToken = (req, res, next) => {
  // Mengambil token dari header permintaan
  const bearerHeader = req.headers["authorization"];

  if (typeof bearerHeader !== "undefined") {
    const token = bearerHeader.split(" ")[1];

    // Memverifikasi apakah token asli dan belum kedaluwarsa
    jwt.verify(token, process.env.JWT_SECRET, (err, authData) => {
      if (err) {
        res
          .status(403)
          .json({ error: "Token tidak valid atau kedaluwarsa (Forbidden)" });
      } else {
        req.authData = authData;
        next(); // Jika valid, persilakan masuk ke proses selanjutnya
      }
    });
  } else {
    res
      .status(403)
      .json({ error: "Akses ditolak. Anda tidak memiliki token otentikasi!" });
  }
};

module.exports = verifyToken;
