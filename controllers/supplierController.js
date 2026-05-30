const Supplier = require("../models/Supplier");
const Purchase = require("../models/Purchase");
const Product = require("../models/Product");

exports.getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find({ shopId: req.user.shopId });
    res.status(200).json({ success: true, data: suppliers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createSupplier = async (req, res) => {
  try {
    const { name, phone, contactName, email } = req.body;
    const newSupplier = new Supplier({
      name,
      phone,
      contactName,
      email,
      shopId: req.user.shopId,
    });
    const saved = await newSupplier.save();
    res.status(201).json({ success: true, data: saved });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.recordPurchaseOrder = async (req, res) => {
  try {
    const { supplierId, items, totalAmount } = req.body;

    const purchaseOrderNumber = `PO-${Math.random().toString().substring(2, 8).toUpperCase()}`;

    const newPO = new Purchase({
      purchaseOrderNumber,
      supplierId,
      totalAmount,
      items,
      shopId: req.user.shopId,
      status: "Received", // auto-received restocks in mockup
    });
    const saved = await newPO.save();

    // Dynamically increment stock counts in Product model on PO restock
    for (const item of items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: item.quantity }
      });
    }

    // Increment supplier outstanding totalOwed balance
    await Supplier.findByIdAndUpdate(supplierId, {
      $inc: { totalOwed: totalAmount }
    });

    res.status(201).json({ success: true, data: saved, message: "Purchase Order stock restock recorded." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
