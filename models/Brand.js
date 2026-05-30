const mongoose = require("mongoose");

const BrandSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
    },
  },
  { timestamps: true }
);

// Unique brands per shop
BrandSchema.index({ name: 1, shopId: 1 }, { unique: true });

module.exports = mongoose.model("Brand", BrandSchema);
