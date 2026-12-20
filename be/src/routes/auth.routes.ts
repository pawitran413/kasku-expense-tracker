import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import controller from "../controllers/auth.controller.ts";
import { requireAuth } from "../middleware/auth.ts";

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Terlalu banyak percobaan login/register, coba lagi dalam 15 menit",
  },
});

const router = Router();
router.post("/register", authLimiter, controller.register);
router.post("/login", authLimiter, controller.login);
router.get("/me", requireAuth, controller.me);
router.patch("/me", requireAuth, controller.updateMonthlyBudget);

export default router;
