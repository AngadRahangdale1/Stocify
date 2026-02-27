import express from "express";
import Transaction from "../models/Transaction.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  const transactions = await Transaction.find({
    user: req.user.id,
  }).sort({ createdAt: -1 });

  res.json(transactions);
});

export default router;