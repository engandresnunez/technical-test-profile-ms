import { Router } from "express";
import { profileEventHandler } from "../controllers/internal.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/internal/profile-events", profileEventHandler);

export default router;