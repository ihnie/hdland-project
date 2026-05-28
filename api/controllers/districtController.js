const District = require("../models/District");

const getAllDistricts = async (req, res) => {
  try {
    const districts = await District.find().sort({ createdAt: -1 });
    res.json(districts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createDistrict = async (req, res) => {
  try {
    const { name } = req.body;
    const exist = await District.findOne({ name });
    if (exist) {
      return res.status(400).json({ message: "Quận đã tồn tại" });
    }
    const image = req.file?.filename || "";
    const newDistrict = new District({ name, image });
    await newDistrict.save();
    res.status(201).json(newDistrict);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateDistrict = async (req, res) => {
  try {
    const updateData = { name: req.body.name };
    if (req.file) {
      updateData.image = req.file.filename;
    }
    const district = await District.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );
    if (!district) {
      return res.status(404).json({ message: "Không tìm thấy quận" });
    }
    res.json(district);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteDistrict = async (req, res) => {
  try {
    const district = await District.findByIdAndDelete(req.params.id);
    if (!district) {
      return res.status(404).json({ message: "Không tìm thấy quận" });
    }
    res.json({ message: "Xóa quận thành công" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllDistricts, createDistrict, updateDistrict, deleteDistrict };
