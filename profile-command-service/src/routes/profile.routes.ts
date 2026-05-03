import { Router } from "express";
import {
  createProfileHandler,
  getProfilesHandler,
  getProfileByIdHandler,
  updateProfileByIdHandler
} from "../controllers/profile.controller";

const router = Router();

router.post("/create-profile", createProfileHandler);
router.get("/profiles", getProfilesHandler);
router.get("/profiles/:id", getProfileByIdHandler);
router.put("/profiles/:id", updateProfileByIdHandler);


export default router;