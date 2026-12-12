
import express from "express";
import Focus from "../models/Focus.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

// Get the user's focus data
router.get("/", async (req, res) => {
  try {
    let focus = await Focus.findOne({
      user: req.user._id
    });

    if (!focus) {
      focus = await Focus.create({
        user: req.user._id
      });
    }

    res.json(focus);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch focus data.",
      error: error.message
    });
  }
});

// Update focus data
router.put("/", async (req, res) => {
  try {
    const { totalFocusSeconds, secondsLeft } = req.body;

    if (
      !Number.isInteger(totalFocusSeconds) ||
      !Number.isInteger(secondsLeft) ||
      totalFocusSeconds < 0 ||
      secondsLeft < 0 ||
      secondsLeft > 1500
    ) {
      return res.status(400).json({
        message: "Invalid focus timer values."
      });
    }

    const focus = await Focus.findOneAndUpdate(
      { user: req.user._id },
      {
        totalFocusSeconds,
        secondsLeft
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    res.json({
      message: "Focus data saved successfully!",
      focus
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to update focus data.",
      error: error.message
    });
  }
});

export default router;
