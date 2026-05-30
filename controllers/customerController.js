const Customer = require("../models/Customer");

exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({ shopId: req.user.shopId });
    res.status(200).json({ success: true, data: customers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createCustomer = async (req, res) => {
  try {
    const { name, phone, whatsapp } = req.body;
    const newCustomer = new Customer({
      name,
      phone,
      whatsapp: whatsapp || phone.replace(/\s+/g, ""), // clean whatsapp format
      shopId: req.user.shopId,
    });
    const saved = await newCustomer.save();
    res.status(201).json({ success: true, data: saved });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
