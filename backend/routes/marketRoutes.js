import express from "express";
import { searchStock } from "../controllers/marketController.js";
import { getMultipleQuotes } from "../controllers/marketController.js";
const router = express.Router();

router.get("/search", searchStock);
router.get("/quotes", getMultipleQuotes);

export default router;