const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    const existAdmin = await User.findOne({ username: "admin" });
    if (existAdmin) {
      console.log("Admin account đã tồn tại, bỏ qua.");
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("adminadmin", salt);

    const admin = new User({
      username: "admin",
      email: "admin@renhouse.com",
      password: hashedPassword,
      role: "admin",
    });

    await admin.save();
    console.log("Tạo tài khoản admin thành công!");
    process.exit(0);
  } catch (err) {
    console.log("Lỗi:", err.message);
    process.exit(1);
  }
};

seedAdmin();
