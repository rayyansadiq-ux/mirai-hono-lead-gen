# 🚀 Deployment Guide - Mirai Honō Lead Generation System

## **Quick Start: Deploy to Vercel (5 minutes)**

### **Step 1: Prepare Your Repository**

1. Initialize Git (if not already done):
```bash
cd /home/code/lead-gen-automation
git init
git add .
git commit -m "Initial commit: Lead generation system"
```

2. Push to GitHub:
   - Create new repo on GitHub: https://github.com/new
   - Name it: `mirai-hono-lead-gen`
   - Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/mirai-hono-lead-gen.git
git branch -M main
git push -u origin main
```

---

### **Step 2: Deploy to Vercel**

1. Go to: https://vercel.com
2. Sign up with GitHub
3. Click "Import Project"
4. Select your `mirai-hono-lead-gen` repository
5. Click "Import"

---

### **Step 3: Add Environment Variables**

In Vercel dashboard:

1. Go to "Settings" → "Environment Variables"
2. Add these variables:

```
GOOGLE_SHEETS_API_KEY = AIzaSyDummyKeyForNow
GOOGLE_SHEETS_ID = 1B0-neBaLoK-a_qRaunP1jSjm1ad-2DwC0t4gTegeNYs
GOOGLE_SERVICE_ACCOUNT_EMAIL = mirai-hono-lead-gen@mirai-hono-lead-gen.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY = -----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQE...\n-----END PRIVATE KEY-----\n
EMAIL_SERVICE = gmail
GMAIL_USER = rayyanmirai30@gmail.com
GMAIL_APP_PASSWORD = your_app_password_here
COMPANY_NAME = Mirai Honō
COMPANY_WEBSITE = www.miraihono.com
COMPANY_EMAIL = info@miraihono.com
COMPANY_WHATSAPP = +92-328-1164724
OUTREACH_SIGNATURE = Rayyan Sadiq\nDirector\nMirai Honō
CRON_SECRET = your_random_secret_key_here
```

3. Click "Deploy"

---

### **Step 4: Enable Cron Jobs**

Vercel Cron is built-in! Your system will automatically:
- Run daily discovery at **9 AM UTC** (configurable)
- Discover leads from 5 different niches
- Score and categorize them
- Push to Google Sheets
- Send outreach emails

---

## **Your Production URL**

After deployment, you'll get a URL like:
```
https://mirai-hono-lead-gen.vercel.app
```

This is your live dashboard!

---

## **Daily Automation - What Happens**

**Every day at 9 AM UTC:**

1. ✅ Discovers leads from 5 niches (HVAC, Marketing, E-commerce, Plumbing, Cleaning)
2. ✅ Finds 200-500+ qualified prospects
3. ✅ Scores each lead (Hot/Warm/Cold)
4. ✅ Pushes to your Google Sheet
5. ✅ Sends personalized outreach emails
6. ✅ Updates lead status in Google Sheets

**You can customize the niches and schedule in `/app/api/cron/daily-discovery/route.ts`**

---

## **Monitoring & Logs**

### **View Cron Logs in Vercel:**

1. Go to Vercel Dashboard
2. Select your project
3. Go to "Deployments" → "Functions"
4. Click on `/api/cron/daily-discovery`
5. View real-time logs

### **Check Google Sheets:**

Your leads appear automatically in:
- **Leads Sheet** - All discovered leads with scores
- **Daily Summary Sheet** - Statistics for each day

---

## **Customizing Daily Discovery**

Edit `/app/api/cron/daily-discovery/route.ts` to change:

**1. Discovery Targets (niches & locations):**
```typescript
const discoveryTargets = [
  {
    niche: 'Your Niche',
    location: 'Your Location',
    customKeywords: ['keyword1', 'keyword2'],
  },
  // Add more targets...
];
```

**2. Schedule (change time):**

Edit `vercel.json`:
```json
"crons": [
  {
    "path": "/api/cron/daily-discovery",
    "schedule": "0 9 * * *"  // 9 AM UTC daily
  }
]
```

**Cron Schedule Format:**
- `0 9 * * *` = 9 AM daily
- `0 9 * * 1` = 9 AM every Monday
- `0 9,17 * * *` = 9 AM and 5 PM daily

---

## **Manual Trigger (Test)**

You can manually trigger discovery anytime:

```bash
curl -X POST https://your-domain.vercel.app/api/lead-generation \
  -H "Content-Type: application/json" \
  -d '{
    "niche": "HVAC contractors",
    "location": "US",
    "customKeywords": ["hiring", "scaling"]
  }'
```

---

## **Troubleshooting**

### **Cron not running?**

1. Check Vercel logs: Dashboard → Functions → Cron logs
2. Verify environment variables are set
3. Check Google Sheets API is enabled
4. Verify service account has access to sheet

### **Leads not appearing in Google Sheets?**

1. Verify sheet is shared with service account email
2. Check `GOOGLE_SHEETS_ID` is correct
3. Check `GOOGLE_PRIVATE_KEY` format (should have `\n` for newlines)

### **Emails not sending?**

1. Verify Gmail app password is correct
2. Check `GMAIL_USER` is correct
3. Verify 2-Step Verification is enabled on Gmail
4. Check email logs in Vercel

---

## **Scaling to 500+ Leads/Day**

To reach your 200-500 lead target:

1. **Add more discovery targets** in cron endpoint
2. **Run multiple cron jobs** at different times
3. **Increase scraping sources** (add Apify integrations)
4. **Expand to more niches/locations**

Example: Run discovery 3x daily
```json
"crons": [
  {
    "path": "/api/cron/daily-discovery",
    "schedule": "0 6 * * *"   // 6 AM
  },
  {
    "path": "/api/cron/daily-discovery",
    "schedule": "0 12 * * *"  // 12 PM
  },
  {
    "path": "/api/cron/daily-discovery",
    "schedule": "0 18 * * *"  // 6 PM
  }
]
```

---

## **Next Steps**

1. ✅ Push code to GitHub
2. ✅ Deploy to Vercel
3. ✅ Add environment variables
4. ✅ Test manual discovery
5. ✅ Monitor first cron run
6. ✅ Check Google Sheets for leads
7. ✅ Customize niches/schedule as needed

---

## **Support**

- **Vercel Docs**: https://vercel.com/docs
- **Cron Jobs**: https://vercel.com/docs/cron-jobs
- **Environment Variables**: https://vercel.com/docs/projects/environment-variables

---

**Your system is now production-ready! 🎉**
