import pg from "pg";
import type { ErrorRequestHandler } from "express";

const CONFLICT_MESSAGES: Partial<Record<string, string>> = {
  users_email_key: "Email sudah terdaftar",
  categories_user_id_type_name_key: "Kategori dengan nama itu sudah ada",
  transactions_category_id_fkey: "Kategori masih dipakai transaksi",
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (
    err instanceof pg.DatabaseError &&
    (err.code === "23505" || err.code === "23503")
  ) {
    const fallback =
      err.code === "23505"
        ? "Data sudah ada"
        : "Data masih dipakai atau referensi tidak valid";
    const message =
      (err.constraint && CONFLICT_MESSAGES[err.constraint]) ?? fallback;
    res.status(409).json({ error: message });
    return;
  }

  console.error(err);
  res.status(500).json({ error: "Terjadi kesalahan pada server" });
};
