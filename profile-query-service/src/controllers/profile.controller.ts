import { Request, Response } from "express";
import { getAllProfiles, getProfileById } from "../services/profile.service";
import mongoose from "mongoose";

// GET /profiles
export const getProfilesHandler = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const { profiles, total } = await getAllProfiles(page, limit);

    res.status(200).json({
      message: "Profiles retrieved successfully",
      page,
      limit,
      total,
      data: profiles
    });

  } catch (error: any) {
    res.status(500).json({
      message: "Error retrieving profiles",
      error: error.message
    });
  }
};

// GET /profiles/:id
export const getProfileByIdHandler = async (
    req: Request<{ id: string }>,
    res: Response
) => {
  try {
    const { id } = req.params;

    // Validación de ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid profile ID format"
      });
    }

    const profile = await getProfileById(id);

    if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    res.status(200).json({
      message: "Profile retrieved successfully",
      data: profile
    });

  } catch (error: any) {
    res.status(500).json({
      message: "Error retrieving profile",
      error: error.message
    });
  }
};