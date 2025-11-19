"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, ClipboardCheck, BookOpen, ArrowRight } from "lucide-react";

const steps = [
  {
    title: "Language",
    heading: "Choose your preferred language",
    description: "Select between Kazakh and Russian for a comfortable learning experience.",
    action: "Start",
    icon: Globe,
  },
  {
    title: "Diagnostic",
    heading: "Answer 10-15 questions",
    description: "Complete our quick diagnostic test to assess your current knowledge.",
    action: "Begin test",
    icon: ClipboardCheck,
  },
  {
    title: "Learning plan",
    heading: "Receive 14-day personalized plan",
    description: "Get a custom learning roadmap with cards, quizzes, and targeted content.",
    action: "View plan",
    icon: BookOpen,
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
            How it works
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Three simple steps to personalized learning
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start your learning journey with our intuitive platform.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <div className="relative h-48 bg-slate-200 dark:bg-slate-800 rounded-t-lg flex items-center justify-center mb-4">
                    <p className="text-muted-foreground text-sm">Image Placeholder</p>
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <StepIcon className="h-5 w-5 text-primary" />
                      <p className="text-sm uppercase tracking-wider text-muted-foreground">
                        {step.title}
                      </p>
                    </div>
                    <CardTitle className="text-xl">{step.heading}</CardTitle>
                    <CardDescription>{step.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full justify-between">
                      {step.action}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

