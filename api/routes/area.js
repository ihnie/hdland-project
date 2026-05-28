const router = require("express").Router();
const { verifyAdmin } = require("../middleware/auth");
const {
  getAllAreas,
  createArea,
  updateArea,
  deleteArea,
} = require("../controllers/areaController");

router.get("/", getAllAreas);
router.post("/", verifyAdmin, createArea);
router.put("/:id", verifyAdmin, updateArea);
router.delete("/:id", verifyAdmin, deleteArea);

module.exports = router;
