import jwt from "jsonwebtoken";
import type { RequestHandler } from "express";
import { JWT_SECRET } from "../config.ts";

export const requireAuth: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Token tidak ada" });
    return;
  }

  try {
    const payload = jwt.verify(header.slice(7), JWT_SECRET, {
      algorithms: ["HS256"],
    });
    if (typeof payload === "string" || !payload.sub) {
      throw new Error("Payload tidak sesuai");
    }
    req.userId = Number(payload.sub);
    next();
  } catch {
    res.status(401).json({ error: "Token tidak valid atau kedaluwarsa" });
  }
};
