const router = require("express").Router();
const { verifyAdmin } = require("../middleware/auth");
const { getAllUsers, deleteUser } = require("../controllers/userController");

router.get("/", verifyAdmin, getAllUsers);
router.delete("/:id", verifyAdmin, deleteUser);

module.exports = router;
