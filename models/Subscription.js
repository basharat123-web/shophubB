const mongoose = require("mongoose");

const SubscriptionSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
      unique: true,
    },
    planName: {
      type: String,
      enum: ["Starter", "Professional", "Business"],
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["Active", "Past Due", "Cancelled"],
      default: "Active",
    },
    stripeSubscriptionId: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Subscription", SubscriptionSchema);
