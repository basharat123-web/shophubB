const User = require("../models/User");
const Shop = require("../models/Shop");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const JWT_SECRET = process.env.JWT_SECRET || "fallback_jwt_secret_key";

exports.signup = async (req, res) => {
  try {
    const { name, email, password, role, shopName, address, phone, latitude, longitude, rootMasterKey } = req.body;

    const chosenRole = role || "Shop Owner";

    // 1. Root Admin System Master Key validation
    if (chosenRole === "Root Admin") {
      if (rootMasterKey !== "shophub_root_secret") {
        return res.status(403).json({ success: false, message: "Invalid Root Admin System Master Key." });
      }
    }

    // Verify user doesn't already exist
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists with this email address." });
    }

    // Encrypt user password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    let shopId = undefined;

    // 2. Create the Shop Profile first if they are registering as a Shop Owner
    if (chosenRole === "Shop Owner") {
      if (!shopName) {
        return res.status(400).json({ success: false, message: "Shop Name is required for Shop Owner registration." });
      }
      const newShop = new Shop({
        name: shopName,
        address: address || "Default Address",
        phone: phone || "000-000000",
        latitude: latitude || 33.6844,
        longitude: longitude || 73.0479,
      });
      const savedShop = await newShop.save();
      shopId = savedShop._id;
    }

    // 3. Create the User profile
    const newUser = new User({
      name,
      email,
      password: passwordHash,
      role: chosenRole,
      shopId,
      phone,
      latitude: latitude || 33.6844,
      longitude: longitude || 73.0479,
      isVerified: true, // Auto verified for trial mockup
    });
    const savedUser = await newUser.save();

    // 4. Generate JWT Token
    const token = jwt.sign(
      { userId: savedUser._id, role: savedUser.role, shopId: savedUser.shopId },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      success: true,
      token,
      user: {
        name: savedUser.name,
        email: savedUser.email,
        role: savedUser.role,
        shopId: savedUser.shopId,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    const chosenRole = role || "Shop Owner";

    // Validate email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "Invalid email or password." });
    }

    // Role-matching validation
    if (user.role !== chosenRole) {
      return res.status(403).json({ success: false, message: `Role mismatch: This email is registered as a ${user.role}, not a ${chosenRole}.` });
    }

    // Check if account is suspended
    if (user.isSuspended) {
      return res.status(403).json({ success: false, message: "This account has been suspended by the Root Administrator." });
    }

    // Validate password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid email or password." });
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user._id, role: user.role, shopId: user.shopId },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      success: true,
      token,
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
        shopId: user.shopId,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
