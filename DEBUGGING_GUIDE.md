# Debugging Frontend-Backend Connection Issues

## Current Issue
Food items are not being added to the database. Here's how to diagnose the problem.

## Step-by-Step Debugging

### 1. **Check Backend Health**

Open your browser's **Developer Console** (F12) and run:

```javascript
fetch("/api/health").then(r => r.json()).then(d => console.log(d))
```

**Expected output:**
```json
{
  "status": "ok",
  "message": "Backend Running",
  "mongoConnected": true,
  "environment": "production"
}
```

If `mongoConnected` is `false`, MongoDB is not connected.

---

### 2. **Check Browser Console for Errors**

1. Open Developer Tools (F12)
2. Go to **Console** tab
3. Try to add food item
4. Look for error messages like:
   - Network errors (red)
   - API errors (in response)
   - Missing fields errors

---

### 3. **Check Network Tab**

1. Open Developer Tools (F12)
2. Go to **Network** tab
3. Add a food item
4. Look for the request to `/api/food/add`
5. Check:
   - **Status**: Should be 200 (success) or 500 (server error)
   - **Response**: Should show the saved food object or error message
   - **Request Payload**: Should have name, quantity, purchaseDate, userId

---

### 4. **Common Issues & Solutions**

#### ❌ Issue: MongoDB Connection Failed

**Error message:** `mongoConnected: false`

**Solutions:**
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project → Settings → Environment Variables
3. Verify `MONGO_URI` is set correctly
4. Check MongoDB Atlas:
   - Verify connection string is correct
   - Add `0.0.0.0/0` to IP whitelist (Network Access)
   - Check database credentials

**Test locally:**
```bash
npm run dev
```
Then test `/api/health` at `http://localhost:5000/api/health`

---

#### ❌ Issue: API Nutrition Service Failing

**Error message:** May show food added but with 0 nutrition values

**Note:** If Nutrition API fails, food is STILL added but without nutrition data. This is expected behavior.

---

#### ❌ Issue: CORS Errors

**Error in console:** `Access to XMLHttpRequest blocked by CORS policy`

**This should be fixed,** but if you see it:
1. Check `vercel.json` has CORS configured
2. Make sure frontend is on same domain as API

---

#### ❌ Issue: 404 Not Found

**Error message:** `Route not found` or similar

**Solutions:**
1. Check API endpoint: Frontend calls `/api/food/add`
2. Verify `vercel.json` routing is correct
3. Check `api/index.js` has routes mounted correctly

---

### 5. **Testing the Add Food Endpoint Directly**

Open **Postman** or use `curl`:

```bash
curl -X POST http://localhost:5000/api/food/add \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Apple",
    "quantity": 5,
    "purchaseDate": "2024-05-09",
    "userId": "69ec3da07a68f3b4db0a183f"
  }'
```

**Expected response:**
```json
{
  "message": "Food added successfully ✅",
  "food": {
    "_id": "...",
    "name": "Apple",
    "quantity": 5,
    "purchaseDate": "2024-05-09T00:00:00.000Z",
    "expiryDate": "2024-05-12T00:00:00.000Z",
    "nutrition": { "calories": 0, "protein": 0, "fat": 0 }
  }
}
```

---

### 6. **Check Database Directly**

Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas):

1. Select your cluster
2. Click "Browse Collections"
3. Look for `foods` collection
4. Check if your food items are there

---

## 📋 Checklist

- [ ] Backend health check returns `mongoConnected: true`
- [ ] MONGO_URI environment variable is set in Vercel
- [ ] MongoDB Atlas IP whitelist includes `0.0.0.0/0`
- [ ] Frontend console shows no CORS errors
- [ ] Network tab shows `/api/food/add` returns 200 status
- [ ] MongoDB collection shows new food documents

---

## 🚀 If Everything is Working

1. Backend returns 200 status
2. MongoDB connected shows true
3. Food appears in database
4. Frontend shows success message

Then deployment is working! 🎉

---

## 💡 Need More Help?

Check these logs:

**Local development:**
```bash
npm run dev
# Watch console for errors
```

**Production (Vercel):**
1. Go to Vercel Dashboard
2. Select Project
3. Click "Deployments"
4. View latest deployment
5. Click "Functions" tab
6. View `api/index.js` logs

---

## Quick Test URL

Once deployed, test your backend health:
```
https://your-vercel-domain.vercel.app/api/health
```

Should return:
```json
{
  "status": "ok",
  "message": "Backend Running",
  "mongoConnected": true,
  "environment": "production"
}
```
