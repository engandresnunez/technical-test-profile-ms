import Profile from "../models/profile.model";

// Obtener todos los perfiles
export const getAllProfiles = async (
  page: number,
  limit: number
) => {
  const skip = (page - 1) * limit;

  const profiles = await Profile.find()
    .skip(skip)
    .limit(limit);

  const total = await Profile.countDocuments();

  return {
    profiles,
    total
  };
};

// Obtener perfil por ID
export const getProfileById = async (id: string) => {
  return await Profile.findById(id);
};