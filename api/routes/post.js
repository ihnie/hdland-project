const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const { verifyAdmin } = require("../middleware/auth");
const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/postController");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.post("/", verifyAdmin, upload.single("image"), createPost);
router.put("/:id", verifyAdmin, upload.single("image"), updatePost);
router.delete("/:id", verifyAdmin, deletePost);

module.exports = router;
