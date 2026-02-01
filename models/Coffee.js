const mongoose = require("mongoose");

const coffeeSchema = new mongoose.Schema({
  name: String,
  description: String,
  basePrice: Number,
  image: String,
  ingredients: [
    {
      ingredientId: { type: mongoose.Schema.Types.ObjectId, ref: "Ingredient" },
      quantity: Number
    }
  ],
  available: Boolean
});

module.exports = mongoose.model("Coffee", coffeeSchema);
