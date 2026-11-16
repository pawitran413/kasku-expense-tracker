import { Router } from "express";
import controller from "../controllers/auth.controller.ts";
import { requireAuth } from "../middleware/auth.ts";

const router = Router();
router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/me", requireAuth, controller.me);

export default router;
