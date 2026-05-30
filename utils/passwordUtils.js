const bcrypt = require("bcryptjs");

// Hash password plain text
exports.hashPassword = async (plainText) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plainText, salt);
};

// Compare plain text with store hash
exports.comparePassword = async (plainText, hash) => {
  return bcrypt.compare(plainText, hash);
};
