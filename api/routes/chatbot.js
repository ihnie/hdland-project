const router = require("express").Router();
const { handleChat } = require("../controllers/chatbotController");

// Public - không cần auth
router.post("/", handleChat);

module.exports = router;
