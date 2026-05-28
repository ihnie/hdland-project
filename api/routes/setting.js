const router = require("express").Router();
const { verifyAdmin } = require("../middleware/auth");
const { getSetting, updateSetting } = require("../controllers/settingController");

// Public: user footer/contact fetch
router.get("/", getSetting);

// Admin: cập nhật
router.put("/", verifyAdmin, updateSetting);

module.exports = router;
