const Ability = require("../models/Ability");

exports.createAbility = async (req, res) => {
  try {
    const ability = await Ability.create(req.body);
    res.status(201).json(ability);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getAbilities = async (req, res) => {
  try {
    const abilities = await Ability.find().sort({ name: 1 });
    res.json(abilities);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};