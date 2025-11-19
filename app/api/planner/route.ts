import { NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/openai";

export async function POST(request: NextRequest) {
  try {
    const { subjects, availableHours, goals } = await request.json();

    if (!subjects || !Array.isArray(subjects) || subjects.length === 0) {
      return NextResponse.json(
        { error: "Subjects array is required" },
        { status: 400 }
      );
    }

    if (!availableHours || typeof availableHours !== "number" || availableHours <= 0) {
      return NextResponse.json(
        { error: "Valid availableHours is required" },
        { status: 400 }
      );
    }

    const hoursPerDay = Math.floor(availableHours / 7);
    const prompt = `Create a 7-day study schedule for a student based on:
- Subjects: ${subjects.join(", ")}
- Available hours per week: ${availableHours} (approximately ${hoursPerDay} hours per day)
- Goals: ${goals || "General improvement"}

Requirements:
1. Distribute study time across all subjects evenly
2. Include variety - don't study the same subject multiple days in a row if possible
3. Include review sessions
4. Make it realistic and achievable

Format your response as a valid JSON object with this exact structure:
{
  "Monday": ["Subject1 - Xh", "Subject2 - Yh"],
  "Tuesday": ["Subject1 - Xh", "Subject3 - Yh"],
  "Wednesday": ["Subject2 - Xh", "Subject4 - Yh"],
  "Thursday": ["Subject1 - Xh", "Subject3 - Yh"],
  "Friday": ["Subject2 - Xh", "Review - Xh"],
  "Saturday": ["Subject3 - Xh", "Subject4 - Yh"],
  "Sunday": ["Review - Xh", "Rest"]
}

Only return the JSON object, no additional text.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert study planner. You create optimized, realistic study schedules. Always respond with valid JSON only.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 1500,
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
    let plan;
    try {
      plan = JSON.parse(responseText);
    } catch (parseError) {
      // If JSON parsing fails, try to extract JSON from the response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        plan = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("Failed to parse AI response as JSON");
      }
    }

    // Validate plan structure
    const days = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ];
    const validatedPlan: Record<string, string[]> = {};

    days.forEach((day) => {
      if (plan[day] && Array.isArray(plan[day])) {
        validatedPlan[day] = plan[day];
      } else {
        validatedPlan[day] = [];
      }
    });

    return NextResponse.json({ plan: validatedPlan });
  } catch (error: any) {
    console.error("Error in planner API:", error);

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

