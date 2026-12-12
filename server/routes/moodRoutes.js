
import express from "express";
import Mood from "../models/Mood.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

// Get today's mood
router.get("/", async (req, res) => {
  try {
    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata"
    });

    const mood = await Mood.findOne({
      user: req.user._id,
      date: today
    });

    res.json(mood);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch mood.",
      error: error.message
    });
  }
});

// Save or update today's mood
router.post("/", async (req, res) => {
  try {
    const { mood } = req.body;

    const allowedMoods = [
      "Happy",
      "Calm",
      "Neutral",
      "Sad",
      "Stressed"
    ];

    if (!allowedMoods.includes(mood)) {
      return res.status(400).json({
        message: "Please select a valid mood."
      });
    }

    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata"
    });

    const savedMood = await Mood.findOneAndUpdate(
      {
        user: req.user._id,
        date: today
      },
      {
        user: req.user._id,
        date: today,
        mood
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    res.json({
      message: "Mood saved successfully!",
      mood: savedMood
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to save mood.",
      error: error.message
    });
  }
});

export default router;
