const Order = require("../models/Order");

// Most popular coffee (admin)
exports.popularCoffee = async (req, res) => {
  try {
    const data = await Order.aggregate([
      { $unwind: "$items" },
      { $group: { _id: "$items.name", totalSold: { $sum: "$items.qty" } } },
      { $sort: { totalSold: -1 } }
    ]);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch stats" });
  }
};
