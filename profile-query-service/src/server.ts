import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./config/db";
import profileRoutes from "./routes/profile.routes";

dotenv.config();

const app = express();

app.use("/api", profileRoutes);
app.use(express.json());
app.use(cors());
app.use(helmet());

connectDB();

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