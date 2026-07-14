const Game = require("../models/Game");

exports.createGame = async (req, res) => {
  try {
    const game = await Game.create(req.body);

    res.status(201).json(game);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getGames = async (req, res) => {
  try {
    const games = await Game.find();

    res.json(games);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};