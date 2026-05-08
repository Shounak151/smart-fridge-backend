# 🔧 Quick Diagnostic Checklist

## ⚡ First: Test Your Backend Connection

### Test 1: Is Backend Running?

Open your browser and visit:
```
https://your-vercel-domain.vercel.app/api/health
```

You should see:
```json
{
  "status": "ok",
  "message": "Backend Running",
  "mongoConnected": true,
  "environment": "production",
  "timestamp": "2024-05-09T..."
}
```

**If you get 404 or error:**
- Redeploy: `vercel --prod`
- Check vercel.json routing

---

### Test 2: Detailed Diagnostics

Visit:
```
https://your-vercel-domain.vercel.app/api/diagnostics
```

This shows:
- ✅ If MongoDB is connected
- ✅ If environment variables are set
- ✅ Backend status

---

## 🐛 Most Common Issues

### Issue 1: **mongoConnected: false**

**Cause:** Environment variable `MONGO_URI` not set in Vercel

**Fix:**
1. Go to Vercel Dashboard
2. Project → Settings → Environment Variables
3. Add:
   - **KEY**: `MONGO_URI`
   - **VALUE**: `mongodb+srv://adminShounak:Shounak151@cluster0.fh0vl1v.mongodb.net/smart_fridge`
4. Redeploy: `vercel --prod`

---

### Issue 2: **API returns error when adding food**

**Check in browser console (F12):**

```javascript
// Test the endpoint
fetch("/api/food/add", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "Apple",
    quantity: 5,
    purchaseDate: "2024-05-09",
    userId: "69ec3da07a68f3b4db0a183f"
  })
}).then(r => r.json()).then(d => console.log(d))
```

**If it returns error:**
- Check Network tab (F12) → click `/api/food/add` → Response tab
- Look for the detailed error message

---

### Issue 3: **"Cannot reach backend" error**

**Cause:** API routing issue or CORS problem

**Check:**
1. Frontend is calling `/api/*` (not `http://localhost...`)
2. `vercel.json` has correct routes

---

## ✅ Things to Verify

- [ ] `MONGO_URI` is set in Vercel environment variables
- [ ] MongoDB Atlas allows Vercel IPs (add `0.0.0.0/0` to IP whitelist)
- [ ] `vercel.json` is in project root
- [ ] `api/index.js` exists and exports app
- [ ] Frontend script.js has `const API = "/api";`
- [ ] No hardcoded `http://localhost:5000` URLs in frontend

---

## 🚀 After Each Fix

1. **Commit changes:**
   ```bash
   git add .
   git commit -m "Fix database connection"
   git push
   ```

2. **Redeploy:**
   ```bash
   vercel --prod
   ```

3. **Wait 1-2 minutes** for deployment

4. **Test again:**
   ```
   https://your-vercel-domain.vercel.app/api/health
   ```

---

## 📱 Test Add Food Flow

1. Open your deployed app in browser
2. Go to **Food Inventory** tab
3. Fill in form:
   - Name: "Apple"
   - Quantity: 5
   - Date: Today's date
4. Click "Add to Fridge"
5. Open DevTools (F12) Console
6. Look for console logs showing:
   - `📤 Sending food data...`
   - `📥 Response status: 200`
   - `✅ Food saved to DB`

If you see `Response status: 500`, check the error message.

---

## 🔗 View Your Deployment

**Vercel Dashboard:**
- Check build logs
- Check function logs
- Check environment variables

**MongoDB Atlas:**
- Go to Collections
- Check `foods` collection
- Verify documents are being added

---

## 📞 If Still Stuck

1. Provide the response from `/api/diagnostics`
2. Provide browser console errors (F12)
3. Provide `vercel.json` configuration
4. Provide the error from `/api/food/add` endpoint

Then we can identify the exact issue!
