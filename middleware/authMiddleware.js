const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "fallback_jwt_secret_key";

module.exports = (req, res, next) => {
  // Extract token from request header
  const authHeader = req.header("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Authorization denied. Token is missing." });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Decode token and verify signature
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // Attach user context (userId, role, shopId)
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: "Authorization failed. Token is invalid." });
  }
};
