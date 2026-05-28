const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
const authRoutes = require("./routes/auth");
const propertyRoutes = require("./routes/property");
const postRoutes = require("./routes/post");
const roomTypeRoutes = require("./routes/roomType");
const areaRoutes = require("./routes/area");
const amenityRoutes = require("./routes/amenity");
const districtRoutes = require("./routes/district");
const contactRoutes = require("./routes/contact");
const userRoutes = require("./routes/user");
const settingRoutes = require("./routes/setting");
const statsRoutes = require("./routes/stats");
const chatbotRoutes = require("./routes/chatbot");

app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/room-types", roomTypeRoutes);
app.use("/api/areas", areaRoutes);
app.use("/api/amenities", amenityRoutes);
app.use("/api/districts", districtRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/users", userRoutes);
app.use("/api/settings", settingRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/chatbot", chatbotRoutes);

// Connect MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });
