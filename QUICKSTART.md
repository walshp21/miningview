# Quick Start Guide

Get your Base Metals Tracker running in 5 minutes!

## 🚀 Fast Setup (Using Mock Data)

```bash
# 1. Install dependencies
npm install

# 2. Copy environment file (uses mock data by default)
cp .env.example .env.local

# 3. Start development server
npm run dev

# 4. Open browser
# Visit http://localhost:3000
```

That's it! The app will use mock data by default.

## 🔑 Add Real API Data (Optional)

1. **Get API Key**
   - Sign up at [metals-api.com](https://metals-api.com)
   - Free tier: 100 requests/month
   - Copy your API key

2. **Update .env.local**
   ```env
   NEXT_PUBLIC_METALS_API_KEY=your_actual_api_key_here
   NEXT_PUBLIC_METALS_API_URL=https://metals-api.com/api/latest
   NEXT_PUBLIC_REFRESH_INTERVAL=30
   ```

3. **Restart server**
   ```bash
   npm run dev
   ```

## 📦 Production Build

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## ☁️ Deploy to Vercel (Free)

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Add environment variables in Vercel dashboard
# Navigate to: Settings > Environment Variables
```

Or use the one-click deploy:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

## 🎨 Features Overview

### What Works Immediately
✅ Real-time price table for 8 base metals
✅ Auto-refresh every 30 seconds  
✅ Market status with countdown
✅ Dark/light mode toggle
✅ Sortable columns
✅ Search and filter
✅ Price comparison chart
✅ Mobile responsive
✅ Mock data fallback

### Key Controls
- **Search**: Top right of table
- **Sort**: Click any column header
- **Filter**: "Positive" / "Negative" buttons
- **Dark Mode**: Moon/Sun icon in navigation
- **Refresh**: Circular arrow icon (or automatic every 30s)

## 📱 Mobile Access

The app is fully responsive:
- Works on phones (320px+)
- Tablets (768px+)
- Desktops (1024px+)

## 🐛 Troubleshooting

### Port already in use?
```bash
npm run dev -- -p 3001
```

### Dependencies not installing?
```bash
rm -rf node_modules package-lock.json
npm install
```

### Can't see updates?
1. Check browser console for errors
2. Clear browser cache (Ctrl+Shift+R)
3. Verify .env.local file exists
4. Check API key is valid

### Mock data not changing?
This is normal - mock data generates random values on each refresh to simulate real data.

## 📚 Next Steps

1. **Read full README**: `README.md`
2. **Check deployment guide**: `DEPLOYMENT.md`
3. **Review project structure**: `STRUCTURE.md`
4. **Customize colors**: Edit `tailwind.config.ts`
5. **Add more metals**: Update `lib/api.ts`
6. **Change refresh rate**: Update `.env.local`

## 🆘 Need Help?

- 📖 Full documentation: `README.md`
- 🚀 Deployment help: `DEPLOYMENT.md`
- 🏗️ Code structure: `STRUCTURE.md`
- 💬 Issues: Open a GitHub issue
- 📧 Email: support@example.com

## 🎯 Performance Tips

The app is already optimized, but for best results:

1. **Use production build** for deployment
2. **Enable caching** in your hosting platform
3. **Use a CDN** for static assets
4. **Monitor API usage** to stay within rate limits
5. **Consider paid API tier** for higher refresh rates

---

**You're all set!** 🎉

Run `npm run dev` and visit http://localhost:3000 to see your metals tracker in action.
