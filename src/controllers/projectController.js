const db = require("../config/database");

const getAllProjects = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM projects ORDER BY id ASC");
    res.json({ status: "success", data: result.rows });
  } catch (err) {
    res.status(500).json({ error: "Terjadi kesalahan pada server" });
  }
};

const createProject = async (req, res) => {
  try {
    const { title, location, status, tahun, keterangan } = req.body;

    // --- PERUBAHAN CLOUDINARY DI SINI ---
    // Mengambil URL lengkap dari Cloudinary (req.file.path)
    const image = req.file ? req.file.path : null;

    const newProject = await db.query(
      "INSERT INTO projects (title, location, status, tahun, keterangan, image) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [title, location, status, tahun, keterangan, image],
    );
    res.status(201).json({ status: "success", data: newProject.rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Gagal menambahkan proyek" });
  }
};

const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, location, status, tahun, keterangan } = req.body;

    let updateQuery;

    // Jika admin mengunggah gambar baru saat diedit
    if (req.file) {
      // --- PERUBAHAN CLOUDINARY DI SINI ---
      const image = req.file.path; // Gunakan URL Cloudinary

      updateQuery = await db.query(
        "UPDATE projects SET title = $1, location = $2, status = $3, tahun = $4, keterangan = $5, image = $6 WHERE id = $7 RETURNING *",
        [title, location, status, tahun, keterangan, image, id],
      );
    } else {
      // Jika tidak ada gambar baru, biarkan gambar yang lama
      updateQuery = await db.query(
        "UPDATE projects SET title = $1, location = $2, status = $3, tahun = $4, keterangan = $5 WHERE id = $6 RETURNING *",
        [title, location, status, tahun, keterangan, id],
      );
    }

    if (updateQuery.rows.length === 0)
      return res.status(404).json({ error: "Proyek tidak ditemukan" });
    res.json({ status: "success", data: updateQuery.rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Gagal memperbarui proyek" });
  }
};

const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const deleteQuery = await db.query(
      "DELETE FROM projects WHERE id = $1 RETURNING *",
      [id],
    );

    if (deleteQuery.rows.length === 0) {
      return res.status(404).json({ error: "Proyek tidak ditemukan" });
    }
    res.json({ status: "success", message: "Proyek berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: "Gagal menghapus proyek" });
  }
};

module.exports = {
  getAllProjects,
  createProject,
  updateProject,
  deleteProject,
};
