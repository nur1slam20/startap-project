# Deployment Guide

## 🚀 Production Deployment

### Prerequisites

- GitHub account
- MongoDB Atlas account (free tier available)
- OpenAI API key
- Railway/Render account (for backend)
- Vercel account (for frontend)

## 📦 Step 1: MongoDB Atlas Setup

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster (M0)
3. Create database user
4. Whitelist IP: `0.0.0.0/0` (for development) or your server IP
5. Get connection string:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/studymind
   ```

## 🔧 Step 2: Backend Deployment (Railway)

### Option A: Railway

1. Go to https://railway.app
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Add environment variables:
   ```
   PORT=5000
   NODE_ENV=production
   MONGO_URI=mongodb+srv://...
   JWT_SECRET=your-strong-random-secret
   OPENAI_API_KEY=sk-...
   FRONTEND_URL=https://your-frontend.vercel.app
   ```
5. Set root directory: `server`
6. Build command: `npm install`
7. Start command: `npm start`
8. Deploy!

### Option B: Render

1. Go to https://render.com
2. Create "Web Service"
3. Connect GitHub repository
4. Settings:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
5. Add environment variables (same as Railway)
6. Deploy!

**Backend URL**: `https://your-backend.railway.app` or `https://your-backend.onrender.com`

## 🎨 Step 3: Frontend Deployment (Vercel)

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import GitHub repository
4. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: `.` (root)
5. Environment Variables:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend.railway.app/api
   ```
6. Deploy!

**Frontend URL**: `https://your-app.vercel.app`

## ✅ Step 4: Update Backend CORS

After frontend is deployed, update backend `FRONTEND_URL`:

```
FRONTEND_URL=https://your-app.vercel.app
```

Redeploy backend.

## 🔐 Step 5: Security Checklist

- [ ] Change `JWT_SECRET` to strong random string
- [ ] Use HTTPS (automatic on Vercel/Railway)
- [ ] Set MongoDB IP whitelist to production IPs only
- [ ] Enable MongoDB authentication
- [ ] Review environment variables
- [ ] Test authentication flow
- [ ] Test file uploads
- [ ] Test AI features

## 📊 Step 6: Monitoring

### Backend Logs
- Railway: Dashboard → Logs
- Render: Dashboard → Logs

### Frontend Analytics
- Vercel Analytics (optional)
- Add error tracking (Sentry, etc.)

## 🧪 Step 7: Testing Production

1. **Test Authentication**
   - Register new user
   - Login
   - Check token storage

2. **Test File Upload**
   - Upload report
   - Verify file storage
   - Check AI analysis

3. **Test AI Features**
   - Chat assistant
   - Study planner
   - Progress insights

4. **Test Database**
   - Verify data persistence
   - Check user creation
   - Verify report storage

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error**
- Check connection string
- Verify IP whitelist
- Check credentials

**OpenAI API Errors**
- Verify API key
- Check account credits
- Review rate limits

**File Upload Issues**
- Check `uploads/` directory exists
- Verify file permissions
- Check file size limits

### Frontend Issues

**API Connection Error**
- Verify `NEXT_PUBLIC_API_URL`
- Check CORS settings
- Test backend health endpoint

**Authentication Issues**
- Check token storage
- Verify JWT_SECRET matches
- Check token expiration

## 📈 Scaling

### Database
- Upgrade MongoDB Atlas tier
- Add indexes for performance
- Enable connection pooling

### Backend
- Add Redis for caching
- Implement rate limiting
- Add load balancing

### Frontend
- Enable CDN (Vercel automatic)
- Optimize images
- Add caching headers

## 🔄 CI/CD (Optional)

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 📝 Environment Variables Summary

### Backend (.env)
```
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://...
JWT_SECRET=strong-random-secret
OPENAI_API_KEY=sk-...
FRONTEND_URL=https://your-app.vercel.app
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=https://your-backend.railway.app/api
```

## 🎯 Post-Deployment

1. ✅ Test all features
2. ✅ Monitor error logs
3. ✅ Check API response times
4. ✅ Verify database connections
5. ✅ Test file uploads
6. ✅ Monitor OpenAI usage
7. ✅ Set up alerts (optional)

---

**Your StudyMind platform is now live!** 🚀



