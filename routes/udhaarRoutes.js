const express = require("express");
const router = express.Router();
const udhaarController = require("../controllers/udhaarController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, udhaarController.getLedger);
router.post("/payment", auth, udhaarController.receivePayment);

module.exports = router;
