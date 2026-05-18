const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// DB
mongoose
  .connect("mongodb://127.0.0.1:27017/ecommerce")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ================= ROUTES (FIXED NAMES) =================
const authRoutes = require("./routes/auth");
const paymentRoutes = require("./routes/payment");
const productRoutes = require("./routes/productRoutes"); // ✅ IMPORTANT FIX

app.use("/api/auth", authRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/products", productRoutes);

// TEST
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// START
app.listen(5000, () => {
  console.log("Server running on port 5000");
});