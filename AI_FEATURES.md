# AI Features Documentation

## 🧠 AI Chat Assistant

### Location
- **Page**: `/app/assistant/page.tsx`
- **Component**: `/components/ai/chat-interface.tsx`
- **Mock Logic**: `/lib/mockData.ts` → `getAIResponse()`

### Features
- Interactive chat UI with message bubbles
- Mock AI responses based on keywords:
  - "schedule" / "plan" → Study plan suggestions
  - "exam" / "test" → Exam preparation tips
  - "help" / "how" → General help
  - "math" / "mathematics" → Math-specific help
  - "time" / "manage" → Time management tips
- Reset chat functionality
- Smooth animations with Framer Motion
- Floating assistant button on all pages

### Usage
```typescript
// Mock response logic in lib/mockData.ts
export function getAIResponse(input: string): string {
  // Keyword-based responses
  // TODO: Replace with OpenAI API call
}
```

### Future Integration
```typescript
// app/api/assistant/route.ts
// TODO: Integrate with OpenAI API
// const response = await openai.chat.completions.create({...});
```

---

## 📅 Smart Study Planner

### Location
- **Page**: `/app/planner/page.tsx`
- **Component**: `/components/ai/study-plan-generator.tsx`
- **Mock Logic**: `/lib/mockData.ts` → `generateStudyPlan()`

### Features
- Form to input:
  - Subjects (multiple)
  - Available hours per week
  - Learning goals (optional)
- AI-generated weekly study plan
- Display plan in card grid (Monday-Friday)
- Regenerate plan button
- Download PDF button (TODO)

### Usage
```typescript
// Generate plan from user input
const plan = generateStudyPlan({
  subjects: ["Math", "Physics"],
  availableHours: 20,
  goals: "Prepare for exams"
});
```

### Future Integration
```typescript
// app/api/planner/route.ts
// TODO: Use AI to optimize schedule based on:
// - Subject difficulty
// - Learning style
// - Optimal study times
// - Goal priorities
```

---

## 🎯 Personalized Insights

### Location
- **Page**: `/app/progress/page.tsx`
- **Component**: `/components/ai/ai-insights.tsx`
- **Mock Logic**: `/lib/mockData.ts` → `generateAIInsights()`

### Features
- AI-generated insights based on progress stats:
  - **Improvement**: Consistency improvements
  - **Achievement**: Goal milestones
  - **Warning**: Low progress alerts
  - **Tip**: Study recommendations
- Color-coded insight cards
- Real-time feedback

### Usage
```typescript
// Generate insights from stats
const insights = generateAIInsights({
  hoursStudied: 28.5,
  completedTasks: 45,
  topicsMastered: 12,
  currentStreak: 7,
  weeklyGoal: 15,
  weeklyProgress: 10,
});
```

---

## 🎨 Floating AI Assistant

### Location
- **Component**: `/components/ai/floating-assistant.tsx`
- **Integration**: `/app/layout.tsx`

### Features
- Floating button in bottom-right corner
- Opens chat modal on all pages
- Responsive design (mobile & desktop)
- Smooth animations

---

## 📁 File Structure

```
/lib
  mockData.ts          - Mock AI logic and data

/components/ai/
  chat-interface.tsx   - Main chat UI
  chat-message.tsx     - Message bubble component
  study-plan-generator.tsx - Plan generation form
  ai-insights.tsx      - Progress insights component
  floating-assistant.tsx - Floating button component

/app/api/
  assistant/route.ts   - API stub for chat
  planner/route.ts     - API stub for planner
```

---

## 🔄 Integration Steps

### 1. OpenAI API Integration

**For Chat Assistant:**
```typescript
// In app/api/assistant/route.ts
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const response = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [
    { role: "system", content: "You are a helpful study assistant." },
    ...conversationHistory,
    { role: "user", content: message },
  ],
});
```

**For Study Planner:**
```typescript
// In app/api/planner/route.ts
// Use AI to optimize study schedule
const optimizedPlan = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [
    { role: "system", content: "You are an expert study planner." },
    { role: "user", content: `Create a study plan for: ${JSON.stringify(input)}` },
  ],
});
```

### 2. Environment Variables

Create `.env.local`:
```env
OPENAI_API_KEY=your_api_key_here
```

### 3. Update Mock Functions

Replace mock functions in `/lib/mockData.ts` with API calls:
- `getAIResponse()` → API call
- `generateStudyPlan()` → AI-optimized plan
- `generateAIInsights()` → AI analysis

---

## 🧪 Testing

### Test Chat Responses
1. Go to `/assistant`
2. Try keywords: "schedule", "exam", "help", "math", "time"
3. Verify appropriate responses

### Test Study Planner
1. Go to `/planner`
2. Add subjects: "Math", "Physics", "English"
3. Set hours: 20
4. Generate plan
5. Verify 5-day schedule

### Test AI Insights
1. Go to `/progress`
2. Scroll to "AI Insights" section
3. Verify insights based on mock stats

---

## 📝 TODO Checklist

- [ ] Integrate OpenAI API in `/app/api/assistant/route.ts`
- [ ] Integrate AI planner in `/app/api/planner/route.ts`
- [ ] Add streaming responses for chat
- [ ] Implement PDF download for study plans
- [ ] Add user authentication
- [ ] Store chat history in database
- [ ] Add rate limiting
- [ ] Implement error handling
- [ ] Add loading states
- [ ] Add analytics tracking

---

## 🚀 Next Steps

1. **Set up OpenAI account** and get API key
2. **Install OpenAI SDK**: `npm install openai`
3. **Update environment variables**
4. **Replace mock functions** with API calls
5. **Test with real AI responses**
6. **Add error handling** and loading states
7. **Implement streaming** for better UX
8. **Add authentication** for user-specific data



