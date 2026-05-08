# Vercel Environment Variables Setup Guide

## How to Add Environment Variables in Vercel

### Step-by-Step Instructions:

1. **Go to Vercel Dashboard**
   - Visit: https://vercel.com/dashboard

2. **Select Your Project**
   - Click on your NexaFridge project

3. **Open Settings**
   - Click on "Settings" tab at the top

4. **Go to Environment Variables**
   - In the left sidebar, click "Environment Variables"

5. **Add New Variables**
   - Click the "Add New" button
   - Fill in the key-value pairs:

### Environment Variables to Add:

| KEY | VALUE |
|-----|-------|
| `MONGO_URI` | `mongodb+srv://adminShounak:Shounak151@cluster0.fh0vl1v.mongodb.net/smart_fridge` |

### Optional (if using other services):

| KEY | VALUE |
|-----|-------|
| `GEMINI_API_KEY` | Your Gemini API key |
| `FAST2SMS_API_KEY` | Your Fast2SMS API key |
| `JWT_SECRET` | Your JWT secret |
| `NODE_ENV` | `production` |

---

## Adding Variables in Vercel UI:

1. Click **"Add New"** button
2. Enter **KEY**: `MONGO_URI`
3. Enter **VALUE**: `mongodb+srv://adminShounak:Shounak151@cluster0.fh0vl1v.mongodb.net/smart_fridge`
4. Select scope: **Production** (or all environments)
5. Click **"Save"**
6. Wait for deployment to complete

---

## Verification:

After adding the variables:
- Vercel will automatically redeploy your project
- Check the **Deployments** tab to ensure it succeeded
- Visit your live URL to test

---

## Troubleshooting:

- **Database connection errors?** 
  - Verify `MONGO_URI` is correct
  - Check MongoDB Atlas allows Vercel IPs (IP Whitelist)
  - Use `0.0.0.0/0` for now if needed

- **Variables not working?**
  - Make sure you saved them
  - Trigger a redeployment
  - Clear browser cache

---

## Local Development:

Your `.env` file already contains:
```
MONGO_URI=mongodb+srv://adminShounak:Shounak151@cluster0.fh0vl1v.mongodb.net/smart_fridge
```

This is used when running locally with `npm run dev`
