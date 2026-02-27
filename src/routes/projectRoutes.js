const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");

// Import Middleware
const verifyToken = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Bebas diakses siapa saja (untuk ditampilkan di website)
router.get("/", projectController.getAllProjects);

// DIKUNCI & MENERIMA FILE: Hanya bisa diakses jika memiliki token yang sah
router.post(
  "/",
  verifyToken,
  upload.single("image"),
  projectController.createProject,
);
router.put(
  "/:id",
  verifyToken,
  upload.single("image"),
  projectController.updateProject,
);
router.delete("/:id", verifyToken, projectController.deleteProject);

module.exports = router;
