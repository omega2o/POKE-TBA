const mongoose = require("mongoose");

const typeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    color: {
      type: String,
      default: "#777777",
    },

    weakTo: [
      {
        type: String,
      },
    ],

    resistTo: [
      {
        type: String,
      },
    ],

    immuneTo: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Type", typeSchema);