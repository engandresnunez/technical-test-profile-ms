import { Router } from "express";
import { generateTokenHandler } from "../controllers/auth.controller";
import { basicAuthMiddleware } from "../middlewares/basicAuth.middleware";

const router = Router();

router.post("/auth/token", basicAuthMiddleware, generateTokenHandler);

export default router;