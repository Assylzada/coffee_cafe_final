const express = require("express");
const router = express.Router();

const {
  getAll,
  create,
  addIngredient,
  removeIngredient
} = require("../controllers/coffeeController");

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// GET /api/coffees — получить все кофе (фронт)
router.get("/", getAll);

// POST /api/coffees — создать новый кофе (админ)
router.post("/", auth, admin, create);

// POST /api/coffees/:id/ingredients — добавить ингредиент
router.post("/:id/ingredients", auth, admin, addIngredient);

// DELETE /api/coffees/:id/ingredients — удалить ингредиент
router.delete("/:id/ingredients", auth, admin, removeIngredient);

module.exports = router;
