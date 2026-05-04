import { Request, Response } from "express";
import { isValidObjectId } from "../utils/validators";
import {
  createProfile,
  getProfiles,
  getProfileById,
  updateProfileById,
  deleteProfileById
} from "../services/profile.service";
import { notifyQueryService } from "../utils/queryServiceClient";


export const createProfileHandler = async (req: Request, res: Response) => {
  try {
    const { name, lastName, cellphone, email, address } = req.body;

    //  Validación básica
    if (!name || !lastName || !cellphone || !email || !address) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const profile = await createProfile(req.body);
    
   // Notificación a Query
    await notifyQueryService("PROFILE_CREATED", profile.id);

    res.status(201).json({
      message: "Profile created successfully",
      data: profile
    });
  } catch (error: any) {
    //  Manejo de error de duplicado
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    res.status(500).json({
      message: "Error creating profile",
      error: error.message
    });
  }
};

export const getProfilesHandler = async (req: Request, res: Response) => {
  try {
    const profiles = await getProfiles();

    res.status(200).json({
      message: "Profiles retrieved successfully",
      total: profiles.length,
      data: profiles
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Error retrieving profiles",
      error: error.message
    });
  }
};

export const getProfileByIdHandler = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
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

export const updateProfileByIdHandler = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid profile ID format"
      });
    }

    const profile = await updateProfileById(id, req.body);

    if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    // Notificación a Query
    await notifyQueryService("PROFILE_UPDATED", profile.id);

    res.status(200).json({
      message: "Profile updated successfully",
      data: profile
    });
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    res.status(500).json({
      message: "Error updating profile",
      error: error.message
    });
  }
};

export const deleteProfileByIdHandler = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid profile ID format"
      });
    }

    const profile = await deleteProfileById(id);

    if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    // Notificación a Query
    await notifyQueryService("PROFILE_DELETED", profile.id);

    res.status(200).json({
      message: "Profile deleted successfully"
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Error deleting profile",
      error: error.message
    });
  }
};