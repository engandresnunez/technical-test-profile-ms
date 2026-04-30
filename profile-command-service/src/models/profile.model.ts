import mongoose, { Schema, Document } from "mongoose";

export interface IProfile extends Document {
  name: string;
  lastName: string;
  cellphone: string;
  email: string;
  address: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProfileSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    lastName: { type: String, required: true },
    cellphone: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    address: { type: String, required: true },
    isActive: { type: Boolean, default: true }
  },
  {
    timestamps: true
  }
);

export default mongoose.model<IProfile>("Profile", ProfileSchema);