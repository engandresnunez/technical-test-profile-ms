import Profile, { IProfile } from "../models/profile.model";

export const createProfile = async (data: Partial<IProfile>) => {
  try {
    const profile = new Profile(data);
    return await profile.save();
  } catch (error) {
    throw error;
  }
};

export const getProfiles = async () => {
  return await Profile.find({ isActive: true }).sort({ createdAt: -1 });
};