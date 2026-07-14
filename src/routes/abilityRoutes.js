const express = require("express");

const router = express.Router();

const abilityController = require("../controllers/abilityController");

router.post("/", abilityController.createAbility);
router.get("/", abilityController.getAbilities);

module.exports = router;