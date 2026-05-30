const fs = require("fs");
const path = require("path");

console.log("Starting Express Utils validation...");

const utilsDir = path.join(__dirname, "utils");

try {
  fs.readdirSync(utilsDir).forEach((file) => {
    if (file.endsWith(".js")) {
      console.log(`Loading utility: ${file}`);
      require(path.join(utilsDir, file));
    }
  });
  console.log("SUCCESS: All Express Utils compiled and loaded successfully with zero errors!");
  process.exit(0);
} catch (error) {
  console.error("FAIL: Error compiling or loading Express Utils:");
  console.error(error);
  process.exit(1);
}
