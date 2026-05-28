const RoomType = require("../models/RoomType");

const getAllRoomTypes = async (req, res) => {
  try {
    const roomTypes = await RoomType.find().sort({ createdAt: -1 });
    res.json(roomTypes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createRoomType = async (req, res) => {
  try {
    const { name } = req.body;
    const exist = await RoomType.findOne({ name });
    if (exist) {
      return res.status(400).json({ message: "Loại phòng đã tồn tại" });
    }
    const newRoomType = new RoomType({ name });
    await newRoomType.save();
    res.status(201).json(newRoomType);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateRoomType = async (req, res) => {
  try {
    const roomType = await RoomType.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true }
    );
    if (!roomType) {
      return res.status(404).json({ message: "Không tìm thấy loại phòng" });
    }
    res.json(roomType);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteRoomType = async (req, res) => {
  try {
    const roomType = await RoomType.findByIdAndDelete(req.params.id);
    if (!roomType) {
      return res.status(404).json({ message: "Không tìm thấy loại phòng" });
    }
    res.json({ message: "Xóa loại phòng thành công" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllRoomTypes, createRoomType, updateRoomType, deleteRoomType };
