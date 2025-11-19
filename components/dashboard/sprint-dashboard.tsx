"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { SprintInsight } from "@/lib/aiService";
import { api } from "@/lib/api";
import { TrendingUp, Users, Clock, Target, CheckCircle2, AlertCircle } from "lucide-react";

interface SprintDashboardProps {
  consultations?: number;
  tasksCompleted?: number;
  hoursStudied?: number;
  topicsCovered?: number;
}

export function SprintDashboard({
  consultations = 8,
  tasksCompleted = 45,
  hoursStudied = 28.5,
  topicsCovered = 12,
}: SprintDashboardProps) {
  const [insights, setInsights] = useState<SprintInsight[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const result = await api.generateInsights({
          text: `Sprint metrics:
Consultations: ${consultations}
Tasks completed: ${tasksCompleted}
Hours studied: ${hoursStudied}
Topics covered: ${topicsCovered}`,
          type: "general",
        });

        if (result.insights) {
          setInsights(result.insights);
        } else if (result.insight) {
          setInsights([result.insight]);
        }
      } catch (error) {
        console.error("Failed to fetch insights:", error);
        setInsights([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInsights();
  }, [consultations, tasksCompleted, hoursStudied, topicsCovered]);

  const weeklyData = [
    { day: "Mon", tasks: 3, time: 2.5, consultations: 1 },
    { day: "Tue", tasks: 5, time: 4.0, consultations: 2 },
    { day: "Wed", tasks: 2, time: 1.5, consultations: 0 },
    { day: "Thu", tasks: 4, time: 3.5, consultations: 1 },
    { day: "Fri", tasks: 6, time: 5.0, consultations: 2 },
    { day: "Sat", tasks: 3, time: 2.0, consultations: 1 },
    { day: "Sun", tasks: 4, time: 3.0, consultations: 1 },
  ];

  const topicDistribution = [
    { name: "Mathematics", value: 35, color: "#2563eb" },
    { name: "Physics", value: 25, color: "#22c55e" },
    { name: "Chemistry", value: 20, color: "#f59e0b" },
    { name: "Biology", value: 15, color: "#ef4444" },
    { name: "Other", value: 5, color: "#8b5cf6" },
  ];

  const avgInsightDepth = insights.length > 0 ? Math.round(insights.length * 12.5) : 75;

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Consultations</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{consultations}</div>
              <p className="text-xs text-muted-foreground">This sprint</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tasksCompleted}</div>
              <p className="text-xs text-muted-foreground">Total tasks</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Study Hours</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{hoursStudied}h</div>
              <p className="text-xs text-muted-foreground">This week</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Insight Depth</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgInsightDepth}%</div>
              <p className="text-xs text-muted-foreground">Average depth</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Weekly Activity</CardTitle>
              <CardDescription>Tasks, time, and consultations</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="tasks" fill="#2563eb" name="Tasks" />
                  <Bar dataKey="time" fill="#22c55e" name="Hours" />
                  <Bar dataKey="consultations" fill="#f59e0b" name="Consultations" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Topic Distribution</CardTitle>
              <CardDescription>Study time by subject</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={topicDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {topicDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Sprint Insights */}
      {!isLoading && insights.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Sprint Insights</CardTitle>
              <CardDescription>AI-generated insights for this sprint</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {insights.map((insight, index) => (
                  <motion.div
                    key={insight.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className={`p-4 rounded-lg border ${
                      insight.type === "success"
                        ? "bg-primary/10 border-primary/20"
                        : insight.type === "warning"
                        ? "bg-orange-500/10 border-orange-500/20"
                        : insight.type === "achievement"
                        ? "bg-accent/10 border-accent/20"
                        : "bg-blue-500/10 border-blue-500/20"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {insight.type === "warning" ? (
                        <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                      ) : (
                        <TrendingUp className="h-5 w-5 text-primary mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-sm mb-1">{insight.title}</p>
                        <p className="text-sm text-muted-foreground">{insight.message}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}

