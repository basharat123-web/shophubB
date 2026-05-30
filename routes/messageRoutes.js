const express = require("express");
const router = express.Router();
const messageController = require("../controllers/messageController");
const auth = require("../middleware/authMiddleware");

router.post("/send", auth, messageController.sendMessage);
router.get("/messages", auth, messageController.getChatMessages);
router.get("/contacts", auth, messageController.getChatContacts);
router.post("/privacy-share", auth, messageController.togglePrivacyShare);

module.exports = router;
