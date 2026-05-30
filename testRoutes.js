const fs = require("fs");
const path = require("path");

console.log("Starting Express Routes validation...");

const routesDir = path.join(__dirname, "routes");

try {
  fs.readdirSync(routesDir).forEach((file) => {
    if (file.endsWith(".js")) {
      console.log(`Loading route: ${file}`);
      require(path.join(routesDir, file));
    }
  });
  console.log("SUCCESS: All Express Routes compiled and loaded successfully with zero errors!");
  process.exit(0);
} catch (error) {
  console.error("FAIL: Error compiling or loading Express Routes:");
  console.error(error);
  process.exit(1);
}
