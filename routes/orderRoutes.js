const express = require("express");
const router = express.Router();

const { create, getByUser } = require("../controllers/orderController");

const auth = require("../middleware/authMiddleware");

// POST /api/orders — создать заказ
router.post("/", auth, create);

// GET /api/orders — получить заказы текущего пользователя (для фронта)
router.get("/", auth, getByUser);

// GET /api/orders/user/:id — получить заказы по конкретному userId (админ или для API)
router.get("/user/:id", auth, getByUser);

module.exports = router;
