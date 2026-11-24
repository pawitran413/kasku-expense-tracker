import express from "express";
import cors from "cors";
import { CORS_ORIGINS, PORT } from "./config.ts";
import { pool } from "./db.ts";
import authRoutes from "./routes/auth.routes.ts";
import categoryRoutes from "./routes/categories.routes.ts";
import transactionRoutes from "./routes/transactions.routes.ts";
import { errorHandler } from "./middleware/errorHandler.ts";

const app = express();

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

app.use("/auth", authRoutes);
app.use("/categories", categoryRoutes);
app.use("/transactions", transactionRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Endpoint tidak ditemukan" });
});

app.use(errorHandler);

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

process.on("SIGTERM", () => {
  server.close(() => pool.end());
});
