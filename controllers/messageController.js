const Message = require("../models/Message");
const User = require("../models/User");
const Shop = require("../models/Shop");

exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, shopId, content } = req.body;
    const senderId = req.user.userId;
    const senderRole = req.user.role;

    if (!receiverId || !content) {
      return res.status(400).json({ success: false, message: "Receiver ID and message content are required." });
    }

    // Map role to allowed senderRole enum values
    const roleMap = {
      "Customer": "Customer",
      "Shop Owner": "Shop Owner",
      "Root Admin": "Root Admin",
      "Super Admin": "Super Admin",
      "Manager": "Shop Owner",
      "Cashier": "Shop Owner",
      "Employee": "Shop Owner",
    };

    const newMessage = new Message({
      senderId,
      receiverId,
      shopId: shopId || null,
      content,
      senderRole: roleMap[senderRole] || "Customer",
    });

    const savedMessage = await newMessage.save();

    res.status(201).json({
      success: true,
      data: savedMessage,
      message: "Message sent successfully.",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getChatMessages = async (req, res) => {
  try {
    const { partnerId, shopId } = req.query;
    const userId = req.user.userId;

    if (!partnerId) {
      return res.status(400).json({ success: false, message: "Partner ID is required." });
    }

    // Build filter: if shopId provided, filter by it; otherwise match any messages between these two users
    const filter = {
      $or: [
        { senderId: userId, receiverId: partnerId },
        { senderId: partnerId, receiverId: userId },
      ],
    };
    if (shopId) {
      filter.shopId = shopId;
    }

    const messages = await Message.find(filter).sort({ createdAt: 1 });

    res.status(200).json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getChatContacts = async (req, res) => {
  try {
    const userId = req.user.userId;
    const userRole = req.user.role;
    const shopId = req.user.shopId;

    let contacts = [];

    if (userRole === "Customer") {
      // Find all shops the customer has chatted with
      const distinctShopIds = await Message.distinct("shopId", {
        $or: [{ senderId: userId }, { receiverId: userId }],
      });

      const shops = await Shop.find({ _id: { $in: distinctShopIds } });
      const customer = await User.findById(userId);

      // Find the shopkeeper users for these shops
      for (const shop of shops) {
        const owner = await User.findOne({ shopId: shop._id, role: "Shop Owner" });
        if (owner) {
          const isShared = customer.sharedShops.includes(shop._id);
          contacts.push({
            partnerId: owner._id,
            name: shop.name,
            shopName: shop.name,
            shopId: shop._id,
            role: "Shop Owner",
            isShared,
          });
        }
      }
    } else {
      // Shop Owner / Cashier / Employee
      // Find all distinct customers who exchanged messages under this shopId
      const targetShopId = shopId || req.query.shopId;
      if (!targetShopId) {
        return res.status(400).json({ success: false, message: "Shop ID context is missing." });
      }

      const senderIds = await Message.distinct("senderId", { shopId: targetShopId, senderRole: "Customer" });
      const receiverIds = await Message.distinct("receiverId", { shopId: targetShopId, receiverId: { $ne: userId } });
      
      const customerIds = [...new Set([...senderIds, ...receiverIds])];

      const customers = await User.find({ _id: { $in: customerIds } });

      for (const cust of customers) {
        const isShared = cust.sharedShops.includes(targetShopId);
        contacts.push({
          partnerId: cust._id,
          name: cust.name,
          email: isShared ? cust.email : "[Hidden - Click 'Share Details' in chat to request access]",
          phone: isShared ? (cust.phone || "No phone number") : "[Hidden - Click 'Share Details' in chat to request access]",
          role: "Customer",
          isShared,
          shopId: targetShopId,
        });
      }
    }

    res.status(200).json({ success: true, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.togglePrivacyShare = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { shopId, share } = req.body;

    if (!shopId) {
      return res.status(400).json({ success: false, message: "Shop ID is required." });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }

    const index = user.sharedShops.indexOf(shopId);
    if (share) {
      if (index === -1) {
        user.sharedShops.push(shopId);
      }
    } else {
      if (index !== -1) {
        user.sharedShops.splice(index, 1);
      }
    }

    await user.save();

    res.status(200).json({
      success: true,
      shared: share,
      message: share 
        ? "Contact details shared successfully with the shop." 
        : "Contact details retracted successfully. Your profile is now hushed.",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
