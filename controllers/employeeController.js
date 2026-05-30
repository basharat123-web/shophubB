const Employee = require("../models/Employee");
const Attendance = require("../models/Attendance");
const User = require("../models/User");

exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find({ shopId: req.user.shopId })
      .populate("userId", "name email role phone")
      .populate("branchId", "name");
    res.status(200).json({ success: true, data: employees });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.recordAttendance = async (req, res) => {
  try {
    const { employeeId, status, date } = req.body;

    const newLog = new Attendance({
      employeeId,
      date,
      status,
      checkIn: new Date(),
      shopId: req.user.shopId,
    });
    const saved = await newLog.save();
    res.status(201).json({ success: true, data: saved });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
