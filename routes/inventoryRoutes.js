const express = require("express");
const router = express.Router();
const inventoryController = require("../controllers/inventoryController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, inventoryController.getProducts);
router.get("/sku/:sku", auth, inventoryController.getProductBySKU);
router.post("/", auth, inventoryController.addProduct);
router.put("/:id", auth, inventoryController.updateProduct);
router.delete("/:id", auth, inventoryController.deleteProduct);

module.exports = router;
