import express from "express";
import Transaction from "../models/Transaction.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  const transactions = await Transaction.find({
    user: req.user.id,
  }).sort({ createdAt: -1 });

  res.json(transactions);
});

export default router;