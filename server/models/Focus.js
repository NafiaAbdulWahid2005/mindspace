
import mongoose from "mongoose";

const focusSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },
    totalFocusSeconds: {
      type: Number,
      default: 0,
      min: 0
    },
    secondsLeft: {
      type: Number,
      default: 1500,
      min: 0,
      max: 1500
    }
  },
  { timestamps: true }
);

const Focus = mongoose.model("Focus", focusSchema);

export default Focus;
