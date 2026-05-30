const mongoose = require("mongoose");

const SupplierSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    contactName: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
    },
    totalOwed: {
      type: Number,
      default: 0, // total wholesale debt amount owed to supplier
      min: 0,
    },
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
    },
  },
  { timestamps: true }
);

// Unique supplier contact per shop
SupplierSchema.index({ phone: 1, shopId: 1 }, { unique: true });

module.exports = mongoose.model("Supplier", SupplierSchema);
