const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const { verifyAdmin } = require("../middleware/auth");
const {
  getAllDistricts,
  createDistrict,
  updateDistrict,
  deleteDistrict,
} = require("../controllers/districtController");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

router.get("/", getAllDistricts);
router.post("/", verifyAdmin, upload.single("image"), createDistrict);
router.put("/:id", verifyAdmin, upload.single("image"), updateDistrict);
router.delete("/:id", verifyAdmin, deleteDistrict);

module.exports = router;
