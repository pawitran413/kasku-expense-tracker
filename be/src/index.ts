import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { CORS_ORIGINS, HOST, PORT, TRUST_PROXY } from "./config.ts";
import { pool } from "./db.ts";
import authRoutes from "./routes/auth.routes.ts";
import categoryRoutes from "./routes/categories.routes.ts";
import transactionRoutes from "./routes/transactions.routes.ts";
import { errorHandler } from "./middleware/errorHandler.ts";

const app = express();

if (TRUST_PROXY > 0) {
  app.set("trust proxy", TRUST_PROXY);
}

app.use(helmet());

app.use(
  cors({
    origin: CORS_ORIGINS,
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    maxAge: 600,
  }),
);
app.use(express.json({ limit: "10kb" }));

app.get("/health", async (_req, res) => {
  await pool.query("SELECT 1");
  res.json({ status: "ok" });
});

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Terlalu banyak permintaan, silakan coba lagi nanti" },
});

app.use(generalLimiter);

app.use("/auth", authRoutes);
app.use("/categories", categoryRoutes);
app.use("/transactions", transactionRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Endpoint tidak ditemukan" });
});

app.use(errorHandler);

const server = app.listen(PORT, HOST, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

const shutdown = (signal: string) => {
  console.log(`\nMenerima sinyal ${signal}. Menutup server...`);
  server.close(async () => {
    try {
      await pool.end();
      console.log("Koneksi database ditutup. Server berhenti.");
      process.exit(0);
    } catch (err) {
      console.error("Error saat menutup koneksi database:", err);
      process.exit(1);
    }
  });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
