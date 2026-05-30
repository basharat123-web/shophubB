const express = require("express");
const router = express.Router();
const posController = require("../controllers/posController");
const auth = require("../middleware/authMiddleware");

router.post("/checkout", auth, posController.checkout);
router.get("/history", auth, posController.getInvoicesHistory);

module.exports = router;
