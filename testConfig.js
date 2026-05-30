const path = require("path");

console.log("Starting backend configurations validation...");

try {
  console.log("Loading db.js configuration...");
  const connectDB = require(path.join(__dirname, "config", "db.js"));
  if (typeof connectDB !== "function") {
    throw new Error("db.js should export a database connection function.");
  }

  console.log("Loading env.js configuration...");
  const validateEnv = require(path.join(__dirname, "config", "env.js"));
  if (typeof validateEnv !== "function") {
    throw new Error("env.js should export a validation function.");
  }

  // Call the validator in non-production setting to ensure it warns but doesn't exit
  process.env.NODE_ENV = "development";
  console.log("Testing validation function in development mode...");
  validateEnv();

  console.log("SUCCESS: All configuration files loaded, validated and exported properly!");
  process.exit(0);
} catch (error) {
  console.error("FAIL: Error verifying backend configurations:");
  console.error(error);
  process.exit(1);
}
