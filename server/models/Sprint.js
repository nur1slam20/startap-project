import mongoose from "mongoose";

const sprintSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    metrics: {
      consultations: {
        type: Number,
        default: 0,
      },
      tasksCompleted: {
        type: Number,
        default: 0,
      },
      hoursStudied: {
        type: Number,
        default: 0,
      },
      topicsCovered: {
        type: Number,
        default: 0,
      },
      weeklyGoal: {
        type: Number,
        default: 15,
      },
      weeklyProgress: {
        type: Number,
        default: 0,
      },
      currentStreak: {
        type: Number,
        default: 0,
      },
    },
    status: {
      type: String,
      enum: ["active", "completed", "archived"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

const Sprint = mongoose.model("Sprint", sprintSchema);

export default Sprint;



