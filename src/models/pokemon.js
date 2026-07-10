const mongoose = require("mongoose");

const pokemonSchema = new mongoose.Schema(
  {
    numero: {
      type: Number,
      required: true,
    },

    nome: {
      type: String,
      required: true,
      trim: true,
    },

    tipos: {
      type: [String],
      required: true,
    },

    stats: {
      hp: { type: Number, required: true },
      atk: { type: Number, required: true },
      def: { type: Number, required: true },
      spa: { type: Number, required: true },
      spd: { type: Number, required: true },
      spe: { type: Number, required: true },
    },

    habilidades: [String],

    origem: {
      type: String,
      default: "Oficial",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Pokemon", pokemonSchema);