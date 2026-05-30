const cloudinary = require("cloudinary").v2;

// Configure Cloudinary credentials from process env
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "mock_cloudinary_cloud_name",
  api_key: process.env.CLOUDINARY_API_KEY || "mock_cloudinary_api_key",
  api_secret: process.env.CLOUDINARY_API_SECRET || "mock_cloudinary_api_secret",
});

exports.uploadImage = async (fileBuffer) => {
  return new Promise((resolve, reject) => {
    // Write image buffer stream to Cloudinary uploader
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: "shophub" },
      (error, result) => {
        if (error) return reject(error);
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    );
    uploadStream.end(fileBuffer);
  });
};

exports.deleteImage = async (publicId) => {
  return cloudinary.uploader.destroy(publicId);
};
