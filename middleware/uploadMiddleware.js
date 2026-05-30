const multer = require("multer");

// Configure local memory storage buffer (allows processing image data before sending to Cloudinary)
const storage = multer.memoryStorage();

// File filter validating image extensions
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type. Only image uploads are allowed."), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB max file size limit
  },
});

module.exports = upload;
