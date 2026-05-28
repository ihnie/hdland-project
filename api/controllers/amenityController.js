const Amenity = require("../models/Amenity");

const getAllAmenities = async (req, res) => {
  try {
    const amenities = await Amenity.find().sort({ createdAt: -1 });
    res.json(amenities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createAmenity = async (req, res) => {
  try {
    const { name } = req.body;
    const exist = await Amenity.findOne({ name });
    if (exist) {
      return res.status(400).json({ message: "Tiện ích đã tồn tại" });
    }
    const newAmenity = new Amenity({ name });
    await newAmenity.save();
    res.status(201).json(newAmenity);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateAmenity = async (req, res) => {
  try {
    const amenity = await Amenity.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true }
    );
    if (!amenity) {
      return res.status(404).json({ message: "Không tìm thấy tiện ích" });
    }
    res.json(amenity);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteAmenity = async (req, res) => {
  try {
    const amenity = await Amenity.findByIdAndDelete(req.params.id);
    if (!amenity) {
      return res.status(404).json({ message: "Không tìm thấy tiện ích" });
    }
    res.json({ message: "Xóa tiện ích thành công" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllAmenities, createAmenity, updateAmenity, deleteAmenity };
