# Deploying CurbSpec to Netlify

## Quick Deploy Steps

### Option 1: Deploy via Netlify CLI (Recommended)

1. **Install Netlify CLI** (if not already installed):
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Deploy your site**:
   ```bash
   netlify deploy --prod
   ```
   
   Follow the prompts:
   - Create a new site or link to existing
   - Build command: `npm run build`
   - Publish directory: `.next`

### Option 2: Deploy via Netlify Dashboard

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Prepare for Netlify deployment"
   git push
   ```

2. **Go to Netlify Dashboard**:
   - Visit https://app.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Netlify will auto-detect Next.js settings

3. **Build Settings** (should be auto-detected):
   - Build command: `npm run build`
   - Publish directory: `.next`
   - The `netlify.toml` file will handle the rest

### Option 3: Manual Drag & Drop (Not Recommended for Next.js with API routes)

This won't work well because your app has API routes that need serverless functions.

## What Changed

1. **Removed static export** from `next.config.ts` to enable API routes
2. **Created `netlify.toml`** to configure Netlify deployment
3. **Built the production version** - your app is ready to deploy!

## Important Notes

- Your API routes (`/api/cars`) will work as Netlify serverless functions
- The `data/` folder with JSON files will be included in the deployment
- **Write operations** (like adding new cars) will work during the session but won't persist between deployments
- For persistent data, consider using a database service (Supabase, MongoDB Atlas, etc.)

## After Deployment

Once deployed, Netlify will give you a URL like:
`https://your-site-name.netlify.app`

You can share this link with your friend!

## Optional: Custom Domain

In Netlify dashboard, you can:
- Change your site name (Settings → Site details → Change site name)
- Add a custom domain (Settings → Domain management)
