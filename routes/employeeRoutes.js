const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, employeeController.getEmployees);
router.post("/attendance", auth, employeeController.recordAttendance);

module.exports = router;
