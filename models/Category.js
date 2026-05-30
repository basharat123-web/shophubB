const mongoose = require("mongoose");

const CategorySchema = new mongoose.Schema(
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

// Unique categories per shop
CategorySchema.index({ name: 1, shopId: 1 }, { unique: true });

module.exports = mongoose.model("Category", CategorySchema);
