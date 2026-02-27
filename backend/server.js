import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import stockRoutes from "./routes/stockRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";
import marketRoutes from "./routes/marketRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import queryRoutes from "./routes/queryRoutes.js";
dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json({ limit: "20mb" }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/stocks", stockRoutes);
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/market", marketRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/queries", queryRoutes);

app.get("/", (req, res) => {
  res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});