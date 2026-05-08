# Vercel Deployment Checklist

## ✅ What I've Done

- [x] Created `api/index.js` - Serverless function entry point
- [x] Created `vercel.json` - Vercel configuration for routing & builds
- [x] Updated `package.json` - New build & start scripts
- [x] Updated `frontend/script.js` - Dynamic API URL for dev & production
- [x] Created deployment guide - `VERCEL_DEPLOYMENT_GUIDE.md`

## 📋 New Project Structure

```
smart-fridge-backend/
├── api/
│   └── index.js                  ← NEW: Serverless function
├── frontend/
│   ├── src/
│   ├── dist/                    ← Built during deploy
│   └── package.json
├── models/
├── routes/
├── controllers/
├── config/
├── services/
├── package.json                 ← Updated
├── vercel.json                  ← NEW: Vercel config
├── VERCEL_DEPLOYMENT_GUIDE.md   ← NEW: Deployment guide
└── server.js                    ← Keep as reference
```

## 🚀 Quick Start

### Local Development
```bash
# Terminal 1: Start Backend
npm install
npm run dev

# Terminal 2: Start Frontend  
cd frontend && npm install
npm run dev
```

### Deploy to Vercel

1. **Create `.env` file** in project root:
   ```
   MONGODB_URI=your_mongodb_url
   JWT_SECRET=your_secret
   GEMINI_API_KEY=your_gemini_key
   TWILIO_ACCOUNT_SID=your_twilio_sid
   TWILIO_AUTH_TOKEN=your_twilio_token
   FAST2SMS_API_KEY=your_api_key
   ```

2. **Push to GitHub** (if using GitHub integration)

3. **Deploy via:**
   - **Option A**: Vercel CLI
     ```bash
     npm install -g vercel
     vercel
     ```
   - **Option B**: GitHub (recommended)
     - Go to vercel.com
     - Import repository from GitHub
     - Add environment variables
     - Deploy!

## 📝 Key Points

- ✅ Backend APIs route to: `/api/*`
- ✅ Frontend served from: `/frontend/dist/`
- ✅ API URL auto-detects dev vs production
- ✅ Database connection handles serverless
- ✅ Static assets cached (JS/CSS)
- ✅ API calls not cached

## 🔗 Files to Know

- **Backend entry**: [api/index.js](api/index.js)
- **Vercel config**: [vercel.json](vercel.json)
- **Full guide**: [VERCEL_DEPLOYMENT_GUIDE.md](VERCEL_DEPLOYMENT_GUIDE.md)
- **Scripts**: [package.json](package.json)
- **API calls**: [frontend/script.js](frontend/script.js) - Now uses dynamic URL

## ⚠️ Important

1. Make sure `.env` has all required secrets
2. MongoDB whitelist Vercel IPs (or use 0.0.0.0/0 for now)
3. Test locally first with `npm run dev`
4. Check Vercel build logs if deployment fails
5. Monitor cold starts and performance in Vercel dashboard

---

**Ready to deploy?** Follow the [Full Deployment Guide](VERCEL_DEPLOYMENT_GUIDE.md)
