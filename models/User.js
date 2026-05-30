const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["Root Admin", "Super Admin", "Shop Owner", "Manager", "Cashier", "Employee", "Customer"],
      default: "Customer",
    },
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: function() {
        return this.role !== "Super Admin" && this.role !== "Customer" && this.role !== "Root Admin"; // Root Admins, Super Admins, and Customers are not bound to a shop
      },
    },
    phone: {
      type: String,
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
    sharedShops: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Shop",
      }
    ],
    isSuspended: {
      type: Boolean,
      default: false,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationToken: String,
    resetPasswordToken: String,
    resetPasswordExpires: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
