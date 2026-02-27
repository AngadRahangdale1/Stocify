import express from "express";
import Portfolio from "../models/Portfolio.js";
import Stock from "../models/Stock.js";
import Transaction from "../models/Transaction.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


// BUY STOCK
router.post("/buy", protect, async (req, res) => {
  try {
    const { stockId, quantity } = req.body;

    if (!stockId || !quantity || quantity <= 0) {
      return res.status(400).json({ message: "Invalid stock or quantity" });
    }

    const stock = await Stock.findById(stockId);

    if (!stock) {
      return res.status(404).json({ message: "Stock not found" });
    }

    const existingHolding = await Portfolio.findOne({
      user: req.user.id,
      stock: stock._id,
    });

    if (existingHolding) {
      existingHolding.quantity += Number(quantity);
      existingHolding.buyPrice = stock.price;
      await existingHolding.save();
    } else {
      const newPurchase = new Portfolio({
        user: req.user.id,
        stock: stock._id,
        quantity,
        buyPrice: stock.price,
      });

      await newPurchase.save();
    }

    await Transaction.create({
      user: req.user.id,
      symbol: stock.symbol,
      type: "BUY",
      price: stock.price,
      quantity,
    });

    res.json({ message: "Stock purchased successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// GET USER PORTFOLIO
router.get("/", protect, async (req, res) => {
  try {
    const portfolio = await Portfolio.find({ user: req.user.id })
      .populate("stock");

    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;