// Mock data for AI features
// TODO: Replace with real API calls to OpenAI or local LLM

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface StudyPlan {
  [key: string]: string[]; // Day -> Array of subjects with hours
}

export interface StudyPlanInput {
  subjects: string[];
  availableHours: number;
  goals: string;
}

export interface ProgressStats {
  hoursStudied: number;
  completedTasks: number;
  topicsMastered: number;
  currentStreak: number;
  weeklyGoal: number;
  weeklyProgress: number;
}

export interface AIInsight {
  id: string;
  type: "improvement" | "warning" | "achievement" | "tip";
  message: string;
  timestamp: Date;
}

// Mock AI response logic
export function getAIResponse(input: string): string {
  const lowerInput = input.toLowerCase();

  if (lowerInput.includes("schedule") || lowerInput.includes("plan")) {
    return "Here's a sample study plan for you:\n\nMonday: Math (2h), Physics (1h)\nTuesday: English (1h), CS (2h)\nWednesday: Math (2h), Chemistry (1h)\nThursday: Physics (2h), English (1h)\nFriday: CS (2h), Review (1h)\n\nWould you like me to adjust anything?";
  }

  if (lowerInput.includes("exam") || lowerInput.includes("test")) {
    return "Let's focus on your exam topics step by step. I recommend:\n\n1. Review key concepts (30 min)\n2. Practice problems (1h)\n3. Take a mock test (1h)\n4. Review mistakes (30 min)\n\nWhat subject are you preparing for?";
  }

  if (lowerInput.includes("help") || lowerInput.includes("how")) {
    return "I'm your StudyMind assistant! I can help you with:\n\n• Creating personalized study plans\n• Explaining complex topics\n• Tracking your progress\n• Preparing for exams\n\nWhat would you like to work on today?";
  }

  if (lowerInput.includes("math") || lowerInput.includes("mathematics")) {
    return "Great! Let's work on Math. I can help you with:\n\n• Algebra and equations\n• Geometry and trigonometry\n• Calculus basics\n• Problem-solving strategies\n\nWhat specific topic would you like to focus on?";
  }

  if (lowerInput.includes("time") || lowerInput.includes("manage")) {
    return "Time management is key! Here are some tips:\n\n• Use the Pomodoro technique (25 min study, 5 min break)\n• Prioritize difficult subjects first\n• Review daily for 15 minutes\n• Plan your week in advance\n\nWould you like me to create a schedule for you?";
  }

  // Default response
  return "I'm your StudyMind assistant! I can help with study plans, explanations, and tracking your progress. What topic would you like to master today?";
}

// Mock study plan generator
export function generateStudyPlan(input: StudyPlanInput): StudyPlan {
  const { subjects, availableHours, goals } = input;
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const plan: StudyPlan = {};

  // Simple distribution logic
  const hoursPerSubject = Math.floor(availableHours / subjects.length);
  const remainingHours = availableHours % subjects.length;

  days.forEach((day, dayIndex) => {
    plan[day] = [];
    subjects.forEach((subject, subjectIndex) => {
      const dayIndexForSubject = (dayIndex + subjectIndex) % subjects.length;
      if (dayIndexForSubject < subjects.length) {
        let hours = hoursPerSubject;
        if (subjectIndex < remainingHours) {
          hours += 1;
        }
        if (hours > 0) {
          plan[day].push(`${subject} - ${hours}h`);
        }
      }
    });
  });

  return plan;
}

// Mock progress stats
export const mockProgressStats: ProgressStats = {
  hoursStudied: 28.5,
  completedTasks: 45,
  topicsMastered: 12,
  currentStreak: 7,
  weeklyGoal: 15,
  weeklyProgress: 10,
};

// Mock AI insights
export function generateAIInsights(stats: ProgressStats): AIInsight[] {
  const insights: AIInsight[] = [];

  // Consistency improvement
  if (stats.currentStreak >= 5) {
    insights.push({
      id: "1",
      type: "improvement",
      message: `You've improved your consistency by 12% this week. Keep going! Your ${stats.currentStreak}-day streak is impressive!`,
      timestamp: new Date(),
    });
  }

  // Goal progress
  const goalProgress = (stats.weeklyProgress / stats.weeklyGoal) * 100;
  if (goalProgress >= 80) {
    insights.push({
      id: "2",
      type: "achievement",
      message: `Great progress! You're at ${Math.round(goalProgress)}% of your weekly goal. You're on track!`,
      timestamp: new Date(),
    });
  } else if (goalProgress < 50) {
    insights.push({
      id: "3",
      type: "warning",
      message: `You're at ${Math.round(goalProgress)}% of your weekly goal. Let's create a plan to catch up!`,
      timestamp: new Date(),
    });
  }

  // Study time insight
  if (stats.hoursStudied > 20) {
    insights.push({
      id: "4",
      type: "tip",
      message: `You've studied ${stats.hoursStudied} hours this week. Consider taking short breaks to maintain focus!`,
      timestamp: new Date(),
    });
  }

  // Topics mastered
  if (stats.topicsMastered >= 10) {
    insights.push({
      id: "5",
      type: "achievement",
      message: `Congratulations! You've mastered ${stats.topicsMastered} topics. That's excellent progress!`,
      timestamp: new Date(),
    });
  }

  return insights;
}



