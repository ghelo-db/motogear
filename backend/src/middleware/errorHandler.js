// Express 5 sends errors from async routes here, so routes need no try/catch.
const knownErrors = {
  ER_DUP_ENTRY: [409, "That name already exists."],
  ER_ROW_IS_REFERENCED_2: [409, "Move or delete this category's products first."],
  ER_NO_REFERENCED_ROW_2: [400, "The selected category does not exist."],
};

module.exports = function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const known = knownErrors[error.code];
  if (error.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ message: "Image must be 2 MB or smaller." });
  }
  if (known) return res.status(known[0]).json({ message: known[1] });

  // Bad JSON or an oversized body: the client's fault, not the server's.
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ message: "Invalid request." });
  }

  console.error(error);
  res.status(500).json({ message: "Something went wrong on the server." });
};
