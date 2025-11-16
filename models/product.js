const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: [true, "Price is required anyhow"],
  },
  description: {
    type: String,
    default: "No description provided",
  },
  rating: {
    type: Number,
    default: 4.6,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
});

module.exports = mongoose.model("Product", productSchema);
