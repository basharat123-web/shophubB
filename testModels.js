const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

console.log("Starting Mongoose Models validation...");

const modelsDir = path.join(__dirname, "models");

try {
  fs.readdirSync(modelsDir).forEach((file) => {
    if (file.endsWith(".js")) {
      console.log(`Loading model: ${file}`);
      require(path.join(modelsDir, file));
    }
  });
  console.log("SUCCESS: All Mongoose Models compiled and loaded successfully with zero errors!");
  process.exit(0);
} catch (error) {
  console.error("FAIL: Error compiling or loading Mongoose Models:");
  console.error(error);
  process.exit(1);
}
