// Usage (PowerShell, macOS or Linux): npm run create-admin
const readline = require("node:readline/promises");
const bcrypt = require("bcryptjs");
const db = require("../src/config/db");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const username = (await rl.question("Admin username: ")).trim();
  // Note: the password is visible while you type it.
  const password = await rl.question("Password (10+ characters): ");
  rl.close();

  if (!username || username.length > 50) {
    throw new Error("Username must be 1-50 characters.");
  }
  if (password.trim().length < 10 || Buffer.byteLength(password) > 72) {
    throw new Error("Password must be 10 to 72 characters.");
  }

  await db.query(
    "INSERT INTO admins (username, password_hash) VALUES (?, ?)",
    [username, await bcrypt.hash(password, 12)]
  );
  console.log("Admin account created.");
}

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => db.end());
