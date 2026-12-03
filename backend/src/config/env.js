require("dotenv").config();

// Stop at startup if a setting is missing, not in the middle of a request.
const required = ["DB_HOST", "DB_USER", "DB_NAME", "JWT_SECRET"];
const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  throw new Error(`Missing in .env: ${missing.join(", ")}`);
}
if (
  process.env.JWT_SECRET.length < 32 ||
  process.env.JWT_SECRET.startsWith("paste_")
) {
  throw new Error("JWT_SECRET must be your own random value (32+ characters).");
}

module.exports = {
  port: Number(process.env.PORT) || 5000,
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  jwtSecret: process.env.JWT_SECRET,
  db: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME,
  },
};
