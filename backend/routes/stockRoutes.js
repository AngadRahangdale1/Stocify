import express from "express";
import axios from "axios";
import Stock from "../models/Stock.js";
import { protect } from "../middleware/authMiddleware.js";
import { sellStock } from "../controllers/stockController.js";

const router = express.Router();

const defaultStocks = [
  { symbol: "RELIANCE", name: "Reliance Industries", price: 2950 },
  { symbol: "TCS", name: "Tata Consultancy Services", price: 4120 },
  { symbol: "INFY", name: "Infosys", price: 1725 },
  { symbol: "HDFCBANK", name: "HDFC Bank", price: 1620 },
  { symbol: "ICICIBANK", name: "ICICI Bank", price: 1185 },
  { symbol: "AAPL", name: "Apple Inc.", price: 189 },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 420 },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 165 },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 182 },
  { symbol: "TSLA", name: "Tesla Inc.", price: 215 }
];

const ensureStocksSeeded = async () => {
  const symbols = defaultStocks.map((item) => item.symbol);
  const existing = await Stock.find({ symbol: { $in: symbols } }).select("symbol");
  const existingSymbols = new Set(existing.map((item) => item.symbol));
  const missing = defaultStocks.filter((item) => !existingSymbols.has(item.symbol));

  if (missing.length > 0) {
    await Stock.insertMany(missing);
  }
};


// GET all stocks
router.get("/", async (req, res) => {
  try {
    await ensureStocksSeeded();
    const stocks = await Stock.find();
    res.json(stocks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// SEARCH stock
router.get("/search", async (req, res) => {
  try {
    await ensureStocksSeeded();
    const query = (req.query.q || req.query.symbol || req.query.name || "").trim();

    if (!query) {
      const allStocks = await Stock.find().sort({ symbol: 1 });
      return res.json(allStocks);
    }

    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const stocks = await Stock.find({
      $or: [
        { name: { $regex: escapedQuery, $options: "i" } },
        { symbol: { $regex: escapedQuery, $options: "i" } }
      ]
    }).sort({ symbol: 1 });

    if (stocks.length > 0) {
      return res.json(stocks);
    }

    if (!process.env.TWELVE_API_KEY) {
      return res.json([]);
    }

    const response = await axios.get(
      `https://api.twelvedata.com/symbol_search?symbol=${encodeURIComponent(query)}&apikey=${process.env.TWELVE_API_KEY}`
    );

    const externalStocks = Array.isArray(response.data?.data)
      ? response.data.data.slice(0, 20).map((item) => ({
          _id: null,
          symbol: item.symbol || "",
          name: item.instrument_name || item.symbol || "",
          price: null,
        }))
      : [];

    return res.json(externalStocks);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/sell", protect, sellStock);

export default router;