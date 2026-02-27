import Portfolio from "../models/Portfolio.js";
import Transaction from "../models/Transaction.js";
export const sellStock = async (req, res) => {
  try {
    const { stockId, symbol, quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({
        message: "Invalid quantity",
      });
    }

    let holding = null;

    if (stockId) {
      holding = await Portfolio.findOne({
        user: req.user.id,
        stock: stockId,
      }).populate("stock");
    } else if (symbol) {
      const holdings = await Portfolio.find({ user: req.user.id }).populate("stock");
      holding = holdings.find((item) => item.stock?.symbol === symbol);
    }

    if (!holding) {
      return res.status(404).json({
        message: "Stock not found in portfolio",
      });
    }

    if (holding.quantity < quantity) {
      return res.status(400).json({
        message: "Not enough quantity",
      });
    }

    holding.quantity -= quantity;

    if (holding.quantity === 0) {
      await holding.deleteOne();
    } else {
      await holding.save();
    }

    await Transaction.create({
      user: req.user.id,
      symbol: holding.stock.symbol,
      type: "SELL",
      price: holding.stock.price,
      quantity,
    });

    res.json({ message: "Stock sold successfully" });

  } catch (error) {
    res.status(500).json({ message: "Error selling stock" });
  }
};