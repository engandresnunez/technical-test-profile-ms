import { Router } from "express";
import { generateTokenHandler } from "../controllers/auth.controller";

const router = Router();

router.post("/token", generateTokenHandler);

export default router;