import express from "express";
import { authenticate } from "../middleware/auth.js";
import User from "../models/User.js";
import Sprint from "../models/Sprint.js";
import Report from "../models/Report.js";
import Insight from "../models/Insight.js";

const router = express.Router();

// Get user profile
router.get("/profile", authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    // Get user statistics
    const [sprintsCount, reportsCount, insightsCount] = await Promise.all([
      Sprint.countDocuments({ userId: req.user._id }),
      Report.countDocuments({ userId: req.user._id }),
      Insight.countDocuments({ userId: req.user._id }),
    ]);

    res.json({
      user,
      stats: {
        sprints: sprintsCount,
        reports: reportsCount,
        insights: insightsCount,
      },
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

// Update user profile
router.patch("/profile", authenticate, async (req, res) => {
  try {
    const updates = req.body;
    delete updates.password; // Don't allow password update here
    delete updates.email; // Don't allow email update here

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-password");

    res.json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

export default router;



