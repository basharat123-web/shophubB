const Customer = require("../models/Customer");
const Credit = require("../models/Credit");

exports.getLedger = async (req, res) => {
  try {
    const ledger = await Credit.find({ shopId: req.user.shopId })
      .populate("customerId", "name phone")
      .sort({ date: -1 });
    res.status(200).json({ success: true, data: ledger });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.receivePayment = async (req, res) => {
  try {
    const { customerId, amount } = req.body;

    const customer = await Customer.findById(customerId);
    if (!customer) {
      return res.status(404).json({ success: false, message: "Customer not found." });
    }

    const balanceAfter = customer.dueAmount - amount;

    // Deduct pending dueAmount in Customer ledger
    await Customer.findByIdAndUpdate(customerId, {
      $inc: { dueAmount: -amount }
    });

    // Record installment collection in Credit ledger
    const newTx = new Credit({
      customerId,
      type: "Installment Received",
      amount,
      balanceAfter: balanceAfter < 0 ? 0 : balanceAfter,
      shopId: req.user.shopId,
    });
    const saved = await newTx.save();

    res.status(201).json({ success: true, data: saved, message: "Payment installment received recorded." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
