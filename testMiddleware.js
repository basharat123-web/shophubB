const fs = require("fs");
const path = require("path");

console.log("Starting Express Middleware validation...");

const middlewareDir = path.join(__dirname, "middleware");

try {
  fs.readdirSync(middlewareDir).forEach((file) => {
    if (file.endsWith(".js")) {
      console.log(`Loading middleware: ${file}`);
      require(path.join(middlewareDir, file));
    }
  });
  console.log("SUCCESS: All Express Middleware compiled and loaded successfully with zero errors!");
  process.exit(0);
} catch (error) {
  console.error("FAIL: Error compiling or loading Express Middleware:");
  console.error(error);
  process.exit(1);
}
