# Vercel Deployment Guide - NexaFridge

Your project has been restructured for Vercel serverless deployment. Here's what changed and how to deploy.

## Project Structure Changes

```
project-root/
├── api/
│   └── index.js              ← Serverless function entry point
├── frontend/                 ← React + Vite app
│   ├── dist/                 ← Built frontend (auto-generated)
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── models/
├── routes/
├── controllers/
├── config/
├── services/
├── utils/
├── package.json              ← Updated with build commands
├── vercel.json               ← Vercel configuration (NEW)
└── server.js                 ← (Keep for local development reference)
```

## Key Changes

1. **New `api/index.js`**: Exports the Express app as a serverless function
2. **Updated `package.json`**: Build scripts now handle both backend and frontend
3. **New `vercel.json`**: Configures Vercel to:
   - Build the frontend with Vite
   - Route API calls to `/api/*`
   - Serve static frontend files
   - Set cache headers appropriately

## Setup Instructions

### 1. Prepare Environment Variables

Create a `.env` file in the root directory with:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
GEMINI_API_KEY=your_gemini_api_key
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
FAST2SMS_API_KEY=your_fast2sms_key
```

### 2. Test Locally

```bash
# Install dependencies
npm install
cd frontend && npm install && cd ..

# Run backend (dev mode)
npm run dev

# In another terminal, run frontend
npm run dev:frontend
```

### 3. Deploy to Vercel

#### Option A: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from project root
vercel

# Follow the prompts and add environment variables when asked
```

#### Option B: Using GitHub (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" → Import from Git
4. Select your repository
5. In "Build & Development Settings":
   - **Framework Preset**: Other
   - **Build Command**: `cd frontend && npm install && npm run build && cd ..`
   - **Output Directory**: `frontend/dist`
   - **Install Command**: `npm install && cd frontend && npm install && cd ..`
6. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Your JWT secret
   - Add any other needed secrets
7. Click "Deploy"

## Important Notes

### Database Connection
- MongoDB connection pool will be handled in serverless functions
- Make sure `MONGODB_URI` is set in Vercel environment variables
- The database connection may need to be optimized for serverless (short timeouts)

### API Base URL for Frontend

Update your frontend's API calls to use:
```javascript
// For production
const API_URL = process.env.NODE_ENV === 'production' 
  ? '/api' 
  : 'http://localhost:5000/api'
```

### Vercel Limits

- **Function Timeout**: 60 seconds (for Pro plan, 10 seconds for free)
- **Memory**: 1024 MB per function
- Adjust in `vercel.json` if needed:
  ```json
  "functions": {
    "api/index.js": {
      "memory": 1024,
      "maxDuration": 60
    }
  }
  ```

### Cold Starts

Serverless functions may have cold start delays. Consider:
- Keeping dependencies minimal
- Using lazy loading for heavy imports
- Implementing request caching

## Troubleshooting

### Build Fails
- Check that all dependencies in `package.json` are correct
- Ensure frontend build succeeds locally: `cd frontend && npm run build`

### API Routes Not Working
- Verify all routes import correctly (paths changed to `../routes/`)
- Check that environment variables are set in Vercel

### Database Connection Issues
- Verify `MONGODB_URI` is correct
- Check MongoDB allows Vercel IPs (use 0.0.0.0/0 in IP whitelist for development)
- Check connection pool limits

### Static Files Not Serving
- Ensure frontend builds to `frontend/dist/`
- Check `vercel.json` rewrites are correct

## Local Development

You can still run the project locally using the old method:
```bash
# Terminal 1: Backend
npm run dev

# Terminal 2: Frontend
npm run dev:frontend
```

Or keep using `node server.js` if you prefer the original setup for local development.

## Monitoring

After deployment:
1. Check Vercel dashboard for build logs
2. Monitor function execution time and errors
3. Set up error alerts in Vercel dashboard

---

**Questions?** Check the [Vercel Docs](https://vercel.com/docs) or [Next.js/Node.js](https://vercel.com/docs/functions/serverless-functions)
