const Property = require("../models/Property");

// Lấy tất cả bài đăng
const getAllProperties = async (req, res) => {
  try {
    const { category, district, status, search, minPrice, maxPrice, areaMin, areaMax, page = 1, limit = 12, all, postedBy } = req.query;
    const query = {};

    // Mặc định chỉ hiện approved, trừ khi admin gửi all=true
    if (all !== "true") {
      query.approvalStatus = "approved";
    }

    if (category) query.roomType = category;
    if (district) query.district = district;
    if (status) query.status = status;
    if (postedBy) query.postedBy = postedBy;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (areaMin || areaMax) {
      query.roomArea = {};
      if (areaMin) query.roomArea.$gte = Number(areaMin);
      if (areaMax) query.roomArea.$lte = Number(areaMax);
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { address: { $regex: search, $options: "i" } },
      ];
    }

    const total = await Property.countDocuments(query);
    const properties = await Property.find(query)
      .populate("roomType")
      .populate("area")
      .populate("district")
      .populate("amenities")
      .populate("postedBy", "username")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      properties,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
      total,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lấy chi tiết bài đăng
const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate("roomType")
      .populate("area")
      .populate("district")
      .populate("amenities")
      .populate("postedBy", "username email role");
    if (!property) {
      return res.status(404).json({ message: "Không tìm thấy bài đăng" });
    }
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Tạo bài đăng mới (Admin hoặc User)
const createProperty = async (req, res) => {
  try {
    const images = req.files?.map((file) => file.filename) || [];
    const data = { ...req.body, images };
    if (data.amenities && typeof data.amenities === "string") {
      data.amenities = data.amenities.split(",");
    }
    if (data.isFeatured !== undefined) {
      data.isFeatured = data.isFeatured === "true";
    }

    // Set postedBy và approvalStatus
    data.postedBy = req.user.id;
    data.approvalStatus = req.user.role === "admin" ? "approved" : "pending";

    // User không được set isFeatured
    if (req.user.role !== "admin") {
      data.isFeatured = false;
    }

    const newProperty = new Property(data);
    await newProperty.save();
    const populated = await newProperty.populate("roomType area district amenities");
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Cập nhật bài đăng (Admin)
const updateProperty = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.files?.length > 0) {
      updateData.images = req.files.map((file) => file.filename);
    }
    if (updateData.amenities && typeof updateData.amenities === "string") {
      updateData.amenities = updateData.amenities.split(",");
    }
    if (updateData.isFeatured !== undefined) {
      updateData.isFeatured = updateData.isFeatured === "true";
    }
    const property = await Property.findByIdAndUpdate(req.params.id, updateData, { new: true })
      .populate("roomType area district amenities");
    if (!property) {
      return res.status(404).json({ message: "Không tìm thấy bài đăng" });
    }
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Xóa bài đăng (Admin)
const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findByIdAndDelete(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Không tìm thấy bài đăng" });
    }
    res.json({ message: "Xóa bài đăng thành công" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lấy bài đăng của user hiện tại
const getUserProperties = async (req, res) => {
  try {
    const properties = await Property.find({ postedBy: req.user.id })
      .populate("roomType")
      .populate("area")
      .populate("district")
      .sort({ createdAt: -1 });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin duyệt bài
const approveProperty = async (req, res) => {
  try {
    const property = await Property.findByIdAndUpdate(
      req.params.id,
      { approvalStatus: "approved" },
      { new: true }
    );
    if (!property) {
      return res.status(404).json({ message: "Không tìm thấy bài đăng" });
    }
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin từ chối bài
const rejectProperty = async (req, res) => {
  try {
    const property = await Property.findByIdAndUpdate(
      req.params.id,
      { approvalStatus: "rejected" },
      { new: true }
    );
    if (!property) {
      return res.status(404).json({ message: "Không tìm thấy bài đăng" });
    }
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  getUserProperties,
  approveProperty,
  rejectProperty,
};
