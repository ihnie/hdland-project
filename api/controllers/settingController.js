const Setting = require("../models/Setting");

const getSetting = async (req, res) => {
  try {
    let setting = await Setting.findOne();
    if (!setting) {
      setting = await Setting.create({ email: "", phone: "", address: "" });
    }
    res.json(setting);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateSetting = async (req, res) => {
  try {
    const { email, phone, address } = req.body;
    let setting = await Setting.findOne();
    if (!setting) {
      setting = await Setting.create({ email, phone, address });
    } else {
      setting.email = email;
      setting.phone = phone;
      setting.address = address;
      await setting.save();
    }
    res.json(setting);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getSetting, updateSetting };
