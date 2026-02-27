const jwt = require("jsonwebtoken");
require("dotenv").config();

const login = (req, res) => {
  const { username, password } = req.body;

  // Mengecek apakah input cocok dengan data di file .env
  if (
    username === process.env.ADMIN_USER &&
    password === process.env.ADMIN_PASS
  ) {
    // Jika benar, buat "Kartu Akses VIP" yang berlaku selama 1 hari (1d)
    const token = jwt.sign({ user: username }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({
      status: "success",
      message: "Login berhasil",
      token: token, // Mengirimkan tiket ke frontend
    });
  } else {
    // Jika salah, tolak akses (Error 401 Unauthorized)
    res
      .status(401)
      .json({ status: "error", message: "Username atau password salah!" });
  }
};

module.exports = { login };
