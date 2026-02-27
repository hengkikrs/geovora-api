const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("cloudinary").v2;
require("dotenv").config();

// 1. Konfigurasi Kunci Cloudinary dari file .env
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 2. Konfigurasi tempat penyimpanan di Cloudinary
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "geovora_uploads", // Nama folder di dalam akun Cloudinary Anda
    allowed_formats: ["jpg", "jpeg", "png", "webp", "gif"], // Batasi format gambar
  },
});

// 3. Filter hanya menerima file gambar (Diambil dari kode lama Anda)
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Bukan file gambar! Silakan unggah hanya gambar."), false);
  }
};

// 4. Inisialisasi Multer dengan Storage Cloudinary dan Filter Anda
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
});

module.exports = upload;
