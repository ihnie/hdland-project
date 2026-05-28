const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const { verifyToken, verifyAdmin } = require("../middleware/auth");
const {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  getUserProperties,
  approveProperty,
  rejectProperty,
} = require("../controllers/propertyController");

// Cấu hình multer upload ảnh
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Public routes
router.get("/", getAllProperties);
router.get("/my-posts", verifyToken, getUserProperties);
router.get("/:id", getPropertyById);

// User + Admin: tạo bài
router.post("/", verifyToken, upload.array("images", 10), createProperty);

// Admin only
router.put("/:id/approve", verifyAdmin, approveProperty);
router.put("/:id/reject", verifyAdmin, rejectProperty);
router.put("/:id", verifyAdmin, upload.array("images", 10), updateProperty);
router.delete("/:id", verifyAdmin, deleteProperty);

module.exports = router;
