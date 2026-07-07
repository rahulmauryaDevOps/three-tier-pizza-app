const Menu = require("../models/Menu");

exports.getMenu = async (req, res) => {
  try {
    const menu = await Menu.find();

    res.status(200).json(menu);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.addMenu = async (req, res) => {
  try {
    const menu = await Menu.create(req.body);

    res.status(201).json(menu);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};