const express = require("express");
const router = express.Router();
const { verifyAdmin } = require("../middleware/auth");
const Property = require("../models/Property");
const User = require("../models/User");
const Post = require("../models/Post");
const Contact = require("../models/Contact");

// GET /api/stats
router.get("/", verifyAdmin, async (req, res) => {
  try {
    const [totalProperties, totalUsers, totalPosts, totalContacts, pendingProperties, recentProperties] =
      await Promise.all([
        Property.countDocuments(),
        User.countDocuments({ role: "user" }),
        Post.countDocuments(),
        Contact.countDocuments(),
        Property.countDocuments({ approvalStatus: "pending" }),
        Property.find()
          .sort({ createdAt: -1 })
          .limit(5)
          .populate("roomType", "name")
          .populate("district", "name")
          .populate("postedBy", "username"),
      ]);

    res.json({
      totalProperties,
      totalUsers,
      totalPosts,
      totalContacts,
      pendingProperties,
      recentProperties,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
