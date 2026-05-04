import mongoose, { Schema, Document } from "mongoose";

export interface IProfileEvent extends Document {
  eventType: string;
  profileId: string;
  sourceService: string;
  receivedAt: Date;
}

const ProfileEventSchema: Schema = new Schema(
  {
    eventType: { type: String, required: true },
    profileId: { type: String, required: true },
    sourceService: { type: String, required: true },
    receivedAt: { type: Date, default: Date.now }
  },
  {
    timestamps: true
  }
);

export default mongoose.model<IProfileEvent>("ProfileEvent", ProfileEventSchema);