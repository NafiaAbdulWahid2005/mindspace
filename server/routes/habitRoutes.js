
import express from "express";
import Habit from "../models/Habit.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all habit routes
router.use(authMiddleware);

// Default habits
const defaultHabits = [
  "Drink 2L Water",
  "Read for 20 Minutes",
  "Morning Exercise",
  "Practice Coding"
];

// Get all habits
router.get("/", async (req, res) => {
  try {
    let habits = await Habit.find({
      user: req.user._id
    }).sort({ createdAt: 1 });

    // Create default habits for a new user's first visit
    if (habits.length === 0) {
      habits = await Habit.insertMany(
        defaultHabits.map((name) => ({
          user: req.user._id,
          name
        }))
      );
    }

    res.json(habits);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch habits.",
      error: error.message
    });
  }
});

// Update habit completion
router.put("/:id", async (req, res) => {
  try {
    const habit = await Habit.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      {
        completed: req.body.completed
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!habit) {
      return res.status(404).json({
        message: "Habit not found."
      });
    }

    res.json({
      message: "Habit updated successfully!",
      habit
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to update habit.",
      error: error.message
    });
  }
});

export default router;
