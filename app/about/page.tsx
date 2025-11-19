"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Lightbulb, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About StudyMind</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Transforming education through AI-powered personalized learning
        </p>
      </motion.div>

      {/* Mission Section */}
      <section className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Target className="h-8 w-8 text-primary" />
                <CardTitle className="text-3xl">Our Mission</CardTitle>
              </div>
              <CardDescription className="text-base">
                Empowering students to achieve their learning goals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">
                StudyMind is dedicated to making education accessible, personalized,
                and effective for every student. We believe that learning should adapt
                to the individual, not the other way around.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Problem Section */}
      <section className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold mb-6">The Problem</h2>
          <Card className="bg-destructive/5 border-destructive/20">
            <CardContent className="pt-6">
              <p className="text-lg leading-relaxed">
                Students struggle to focus, manage time, and understand materials.
                Traditional one-size-fits-all approaches fail to address individual
                learning styles and paces. Many students feel overwhelmed, lose motivation,
                and don&apos;t achieve their full potential.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Solution Section */}
      <section className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold">Our Solution</h2>
          </div>
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-6">
              <p className="text-lg leading-relaxed mb-4">
                StudyMind personalizes study plans, tasks, and explanations using AI.
                Our platform adapts to each student&apos;s learning pace, identifies
                knowledge gaps, and provides targeted support exactly when needed.
              </p>
              <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                <li>AI-powered personalized learning roadmaps</li>
                <li>Adaptive difficulty based on performance</li>
                <li>Smart explanations of complex topics</li>
                <li>Intelligent progress tracking and analytics</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Vision Section */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Users className="h-8 w-8 text-primary" />
                <CardTitle className="text-3xl">Our Vision</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">
                We envision a future where every student has access to personalized
                education that adapts to their unique learning style. StudyMind aims
                to be the bridge between students and their academic success, making
                learning more engaging, efficient, and accessible for everyone.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </div>
  );
}



