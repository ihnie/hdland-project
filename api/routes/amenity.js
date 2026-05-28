const router = require("express").Router();
const { verifyAdmin } = require("../middleware/auth");
const {
  getAllAmenities,
  createAmenity,
  updateAmenity,
  deleteAmenity,
} = require("../controllers/amenityController");

router.get("/", getAllAmenities);
router.post("/", verifyAdmin, createAmenity);
router.put("/:id", verifyAdmin, updateAmenity);
router.delete("/:id", verifyAdmin, deleteAmenity);

module.exports = router;
