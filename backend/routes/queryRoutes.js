import express from "express";
import { createQuery, getAllQueries, replyToQuery } from "../controllers/queryController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/", createQuery);
router.get("/", protect, adminOnly, getAllQueries);
router.put("/:id/reply", protect, adminOnly, replyToQuery);

export default router;
