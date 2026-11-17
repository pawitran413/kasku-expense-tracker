import { Router } from "express";
import controller from "../controllers/categories.controller.ts";
import { requireAuth } from "../middleware/auth.ts";

const router = Router();
router.use(requireAuth);

router.get("/", controller.list);
router.post("/", controller.create);
router.patch("/:id", controller.rename);
router.delete("/:id", controller.remove);

export default router;
