# 🚀 Deploy Your App to Vercel & Railway

Your repository: **https://github.com/omsaisudarshan108/macy-ucp-ecommerce-demo**

---

## 🎯 Quick Deploy (15 minutes)

Follow these exact steps to deploy your application:

---

## Step 1: Deploy Backend to Railway (5 minutes)

### 1.1 Sign Up for Railway

1. Go to: **https://railway.app**
2. Click **"Login"**
3. Choose **"Login with GitHub"**
4. Authorize Railway to access your GitHub account

### 1.2 Create New Project

1. Click **"New Project"** (big button on dashboard)
2. Select **"Deploy from GitHub repo"**
3. You'll see a list of your repositories
4. Find and click: **`macy-ucp-ecommerce-demo`**

### 1.3 Configure the Service

Railway will start building automatically. Now configure it:

1. Click on your deployed service (should show "Building...")
2. Go to **"Settings"** tab (top navigation)
3. Scroll down to **"Service"** section
4. Click **"Root Directory"** and set it to: **`rest/python/server`**
5. Click **"Start Command"** and set it to: **`bash railway_start.sh`**
6. Click **"Save"**

### 1.4 Generate Domain

1. Still in **"Settings"** tab
2. Scroll to **"Networking"** section
3. Click **"Generate Domain"**
4. Your domain will appear (something like):
   ```
   https://macy-ucp-ecommerce-demo-production.up.railway.app
   ```
5. **COPY THIS URL** - you'll need it for Vercel!

### 1.5 Wait for Deployment

1. Go to **"Deployments"** tab
2. Click on the latest deployment
3. Watch the logs - you should see:
   ```
   🚀 Starting UCP Backend on Railway...
   📦 Initializing database for the first time...
   ✅ Database initialized successfully!
   🌐 Starting FastAPI server on port 8080...
   ```
4. Wait until status shows **"SUCCESS"** (green checkmark)

### 1.6 Test Your Backend

Open a new terminal and test:

```bash
# Replace with YOUR Railway URL
curl https://macy-ucp-ecommerce-demo-production.up.railway.app/.well-known/ucp
```

You should see JSON response with UCP service information!

**✅ Backend is LIVE!**

---

## Step 2: Deploy Frontend to Vercel (5 minutes)

### 2.1 Sign Up for Vercel

1. Go to: **https://vercel.com/signup**
2. Click **"Continue with GitHub"**
3. Authorize Vercel to access your GitHub account

### 2.2 Import Project

1. You'll land on the Vercel dashboard
2. Click **"Add New..."** → **"Project"**
3. You'll see your GitHub repositories
4. Find: **`macy-ucp-ecommerce-demo`**
5. Click **"Import"**

### 2.3 Configure Build Settings

Vercel will auto-detect Vite. Now configure:

1. **Framework Preset**: Should say "Vite" (✅ auto-detected)
2. Click **"Edit"** next to "Root Directory"
3. Enter: **`frontend`**
4. **Build Command**: `npm run build` (should be auto-filled)
5. **Output Directory**: `dist` (should be auto-filled)
6. **Install Command**: `npm install` (should be auto-filled)

### 2.4 Add Environment Variable (CRITICAL!)

This is the most important step:

1. Scroll down to **"Environment Variables"**
2. Click to expand the section
3. Add a new variable:
   - **Name**: `VITE_API_URL`
   - **Value**: YOUR Railway URL from Step 1.4
   - Example: `https://macy-ucp-ecommerce-demo-production.up.railway.app`
4. Click the checkmark to add it

**⚠️ IMPORTANT**: Make sure there's NO trailing slash at the end of the URL!

### 2.5 Deploy

1. Click **"Deploy"** button
2. Vercel will:
   - Clone your repository
   - Install dependencies
   - Build your React app
   - Deploy to global CDN
3. This takes about 2-3 minutes

### 2.6 Get Your Live URL

1. Once deployment completes, you'll see **"Congratulations!"**
2. Click **"Visit"** to see your live app
3. Your URL will be something like:
   ```
   https://macy-ucp-ecommerce-demo.vercel.app
   ```
4. **BOOKMARK THIS!** This is your live application!

**✅ Frontend is LIVE!**

---

## Step 3: Test Your Live Application (2 minutes)

### 3.1 Open Your Vercel URL

Visit your Vercel URL in a browser. You should see:

- ⭐ **Macy's logo** with red star in top left
- 🔍 **Search bar** in the header
- ❤️ **Category buttons** below the hero section
- 🛍️ **54 product cards** in a grid

### 3.2 Test the Full Shopping Flow

1. **Browse Products**:
   - Click different categories (Women's, Men's, Jewelry, etc.)
   - Use the search bar (try "dress" or "watch")

2. **Add to Cart**:
   - Click "Add to Cart" on any product
   - See the cart badge update (top right)

3. **View Cart**:
   - Click the shopping bag icon (top right)
   - Adjust quantities with +/- buttons
   - See totals update in real-time

4. **Checkout Flow**:
   - Click "Proceed to Checkout"
   - Apply discount code: **10OFF**
   - See the 10% discount applied
   - Continue to shipping
   - Review shipping details
   - Complete payment (mock payment)
   - See order confirmation!

### 3.3 Check Browser Console (Optional)

Press **F12** to open DevTools:
1. Go to **"Network"** tab
2. Refresh the page
3. You should see successful API calls to your Railway backend
4. All requests should show **200 OK** status

---

## 🎉 YOU'RE LIVE!

**Your Live URLs:**

- 🌐 **Frontend**: https://macy-ucp-ecommerce-demo.vercel.app
- 🔧 **Backend**: https://macy-ucp-ecommerce-demo-production.up.railway.app

Share your live app with:
- Friends and family
- Potential employers
- On LinkedIn/Twitter
- In your portfolio

---

## 🔄 How to Update After Deployment

Making updates is super easy:

```bash
# Make your changes to the code
# Then:
git add .
git commit -m "Your update message"
git push origin main

# Both platforms auto-deploy!
# Railway: ~2-3 minutes
# Vercel: ~1-2 minutes
```

Both platforms will automatically rebuild and redeploy when you push to GitHub!

---

## 🐛 Troubleshooting

### Backend Issues

**Problem**: Railway build fails

**Solution**:
1. Check deployment logs in Railway dashboard
2. Go to Deployments tab → Click latest deployment → View logs
3. Common issues:
   - Database initialization error → Redeploy
   - Port binding error → Railway auto-sets PORT, should work
   - Requirements missing → Check `requirements.txt` is present

**Problem**: Backend deployed but 404 errors

**Solution**:
1. Verify root directory is set to: `rest/python/server`
2. Verify start command is: `bash railway_start.sh`
3. Check logs for startup errors

### Frontend Issues

**Problem**: Products not loading

**Solution**:
1. Check browser console (F12) for errors
2. Verify `VITE_API_URL` environment variable in Vercel:
   - Go to Vercel dashboard → Your project
   - Settings → Environment Variables
   - Verify it's set to your Railway URL
3. If you need to add/update it:
   - Add the variable
   - Go to Deployments tab
   - Click latest deployment → "Redeploy"

**Problem**: CORS errors in console

**Solution**:
- Backend already has CORS configured
- Make sure `VITE_API_URL` points to Railway (not localhost)
- Try redeploying frontend after verifying environment variable

**Problem**: "Failed to fetch" errors

**Solution**:
1. Verify Railway backend is running (check Railway dashboard)
2. Test backend directly: `curl https://your-railway-url/.well-known/ucp`
3. Check Railway logs for errors

### Redeployment

If anything goes wrong, you can always redeploy:

**Railway**:
1. Go to Deployments tab
2. Click "Deploy" button
3. Select "main" branch

**Vercel**:
1. Go to Deployments tab
2. Click latest deployment
3. Click "Redeploy" button

---

## 💰 Free Tier Limits

### Railway Free Tier
- ✅ **$5 free credit per month**
- ✅ Approximately **500 hours** of runtime
- ✅ **1 GB RAM**
- ✅ Sleeps after 30 minutes of inactivity (wakes up instantly on request)
- ✅ Custom domains supported

**Your app usage**: Should use ~$2-3/month for a demo project

### Vercel Free Tier
- ✅ **Unlimited deployments**
- ✅ **100 GB bandwidth** per month
- ✅ **Automatic HTTPS**
- ✅ **Global CDN**
- ✅ Custom domains (free)
- ✅ Branch preview deployments

**Your app usage**: Well within free limits!

---

## 📊 Monitor Your Deployments

### Railway Dashboard

Check:
- **Metrics**: CPU, memory, network usage
- **Logs**: Real-time application logs
- **Deployments**: Build history and status

### Vercel Dashboard

Check:
- **Analytics**: Page views, visitors (enable for free)
- **Speed Insights**: Performance metrics
- **Deployments**: Build history and preview URLs

---

## 🚀 Advanced: Custom Domains (Optional)

### Add Custom Domain to Vercel

1. Go to Project Settings → Domains
2. Add your domain (e.g., `mystore.com`)
3. Update DNS records as instructed
4. Vercel automatically provisions SSL

### Add Custom Domain to Railway

1. Go to Settings → Networking
2. Add custom domain
3. Update DNS records (CNAME or A record)
4. SSL auto-configured

---

## 📱 Share Your Success!

Tweet about your deployment:

```
🚀 Just deployed my full-stack e-commerce app!

✨ Built with React + FastAPI
🛍️ 54 products across 8 categories
🎨 Macy's-inspired design
💳 Complete checkout flow
🔐 UCP protocol integration

Frontend: @vercel
Backend: @Railway

Live demo: [your-vercel-url]

#webdev #react #python #ecommerce
```

---

## ✅ Final Checklist

- [x] ✅ Code repository created on GitHub
- [x] ✅ Code pushed to GitHub
- [ ] 🔲 Railway account created
- [ ] 🔲 Backend deployed to Railway
- [ ] 🔲 Railway URL copied
- [ ] 🔲 Vercel account created
- [ ] 🔲 Frontend deployed to Vercel
- [ ] 🔲 Environment variable added
- [ ] 🔲 Live app tested and working
- [ ] 🔲 Shared with the world! 🎊

---

## 🎯 Quick Links

- **Your GitHub Repo**: https://github.com/omsaisudarshan108/macy-ucp-ecommerce-demo
- **Railway Dashboard**: https://railway.app/dashboard
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Railway Docs**: https://docs.railway.app
- **Vercel Docs**: https://vercel.com/docs

---

**Ready to deploy? Start with Step 1 above!** 🚀

**Time to completion: ~15 minutes**
**Cost: $0 (free tiers)**

Good luck! Your app will be live very soon! 🎉
