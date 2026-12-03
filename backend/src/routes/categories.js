const express = require("express");
const db = require("../config/db");
const requireAdmin = require("../middleware/auth");
const { parseId, isText } = require("../utils/validate");

const router = express.Router();

// GET: all categories with their product counts
router.get("/", async (req, res) => {
  const [rows] = await db.query(
    `SELECT c.id, c.name, c.description, COUNT(p.id) AS productCount
     FROM categories c
     LEFT JOIN products p ON p.category_id = c.id
     GROUP BY c.id, c.name, c.description
     ORDER BY c.id`
  );
  res.json(rows);
});

function validateCategory(body = {}) {
  const { name } = body;
  const description = body.description ?? "";
  if (!isText(name, 2, 80) || !isText(description, 0, 255)) return null;
  return [name.trim(), description.trim()];
}

const INVALID = "Name: 2-80 characters. Description: up to 255.";

router.post("/", requireAdmin, async (req, res) => {
  const values = validateCategory(req.body);
  if (!values) return res.status(400).json({ message: INVALID });

  const [result] = await db.query(
    "INSERT INTO categories (name, description) VALUES (?, ?)",
    values
  );
  res.status(201).json({ message: "Category added.", id: result.insertId });
});

router.put("/:id", requireAdmin, async (req, res) => {
  const id = parseId(req.params.id);
  const values = validateCategory(req.body);
  if (!id || !values) return res.status(400).json({ message: INVALID });

  const [result] = await db.query(
    "UPDATE categories SET name = ?, description = ? WHERE id = ?",
    [...values, id]
  );
  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Category not found." });
  }
  res.json({ message: "Category updated." });
});

// MySQL blocks this if products still use the category (see errorHandler).
router.delete("/:id", requireAdmin, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ message: "Invalid category ID." });

  const [result] = await db.query("DELETE FROM categories WHERE id = ?", [id]);
  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Category not found." });
  }
  res.json({ message: "Category deleted." });
});

module.exports = router;
