import express from "express";
import { authenticate } from "../middleware/auth.js";
import Sprint from "../models/Sprint.js";
import Insight from "../models/Insight.js";
import Report from "../models/Report.js";

const router = express.Router();

// Create sprint
router.post("/", authenticate, async (req, res) => {
  try {
    const { name, startDate, endDate, metrics } = req.body;

    const sprint = new Sprint({
      userId: req.user._id,
      name: name || `Sprint ${new Date().toLocaleDateString()}`,
      startDate: startDate || new Date(),
      endDate: endDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      metrics: metrics || {},
      status: "active",
    });

    await sprint.save();

    res.status(201).json({
      message: "Sprint created successfully",
      sprint,
    });
  } catch (error) {
    console.error("Create sprint error:", error);
    res.status(500).json({ error: "Failed to create sprint" });
  }
});

// Get all sprints for user
router.get("/", authenticate, async (req, res) => {
  try {
    const sprints = await Sprint.find({ userId: req.user._id })
      .sort({ createdAt: -1 });

    res.json({ sprints });
  } catch (error) {
    console.error("Get sprints error:", error);
    res.status(500).json({ error: "Failed to fetch sprints" });
  }
});

// Get single sprint with aggregated data
router.get("/:id", authenticate, async (req, res) => {
  try {
    const sprint = await Sprint.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!sprint) {
      return res.status(404).json({ error: "Sprint not found" });
    }

    // Get related insights and reports
    const [insights, reports] = await Promise.all([
      Insight.find({ sprintId: sprint._id, userId: req.user._id }),
      Report.find({ userId: req.user._id })
        .where("createdAt")
        .gte(sprint.startDate)
        .lte(sprint.endDate),
    ]);

    res.json({
      sprint,
      insights,
      reports,
    });
  } catch (error) {
    console.error("Get sprint error:", error);
    res.status(500).json({ error: "Failed to fetch sprint" });
  }
});

// Update sprint metrics
router.patch("/:id/metrics", authenticate, async (req, res) => {
  try {
    const sprint = await Sprint.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!sprint) {
      return res.status(404).json({ error: "Sprint not found" });
    }

    sprint.metrics = { ...sprint.metrics, ...req.body };
    await sprint.save();

    res.json({
      message: "Sprint metrics updated",
      sprint,
    });
  } catch (error) {
    console.error("Update sprint error:", error);
    res.status(500).json({ error: "Failed to update sprint" });
  }
});

// Delete sprint
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const sprint = await Sprint.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!sprint) {
      return res.status(404).json({ error: "Sprint not found" });
    }

    await Sprint.deleteOne({ _id: req.params.id });

    res.json({ message: "Sprint deleted successfully" });
  } catch (error) {
    console.error("Delete sprint error:", error);
    res.status(500).json({ error: "Failed to delete sprint" });
  }
});

export default router;



