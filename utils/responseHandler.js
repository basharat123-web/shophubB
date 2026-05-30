// Helper shaping standard success response payloads
exports.sendSuccess = (res, data, message = "Success", statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

// Helper shaping standard error response payloads
exports.sendError = (res, message = "Error occurred", statusCode = 500) => {
  res.status(statusCode).json({
    success: false,
    message,
  });
};
