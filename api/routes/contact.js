const router = require("express").Router();
const { verifyAdmin } = require("../middleware/auth");
const {
  getAllContacts,
  getContactById,
  createContact,
  deleteContact,
} = require("../controllers/contactController");

// User gửi liên hệ (không cần auth)
router.post("/", createContact);

// Admin xem danh sách & chi tiết
router.get("/", verifyAdmin, getAllContacts);
router.get("/:id", verifyAdmin, getContactById);
router.delete("/:id", verifyAdmin, deleteContact);

module.exports = router;
