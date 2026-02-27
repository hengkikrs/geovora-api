const express = require("express");
const router = express.Router();
const articleController = require("../controllers/articleController");
const verifyToken = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.get("/", articleController.getAllArticles);
router.get("/:id", articleController.getArticleById); // <--- RUTE BARU DITAMBAHKAN
router.post(
  "/",
  verifyToken,
  upload.single("image"),
  articleController.createArticle,
);
router.delete("/:id", verifyToken, articleController.deleteArticle);

module.exports = router;
