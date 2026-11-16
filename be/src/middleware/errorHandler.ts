import pg from "pg";
import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof pg.DatabaseError) {
    if (err.code === "23505") {
      const message =
        err.constraint === "users_email_key"
          ? "Email sudah terdafter"
          : "Data sudah ada";
      res.status(409).json({ error: message });
      return;
    }
    if (err.code === "23503") {
      res
        .status(409)
        .json({ error: "Data masih dipakai atau referensi tidak valid" });
      return;
    }
  }
  console.error(err);
  res.status(500).json({ error: "Terjadi kesalahan pada server" });
};
