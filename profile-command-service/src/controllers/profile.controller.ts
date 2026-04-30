import { Request, Response } from "express";
import { createProfile, getProfiles } from "../services/profile.service";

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