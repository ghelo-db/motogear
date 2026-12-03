const env = require("./config/env"); // loads .env first
const path = require("node:path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(helmet()); // safer HTTP headers
app.use(cors({ origin: env.clientOrigin }));
app.use(express.json({ limit: "20kb" }));

app.use(
  "/uploads",
  express.static(path.join(__dirname, "../uploads"), {
    // Lets the frontend on port 5173 display these images.
    setHeaders: (res) => res.set("Cross-Origin-Resource-Policy", "cross-origin"),
  })
);

app.get("/api/health", (req, res) => res.json({ message: "API is running" }));
app.use("/api/products", require("./routes/products"));
app.use("/api/categories", require("./routes/categories"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/stats", require("./routes/stats"));
app.use("/api/uploads", require("./routes/uploads"));

app.use((req, res) => res.status(404).json({ message: "Route not found." }));
app.use(errorHandler); // must be last

app.listen(env.port, (error) => {
  if (error) throw error;
  console.log(`Server running on http://localhost:${env.port}`);
});