const router = require("express").Router();
const { verifyAdmin } = require("../middleware/auth");
const {
  getAllRoomTypes,
  createRoomType,
  updateRoomType,
  deleteRoomType,
} = require("../controllers/roomTypeController");

router.get("/", getAllRoomTypes);
router.post("/", verifyAdmin, createRoomType);
router.put("/:id", verifyAdmin, updateRoomType);
router.delete("/:id", verifyAdmin, deleteRoomType);

module.exports = router;
