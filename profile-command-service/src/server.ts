import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./config/db";
import profileRoutes from "./routes/profile.routes";

import authRoutes from "./routes/auth.routes";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

// Database connection
connectDB();

// Auth routes
app.use("/api", authRoutes);

// Profile routes
app.use("/api", profileRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "profile-command-service"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});