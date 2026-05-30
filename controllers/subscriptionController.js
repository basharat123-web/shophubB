const Subscription = require("../models/Subscription");
const Shop = require("../models/Shop");
const User = require("../models/User");
const Message = require("../models/Message");

exports.getCurrentPlan = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({ shopId: req.user.shopId });
    if (!subscription) {
      // Return default free profile limits
      return res.status(200).json({
        success: true,
        data: { planName: "Free Trial", status: "Active", expiresAt: new Date(+new Date() + 7 * 24 * 60 * 60 * 1000) }
      });
    }
    res.status(200).json({ success: true, data: subscription });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.checkoutSession = async (req, res) => {
  try {
    const { planName } = req.body;

    // Simulating Stripe payment checkout session URL redirect
    const mockCheckoutUrl = `https://checkout.stripe.com/pay/mock_session_${Math.random().toString(36).substring(2, 9)}`;

    res.status(201).json({
      success: true,
      checkoutUrl: mockCheckoutUrl,
      message: "Stripe billing checkout session created."
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// NEW: Shop Owner subscription request — sends message to all Super Admins
exports.requestSubscription = async (req, res) => {
  try {
    const shopOwnerId = req.user.userId;
    const shopId = req.user.shopId;

    // Load shop owner + shop details
    const shopOwner = await User.findById(shopOwnerId);
    if (!shopOwner) {
      return res.status(404).json({ success: false, message: "Shop Owner not found." });
    }

    let shopDetails = null;
    if (shopId) {
      shopDetails = await Shop.findById(shopId);
    }

    // Find all Super Admins in the system
    const superAdmins = await User.find({ role: "Super Admin" });
    if (superAdmins.length === 0) {
      return res.status(200).json({
        success: true,
        message: "Subscription request registered. A Super Admin will contact you shortly.",
        notified: 0,
      });
    }

    // Build the subscription request message with full shop owner details
    const requestContent = `[SUBSCRIPTION REQUEST]\n\nShop Owner: ${shopOwner.name}\nEmail: ${shopOwner.email}\nPhone: ${shopOwner.phone || "Not provided"}\nShop Name: ${shopDetails ? shopDetails.name : "N/A"}\nShop Address: ${shopDetails ? shopDetails.address : "N/A"}\n\nPlease activate their preferred plan and confirm via chat.`;

    // Send a message from the shop owner to every Super Admin
    const messageDocs = superAdmins.map((admin) => ({
      senderId: shopOwnerId,
      receiverId: admin._id,
      shopId: shopId || null,
      content: requestContent,
      senderRole: "Shop Owner",
    }));

    await Message.insertMany(messageDocs);

    res.status(201).json({
      success: true,
      message: "Subscription request sent to Super Admin(s). They will contact you shortly in the chat.",
      notified: superAdmins.length,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
