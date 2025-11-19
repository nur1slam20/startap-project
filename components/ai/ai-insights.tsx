"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AIInsight, mockProgressStats } from "@/lib/mockData";
import { Lightbulb, TrendingUp, AlertCircle, Award } from "lucide-react";
import { useEffect, useState } from "react";

interface AIInsightsProps {
  stats?: typeof mockProgressStats;
}

export function AIInsights({ stats = mockProgressStats }: AIInsightsProps) {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      setIsLoading(true);
      try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"}/insights/generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
          },
          body: JSON.stringify({
            text: `Generate insights for:
Hours studied: ${stats.hoursStudied}
Tasks completed: ${stats.completedTasks}
Topics mastered: ${stats.topicsMastered}
Current streak: ${stats.currentStreak} days
Weekly goal progress: ${stats.weeklyProgress}/${stats.weeklyGoal}`,
            type: "general",
          }),
        }
      );

        if (!response.ok) {
          throw new Error("Failed to fetch insights");
        }

        const data = await response.json();
        
        // Format insights from response
        const formattedInsights = [];
        if (data.insights && Array.isArray(data.insights)) {
          formattedInsights.push(...data.insights);
        } else if (data.insight) {
          formattedInsights.push({
            id: Date.now().toString(),
            type: data.insight.type || "info",
            message: data.insight.message || data.insight,
            timestamp: new Date(),
          });
        }
        
        setInsights(formattedInsights);
      } catch (error) {
        console.error("Error fetching insights:", error);
        // Fallback to empty insights on error
        setInsights([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInsights();
  }, [stats]);

  const getIcon = (type: AIInsight["type"]) => {
    switch (type) {
      case "improvement":
        return <TrendingUp className="h-5 w-5" />;
      case "achievement":
        return <Award className="h-5 w-5" />;
      case "warning":
        return <AlertCircle className="h-5 w-5" />;
      case "tip":
        return <Lightbulb className="h-5 w-5" />;
      default:
        return <Lightbulb className="h-5 w-5" />;
    }
  };

  const getColorClass = (type: AIInsight["type"]) => {
    switch (type) {
      case "improvement":
        return "bg-primary/10 text-primary border-primary/20";
      case "achievement":
        return "bg-accent/10 text-accent border-accent/20";
      case "warning":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "tip":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      default:
        return "bg-muted";
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lightbulb className="h-6 w-6 text-primary" />
            <CardTitle>AI Insights</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Generating insights...</p>
        </CardContent>
      </Card>
    );
  }

  if (insights.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-primary" />
          <CardTitle>AI Insights</CardTitle>
        </div>
        <CardDescription>
          Personalized feedback and recommendations based on your progress
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {insights.map((insight, index) => (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border ${getColorClass(insight.type)}`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  {getIcon(insight.type)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium mb-1">
                    {insight.type === "improvement" && "Improvement"}
                    {insight.type === "achievement" && "Achievement"}
                    {insight.type === "warning" && "Attention Needed"}
                    {insight.type === "tip" && "Tip"}
                  </p>
                  <p className="text-sm">{insight.message}</p>
                  <p className="text-xs mt-2 opacity-70">
                    {insight.timestamp.toLocaleDateString()}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

