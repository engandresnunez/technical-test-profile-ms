import axios from "axios";
import jwt from "jsonwebtoken";

export const notifyQueryService = async (
  eventType: string,
  profileId: string
) => {
  try {
    const queryServiceUrl = process.env.QUERY_SERVICE_URL;

    if (!queryServiceUrl) {
      console.warn("QUERY_SERVICE_URL is not configured");
      return;
    }

    const internalToken = jwt.sign(
      {
        source: "profile-command-service",
        purpose: "internal-profile-event"
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "5m" }
    );

    await axios.post(
      `${queryServiceUrl}/internal/profile-events`,
      {
        eventType,
        profileId,
        sourceService: "profile-command-service"
      },
      {
        headers: {
          Authorization: `Bearer ${internalToken}`,
          "x-api-key": process.env.API_KEY,
          "x-api-secret": process.env.API_SECRET
        }
      }
    );
  } catch (error: any) {
    if (error.response) {
      console.error("Error notifying profile-query-service:", {
        status: error.response.status,
        data: error.response.data
      });
    } else {
      console.error("Error notifying profile-query-service:", error.message);
    }
  }
};