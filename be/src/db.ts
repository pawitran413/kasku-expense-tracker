import pg from "pg";
import { DATABASE_URL } from "./config.ts";

export const pool = new pg.Pool({
  connectionString: DATABASE_URL,
  max: 10,
  connectionTimeoutMillis: 5_000,
  idleTimeoutMillis: 30_000,
  statement_timeout: 10_000,
});

pool.on("error", (err) => {
  console.error("Error pada koneksi idle database:", err);
});
