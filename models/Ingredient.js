const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema({
  name: String,
  calories: Number,
  price: Number
});

module.exports = mongoose.model("Ingredient", ingredientSchema);
