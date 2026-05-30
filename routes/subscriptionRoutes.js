const express = require("express");
const router = express.Router();
const subscriptionController = require("../controllers/subscriptionController");
const auth = require("../middleware/authMiddleware");

router.get("/current", auth, subscriptionController.getCurrentPlan);
router.post("/checkout", auth, subscriptionController.checkoutSession);
router.post("/request", auth, subscriptionController.requestSubscription);

module.exports = router;
