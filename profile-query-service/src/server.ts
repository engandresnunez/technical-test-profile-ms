import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./config/db";
import profileRoutes from "./routes/profile.routes";
import internalRoutes from "./routes/internal.routes";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

connectDB();

app.use("/api", profileRoutes);
app.use("/api", internalRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "profile-query-service"
  });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Profile Query Service running on port ${PORT}`);
});