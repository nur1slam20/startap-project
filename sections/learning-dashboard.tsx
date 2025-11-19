"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LearningDashboard() {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Learning dashboard
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore our interactive learning interface and progress tracking
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative h-64 md:h-80 bg-muted rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Dashboard Image Placeholder</p>
              <div className="absolute left-2 top-1/2 -translate-y-1/2">
                <Button variant="outline" size="icon" className="bg-white">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
              </div>
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <Button variant="outline" size="icon" className="bg-white">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className={`h-2 w-2 rounded-full ${
                      i === 1 ? "bg-primary" : "bg-muted"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-64 md:h-80 bg-muted rounded-lg flex items-center justify-center"
          >
            <p className="text-muted-foreground">Learning Environment Image</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
              Results
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Learning outcomes that matter
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our platform is designed to maximize learning efficiency and engagement.
            </p>

            <div className="space-y-6">
              <div>
                <p className="text-5xl font-bold mb-2">10</p>
                <p className="text-muted-foreground">
                  Average time to complete learning module
                </p>
              </div>
              <div>
                <p className="text-5xl font-bold mb-2">70%</p>
                <p className="text-muted-foreground">
                  Diagnostic test completion rate
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

