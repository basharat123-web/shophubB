const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/supplierController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, supplierController.getSuppliers);
router.post("/", auth, supplierController.createSupplier);
router.post("/purchase-order", auth, supplierController.recordPurchaseOrder);

module.exports = router;
