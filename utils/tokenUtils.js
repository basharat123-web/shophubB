const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "fallback_jwt_secret_key";
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "fallback_jwt_refresh_secret_key";

// Generate Authorization JWT Token
exports.generateJWT = (userId, role, shopId) => {
  return jwt.sign(
    { userId, role, shopId },
    JWT_SECRET,
    { expiresIn: "7d" } // Token expires in 7 days
  );
};

// Generate Refresh Token
exports.generateRefreshToken = () => {
  return jwt.sign(
    {},
    JWT_REFRESH_SECRET,
    { expiresIn: "30d" } // Refresh expires in 30 days
  );
};
