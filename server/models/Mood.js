
import mongoose from "mongoose";

const moodSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    mood: {
      type: String,
      enum: ["Happy", "Calm", "Neutral", "Sad", "Stressed"],
      required: true
    },
    date: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

// One mood entry per user per day
moodSchema.index(
  { user: 1, date: 1 },
  { unique: true }
);

const Mood = mongoose.model("Mood", moodSchema);

export default Mood;
