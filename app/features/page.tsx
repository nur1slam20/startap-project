"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Calendar,
  Brain,
  BarChart3,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    id: "diagnostic",
    title: "Diagnostic test",
    heading: "5-minute learning assessment",
    description: "Quick test to understand your current knowledge level.",
    icon: CheckCircle2,
  },
  {
    id: "personal-plan",
    title: "Personal plan",
    heading: "14-day personalized roadmap",
    description: "Custom learning path tailored to your goals and pace.",
    icon: BookOpen,
  },
  {
    id: "explanations",
    title: "Simple explanations",
    heading: "AI-powered clear explanations",
    description: "Complex topics broken down into easy-to-understand concepts.",
    icon: Brain,
  },
  {
    id: "quizzes",
    title: "Mini quizzes",
    heading: "Interactive knowledge checks",
    description: "Quick quizzes to reinforce learning and track progress.",
    icon: CheckCircle2,
  },
  {
    id: "heatmap",
    title: "Learning heatmap",
    heading: "Visual progress tracking",
    description: "See your learning activity and progress at a glance.",
    icon: BarChart3,
  },
  {
    id: "summary",
    title: "Teacher summary",
    heading: "Comprehensive learning reports",
    description: "Detailed summaries for teachers and parents.",
    icon: TrendingUp,
  },
];

export default function FeaturesPage() {
  const [activeFeature, setActiveFeature] = useState(features[0].id);

  const currentFeature = features.find((f) => f.id === activeFeature) || features[0];
  const Icon = currentFeature.icon;

  return (
    <div className="container px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
          Features
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          What&apos;s inside StudyMind
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover how we transform learning with smart, personalized tools.
        </p>
      </motion.div>

      {/* Feature Navigation */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {features.map((feature) => (
          <Button
            key={feature.id}
            variant={activeFeature === feature.id ? "default" : "outline"}
            onClick={() => setActiveFeature(feature.id)}
            className="transition-all"
          >
            {feature.title}
          </Button>
        ))}
      </div>

      {/* Active Feature Display */}
      <motion.div
        key={activeFeature}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="bg-slate-50 dark:bg-slate-900">
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="h-8 w-8 text-primary" />
                  <p className="text-sm uppercase tracking-wider text-muted-foreground">
                    {currentFeature.title}
                  </p>
                </div>
                <h2 className="text-3xl font-bold mb-4">{currentFeature.heading}</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  {currentFeature.description}
                </p>
                <div className="flex gap-4">
                  <Button>Learn more</Button>
                  <Button variant="ghost">
                    Details <span className="ml-2">→</span>
                  </Button>
                </div>
              </div>
              <div className="relative h-64 md:h-80 bg-slate-200 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">Feature Image Placeholder</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* All Features Grid */}
      <section className="mt-20">
        <h2 className="text-3xl font-bold text-center mb-12">All Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const FeatureIcon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <FeatureIcon className="h-10 w-10 text-primary mb-2" />
                    <CardTitle>{feature.heading}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}



