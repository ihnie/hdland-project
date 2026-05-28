const Area = require("../models/Area");

const getAllAreas = async (req, res) => {
  try {
    const areas = await Area.find().sort({ createdAt: -1 });
    res.json(areas);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createArea = async (req, res) => {
  try {
    const { name } = req.body;
    const exist = await Area.findOne({ name });
    if (exist) {
      return res.status(400).json({ message: "Khu vực đã tồn tại" });
    }
    const newArea = new Area({ name });
    await newArea.save();
    res.status(201).json(newArea);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateArea = async (req, res) => {
  try {
    const area = await Area.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true }
    );
    if (!area) {
      return res.status(404).json({ message: "Không tìm thấy khu vực" });
    }
    res.json(area);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteArea = async (req, res) => {
  try {
    const area = await Area.findByIdAndDelete(req.params.id);
    if (!area) {
      return res.status(404).json({ message: "Không tìm thấy khu vực" });
    }
    res.json({ message: "Xóa khu vực thành công" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllAreas, createArea, updateArea, deleteArea };
