const fs = require("fs");
const path = require("path");

console.log("Starting Express Controllers validation...");

const controllersDir = path.join(__dirname, "controllers");

try {
  fs.readdirSync(controllersDir).forEach((file) => {
    if (file.endsWith(".js")) {
      console.log(`Loading controller: ${file}`);
      require(path.join(controllersDir, file));
    }
  });
  console.log("SUCCESS: All Express Controllers compiled and loaded successfully with zero errors!");
  process.exit(0);
} catch (error) {
  console.error("FAIL: Error compiling or loading Express Controllers:");
  console.error(error);
  process.exit(1);
}
