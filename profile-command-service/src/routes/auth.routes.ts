import { Router } from "express";
import { generateTokenHandler } from "../controllers/auth.controller";

const router = Router();

router.post("/auth/token", generateTokenHandler);

export default router;