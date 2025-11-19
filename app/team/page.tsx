"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MentorCard } from "@/components/team/mentor-card";
import { mockMentors, getMentorRecommendations, Mentor } from "@/lib/aiService";
import { Users, Search, Sparkles } from "lucide-react";

export default function TeamPage() {
  const [mentors, setMentors] = useState<Mentor[]>(mockMentors);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const allSubjects = Array.from(
    new Set(mockMentors.flatMap((m) => m.expertise))
  ).sort();

  useEffect(() => {
    if (selectedSubjects.length > 0) {
      setIsLoading(true);
      getMentorRecommendations(selectedSubjects, "intermediate").then((recommended) => {
        setMentors(recommended.length > 0 ? recommended : mockMentors);
        setIsLoading(false);
      });
    } else {
      setMentors(mockMentors);
    }
  }, [selectedSubjects]);

  const filteredMentors = mentors.filter((mentor) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      mentor.name.toLowerCase().includes(query) ||
      mentor.role.toLowerCase().includes(query) ||
      mentor.expertise.some((exp) => exp.toLowerCase().includes(query))
    );
  });

  const toggleSubject = (subject: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
  };

  return (
    <div className="container px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Users className="h-10 w-10 text-primary" />
          <h1 className="text-4xl md:text-5xl font-bold">Our Team</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Meet our expert mentors ready to help you succeed
        </p>
      </motion.div>

      {/* Search and Filter */}
      <div className="max-w-4xl mx-auto mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search mentors by name, role, or expertise..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Filter by Subject</p>
          <div className="flex flex-wrap gap-2">
            {allSubjects.map((subject) => (
              <Button
                key={subject}
                variant={selectedSubjects.includes(subject) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleSubject(subject)}
              >
                {subject}
              </Button>
            ))}
            {selectedSubjects.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedSubjects([])}
              >
                Clear
              </Button>
            )}
          </div>
        </div>

        {selectedSubjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 p-3 bg-primary/10 rounded-lg"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <p className="text-sm text-primary">
              Showing AI-recommended mentors for: {selectedSubjects.join(", ")}
            </p>
          </motion.div>
        )}
      </div>

      {/* Mentors Grid */}
      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Finding the best mentors for you...</p>
        </div>
      ) : filteredMentors.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMentors.map((mentor, index) => (
            <MentorCard key={mentor.id} mentor={mentor} />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No mentors found matching your criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}



