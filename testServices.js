const fs = require("fs");
const path = require("path");

console.log("Starting Express Services validation...");

const servicesDir = path.join(__dirname, "services");

try {
  fs.readdirSync(servicesDir).forEach((file) => {
    if (file.endsWith(".js")) {
      console.log(`Loading service: ${file}`);
      require(path.join(servicesDir, file));
    }
  });
  console.log("SUCCESS: All Express Services compiled and loaded successfully with zero errors!");
  process.exit(0);
} catch (error) {
  console.error("FAIL: Error compiling or loading Express Services:");
  console.error(error);
  process.exit(1);
}
