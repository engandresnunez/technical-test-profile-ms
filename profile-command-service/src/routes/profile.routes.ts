import { Router } from "express";
import {
  createProfileHandler,
  getProfilesHandler,
  getProfileByIdHandler,
  updateProfileByIdHandler,
  deleteProfileByIdHandler
} from "../controllers/profile.controller";

import { authMiddleware } from "../middlewares/auth.middleware";


const router = Router();

router.use(authMiddleware); // Proteccion de rutas

router.post("/create-profile", createProfileHandler);
router.get("/profiles", getProfilesHandler);
router.get("/profiles/:id", getProfileByIdHandler);
router.put("/profiles/:id", updateProfileByIdHandler);
router.delete("/profiles/:id", deleteProfileByIdHandler);


export default router;