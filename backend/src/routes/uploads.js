const express = require("express");
const multer = require("multer");
const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");
const requireAdmin = require("../middleware/auth");

const router = express.Router();
const UPLOAD_DIR = path.join(__dirname, "../../uploads");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
});

// Check the file's first bytes, not just its name.
function getExtension(buffer) {
  const hex = buffer.subarray(0, 12).toString("hex");
  if (hex.startsWith("ffd8ff")) return ".jpg";
  if (hex.startsWith("89504e470d0a1a0a")) return ".png";
  if (hex.startsWith("52494646") && hex.slice(16) === "57454250") {
    return ".webp";
  }
  return null;
}

router.post("/", requireAdmin, upload.single("image"), async (req, res) => {
  const extension = req.file && getExtension(req.file.buffer);
  if (!extension) {
    return res.status(400).json({ message: "Choose a JPG, PNG, or WEBP image." });
  }

  const filename = crypto.randomUUID() + extension;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, filename), req.file.buffer);

  res.status(201).json({ imageUrl: `/uploads/${filename}` });
});

module.exports = router;