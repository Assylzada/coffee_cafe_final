const Coffee = require("../models/Coffee");

// GET all coffee
exports.getAll = async (req, res) => {
  try {
    const coffees = await Coffee.find().populate("ingredients.ingredientId");
    res.json(coffees);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch coffees" });
  }
};

// CREATE coffee (admin)
exports.create = async (req, res) => {
  try {
    const coffee = await Coffee.create(req.body);
    res.status(201).json(coffee);
  } catch (err) {
    res.status(400).json({ message: "Failed to create coffee" });
  }
};

// ADD ingredient to coffee (admin)
exports.addIngredient = async (req, res) => {
  try {
    await Coffee.updateOne(
      { _id: req.params.id },
      { $push: { ingredients: req.body } }
    );
    res.json({ message: "Ingredient added" });
  } catch (err) {
    res.status(400).json({ message: "Failed to add ingredient" });
  }
};

// REMOVE ingredient from coffee (admin)
exports.removeIngredient = async (req, res) => {
  try {
    await Coffee.updateOne(
      { _id: req.params.id },
      { $pull: { ingredients: { ingredientId: req.body.ingredientId } } }
    );
    res.json({ message: "Ingredient removed" });
  } catch (err) {
    res.status(400).json({ message: "Failed to remove ingredient" });
  }
};
