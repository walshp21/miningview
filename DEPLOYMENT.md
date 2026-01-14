# Deployment Guide

## Quick Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/base-metals-tracker)

### Manual Deployment

1. **Push to Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables**
   
   In Vercel dashboard, add:
   ```
   NEXT_PUBLIC_METALS_API_KEY=your_api_key_here
   NEXT_PUBLIC_METALS_API_URL=https://metals-api.com/api/latest
   NEXT_PUBLIC_REFRESH_INTERVAL=30
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site is live!

## Alternative: Netlify

1. **Build Settings**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

2. **Environment Variables**
   Add the same variables as Vercel

3. **Deploy**
   ```bash
   npm install netlify-cli -g
   netlify deploy --prod
   ```

## Alternative: Docker

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine AS deps
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci

   FROM node:18-alpine AS builder
   WORKDIR /app
   COPY --from=deps /app/node_modules ./node_modules
   COPY . .
   RUN npm run build

   FROM node:18-alpine AS runner
   WORKDIR /app
   ENV NODE_ENV production

   COPY --from=builder /app/next.config.js ./
   COPY --from=builder /app/public ./public
   COPY --from=builder /app/.next ./.next
   COPY --from=builder /app/node_modules ./node_modules
   COPY --from=builder /app/package.json ./package.json

   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Build and Run**
   ```bash
   docker build -t base-metals-tracker .
   docker run -p 3000:3000 \
     -e NEXT_PUBLIC_METALS_API_KEY=your_key \
     -e NEXT_PUBLIC_METALS_API_URL=https://metals-api.com/api/latest \
     -e NEXT_PUBLIC_REFRESH_INTERVAL=30 \
     base-metals-tracker
   ```

## Alternative: AWS Amplify

1. **Connect Repository**
   - Go to AWS Amplify Console
   - Connect your Git repository
   - Select branch

2. **Build Settings**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

3. **Environment Variables**
   Add in Amplify console under "Environment variables"

## Alternative: Railway

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login and Deploy**
   ```bash
   railway login
   railway init
   railway up
   ```

3. **Add Environment Variables**
   ```bash
   railway variables set NEXT_PUBLIC_METALS_API_KEY=your_key
   railway variables set NEXT_PUBLIC_METALS_API_URL=https://metals-api.com/api/latest
   railway variables set NEXT_PUBLIC_REFRESH_INTERVAL=30
   ```

## Custom Server Deployment

### Using PM2

1. **Install PM2**
   ```bash
   npm install -g pm2
   ```

2. **Build Project**
   ```bash
   npm run build
   ```

3. **Start with PM2**
   ```bash
   pm2 start npm --name "base-metals-tracker" -- start
   pm2 save
   pm2 startup
   ```

### Using Nginx Reverse Proxy

1. **Nginx Configuration**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

2. **SSL with Certbot**
   ```bash
   sudo certbot --nginx -d yourdomain.com
   ```

## Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `NEXT_PUBLIC_METALS_API_KEY` | Yes | - | API key from metals-api.com |
| `NEXT_PUBLIC_METALS_API_URL` | Yes | - | API endpoint URL |
| `NEXT_PUBLIC_REFRESH_INTERVAL` | No | 30 | Auto-refresh interval in seconds |

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Verify data is updating every 30 seconds
- [ ] Check dark mode toggle works
- [ ] Test on mobile devices
- [ ] Verify search and filter functionality
- [ ] Check market status indicator
- [ ] Test sorting on table columns
- [ ] Verify chart renders correctly
- [ ] Check footer timestamp updates
- [ ] Test all navigation links
- [ ] Verify API fallback to mock data
- [ ] Check SSL certificate (if applicable)
- [ ] Test accessibility features
- [ ] Verify meta tags and SEO
- [ ] Check performance metrics
- [ ] Test error handling

## Monitoring

### Vercel Analytics
```bash
npm install @vercel/analytics
```

Add to `app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react';

// In return statement
<Analytics />
```

### Google Analytics
Add to `app/layout.tsx`:
```tsx
<Script src="https://www.googletagmanager.com/gtag/js?id=GA_ID" />
<Script id="google-analytics">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_ID');
  `}
</Script>
```

## Troubleshooting

### Build Fails
- Check Node.js version (18+)
- Clear cache: `rm -rf .next node_modules && npm install`
- Verify environment variables are set

### API Not Working
- Verify API key is correct
- Check API rate limits
- Confirm API URL is accessible
- Check browser console for errors

### Slow Performance
- Enable caching in production
- Use CDN for static assets
- Optimize images
- Enable gzip compression

### Dark Mode Issues
- Clear browser localStorage
- Check theme persistence
- Verify CSS classes are applied

## Support

Need help deploying? Contact:
- GitHub Issues: [github.com/yourusername/base-metals-tracker/issues](https://github.com/yourusername/base-metals-tracker/issues)
- Email: support@basemetalstracker.com
- Discord: [discord.gg/your-server](https://discord.gg/your-server)
