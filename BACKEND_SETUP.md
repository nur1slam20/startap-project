# Backend Setup Guide

## 🚀 Quick Start

### 1. Install Backend Dependencies

```bash
cd server
npm install
```

### 2. Configure Environment Variables

Create `server/.env` file:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/studymind
JWT_SECRET=your-super-secret-jwt-key-change-in-production
OPENAI_API_KEY=your-openai-api-key-here
FRONTEND_URL=http://localhost:3000
```

### 3. Start MongoDB

**Local MongoDB:**
```bash
# Install MongoDB locally or use Docker
docker run -d -p 27017:27017 mongo
```

**MongoDB Atlas (Cloud):**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string
4. Update `MONGO_URI` in `.env`

### 4. Start Backend Server

```bash
cd server
npm run dev
```

Server will run on `http://localhost:5000`

### 5. Configure Frontend

Create `.env.local` in root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 📁 Backend Structure

```
/server
  /models
    User.js          - User model
    Report.js        - Report model
    Insight.js       - Insight model
    Sprint.js        - Sprint model
  /routes
    auth.js          - Authentication routes
    reports.js       - Report upload/management
    insights.js      - AI insights generation
    sprints.js       - Sprint management
    users.js         - User profile
  /middleware
    auth.js          - JWT authentication
  /config
    multer.js        - File upload configuration
  server.js          - Main server file
```

## 🔐 API Endpoints

### Authentication

**POST** `/api/auth/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**POST** `/api/auth/login`
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**GET** `/api/auth/me` (requires token)

### Reports

**POST** `/api/reports/upload` (requires token)
- FormData with `file` field
- Optional `title` field

**GET** `/api/reports` (requires token)
- Returns all user reports

**GET** `/api/reports/:id` (requires token)
- Returns single report

**DELETE** `/api/reports/:id` (requires token)

### Insights

**POST** `/api/insights/generate` (requires token)
```json
{
  "text": "Report content...",
  "reportId": "optional",
  "type": "report|general"
}
```

**GET** `/api/insights` (requires token)
- Query params: `sprintId`, `type`, `limit`

### Sprints

**POST** `/api/sprints` (requires token)
```json
{
  "name": "Sprint 1",
  "startDate": "2025-01-01",
  "endDate": "2025-01-07",
  "metrics": {}
}
```

**GET** `/api/sprints` (requires token)
**GET** `/api/sprints/:id` (requires token)
**PATCH** `/api/sprints/:id/metrics` (requires token)
**DELETE** `/api/sprints/:id` (requires token)

### Users

**GET** `/api/users/profile` (requires token)
**PATCH** `/api/users/profile` (requires token)

## 🔌 Frontend Integration

The frontend uses `lib/api.ts` as a centralized API client:

```typescript
import { api } from "@/lib/api";

// Register
await api.register({ name, email, password });

// Login
await api.login({ email, password });

// Upload report
await api.uploadReport(file, title);

// Generate insights
await api.generateInsights({ text, reportId, type: "report" });
```

## 🗄️ Database Schema

### User
- name, email, password (hashed)
- role (student/mentor/admin)
- preferences

### Report
- userId, title, fileName, fileUrl
- fileSize, fileType, content
- analysis (summary, keyPoints, recommendations, insights, score)
- status

### Insight
- userId, sprintId
- type, title, message
- source (ai/system/manual)
- metadata

### Sprint
- userId, name, startDate, endDate
- metrics (consultations, tasksCompleted, hoursStudied, etc.)
- status

## 🚢 Deployment

### Backend (Railway/Render)

1. Push code to GitHub
2. Connect repository to Railway/Render
3. Set environment variables:
   - `MONGO_URI` (MongoDB Atlas connection string)
   - `JWT_SECRET` (strong random string)
   - `OPENAI_API_KEY`
   - `FRONTEND_URL` (your frontend URL)
4. Deploy

### Frontend (Vercel)

1. Connect GitHub repository
2. Set environment variable:
   - `NEXT_PUBLIC_API_URL` (your backend URL)
3. Deploy

### MongoDB Atlas

1. Create free cluster
2. Create database user
3. Whitelist IP addresses (0.0.0.0/0 for development)
4. Get connection string
5. Update `MONGO_URI` in backend `.env`

## 🧪 Testing

### Test Authentication

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

### Test File Upload

```bash
curl -X POST http://localhost:5000/api/reports/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@report.pdf" \
  -F "title=My Report"
```

## 🔒 Security Notes

- Change `JWT_SECRET` in production
- Use strong passwords
- Enable HTTPS in production
- Validate file uploads
- Rate limit API endpoints
- Sanitize user inputs
- Use environment variables for secrets

## 📝 Next Steps

1. ✅ Backend setup complete
2. ✅ API routes created
3. ✅ Database models defined
4. ✅ Authentication implemented
5. ⏳ Connect frontend components
6. ⏳ Add error handling
7. ⏳ Add rate limiting
8. ⏳ Add logging
9. ⏳ Deploy to production

---

**Status**: ✅ Backend is ready! Connect frontend components to use real API.



