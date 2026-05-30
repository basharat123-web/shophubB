// Centralized environment variables validator asserting critical keys presence on startup
const requiredEnvVars = [
  "PORT",
  "MONGO_URI",
  "JWT_SECRET",
  "JWT_REFRESH_SECRET",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
  "STRIPE_SECRET_KEY",
  "SMTP_HOST",
  "SMTP_USER",
  "SMTP_PASS"
];

module.exports = () => {
  const missingVars = [];

  requiredEnvVars.forEach((key) => {
    if (!process.env[key]) {
      missingVars.push(key);
    }
  });

  if (missingVars.length > 0) {
    console.error("======================================================================");
    console.error("CRITICAL ERROR: CRITICAL CONFIGURATION PROPERTY IS MISSING IN ENVIRONMENT.");
    console.error(`Missing keys: [ ${missingVars.join(", ")} ]`);
    console.error("Please configure the required keys inside your .env configuration file.");
    console.error("======================================================================");
    
    // In production we exit early to prevent running under unconfigured settings
    if (process.env.NODE_ENV === "production") {
      process.exit(1);
    } else {
      console.warn("WARNING: Running in development settings. Proceeding with caution...");
    }
  } else {
    console.log("[Config] All required environment variables are present and validated.");
  }
};
