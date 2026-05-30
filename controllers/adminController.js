const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.getAllAccounts = async (req, res) => {
  try {
    // Restrict access to Root Admin and Super Admin
    if (req.user.role !== "Root Admin" && req.user.role !== "Super Admin") {
      return res.status(403).json({ success: false, message: "Forbidden: Platform admin access only." });
    }

    const accounts = await User.find({})
      .populate("shopId", "name")
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: accounts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.toggleAccountSuspension = async (req, res) => {
  try {
    if (req.user.role !== "Root Admin" && req.user.role !== "Super Admin") {
      return res.status(403).json({ success: false, message: "Forbidden: Platform admin access only." });
    }

    const { userId, suspend } = req.body;

    if (!userId) {
      return res.status(400).json({ success: false, message: "User ID is required." });
    }

    const targetUser = await User.findById(userId);
    if (!targetUser) {
      return res.status(404).json({ success: false, message: "User account not found." });
    }

    // PEAK SAFEGUARD: Super Admin constraints
    if (req.user.role === "Super Admin" && (targetUser.role === "Root Admin" || targetUser.role === "Super Admin")) {
      return res.status(403).json({ success: false, message: "Permission denied: Super Admins cannot modify higher administrative accounts." });
    }

    // PEAK SAFEGUARD: Cannot suspend a Root Admin
    if (targetUser.role === "Root Admin") {
      return res.status(403).json({ success: false, message: "Operation prohibited: You cannot suspend a Root Administrator." });
    }

    targetUser.isSuspended = suspend;
    await targetUser.save();

    res.status(200).json({
      success: true,
      data: { userId: targetUser._id, isSuspended: targetUser.isSuspended },
      message: suspend
        ? `Account for ${targetUser.name} has been suspended.`
        : `Account for ${targetUser.name} has been activated.`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateAccountRole = async (req, res) => {
  try {
    if (req.user.role !== "Root Admin" && req.user.role !== "Super Admin") {
      return res.status(403).json({ success: false, message: "Forbidden: Platform admin access only." });
    }

    const { userId, newRole } = req.body;

    if (!userId || !newRole) {
      return res.status(400).json({ success: false, message: "User ID and new role are required." });
    }

    const targetUser = await User.findById(userId);
    if (!targetUser) {
      return res.status(404).json({ success: false, message: "User account not found." });
    }

    // PEAK SAFEGUARD: Super Admin constraints
    if (req.user.role === "Super Admin" && (targetUser.role === "Root Admin" || targetUser.role === "Super Admin")) {
      return res.status(403).json({ success: false, message: "Permission denied: Super Admins cannot modify higher administrative accounts." });
    }

    // PEAK SAFEGUARD: Cannot upgrade to Root Admin
    if (newRole === "Root Admin") {
      return res.status(403).json({ success: false, message: "Operation prohibited: Elevating to Root Administrator is restricted to Master Key registration." });
    }

    // PEAK SAFEGUARD: Cannot change another Root Admin's role
    if (targetUser.role === "Root Admin") {
      return res.status(403).json({ success: false, message: "Operation prohibited: Root Administrator roles are immutable." });
    }

    targetUser.role = newRole;
    await targetUser.save();

    res.status(200).json({
      success: true,
      data: { userId: targetUser._id, role: targetUser.role },
      message: `Role for ${targetUser.name} upgraded to ${newRole} successfully.`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updatePasswordSafeguard = async (req, res) => {
  try {
    const { userId, newPassword } = req.body;

    if (!userId || !newPassword) {
      return res.status(400).json({ success: false, message: "User ID and new password are required." });
    }

    const targetUser = await User.findById(userId);
    if (!targetUser) {
      return res.status(404).json({ success: false, message: "User account not found." });
    }

    // PEAK SAFEGUARD: Root Admin credentials immutability
    if (targetUser.role === "Root Admin") {
      // Must be initiated by the Root Admin themselves
      if (req.user.role !== "Root Admin" || req.user.userId !== targetUser._id.toString()) {
        return res.status(403).json({ success: false, message: "Operation prohibited: Root Administrator credentials are immutable." });
      }
    }

    // Process hash and save password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(newPassword, salt);
    
    targetUser.password = passwordHash;
    await targetUser.save();

    res.status(200).json({
      success: true,
      message: `Password for ${targetUser.name} has been updated successfully.`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
