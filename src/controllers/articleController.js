const db = require("../config/database");

const getAllArticles = async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM articles ORDER BY created_at DESC",
    );
    res.json({ status: "success", data: result.rows });
  } catch (err) {
    res.status(500).json({ error: "Gagal mengambil artikel" });
  }
};

// --- FUNGSI BARU: Mengambil 1 Artikel Spesifik ---
const getArticleById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query("SELECT * FROM articles WHERE id = $1", [id]);
    if (result.rows.length === 0)
      return res.status(404).json({ error: "Artikel tidak ditemukan" });
    res.json({ status: "success", data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Gagal mengambil artikel" });
  }
};

const createArticle = async (req, res) => {
  try {
    const { title, category, content } = req.body;

    // --- PERUBAHAN CLOUDINARY DI SINI ---
    // Kita tidak lagi menggunakan `/uploads/${req.file.filename}`
    // req.file.path otomatis berisi link gambar Cloudinary yang siap pakai
    const image = req.file ? req.file.path : null;

    const newArticle = await db.query(
      "INSERT INTO articles (title, category, content, image) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, category, content, image],
    );
    res.status(201).json({ status: "success", data: newArticle.rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Gagal menambah artikel" });
  }
};

const deleteArticle = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM articles WHERE id = $1", [id]);
    res.json({ status: "success", message: "Artikel dihapus" });
  } catch (err) {
    res.status(500).json({ error: "Gagal menghapus" });
  }
};

// Jangan lupa daftarkan fungsi barunya di sini
module.exports = {
  getAllArticles,
  getArticleById,
  createArticle,
  deleteArticle,
};
