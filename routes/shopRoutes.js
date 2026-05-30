const express = require("express");
const router = express.Router();
const shopController = require("../controllers/shopController");
const auth = require("../middleware/authMiddleware");

router.get("/profile", auth, shopController.getProfile);
router.put("/profile", auth, shopController.updateProfile);
router.get("/branches", auth, shopController.getBranches);
router.post("/branches", auth, shopController.createBranch);
router.get("/search-near-me", shopController.searchNearMe);
router.get("/search-products", shopController.searchProducts);

module.exports = router;
