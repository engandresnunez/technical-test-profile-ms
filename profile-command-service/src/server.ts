import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./config/db";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

// 👉 conectar a Mongo
connectDB();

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