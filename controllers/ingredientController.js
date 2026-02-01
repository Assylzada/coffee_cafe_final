const Ingredient = require("../models/Ingredient");

// GET all ingredients
exports.getAll = async (req, res) => {
  try {
    const ingredients = await Ingredient.find();
    res.json(ingredients);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch ingredients" });
  }
};

// CREATE ingredient (admin)
exports.create = async (req, res) => {
  try {
    const ingredient = await Ingredient.create(req.body);
    res.status(201).json(ingredient);
  } catch (err) {
    res.status(400).json({ message: "Failed to create ingredient" });
  }
};

// DELETE ingredient by ID (admin)
exports.remove = async (req, res) => {
  try {
    const ingredient = await Ingredient.findByIdAndDelete(req.params.id);
    if (!ingredient) return res.status(404).json({ message: "Ingredient not found" });
    res.json({ message: "Ingredient deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: "Failed to delete ingredient" });
  }
};
