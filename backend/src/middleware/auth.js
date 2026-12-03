const jwt = require("jsonwebtoken");
const env = require("../config/env");

module.exports = function requireAdmin(req, res, next) {
  const [type, token] = (req.headers.authorization || "").split(" ");
  if (type !== "Bearer" || !token) {
    return res.status(401).json({ message: "Please log in." });
  }
  try {
    req.admin = jwt.verify(token, env.jwtSecret, { algorithms: ["HS256"] });
  } catch {
    return res.status(401).json({ message: "Session expired. Log in again." });
  }
  next();
};
