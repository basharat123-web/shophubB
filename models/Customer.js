const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    whatsapp: {
      type: String,
      trim: true,
    },
    dueAmount: {
      type: Number,
      default: 0, // outstanding Udhaar ledger debt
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

// Unique customer phone per shop
CustomerSchema.index({ phone: 1, shopId: 1 }, { unique: true });

module.exports = mongoose.model("Customer", CustomerSchema);
