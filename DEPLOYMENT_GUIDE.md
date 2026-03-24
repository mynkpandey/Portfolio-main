# 🚀 Vercel Deployment Guide for parvaggarwal.dev

## 💰 Cost: **100% FREE!**

- ✅ **Static React App**: Free hosting
- ✅ **Custom Domain**: Free (no Vercel charges)
- ✅ **SSL Certificate**: Free from Let's Encrypt
- ✅ **Serverless Functions**: Free (100GB-hours/month)
- ✅ **Global CDN**: Free worldwide distribution
- ✅ **Automatic Deployments**: Free unlimited builds
- 🎯 **Perfect for portfolios** - stays within free limits

## Prerequisites

1. Vercel### Step 1: Install Vercel CLI

```bash
npm i -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy from Your Portfolio Directory

```bash
cd /Users/parvaggarwal/Websites/Portfolio
vercel
```

Follow the prompts:

- Set up and deploy "~/Portfolio"? [Y/n] → Y
- Which scope? → Select your account
- Link to existing project? [y/N] → N
- What's your project's name? → portfolio or parvaggarwal-portfolio
- In which directory is your code located? → ./ (current directory)

### Step 4: Configure Environment Variables

In Vercel dashboard (https://vercel.com/dashboard):

1. Go to your project → Settings → Environment Variables
2. Add the same variables as in automatic deployment

### Step 5: Deploy Updates Manually

Every time you make changes:

```bash
vercel --prod
```

---

## 🌐 Custom Domain Setup at https://vercel.com)

2. GitHub repository with your portfolio code
3. Your custom domain `parvaggarwal.dev` DNS settings access

## Automatic vs Manual Deployment

### 🎯 Option A: Automatic Deployment (Recommended)

- **Setup**: Connect GitHub to Vercel (one-time setup)
- **Updates**: Automatic deployment on every `git push`
- **Benefits**: Zero maintenance, preview deployments, rollbacks

### 🔧 Option B: Manual Deployment

- **Setup**: Use Vercel CLI
- **Updates**: Run `vercel --prod` after each change
- **Benefits**: More control, but requires manual work

---

## 🔄 Setup Automatic Deployment (Recommended)

### Step 1: Push to GitHub

```bash
cd /Users/parvaggarwal/Websites/Portfolio
git add .
git commit -m "Add Vercel deployment configuration"
git push origin main
```

### Step 2: Connect Vercel to GitHub

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Create React App
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

### Step 3: Add Environment Variables

In Vercel dashboard → Project → Settings → Environment Variables:

**Required:**

- `EMAIL_USER` → your-email@gmail.com
- `EMAIL_APP_PASSWORD` → your-gmail-app-password

**Optional:**

- `TELEGRAM_BOT_TOKEN` → your-telegram-bot-token
- `TELEGRAM_CHAT_ID` → your-telegram-chat-id

### Step 4: Deploy

Click "Deploy" - your site will be live!

### 🚀 Future Updates

From now on, every time you:

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

Vercel will automatically:

1. ✅ Build your latest changes
2. ✅ Deploy to production
3. ✅ Update your custom domain
4. ✅ Send you deployment notifications

---

## 🔧 Manual Deployment Alternative

### Step 1: Install Vercel CLI

```bash
npm i -g vercel
```

## Step 2: Login to Vercel

```bash
vercel login
```

## Step 3: Deploy from Your Portfolio Directory

```bash
cd /Users/parvaggarwal/Websites/Portfolio
vercel
```

Follow the prompts:

- Set up and deploy "~/Portfolio"? [Y/n] → Y
- Which scope? → Select your account
- Link to existing project? [y/N] → N
- What's your project's name? → portfolio or parvaggarwal-portfolio
- In which directory is your code located? → ./ (current directory)

## Step 4: Configure Environment Variables

In Vercel dashboard (https://vercel.com/dashboard):

1. Go to your project → Settings → Environment Variables
2. Add these variables:

**Required:**

- `EMAIL_USER` → your-email@gmail.com
- `EMAIL_APP_PASSWORD` → your-gmail-app-password

**Optional (for Telegram notifications):**

- `TELEGRAM_BOT_TOKEN` → your-telegram-bot-token
- `TELEGRAM_CHAT_ID` → your-telegram-chat-id

## Step 5: Custom Domain Setup

### 🔒 SSL Certificate (Automatic & Free!)

**Great news**: Vercel automatically provides SSL certificates for all custom domains!

- 🆓 **Free SSL Certificate** from Let's Encrypt
- 🔄 **Auto-renewal** - never expires
- ⚡ **Instant activation** - works immediately after domain setup
- 🌍 **Global CDN** - fast worldwide
- ✅ **No configuration needed** - Vercel handles everything!

### Option A: Domain already with Vercel-compatible registrar

1. In Vercel dashboard → Project → Settings → Domains
2. Add `parvaggarwal.dev` and `www.parvaggarwal.dev`
3. Follow Vercel's DNS instructions
4. ✅ SSL certificate automatically activated!

### Option B: External domain registrar (Your current setup)

1. In your domain registrar (GoDaddy, Namecheap, etc.):
   - Add A record: `@` → `76.76.19.61`
   - Add CNAME record: `www` → `cname.vercel-dns.com`
2. In Vercel dashboard → Project → Settings → Domains
3. Add `parvaggarwal.dev` and `www.parvaggarwal.dev`
4. ✅ SSL certificate automatically activated within minutes!

## Step 6: Set Production Environment

```bash
vercel --prod
```

## Step 7: Verify Deployment

### Test your live site:

- Frontend: https://parvaggarwal.dev
- Contact API: https://parvaggarwal.dev/api/contact (POST request)

### Test contact form:

1. Go to https://parvaggarwal.dev
2. Navigate to Contact page
3. Fill out and submit the form
4. Check your email for notifications

---

## � SSL Certificate Details

### How Vercel SSL Works:

1. **Add Domain**: When you add `parvaggarwal.dev` to Vercel
2. **Automatic Provisioning**: Vercel requests SSL certificate from Let's Encrypt
3. **DNS Validation**: Vercel verifies domain ownership via DNS
4. **Certificate Installation**: SSL certificate automatically installed
5. **Auto-Renewal**: Certificate renews every 90 days automatically

### SSL Certificate Status:

- **Provisioning**: Certificate being generated (takes 1-5 minutes)
- **Active**: ✅ Certificate installed and working
- **Error**: Check DNS settings and domain configuration

### Verify SSL Certificate:

```bash
# Check SSL certificate
curl -I https://parvaggarwal.dev

# Check SSL grade
# Visit: https://www.ssllabs.com/ssltest/analyze.html?d=parvaggarwal.dev
```

### SSL Troubleshooting:

- **Certificate not working**: Wait 5-10 minutes after adding domain
- **Mixed content errors**: Ensure all resources use HTTPS
- **Certificate expired**: Vercel auto-renews, check domain settings

---

## �📱 Deployment Workflow Examples

### With Automatic Deployment (GitHub):

```bash
# Make changes to your portfolio
vim src/components/HomePage.tsx

# Commit and push
git add .
git commit -m "Update homepage design"
git push origin main

# ✅ Vercel automatically deploys!
# Check deployment at: https://vercel.com/dashboard
```

### With Manual Deployment:

```bash
# Make changes to your portfolio
vim src/components/HomePage.tsx

# Deploy manually
vercel --prod

# ✅ Manual deployment complete!
```

---

## Environment Variables Setup Guide

### Gmail App Password Setup:

1. Go to Google Account settings
2. Security → 2-Step Verification (must be enabled)
3. App passwords → Generate new app password
4. Use this password in `EMAIL_APP_PASSWORD`

### Telegram Setup (Optional):

1. Create a bot: Message @BotFather on Telegram
2. Send `/newbot` and follow instructions
3. Get your bot token
4. Get your chat ID: Message your bot, then visit:
   `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`

## Commands Reference

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs

# Remove deployment
vercel remove [deployment-url]
```

## File Structure After Deployment

```
Portfolio/
├── api/
│   └── contact.js          # Serverless function
├── src/                    # React frontend
├── public/                 # Static assets
├── vercel.json            # Vercel configuration
├── package.json           # Dependencies
└── .env.example           # Environment template
```

## Troubleshooting

### Contact form not working:

1. Check environment variables in Vercel dashboard
2. View function logs: `vercel logs`
3. Test API endpoint directly: `curl -X POST https://parvaggarwal.dev/api/contact`

### Domain not working:

1. Check DNS propagation: https://dnschecker.org
2. Verify DNS records in registrar
3. Check domain settings in Vercel dashboard

### Build failures:

1. Check build logs in Vercel dashboard
2. Ensure all dependencies are in package.json
3. Verify Node.js version compatibility

## Support

- Vercel Docs: https://vercel.com/docs
- Vercel Community: https://github.com/vercel/vercel/discussions

---

## 💰 Detailed Cost Analysis

### 🆓 **Vercel Free Tier Includes:**

- **Static Sites**: Unlimited
- **Serverless Functions**: 100GB-hours/month
- **Bandwidth**: 100GB/month
- **Build Time**: 6,000 minutes/month
- **Team Members**: 1 (Hobby plan)
- **Domains**: Unlimited custom domains
- **SSL Certificates**: Unlimited & automatic
- **Deployments**: Unlimited
- **Preview Deployments**: Unlimited

### 📊 **Your Portfolio Usage Estimate:**

```
Monthly Traffic: ~1,000 visitors
Page Size: ~2MB (with images)
Contact Form: ~50 submissions
Bandwidth Used: ~2-5GB/month ✅ (under 100GB limit)
Function Calls: ~50/month ✅ (minimal usage)
Build Time: ~2 minutes/build ✅ (under 6,000 min limit)

💡 Result: Well within FREE limits!
```

### 🚨 **When You Might Need to Upgrade:**

- **10,000+ monthly visitors**
- **Heavy API usage** (1,000+ function calls/day)
- **Team collaboration** (multiple developers)
- **Commercial usage** with advanced analytics

### 💡 **Cost Comparison:**

```
Traditional Hosting:
- VPS: $5-20/month
- SSL Certificate: $10-50/year
- CDN: $5-30/month
- Domain: $10-15/year (separate cost)

Vercel (Your Setup):
- Hosting: $0/month ✅
- SSL Certificate: $0/year ✅
- CDN: $0/month ✅
- Domain: $10-15/year (at registrar)

Total Savings: $100-500/year!
```

### 🎯 **Bottom Line:**

**Your portfolio deployment is 100% FREE!** The only cost is your domain registration ($10-15/year), which you'd pay regardless of hosting provider.

**Perfect for:**

- 👨‍💻 Personal portfolios
- 🎓 Student projects
- 🚀 Small business sites
- 📱 Landing pages
- 🎨 Creative showcases
