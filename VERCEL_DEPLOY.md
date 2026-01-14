# Vercel Deployment Guide

## 🚀 Deploy to Vercel in 5 Minutes

### Step 1: Push to Git Repository

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Base Metals Tracker"

# Add remote (create repo on GitHub/GitLab first)
git remote add origin https://github.com/yourusername/base-metals-tracker.git

# Push
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import your Git repository
4. Vercel will auto-detect Next.js settings

### Step 3: Configure Environment Variables

**IMPORTANT**: In the Vercel project settings, add these environment variables:

#### Required Variables:

| Variable Name | Value | Example |
|--------------|-------|---------|
| `NEXT_PUBLIC_METALS_API_KEY` | Your API key from metalpriceapi.com | `abc123xyz456` |
| `NEXT_PUBLIC_METALS_API_URL` | API endpoint URL | `https://api.metalpriceapi.com/v1/latest` |
| `NEXT_PUBLIC_REFRESH_INTERVAL` | Refresh rate in seconds | `30` |

#### How to Add Variables in Vercel:

1. In your Vercel project dashboard
2. Go to **Settings** → **Environment Variables**
3. Add each variable:
   - **Key**: `NEXT_PUBLIC_METALS_API_KEY`
   - **Value**: Your actual API key (e.g., `your-api-key-123`)
   - **Environment**: Select all (Production, Preview, Development)
   - Click **Save**

4. Repeat for the other two variables

### Step 4: Deploy

1. Click **"Deploy"** in Vercel
2. Wait 2-3 minutes for build to complete
3. Your site is live! 🎉

---

## 🔑 Getting Your API Key

### Option 1: Metal Price API (metalpriceapi.com) - Recommended

1. Visit [https://metalpriceapi.com](https://metalpriceapi.com)
2. Click "Sign Up" or "Get Free API Key"
3. Choose the free plan:
   - **100 requests/month** (free)
   - **500 requests/month** ($9/month)
   - **Unlimited** (higher tiers)
4. Copy your API key
5. Use in Vercel environment variables

**API Endpoint**: `https://api.metalpriceapi.com/v1/latest`

### Option 2: Use Mock Data (Demo Mode)

If you want to test without an API key:

1. In Vercel environment variables, set:
   - `NEXT_PUBLIC_METALS_API_KEY` = `demo_key`
2. The app will automatically use mock data
3. Perfect for testing and development

---

## ⚠️ Common Vercel Deployment Issues

### Issue 1: "Secret environment variables not recognized"

**Problem**: Vercel doesn't recognize variables from your local `.env.local` file.

**Solution**: 
- Environment variables must be added in Vercel dashboard
- Go to Settings → Environment Variables
- Add all three required variables
- Redeploy after adding variables

### Issue 2: "Build fails with environment variable error"

**Problem**: Variables not available during build.

**Solution**:
- Make sure variable names start with `NEXT_PUBLIC_`
- Check spelling is exactly: `NEXT_PUBLIC_METALS_API_KEY`
- Variables must be added to **all environments** (Production, Preview, Development)

### Issue 3: "API not returning data"

**Problem**: API key or URL incorrect.

**Solution**:
1. Verify your API key is valid at metalpriceapi.com
2. Check the API URL is exactly: `https://api.metalpriceapi.com/v1/latest`
3. Test the API manually:
   ```bash
   curl "https://api.metalpriceapi.com/v1/latest?api_key=YOUR_KEY&base=USD&currencies=XCU"
   ```

### Issue 4: "App shows mock data instead of real data"

**Problem**: API key not being read correctly.

**Solution**:
1. Check Vercel logs: Settings → Deployments → Click deployment → Function Logs
2. Look for "Using mock data" message
3. Verify environment variables are set correctly
4. Try redeploying: Deployments → Click "..." → Redeploy

---

## 🧪 Testing Your Deployment

After deployment, test these:

1. **Visit your live URL**: `your-project.vercel.app`
2. **Check data loads**: Should show 8 metals with prices
3. **Verify auto-refresh**: Prices should update every 30 seconds
4. **Test dark mode**: Toggle should work
5. **Check console**: Press F12, look for errors
6. **Mobile test**: Open on phone, check responsiveness

---

## 📊 Vercel Environment Variables Setup (Screenshot Guide)

```
Vercel Dashboard
└── Your Project
    └── Settings
        └── Environment Variables
            └── Add New
                ├── Key: NEXT_PUBLIC_METALS_API_KEY
                ├── Value: your-actual-api-key-here
                └── Environments: ☑️ Production ☑️ Preview ☑️ Development
```

**Example Configuration:**

```
Variable Name: NEXT_PUBLIC_METALS_API_KEY
Value: mpa_live_abc123xyz456789
Environments: Production, Preview, Development

Variable Name: NEXT_PUBLIC_METALS_API_URL  
Value: https://api.metalpriceapi.com/v1/latest
Environments: Production, Preview, Development

Variable Name: NEXT_PUBLIC_REFRESH_INTERVAL
Value: 30
Environments: Production, Preview, Development
```

---

## 🔄 Redeploying After Adding Variables

If you added variables after initial deployment:

1. Go to **Deployments** tab
2. Find your latest deployment
3. Click the **"..."** menu
4. Select **"Redeploy"**
5. Wait for rebuild to complete

Or trigger a new deployment:

```bash
git commit --allow-empty -m "Trigger redeploy"
git push
```

---

## 🎯 Quick Checklist

Before deploying, ensure:

- [ ] Code pushed to Git repository
- [ ] Repository imported to Vercel
- [ ] Environment variables added in Vercel dashboard
- [ ] All three variables added: API_KEY, API_URL, REFRESH_INTERVAL
- [ ] Variables added to all environments (Production, Preview, Development)
- [ ] API key tested and working
- [ ] Build completed successfully
- [ ] Site accessible at Vercel URL
- [ ] Data loading correctly (not mock data)
- [ ] Auto-refresh working

---

## 🆘 Still Having Issues?

### Check Vercel Logs

1. Go to your project in Vercel
2. Click **"Deployments"**
3. Click your latest deployment
4. Check **"Build Logs"** for build errors
5. Check **"Function Logs"** for runtime errors

### Common Log Messages

**"Using mock data - no valid API key configured"**
→ API key not set or set to "demo_key"
→ Add proper API key in Vercel environment variables

**"API error: 401"**
→ Invalid API key
→ Check your key at metalpriceapi.com

**"API error: 429"**
→ Rate limit exceeded
→ Upgrade your metalpriceapi.com plan or increase refresh interval

### Contact Support

- **Vercel Issues**: [vercel.com/support](https://vercel.com/support)
- **API Issues**: [metalpriceapi.com/support](https://metalpriceapi.com/support)
- **App Issues**: Check README.md troubleshooting section

---

## 🎉 Success!

Once deployed, your site will be available at:
- **Production**: `https://your-project.vercel.app`
- **Custom Domain**: (optional) Add in Vercel → Settings → Domains

**Performance Tips:**
- Enable Vercel Analytics (free)
- Set up error monitoring
- Monitor API usage to stay within limits
- Consider caching strategies for high traffic

Enjoy your live Base Metals Price Tracker! 🚀
