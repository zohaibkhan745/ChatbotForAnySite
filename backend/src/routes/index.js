import express from "express";
import {
  scrapeWebsite,
  scrapeWebsiteSync,
  getScrapingStatus,
} from "../controllers/scrapeController.js";
import {
  generateEmbeddings,
  generateQueryEmbedding,
  getVectorStats,
  deleteNamespace,
} from "../controllers/embedController.js";
import { chat, chatStream, getContext } from "../controllers/chatController.js";

const router = express.Router();

// Health check
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Scraping routes
router.post("/scrape", scrapeWebsite);
router.post("/scrape/sync", scrapeWebsiteSync);
router.get("/scrape/status/:jobId", getScrapingStatus);

// Embedding routes
router.post("/embed", generateEmbeddings);
router.post("/embed/query", generateQueryEmbedding);
router.get("/embed/stats", getVectorStats);
router.delete("/embed/namespace", deleteNamespace);

// Chat routes
router.post("/chat", chat);
router.post("/chat/stream", chatStream);
router.post("/chat/context", getContext);

export default router;
