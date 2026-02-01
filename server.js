require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();


// ====== MIDDLEWARE ======
app.use(cors());
app.use(express.json());

// ====== CONNECT TO MONGO ======
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};
connectDB();

// ====== SCHEMAS ======
const menuSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  image: String,
});
const orderSchema = new mongoose.Schema({
  userId: String,
  items: Array,
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now },
});
const ingredientSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
});
const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String, // для простоты plaintext
});

const Menu = mongoose.model("Menu", menuSchema);
const Order = mongoose.model("Order", orderSchema);
const Ingredient = mongoose.model("Ingredient", ingredientSchema);
const User = mongoose.model("User", userSchema);

// ====== API ROUTES ======

// -------- Menu --------
app.get("/api/menu", async (req, res) => {
  try {
    const menu = await Menu.find();
    res.json(menu);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch menu" });
  }
});

// -------- Orders --------
app.get("/api/orders", async (req, res) => {
  try {
    const userId = req.headers.userid || "user123"; // временно
    const orders = await Order.find({ userId });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

app.post("/api/orders", async (req, res) => {
  try {
    const userId = req.headers.userid || "user123"; // временно
    const newOrder = new Order({
      userId,
      items: req.body.items,
      status: "Pending",
    });
    await newOrder.save();
    res.status(201).json({ message: "Order created" });
  } catch (err) {
    res.status(400).json({ message: "Failed to create order" });
  }
});

// -------- Ingredients --------
app.get("/api/ingredients", async (req, res) => {
  try {
    const ingredients = await Ingredient.find();
    res.json(ingredients);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch ingredients" });
  }
});

app.patch("/api/ingredients/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;
    const ingredient = await Ingredient.findById(id);
    if (!ingredient) return res.status(404).json({ message: "Not found" });
    ingredient.quantity += amount;
    await ingredient.save();
    res.json(ingredient);
  } catch (err) {
    res.status(400).json({ message: "Failed to update ingredient" });
  }
});

// -------- Auth --------
app.post("/api/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = new User({ username, email, password });
    await user.save();
    res.status(201).json({ token: "user123", userId: user._id, username: user.username });
  } catch (err) {
    res.status(400).json({ message: "Failed to register" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    res.json({ token: "user123", userId: user._id, username: user.username });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
});

// -------- Stats --------
app.get("/api/stats", async (req, res) => {
  try {
    const orders = await Order.find();
    const totalRevenue = orders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.price * i.qty, 0), 0);
    const totalOrders = orders.length;
    const avgOrder = totalOrders ? totalRevenue / totalOrders : 0;
    res.json({ totalRevenue, totalOrders, avgOrder });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch stats" });
  }
});

// ====== FRONTEND ======
const frontendPath = path.join(__dirname, "../frontend");
// Статика: JS, CSS, картинки
app.use(express.static(frontendPath));

// Корень сайта `/` отдаёт index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// GET любой HTML-файл
app.get("/:htmlFile", (req, res, next) => {
  const htmlFile = req.params.htmlFile;
  if (htmlFile.endsWith(".html")) {
    return res.sendFile(path.join(frontendPath, htmlFile));
  }
  next();
});

// SPA fallback — любой другой маршрут отдаёт index.html
app.get(/^\/.*$/, (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// ====== START SERVER ======
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
