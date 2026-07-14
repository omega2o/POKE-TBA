const Move = require("../models/Move");

exports.createMove = async (req, res) => {
  try {
    const move = await Move.create(req.body);
    res.status(201).json(move);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getMoves = async (req, res) => {
  try {
    const moves = await Move.find().populate("type").sort({ name: 1 });

    res.json(moves);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};