const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const auth = require("../middleware/authMiddleware");

router.get("/accounts", auth, adminController.getAllAccounts);
router.post("/suspend", auth, adminController.toggleAccountSuspension);
router.post("/update-role", auth, adminController.updateAccountRole);
router.post("/update-password", auth, adminController.updatePasswordSafeguard);

module.exports = router;
