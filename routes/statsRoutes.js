const express = require("express");
const router = express.Router();

const { popularCoffee } = require("../controllers/statsController");

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// GET /api/stats/popular-coffee — статистика самых популярных кофе
router.get("/popular-coffee", auth, admin, popularCoffee);

module.exports = router;
