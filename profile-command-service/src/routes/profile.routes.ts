import { Router } from "express";
import {
  createProfileHandler,
  getProfilesHandler,
  getProfileByIdHandler
} from "../controllers/profile.controller";

const router = Router();

router.post("/create-profile", createProfileHandler);
router.get("/profiles", getProfilesHandler);
router.get("/profiles/:id", getProfileByIdHandler);


export default router;