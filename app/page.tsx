"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { HowItWorks } from "@/sections/how-it-works";
import { LearningDashboard } from "@/sections/learning-dashboard";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="container px-4 py-20 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Ready to transform your learning?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-white/90"
          >
            Join thousands of students who are taking control of their education
            with StudyMind.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
              asChild
            >
              <Link href="/assistant">
                Start free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              asChild
            >
              <Link href="/assistant">
                <Play className="mr-2 h-5 w-5" />
                Watch demo
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Personal Learning Plan Hero */}
      <section className="relative min-h-[500px] flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/api/placeholder/1920/1080')] bg-cover bg-center opacity-20"></div>
        <div className="container px-4 py-20 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Personal learning plan
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-2">
              in 14 days — in 5 minutes
            </h3>
            <p className="text-lg md:text-xl mb-8 text-slate-300">
              Answer 10–15 diagnostic questions and start learning through short
              explanations and mini-quizzes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-slate-900 hover:bg-slate-100"
                asChild
              >
                <Link href="/assistant">Start free</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
                asChild
              >
                <Link href="/assistant">Watch demo</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pilots 2025 Section */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900">
        <div className="container px-4">
          <h3 className="text-center text-2xl font-semibold mb-8">Pilots 2025</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold">Webflow</div>
            <div className="text-2xl font-bold">Relume</div>
            <div className="text-2xl font-bold">Webflow</div>
            <div className="text-2xl font-bold">Relume</div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <HowItWorks />

      {/* Learning Dashboard Section */}
      <LearningDashboard />

      {/* Features Preview */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
              Features
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What&apos;s inside StudyMind
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Discover how we transform learning with smart, personalized tools.
            </p>
            <Button size="lg" asChild>
              <Link href="/features">Explore all features</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

