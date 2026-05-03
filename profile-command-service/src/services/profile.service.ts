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


export const getProfileById = async (id: string) => {
  return await Profile.findOne({ _id: id, isActive: true });
};


export const updateProfileById = async (id: string, data: Partial<IProfile>) => {
  return await Profile.findOneAndUpdate(
    { _id: id, isActive: true },
    data,
    { new: true, runValidators: true }
  );
};

export const deleteProfileById = async (id: string) => {
  return await Profile.findOneAndUpdate(
    { _id: id, isActive: true },
    { isActive: false },
    { new: true }
  );
};