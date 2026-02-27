const { Pool } = require("pg");
require("dotenv").config();

// Konfigurasi Database (Mendukung Lokal & Cloud Supabase)
// Jika ada DATABASE_URL, gunakan itu (dengan SSL). Jika tidak, gunakan settingan lokal.
const poolConfig = process.env.DATABASE_URL
  ? {
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }, // Wajib untuk Supabase / server Cloud
    }
  : {
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT,
    };

const pool = new Pool(poolConfig);

pool.connect((err, client, release) => {
  if (err) {
    console.error("Error saat menyambungkan ke Database:", err.stack);
  } else {
    console.log("Berhasil tersambung ke Database PostgreSQL Geovora!");

    // 1. MEMBUAT TABEL PROYEK (PORTOFOLIO)
    const createProjectsTable = `
            CREATE TABLE IF NOT EXISTS projects (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                location VARCHAR(255) NOT NULL,
                status VARCHAR(50) NOT NULL
            );
        `;

    client.query(createProjectsTable, (err, res) => {
      if (!err) {
        // Memastikan kolom tambahan pada proyek tetap aman
        client
          .query(
            "ALTER TABLE projects ADD COLUMN IF NOT EXISTS tahun VARCHAR(10);",
          )
          .catch(() => {});
        client
          .query(
            "ALTER TABLE projects ADD COLUMN IF NOT EXISTS keterangan TEXT;",
          )
          .catch(() => {});

        // Diubah menjadi TEXT agar link Cloudinary yang panjang bisa tersimpan
        client
          .query("ALTER TABLE projects ADD COLUMN IF NOT EXISTS image TEXT;")
          .catch(() => {});
        // Memaksa update kolom jika sebelumnya sudah terlanjur dibuat sebagai VARCHAR(255)
        client
          .query("ALTER TABLE projects ALTER COLUMN image TYPE TEXT;")
          .catch(() => {});
      }
    });

    // 2. MEMBUAT TABEL ARTIKEL (BLOG) BARU
    // Kolom image langsung diset sebagai TEXT
    const createArticlesTable = `
            CREATE TABLE IF NOT EXISTS articles (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                category VARCHAR(100),
                content TEXT NOT NULL,
                image TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;

    client.query(createArticlesTable, (err, res) => {
      if (!err) {
        // Memaksa update kolom jika sebelumnya sudah terlanjur dibuat sebagai VARCHAR(255)
        client
          .query("ALTER TABLE articles ALTER COLUMN image TYPE TEXT;")
          .catch(() => {});
        console.log(
          'Tabel "projects" dan "articles" sudah tervalidasi dan siap digunakan!',
        );
      } else {
        console.error("Gagal membuat tabel articles:", err);
      }
    });
  }

  // Melepaskan koneksi agar tidak memberatkan memori server
  if (client) release();
});

module.exports = pool;
