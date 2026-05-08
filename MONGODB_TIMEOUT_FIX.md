# 🔗 MongoDB Connection Timeout - Fix Guide

## ❌ Error You're Getting
```
Error: Operation `foods.insertOne()` buffering timed out after 10000ms
```

This means **MongoDB is not connecting**. Here's how to fix it:

---

## ✅ Step 1: Fix MongoDB Atlas IP Whitelist

This is the **#1 most common cause**.

### What to Do:

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Select your cluster (Cluster0)
3. Click **Network Access** (left sidebar)
4. Click **Add IP Address**
5. Select **Allow access from anywhere**
   - Or manually enter: `0.0.0.0/0`
6. Click **Confirm**

**Wait 5 minutes** for changes to propagate.

---

## ✅ Step 2: Verify MONGO_URI in Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click **Settings** → **Environment Variables**
4. Check that `MONGO_URI` is set to:
   ```
   mongodb+srv://adminShounak:Shounak151@cluster0.fh0vl1v.mongodb.net/smart_fridge
   ```
5. If missing or wrong, update it
6. **Redeploy**: `vercel --prod`

---

## ✅ Step 3: Check MongoDB Atlas Credentials

Make sure your MongoDB connection string is correct:

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Click **Connect** on your cluster
3. Choose **Drivers** → **Node.js**
4. Copy the connection string
5. Replace `<password>` with your actual password
6. Add database name: `smart_fridge`

**Final format should be:**
```
mongodb+srv://adminShounak:Shounak151@cluster0.fh0vl1v.mongodb.net/smart_fridge
```

---

## ✅ Step 4: Redeploy with Better Connection Handling

The backend has been updated to handle serverless connections better.

**Redeploy now:**
```bash
git add .
git commit -m "Fix MongoDB serverless connection handling"
git push
vercel --prod
```

**Wait 2-3 minutes** for deployment.

---

## 🧪 Step 5: Test the Connection

After redeploying, test with this URL:

```
https://your-vercel-domain.vercel.app/api/diagnostics
```

**Expected response:**
```json
{
  "database": {
    "connected": true,
    "state": "connected",
    "host": "cluster0.fh0vl1v.mongodb.net"
  },
  "environment": {
    "MONGO_URI": "✅ Set",
    "NODE_ENV": "production"
  }
}
```

**If still `"connected": false`:**
- Check IP whitelist again (give it 5 more minutes)
- Verify MONGO_URI spelling exactly
- Check database name is correct

---

## 🔍 Troubleshooting Checklist

- [ ] MongoDB Atlas IP Whitelist has `0.0.0.0/0`
- [ ] MONGO_URI is set in Vercel environment variables
- [ ] MONGO_URI format is correct (includes `smart_fridge` database name)
- [ ] Password doesn't have special characters (or is URL encoded)
- [ ] Cluster is running (not paused)
- [ ] Redeployed with `vercel --prod`
- [ ] Waited at least 2 minutes after redeploy
- [ ] Checked `/api/diagnostics` endpoint

---

## 📋 MongoDB Atlas IP Whitelist

**Most Common Issue:**

Your Vercel deployment can't connect because MongoDB is blocking the IP.

**Quick Fix:**
1. MongoDB Atlas Dashboard
2. **Network Access**
3. **Add IP Address** → `0.0.0.0/0` → **Confirm**

---

## 💡 Local Testing (Optional)

To test locally if it works:

```bash
npm run dev
```

Then test:
```
http://localhost:5000/api/health
```

Should show `"mongoConnected": true`

If local works but Vercel doesn't, it's definitely the IP whitelist.

---

## 🚀 After Everything Works

Once `/api/diagnostics` shows `"connected": true`:

1. Test adding food in your app
2. Open DevTools (F12)
3. Try add food function
4. Should work now! ✅

---

## 📞 Still Not Working?

Share:
1. Response from `/api/diagnostics`
2. MONGO_URI from environment variables (hide password)
3. Error message from browser console (F12)
4. MongoDB Atlas Network Access settings

Then we can pinpoint the exact issue!
