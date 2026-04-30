import { Router } from "express";
import {createProfileHandler, getProfilesHandler} from "../controllers/profile.controller";

const router = Router();

router.post("/create-profile", createProfileHandler);
router.get("/profiles", getProfilesHandler);

export default router;