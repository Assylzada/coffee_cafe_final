const Order = require("../models/Order");

// CREATE order
exports.create = async (req, res) => {
  try {
    const order = await Order.create({
      userId: req.user.id, // берём из authMiddleware
      items: req.body.items,
      totalPrice: req.body.totalPrice
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: "Failed to create order" });
  }
};

// GET orders by current user (для фронта)
exports.getByUser = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : req.params.id; // поддержка фронта и /user/:id
    const orders = await Order.find({ userId });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};
