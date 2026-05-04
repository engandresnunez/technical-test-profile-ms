import { Request, Response } from "express";
import ProfileEvent from "../models/profileEvent.model";

export const profileEventHandler = async (req: Request, res: Response) => {
  try {

    console.log("Internal profile event request received:", req.body);
    
    const { eventType, profileId, sourceService } = req.body || {};

    if (!eventType || !profileId || !sourceService) {
      return res.status(400).json({
        message: "eventType, profileId and sourceService are required"
      });
    }

    const event = await ProfileEvent.create({
      eventType,
      profileId,
      sourceService
    });

    console.log(`Profile event received: ${eventType} - ${profileId}`);

    res.status(200).json({
      message: "Profile event received successfully",
      data: event
    });
  } catch (error: any) {

    console.error("Error processing profile event:", error);

    res.status(500).json({
      message: "Error processing profile event",
      error: error.message
    });
  }
};