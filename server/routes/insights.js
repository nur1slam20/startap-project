import express from "express";
import OpenAI from "openai";
import { authenticate } from "../middleware/auth.js";
import Insight from "../models/Insight.js";
import Report from "../models/Report.js";

const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Generate insights from text
router.post("/generate", authenticate, async (req, res) => {
  try {
    const { text, reportId, type = "general" } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    let prompt = "";
    if (type === "report") {
      prompt = `Analyze this study report and provide insights. Extract key points, recommendations, and generate a summary.

Report content:
${text}

Provide your response in JSON format:
{
  "summary": "Brief summary of the report",
  "keyPoints": ["point1", "point2", "point3"],
  "recommendations": ["rec1", "rec2", "rec3"],
  "insights": ["insight1", "insight2"],
  "score": 85
}`;
    } else {
      prompt = `Based on this student data, generate personalized learning insights and recommendations.

Data: ${text}

Provide insights in JSON format as an array:
[
  {
    "type": "success|warning|info|achievement",
    "title": "Insight title",
    "message": "Detailed insight message"
  }
]`;
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are StudyMind, an AI study assistant. Provide helpful, encouraging, and actionable insights. Always respond with valid JSON only.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 1500,
      response_format: { type: "json_object" },
    });

    const responseText = completion.choices[0].message.content;
    let insightsData;

    try {
      insightsData = JSON.parse(responseText);
    } catch (parseError) {
      // Fallback if JSON parsing fails
      insightsData = {
        summary: responseText,
        keyPoints: [],
        recommendations: [],
        insights: [responseText],
        score: 75,
      };
    }

    // If reportId provided, update report analysis
    if (reportId && type === "report") {
      await Report.findByIdAndUpdate(reportId, {
        analysis: insightsData,
        status: "completed",
      });
    }

    // Save insights to database
    if (Array.isArray(insightsData)) {
      const insights = insightsData.map((item) => ({
        userId: req.user._id,
        type: item.type || "info",
        title: item.title || "Insight",
        message: item.message || item,
        source: "ai",
      }));

      await Insight.insertMany(insights);
      return res.json({ insights });
    } else {
      // Single insight object
      const insight = new Insight({
        userId: req.user._id,
        type: insightsData.type || "info",
        title: insightsData.title || "Analysis",
        message: insightsData.summary || insightsData.message || "Insight generated",
        source: "ai",
        metadata: insightsData,
      });

      await insight.save();
      return res.json({ insight, analysis: insightsData });
    }
  } catch (error) {
    console.error("Generate insights error:", error);
    if (error.status === 429) {
      return res.status(429).json({ error: "OpenAI API rate limit exceeded" });
    }
    if (error.status === 401) {
      return res.status(401).json({ error: "OpenAI API key is invalid" });
    }
    res.status(500).json({ error: "Failed to generate insights" });
  }
});

// Get user insights
router.get("/", authenticate, async (req, res) => {
  try {
    const { sprintId, type, limit = 50 } = req.query;

    const query = { userId: req.user._id };
    if (sprintId) query.sprintId = sprintId;
    if (type) query.type = type;

    const insights = await Insight.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json({ insights });
  } catch (error) {
    console.error("Get insights error:", error);
    res.status(500).json({ error: "Failed to fetch insights" });
  }
});

export default router;



