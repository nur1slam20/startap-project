import express from "express";
import upload from "../config/multer.js";
import { authenticate } from "../middleware/auth.js";
import Report from "../models/Report.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Upload report
router.post("/upload", authenticate, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Read file content (simplified - for production use proper PDF/DOCX parsers)
    let content = "";
    if (req.file.mimetype === "text/plain" || req.file.originalname.endsWith(".txt")) {
      content = fs.readFileSync(req.file.path, "utf-8");
    }

    const report = new Report({
      userId: req.user._id,
      title: req.body.title || req.file.originalname,
      fileName: req.file.originalname,
      fileUrl: `/uploads/${req.file.filename}`,
      fileSize: req.file.size,
      fileType: req.file.mimetype,
      content,
      status: "uploaded",
    });

    await report.save();

    res.status(201).json({
      message: "Report uploaded successfully",
      report: {
        id: report._id,
        title: report.title,
        fileName: report.fileName,
        fileUrl: report.fileUrl,
        status: report.status,
        createdAt: report.createdAt,
      },
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "Failed to upload report" });
  }
});

// Get all reports for user
router.get("/", authenticate, async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .select("-content");

    res.json({ reports });
  } catch (error) {
    console.error("Get reports error:", error);
    res.status(500).json({ error: "Failed to fetch reports" });
  }
});

// Get single report
router.get("/:id", authenticate, async (req, res) => {
  try {
    const report = await Report.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }

    res.json({ report });
  } catch (error) {
    console.error("Get report error:", error);
    res.status(500).json({ error: "Failed to fetch report" });
  }
});

// Delete report
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const report = await Report.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }

    // Delete file from filesystem
    const filePath = path.join(__dirname, "../", report.fileUrl);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await Report.deleteOne({ _id: req.params.id });

    res.json({ message: "Report deleted successfully" });
  } catch (error) {
    console.error("Delete report error:", error);
    res.status(500).json({ error: "Failed to delete report" });
  }
});

export default router;



