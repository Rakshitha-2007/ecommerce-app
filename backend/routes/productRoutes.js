const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      _id: "1",
      name: "Laptop Pro",
      price: 75000,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },
    {
      _id: "2",
      name: "Gaming Laptop",
      price: 90000,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
      _id: "3",
      name: "Smartphone",
      price: 25000,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },
    {
      _id: "4",
      name: "Tablet",
      price: 30000,
      image: "https://images.unsplash.com/photo-1587033411391-5d9e51cce126"
    },
    {
      _id: "5",
      name: "Headphones",
      price: 5000,
      image: "https://images.unsplash.com/photo-1518441902117-f0a3d4c7a2b4"
    },
    {
      _id: "6",
      name: "Smart Watch",
      price: 8000,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    },
    {
      _id: "7",
      name: "Gaming Mouse",
      price: 1500,
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db"
    },
    {
      _id: "8",
      name: "Keyboard",
      price: 2500,
      image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
    },
    {
      _id: "9",
      name: "Sofa",
      price: 15000,
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },
    {
      _id: "10",
      name: "Chair",
      price: 4000,
      image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91"
    },
    {
      _id: "11",
      name: "Lamp",
      price: 1200,
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c"
    },
    {
      _id: "12",
      name: "Shoes",
      price: 2500,
      image: "https://images.unsplash.com/photo-1528701800489-20be3c1b3c1c"
    },
    {
      _id: "13",
      name: "T-Shirt",
      price: 500,
      image: "https://images.unsplash.com/photo-1520975922203-b6d8a2b3f1b1"
    },
    {
      _id: "14",
      name: "Jeans",
      price: 1500,
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d"
    },
    {
      _id: "15",
      name: "Watch Classic",
      price: 7000,
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314"
    },
    {
      _id: "16",
      name: "Backpack",
      price: 2000,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },
    {
      _id: "17",
      name: "Perfume",
      price: 1200,
      image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de"
    },
    {
      _id: "18",
      name: "Sunglasses",
      price: 999,
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
    },
    {
      _id: "19",
      name: "Cricket Bat",
      price: 1500,
      image: "https://images.unsplash.com/photo-1626248801379-51a0748a5f96"
    },
    {
      _id: "20",
      name: "Football",
      price: 800,
      image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2"
    }
  ]);
});

module.exports = router;