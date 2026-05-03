import { Router } from "express";
import { getProfilesHandler, getProfileByIdHandler } from "../controllers/profile.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// Seguridad aplicada
router.use(authMiddleware);

router.get("/profiles", getProfilesHandler);
router.get("/profiles/:id", getProfileByIdHandler);

export default router;