import { Router } from "express";
import transactions from "../controllers/transactions.controller.ts";
import { requireAuth } from "../middleware/auth.ts";

const router = Router();
router.use(requireAuth);

router.get("/summary", transactions.summary);
router.get("/", transactions.list);
router.post("/", transactions.create);
router.get("/:id", transactions.getOne);
router.patch("/:id", transactions.update);
router.delete("/:id", transactions.remove);

export default router;
