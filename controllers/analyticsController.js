const Sale = require("../models/Sale");
const Product = require("../models/Product");
const Customer = require("../models/Customer");

exports.getDashboardStats = async (req, res) => {
  try {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    // 1. Calculate Total Sales (Today)
    const salesTodayList = await Sale.find({
      shopId: req.user.shopId,
      createdAt: { $gte: startOfToday },
    });
    const totalSalesToday = salesTodayList.reduce((acc, s) => acc + s.totalAmount, 0);

    // 2. Count low stock items warnings
    const lowStockCount = await Product.countDocuments({
      shopId: req.user.shopId,
      $expr: { $lte: ["$stock", "$minLimit"] }
    });

    // 3. Outstanding Udhaar collection totals balance
    const outstandingCustomers = await Customer.find({ shopId: req.user.shopId });
    const outstandingUdhaar = outstandingCustomers.reduce((acc, c) => acc + c.dueAmount, 0);

    // 4. Recent transactions invoices
    const recentSales = await Sale.find({ shopId: req.user.shopId })
      .populate("customerId", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      stats: {
        salesToday: totalSalesToday,
        netProfitToday: totalSalesToday * 0.35, // mock 35% margin calculation in backend
        lowStockItemsCount: lowStockCount,
        outstandingUdhaar,
        recentSales: recentSales.map(s => ({
          invoice: s.invoiceNumber,
          customer: s.customerId ? s.customerId.name : "Walk-in Customer",
          total: s.totalAmount,
          status: s.paymentMethod === "Udhaar" ? "Udhaar" : "Paid",
        })),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
