"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { ChatInterface } from "@/components/ai/chat-interface";

// TODO: integrate OpenAI API here
// TODO: add message history persistence
// TODO: implement streaming responses
// TODO: add user authentication for chat history

export default function AssistantPage() {
  return (
    <div className="container px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-2">AI Study Assistant</h1>
        <p className="text-muted-foreground">
          Get personalized explanations and study guidance
        </p>
      </motion.div>

      <Card className="h-[calc(100vh-16rem)] max-h-[800px]">
        <ChatInterface />
      </Card>
    </div>
  );
}

