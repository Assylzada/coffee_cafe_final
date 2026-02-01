const express = require("express");
const router = express.Router();

const { getAll, create, remove } = require("../controllers/ingredientController");

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// GET /api/ingredients — все ингредиенты
router.get("/", getAll);

// POST /api/ingredients — создать (админ)
router.post("/", auth, admin, create);

// DELETE /api/ingredients/:id — удалить (админ)
router.delete("/:id", auth, admin, remove);

module.exports = router;
