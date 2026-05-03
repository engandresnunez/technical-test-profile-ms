import { Request, Response } from "express";
import jwt from "jsonwebtoken";

export const generateTokenHandler = (req: Request, res: Response) => {
  try {
    const { apiKey, apiSecret } = req.body;

    // Validar credenciales
    if (
      apiKey !== process.env.API_KEY ||
      apiSecret !== process.env.API_SECRET
    ) {
      return res.status(401).json({
        message: "Invalid credentials"
      });
    }

    // Crear payload
    const payload = {
      service: "profile-command-service"
    };

    // Generar token
    const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
      expiresIn: "1h"
    });

    res.status(200).json({
      message: "Token generated successfully",
      token
    });

  } catch (error: any) {
    res.status(500).json({
      message: "Error generating token",
      error: error.message
    });
  }
};