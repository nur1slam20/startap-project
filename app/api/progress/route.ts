import { NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/openai";

export async function POST(request: NextRequest) {
  try {
    const {
      hoursStudied,
      completedTasks,
      topicsMastered,
      currentStreak,
      weeklyGoal,
      weeklyProgress,
    } = await request.json();

    if (
      typeof hoursStudied !== "number" ||
      typeof completedTasks !== "number" ||
      typeof topicsMastered !== "number"
    ) {
      return NextResponse.json(
        { error: "Invalid progress data" },
        { status: 400 }
      );
    }

    const goalProgress = weeklyGoal > 0 ? (weeklyProgress / weeklyGoal) * 100 : 0;
    const consistency = currentStreak > 0 ? Math.min(100, (currentStreak / 7) * 100) : 0;

    const prompt = `Analyze a student's learning progress and provide personalized, motivational feedback:

- Hours studied this week: ${hoursStudied}
- Tasks completed: ${completedTasks}
- Topics mastered: ${topicsMastered}
- Current streak: ${currentStreak} days
- Weekly goal progress: ${Math.round(goalProgress)}%
- Consistency score: ${Math.round(consistency)}%

Provide 2-4 personalized insights in a motivational, encouraging tone. Focus on:
1. What they're doing well
2. Areas for improvement
3. Specific actionable tips
4. Encouragement to keep going

Format as JSON array:
[
  {
    "type": "improvement|achievement|warning|tip",
    "message": "Your personalized insight here"
  }
]

Only return the JSON array, no additional text.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a motivational study coach. You provide encouraging, actionable feedback to help students improve. Always respond with valid JSON only.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.8,
      max_tokens: 800,
      response_format: { type: "json_object" },
    });

    const responseText = completion.choices[0].message.content;

    if (!responseText) {
      return NextResponse.json(
        { error: "No response from AI" },
        { status: 500 }
      );
    }

    // Parse JSON response
    let insights;
    try {
      const parsed = JSON.parse(responseText);
      // Handle both direct array and object with insights array
      insights = Array.isArray(parsed) ? parsed : parsed.insights || parsed.data || [];
    } catch (parseError) {
      // Fallback: create insights from analysis
      insights = [
        {
          type: goalProgress >= 80 ? "achievement" : goalProgress < 50 ? "warning" : "improvement",
          message: goalProgress >= 80
            ? `Great progress! You're at ${Math.round(goalProgress)}% of your weekly goal. Keep up the excellent work!`
            : goalProgress < 50
            ? `You're at ${Math.round(goalProgress)}% of your weekly goal. Let's create a plan to catch up!`
            : `You're making steady progress at ${Math.round(goalProgress)}% of your goal. Keep going!`,
        },
      ];
    }

    // Validate and format insights
    const validatedInsights = insights
      .filter((insight: any) => insight && insight.type && insight.message)
      .map((insight: any) => ({
        id: Date.now().toString() + Math.random(),
        type: insight.type,
        message: insight.message,
        timestamp: new Date(),
      }));

    return NextResponse.json({ insights: validatedInsights });
  } catch (error: any) {
    console.error("Error in progress API:", error);

    if (error.status === 429) {
      return NextResponse.json(
        { error: "OpenAI API rate limit exceeded. Please try again later." },
        { status: 429 }
      );
    }

    if (error.status === 401) {
      return NextResponse.json(
        { error: "OpenAI API key is invalid." },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}



