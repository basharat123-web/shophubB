// Global Express error handler mapping unhandled rejections
module.exports = (err, req, res, next) => {
  console.error("Express Global Error Logger:", err.stack || err.message);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error. Please contact support.";

  res.status(statusCode).json({
    success: false,
    message,
    // Only return stack traces in dev settings
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};
