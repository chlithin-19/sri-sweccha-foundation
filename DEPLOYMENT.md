# Deployment Guide — Sri Sweccha Foundation Website

## Prerequisites
- Node.js 18.17+ installed
- npm 9+ installed
- Git installed

---

## 1. Vercel (Recommended)

Vercel is the native deployment platform for Next.js and provides the best performance and developer experience.

### Steps:
1. Push your code to a GitHub/GitLab/Bitbucket repository
2. Go to [vercel.com](https://vercel.com) and sign up / log in
3. Click **"Add New Project"**
4. Import your repository
5. Vercel will auto-detect Next.js — no configuration needed
6. Set environment variables in the Vercel dashboard:
   - `NEXT_PUBLIC_SITE_URL` = your domain (e.g., `https://sriswecchafoundation.org`)
   - `NEXT_PUBLIC_GA_ID` = your Google Analytics 4 measurement ID
7. Click **"Deploy"**

### Custom Domain:
1. Go to **Settings → Domains** in your Vercel project
2. Add your domain (e.g., `sriswecchafoundation.org`)
3. Update DNS records at your domain registrar:
   - **A Record**: `76.76.21.21`
   - **CNAME**: `cname.vercel-dns.com` (for `www` subdomain)

---

## 2. Netlify

### Steps:
1. Push your code to a GitHub repository
2. Go to [netlify.com](https://netlify.com) and sign up / log in
3. Click **"Add new site" → "Import an existing project"**
4. Connect your repository
5. Configure build settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `.next`
6. Set environment variables in Netlify dashboard
7. Click **"Deploy site"**

> **Note**: For Next.js on Netlify, you may need the `@netlify/plugin-nextjs` plugin. Netlify usually auto-installs this.

### Custom Domain:
1. Go to **Site Settings → Domain Management**
2. Add your custom domain
3. Update DNS to point to Netlify's nameservers

---

## 3. Hostinger

For Hostinger, you'll need to use a static export or deploy via VPS.

### Option A: Static Export
1. Add to `next.config.ts`:
   ```typescript
   const nextConfig = {
     output: 'export',
     // ... other config
   };
   ```
2. Run `npm run build`
3. Upload the `out/` directory contents to Hostinger via File Manager or FTP

### Option B: VPS/Cloud Hosting
1. SSH into your Hostinger VPS
2. Clone your repository
3. Install dependencies: `npm install`
4. Build: `npm run build`
5. Start with PM2: `pm2 start npm --name "sri-sweccha" -- start`
6. Set up Nginx reverse proxy to port 3000

---

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
NEXT_PUBLIC_SITE_URL=https://sriswecchafoundation.org
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
NEXT_PUBLIC_GSC_VERIFICATION=your_google_search_console_verification
```

---

## Google Search Console Setup

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add your property (domain or URL prefix)
3. Verify ownership (HTML tag, DNS record, or file upload)
4. Submit your sitemap: `https://sriswecchafoundation.org/sitemap.xml`
5. Wait for Google to crawl and index your pages

## Google Analytics Setup

1. Go to [Google Analytics](https://analytics.google.com)
2. Create a GA4 property
3. Get your Measurement ID (starts with `G-`)
4. Add it to your environment variables as `NEXT_PUBLIC_GA_ID`
5. Add the GA script to your layout (scaffold already included)

---

## Build Commands Reference

```bash
# Development
npm run dev

# Production Build
npm run build

# Start Production Server
npm start

# Lint
npm run lint
```
