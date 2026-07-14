const Type = require("../models/Type");

exports.createType = async (req, res) => {
  try {
    const type = await Type.create(req.body);

    res.status(201).json(type);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getTypes = async (req, res) => {
  try {
    const types = await Type.find().sort({ name: 1 });

    res.json(types);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};