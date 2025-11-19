"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, RefreshCw, Download } from "lucide-react";
import { StudyPlanInput, StudyPlan } from "@/lib/mockData";

export function StudyPlanGenerator() {
  const [formData, setFormData] = useState<StudyPlanInput>({
    subjects: [],
    availableHours: 0,
    goals: "",
  });
  const [subjectInput, setSubjectInput] = useState("");
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAddSubject = () => {
    if (subjectInput.trim() && !formData.subjects.includes(subjectInput.trim())) {
      setFormData({
        ...formData,
        subjects: [...formData.subjects, subjectInput.trim()],
      });
      setSubjectInput("");
    }
  };

  const handleRemoveSubject = (subject: string) => {
    setFormData({
      ...formData,
      subjects: formData.subjects.filter((s) => s !== subject),
    });
  };

  const handleGenerate = async () => {
    if (formData.subjects.length === 0 || formData.availableHours <= 0) {
      alert("Please add at least one subject and set available hours.");
      return;
    }

    setIsGenerating(true);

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
            text: `Create a 7-day study schedule for:
Subjects: ${formData.subjects.join(", ")}
Available hours per week: ${formData.availableHours}
Goals: ${formData.goals || "General improvement"}

Format as JSON with days Monday-Sunday and subject-hour pairs.`,
            type: "report",
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate study plan");
      }

      const data = await response.json();
      
      // Parse AI response to extract plan
      let planData = {};
      if (data.analysis) {
        // Try to extract plan from analysis
        const planText = data.analysis.summary || JSON.stringify(data.analysis);
        // Simple parsing - in production use proper JSON extraction
        try {
          const jsonMatch = planText.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            planData = JSON.parse(jsonMatch[0]);
          }
        } catch (e) {
          // Fallback: generate plan from subjects
          const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
          const hoursPerDay = Math.floor(formData.availableHours / 7);
          days.forEach((day) => {
            planData[day] = formData.subjects.map(
              (subject) => `${subject} - ${hoursPerDay}h`
            );
          });
        }
      }
      
      setPlan(planData);
    } catch (error: any) {
      console.error("Error generating plan:", error);
      alert(`Error: ${error.message || "Failed to generate study plan. Please check your API key."}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = () => {
    setPlan(null);
    handleGenerate();
  };

  const handleDownloadPDF = () => {
    // TODO: Implement PDF download
    alert("PDF download feature coming soon!");
  };

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  return (
    <div className="space-y-6">
      {!plan ? (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-6 w-6 text-primary" />
              <CardTitle>Create Your Study Plan</CardTitle>
            </div>
            <CardDescription>
              Enter your subjects, available hours, and goals to generate a personalized study plan
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Subjects Input */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Subjects
              </label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={subjectInput}
                  onChange={(e) => setSubjectInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddSubject();
                    }
                  }}
                  placeholder="Enter a subject (e.g., Mathematics)"
                />
                <Button onClick={handleAddSubject} type="button">
                  Add
                </Button>
              </div>
              {formData.subjects.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.subjects.map((subject) => (
                    <motion.div
                      key={subject}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                    >
                      {subject}
                      <button
                        onClick={() => handleRemoveSubject(subject)}
                        className="ml-1 hover:text-primary/70"
                      >
                        ×
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Available Hours */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Available Hours Per Week
              </label>
              <Input
                type="number"
                min="1"
                value={formData.availableHours || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    availableHours: parseInt(e.target.value) || 0,
                  })
                }
                placeholder="e.g., 20"
              />
            </div>

            {/* Goals */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Learning Goals (optional)
              </label>
              <Textarea
                value={formData.goals}
                onChange={(e) =>
                  setFormData({ ...formData, goals: e.target.value })
                }
                placeholder="e.g., Prepare for final exams, improve math skills..."
                rows={3}
              />
            </div>

            <Button
              onClick={handleGenerate}
              className="w-full"
              size="lg"
              disabled={isGenerating || formData.subjects.length === 0}
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Generating Plan...
                </>
              ) : (
                <>
                  <Calendar className="mr-2 h-4 w-4" />
                  Generate Study Plan
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Your Study Plan</CardTitle>
                  <CardDescription>
                    Personalized schedule based on your inputs
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleRegenerate}
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Regenerate
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleDownloadPDF}>
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {days.map((day) => (
                  <motion.div
                    key={day}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: days.indexOf(day) * 0.1 }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">{day}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {plan[day] && plan[day].length > 0 ? (
                          <ul className="space-y-2">
                            {plan[day].map((item, index) => (
                              <li
                                key={index}
                                className="text-sm p-2 bg-muted rounded"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            No tasks scheduled
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button
            variant="outline"
            onClick={() => {
              setPlan(null);
              setFormData({
                subjects: [],
                availableHours: 0,
                goals: "",
              });
            }}
            className="w-full"
          >
            Create New Plan
          </Button>
        </motion.div>
      )}
    </div>
  );
}

