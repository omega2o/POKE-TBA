const mongoose = require("mongoose");

const moveSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    type: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Type",
      required: true,
    },

    category: {
      type: String,
      enum: ["Physical", "Special", "Status"],
      required: true,
    },

    power: {
      type: Number,
      default: null,
    },

    accuracy: {
      type: Number,
      default: 100,
    },

    pp: {
      type: Number,
      required: true,
    },

    priority: {
      type: Number,
      default: 0,
    },

    description: {
      type: String,
      default: "",
    },

    makesContact: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Move", moveSchema);