# OpenAI API Integration Guide

## 🚀 Quick Setup

### 1. Install Dependencies

```bash
npm install
```

This will install the `openai` package (v4.28.0) along with other dependencies.

### 2. Get OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up or log in
3. Create a new API key
4. Copy the key (it starts with `sk-...`)

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
OPENAI_API_KEY=sk-your-api-key-here
```

**Important**: Never commit `.env.local` to git! It's already in `.gitignore`.

### 4. Start the Development Server

```bash
npm run dev
```

## 📁 API Routes

### `/api/assistant` - AI Chat

**Method**: POST

**Request Body**:
```json
{
  "message": "Help me with math",
  "conversationHistory": [
    { "role": "user", "content": "Hello" },
    { "role": "assistant", "content": "Hi! How can I help?" }
  ]
}
```

**Response**:
```json
{
  "reply": "I'd be happy to help you with math!",
  "timestamp": "2025-01-20T10:00:00.000Z"
}
```

**Features**:
- Uses `gpt-4o-mini` model
- Rate limiting: 1 request per 3 seconds
- Conversation history support
- Error handling

### `/api/planner` - Study Plan Generator

**Method**: POST

**Request Body**:
```json
{
  "subjects": ["Math", "Physics", "English"],
  "availableHours": 20,
  "goals": "Prepare for final exams"
}
```

**Response**:
```json
{
  "plan": {
    "Monday": ["Math - 2h", "Physics - 1h"],
    "Tuesday": ["English - 1h", "Math - 2h"],
    ...
  }
}
```

**Features**:
- AI-optimized 7-day schedule
- JSON response format
- Validates and structures response

### `/api/progress` - AI Insights

**Method**: POST

**Request Body**:
```json
{
  "hoursStudied": 28.5,
  "completedTasks": 45,
  "topicsMastered": 12,
  "currentStreak": 7,
  "weeklyGoal": 15,
  "weeklyProgress": 10
}
```

**Response**:
```json
{
  "insights": [
    {
      "type": "improvement",
      "message": "You've improved your consistency by 12% this week!"
    },
    ...
  ]
}
```

**Features**:
- Personalized motivational feedback
- Multiple insight types (improvement, achievement, warning, tip)
- JSON response format

## 🔧 Configuration

### Model Selection

Currently using `gpt-4o-mini` for cost efficiency. To change:

**In `/lib/openai.ts`**:
```typescript
export async function createChatCompletion(
  messages: ...,
  model: string = "gpt-4" // Change here
)
```

**Available models**:
- `gpt-4o-mini` - Fast, cost-effective (default)
- `gpt-4o` - More capable
- `gpt-4-turbo` - Latest GPT-4
- `gpt-3.5-turbo` - Cheaper alternative

### Rate Limiting

Rate limiting is configured in `/app/api/assistant/route.ts`:

```typescript
const RATE_LIMIT_WINDOW = 3000; // 3 seconds
const MAX_REQUESTS = 1;
```

**For production**, use Redis or a proper rate limiting service.

## 🐛 Troubleshooting

### Error: "OPENAI_API_KEY is not set"

**Solution**: Make sure `.env.local` exists and contains:
```
OPENAI_API_KEY=sk-your-key-here
```

Then restart the dev server.

### Error: "OpenAI API key is invalid"

**Solution**: 
1. Check your API key is correct
2. Verify it's active on OpenAI platform
3. Check your account has credits

### Error: "Rate limit exceeded"

**Solution**: 
- Wait 3 seconds between requests
- For production, increase rate limit or use Redis

### Error: "Failed to parse AI response as JSON"

**Solution**: 
- The AI sometimes returns non-JSON. The code has fallback parsing.
- If persistent, check the prompt in the API route.

## 💰 Cost Management

### Current Usage

- **Model**: `gpt-4o-mini`
- **Estimated cost**: ~$0.15 per 1M input tokens, $0.60 per 1M output tokens
- **Typical chat**: ~$0.001-0.01 per conversation
- **Typical plan**: ~$0.01-0.02 per generation

### Monitoring

1. Check usage at [OpenAI Usage Dashboard](https://platform.openai.com/usage)
2. Set up billing alerts
3. Consider caching responses for common queries

### Optimization Tips

1. **Use `gpt-4o-mini`** for most tasks (current)
2. **Limit `max_tokens`** to reduce costs
3. **Cache common responses** (e.g., study plans)
4. **Use streaming** for better UX (future enhancement)

## 🔒 Security

### Best Practices

1. ✅ **Never commit `.env.local`** (already in `.gitignore`)
2. ✅ **Use environment variables** for API keys
3. ✅ **Rate limiting** prevents abuse
4. ✅ **Input validation** in API routes
5. ✅ **Error handling** doesn't expose sensitive info

### Production Checklist

- [ ] Use secure environment variable management (Vercel, AWS Secrets)
- [ ] Implement proper authentication
- [ ] Add request logging
- [ ] Set up monitoring/alerts
- [ ] Use Redis for rate limiting
- [ ] Add CORS restrictions if needed

## 📚 Next Steps

### Optional Enhancements

1. **Streaming Responses**
   ```typescript
   const stream = await openai.chat.completions.create({
     model: "gpt-4o-mini",
     messages: [...],
     stream: true,
   });
   ```

2. **Response Caching**
   - Cache common queries
   - Use Redis or in-memory cache

3. **User Authentication**
   - Add user-specific conversation history
   - Store in database

4. **Analytics**
   - Track API usage
   - Monitor costs
   - User engagement metrics

## 🧪 Testing

### Test Chat

1. Go to `/assistant`
2. Send a message: "Help me create a study plan"
3. Verify AI response appears

### Test Planner

1. Go to `/planner`
2. Add subjects: "Math", "Physics"
3. Set hours: 20
4. Click "Generate Study Plan"
5. Verify 7-day schedule appears

### Test Progress

1. Go to `/progress`
2. Scroll to "AI Insights"
3. Verify personalized insights appear

## 📞 Support

If you encounter issues:

1. Check OpenAI API status: https://status.openai.com/
2. Review error messages in browser console
3. Check server logs in terminal
4. Verify API key is valid and has credits

---

**Ready to use!** Your StudyMind app is now connected to OpenAI API. 🎉



