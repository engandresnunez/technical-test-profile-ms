import { Request, Response } from "express";
import { createProfile } from "../services/profile.service";

export const createProfileHandler = async (req: Request, res: Response) => {
  try {
    const profile = await createProfile(req.body);

    res.status(201).json({
      message: "Profile created successfully",
      data: profile
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Error creating profile",
      error: error.message
    });
  }
};