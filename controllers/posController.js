const Sale = require("../models/Sale");
const SaleItem = require("../models/SaleItem");
const Product = require("../models/Product");
const Customer = require("../models/Customer");
const Credit = require("../models/Credit");

exports.checkout = async (req, res) => {
  // POS Checkout requires transaction handling
  try {
    const { items, discount, tax, total, paymentMethod, customerId, branchId } = req.body;

    // 1. Generate unique invoice number
    const invoiceNumber = `INV-${Math.random().toString().substring(2, 8).toUpperCase()}`;

    // 2. Create the Sale receipt
    const newSale = new Sale({
      invoiceNumber,
      totalAmount: total,
      discount,
      tax,
      paymentMethod,
      customerId,
      cashierId: req.user.userId,
      shopId: req.user.shopId,
      branchId,
    });
    const savedSale = await newSale.save();

    // 3. Process each cart item (save SaleItem & decrement inventory stock)
    for (const item of items) {
      const saleItem = new SaleItem({
        saleId: savedSale._id,
        productId: item.productId,
        quantity: item.qty,
        unitPrice: item.price,
      });
      await saleItem.save();

      // Decrement inventory stock
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: -item.qty }
      });
    }

    // 4. If payment method is Udhaar, record credit given to customer
    if (paymentMethod === "Udhaar" && customerId) {
      const customer = await Customer.findById(customerId);
      const balanceAfter = customer.dueAmount + total;
      
      // Update due amount in Customer
      await Customer.findByIdAndUpdate(customerId, {
        $inc: { dueAmount: total }
      });

      // Record in Credit (Udhaar Ledger)
      const creditTx = new Credit({
        customerId,
        type: "Credit Given",
        amount: total,
        balanceAfter,
        shopId: req.user.shopId,
      });
      await creditTx.save();
    }

    res.status(201).json({
      success: true,
      invoiceNumber,
      date: savedSale.createdAt,
      message: "POS Billing checkout processed successfully."
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getInvoicesHistory = async (req, res) => {
  try {
    const history = await Sale.find({ shopId: req.user.shopId })
      .populate("customerId", "name")
      .populate("cashierId", "name")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: history });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
