
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import habitRoutes from "./routes/habitRoutes.js";
import moodRoutes from "./routes/moodRoutes.js";
import focusRoutes from "./routes/focusRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/habits", habitRoutes);
app.use("/api/mood", moodRoutes);
app.use("/api/focus", focusRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("MindSpace Backend is running!");
});

// Connect to MongoDB
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
  family: 4
});

    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`MindSpace server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
};

startServer();
