import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import { config } from "./config/index.js";
import routes from "./routes/index.js";
import {
  errorHandler,
  notFoundHandler,
  requestLogger,
} from "./utils/middleware.js";

const app = express();

// Middleware
app.use(helmet()); // Security headers
app.use(
  cors({
    origin: config.cors.origin,
    credentials: true,
  })
);
app.use(compression()); // Compress responses
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(requestLogger);

// Routes
app.use("/api", routes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
const PORT = config.port;

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   🤖 Website Chatbot Generator - Backend Server 🤖   ║
║                                                       ║
║   Server running on: http://localhost:${PORT}        ║
║   Environment: ${config.nodeEnv.padEnd(36)}║
║                                                       ║
║   API Endpoints:                                      ║
║   - POST /api/scrape                                  ║
║   - POST /api/embed                                   ║
║   - POST /api/chat                                    ║
║   - POST /api/chat/stream                             ║
║   - GET  /api/health                                  ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
  `);
});

export default app;
