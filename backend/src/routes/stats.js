const express = require("express");
const db = require("../config/db");
const requireAdmin = require("../middleware/auth");

const router = express.Router();

// The database does the counting, so we never download every product.
router.get("/", requireAdmin, async (req, res) => {
  const [[stats]] = await db.query(
    `SELECT
       COUNT(*) AS totalProducts,
       COALESCE(SUM(stock), 0) AS totalUnits,
       COALESCE(SUM(price * stock), 0) AS inventoryValue,
       COALESCE(SUM(CASE WHEN stock BETWEEN 1 AND 5 THEN 1 ELSE 0 END), 0)
         AS lowStock,
       COALESCE(SUM(CASE WHEN stock = 0 THEN 1 ELSE 0 END), 0) AS outOfStock,
       (SELECT COUNT(*) FROM categories) AS totalCategories
     FROM products`
  );
  res.json(stats);
});

module.exports = router;
