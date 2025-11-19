"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, BookOpen, CheckCircle2 } from "lucide-react";
import { StudyPlanGenerator } from "@/components/ai/study-plan-generator";

// TODO: integrate calendar + AI study suggestion module
// TODO: connect to backend for real-time schedule data
// TODO: add user authentication to personalize plans

const mockWeeklyPlan = [
  {
    day: "Monday",
    date: "Jan 13",
    tasks: [
      { time: "09:00", subject: "Mathematics", topic: "Algebra basics", completed: true },
      { time: "14:00", subject: "Physics", topic: "Newton's laws", completed: false },
    ],
  },
  {
    day: "Tuesday",
    date: "Jan 14",
    tasks: [
      { time: "10:00", subject: "Chemistry", topic: "Periodic table", completed: false },
      { time: "15:00", subject: "Mathematics", topic: "Quadratic equations", completed: false },
    ],
  },
  {
    day: "Wednesday",
    date: "Jan 15",
    tasks: [
      { time: "09:30", subject: "Biology", topic: "Cell structure", completed: false },
      { time: "13:00", subject: "Physics", topic: "Energy conservation", completed: false },
    ],
  },
  {
    day: "Thursday",
    date: "Jan 16",
    tasks: [
      { time: "11:00", subject: "Mathematics", topic: "Calculus intro", completed: false },
    ],
  },
  {
    day: "Friday",
    date: "Jan 17",
    tasks: [
      { time: "10:00", subject: "Chemistry", topic: "Chemical reactions", completed: false },
      { time: "14:30", subject: "Biology", topic: "Photosynthesis", completed: false },
    ],
  },
];

export default function PlannerPage() {
  return (
    <div className="container px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Calendar className="h-10 w-10 text-primary" />
          <h1 className="text-4xl md:text-5xl font-bold">Study Planner</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Your personalized weekly study schedule and task planner
        </p>
      </motion.div>

      {/* AI Study Plan Generator */}
      <StudyPlanGenerator />
    </div>
  );
}

