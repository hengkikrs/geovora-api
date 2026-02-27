const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

// MENGHUBUNGKAN DATABASE (Sangat penting agar tabel tervalidasi saat server menyala)
const db = require("./config/database");

// 1. Import rute yang sudah dibuat
const projectRoutes = require("./routes/projectRoutes");
const authRoutes = require("./routes/authRoutes");
const articleRoutes = require("./routes/articleRoutes"); // <--- TAMBAHAN: Import rute artikel

const app = express();
const PORT = process.env.PORT || 5000;

// 2. Middleware (Penyaring)
app.use(cors()); // Mengizinkan frontend Geovora mengambil data
app.use(express.json()); // Membaca data JSON yang dikirim ke server

// BUKA AKSES FOLDER UPLOADS KE PUBLIK (Agar foto bisa ditampilkan di Frontend)
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// 3. Rute Dasar (Endpoint Home)
app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "Selamat datang di API Sistem Backend Geovora!",
  });
});

// 4. Daftarkan rute di URL
app.use("/api/projects", projectRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/articles", articleRoutes); // <--- TAMBAHAN: Daftarkan rute artikel di URL

// 5. Perintah Menjalankan Server
app.listen(PORT, () => {
  console.log(
    `[SERVER] Backend Geovora berhasil berjalan di http://localhost:${PORT}`,
  );
});
