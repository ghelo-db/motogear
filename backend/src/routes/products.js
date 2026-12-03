const express = require("express");
const db = require("../config/db");
const requireAdmin = require("../middleware/auth");
const { parseId, validateProduct } = require("../utils/validate");

const router = express.Router();

const SELECT_PRODUCT = `
  SELECT p.id, p.name, p.description, p.price, p.stock,
         p.image_url AS imageUrl, p.is_featured AS isFeatured,
         p.category_id AS categoryId, c.name AS categoryName
  FROM products p
  JOIN categories c ON c.id = p.category_id`;

// GET /api/products?search=&category=&featured=true&page=1&limit=12
router.get("/", async (req, res) => {
  const page = parseId(req.query.page) || 1;
  const limit = Math.min(parseId(req.query.limit) || 12, 50);
  const where = [];
  const params = [];

  const search = String(req.query.search || "").trim().slice(0, 100);
  if (search) {
    where.push("p.name LIKE ?");
    // Treat % and _ typed by the user as normal characters.
    params.push(`%${search.replace(/[\\%_]/g, "\\$&")}%`);
  }
  const category = parseId(req.query.category);
  if (category) {
    where.push("p.category_id = ?");
    params.push(category);
  }
  if (req.query.featured === "true") where.push("p.is_featured = TRUE");

  // Only fixed text is joined into the SQL. User values always use ?.
  const filter = where.length ? ` WHERE ${where.join(" AND ")}` : "";

  const [[{ total }]] = await db.query(
    `SELECT COUNT(*) AS total FROM products p${filter}`,
    params
  );
  const [items] = await db.query(
    `${SELECT_PRODUCT}${filter} ORDER BY p.id DESC LIMIT ? OFFSET ?`,
    [...params, limit, (page - 1) * limit]
  );

  res.json({ items, total, page, pages: Math.max(Math.ceil(total / limit), 1) });
});

// GET /api/products/:id
router.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ message: "Invalid product ID." });

  const [rows] = await db.query(`${SELECT_PRODUCT} WHERE p.id = ?`, [id]);
  if (!rows[0]) return res.status(404).json({ message: "Product not found." });

  res.json(rows[0]);
});

// POST: add a new product (admin only)
router.post("/", requireAdmin, async (req, res) => {
  const { values, error } = validateProduct(req.body);
  if (error) return res.status(400).json({ message: error });

  const [result] = await db.query(
    `INSERT INTO products
       (category_id, name, description, price, stock, image_url, is_featured)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    values
  );
  res.status(201).json({ message: "Product added.", id: result.insertId });
});

// PUT: update one product (admin only)
router.put("/:id", requireAdmin, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ message: "Invalid product ID." });

  const { values, error } = validateProduct(req.body);
  if (error) return res.status(400).json({ message: error });

  const [result] = await db.query(
    `UPDATE products
     SET category_id = ?, name = ?, description = ?, price = ?,
         stock = ?, image_url = ?, is_featured = ?
     WHERE id = ?`,
    [...values, id]
  );
  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Product not found." });
  }
  res.json({ message: "Product updated." });
});

// DELETE: remove one product (admin only)
router.delete("/:id", requireAdmin, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ message: "Invalid product ID." });

  const [result] = await db.query("DELETE FROM products WHERE id = ?", [id]);
  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Product not found." });
  }
  res.json({ message: "Product deleted." });
});

module.exports = router;
