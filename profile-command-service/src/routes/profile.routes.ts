import { Router } from "express";
import { createProfileHandler } from "../controllers/profile.controller";

const router = Router();

router.post("/create-profile", createProfileHandler);

export default router;