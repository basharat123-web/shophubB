const mongoose = require("mongoose");

const ShopSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    logoUrl: {
      type: String,
      default: "",
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    latitude: {
      type: Number,
      default: 33.6844, // Islamabad default latitude
    },
    longitude: {
      type: Number,
      default: 73.0479, // Islamabad default longitude
    },
    taxConfig: {
      invoicePrefix: {
        type: String,
        default: "INV-",
      },
      gstRate: {
        type: Number,
        default: 5, // 5% default GST tax
      },
    },
    subscription: {
      planName: {
        type: String,
        enum: ["Free", "Starter", "Professional", "Business"],
        default: "Free",
      },
      expiresAt: {
        type: Date,
        default: () => new Date(+new Date() + 14 * 24 * 60 * 60 * 1000), // 14 days free trial default
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Shop", ShopSchema);
