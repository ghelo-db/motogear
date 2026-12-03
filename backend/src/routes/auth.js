const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { rateLimit } = require("express-rate-limit");
const db = require("../config/db");
const env = require("../config/env");
const { isText } = require("../utils/validate");

const router = express.Router();

// Slows down password guessing: 10 failed tries per 15 minutes.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: { message: "Too many attempts. Try again in 15 minutes." },
});

// Compared when the username is unknown, so both cases take similar time.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12);

router.post("/login", loginLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  if (!isText(username, 1, 50) || !isText(password, 1, 72)) {
    return res.status(400).json({ message: "Enter username and password." });
  }

  const [rows] = await db.query(
    "SELECT id, password_hash FROM admins WHERE username = ?",
    [username.trim()]
  );
  const admin = rows[0];
  const matches = await bcrypt.compare(
    password,
    admin ? admin.password_hash : DUMMY_HASH
  );

  if (!admin || !matches) {
    return res.status(401).json({ message: "Wrong username or password." });
  }

  const token = jwt.sign({ sub: String(admin.id) }, env.jwtSecret, {
    algorithm: "HS256",
    expiresIn: "2h",
  });
  res.json({ token });
});

module.exports = router;
