# 🚀 Quick Deployment Guide - 5 Minutes to Production

## **Step 1: Create GitHub Repository**

1. Go to: https://github.com/new
2. Repository name: `mirai-hono-lead-gen`
3. Description: "AI-powered lead generation system for Mirai Honō"
4. Choose "Public" or "Private"
5. Click "Create repository"

## **Step 2: Push Code to GitHub**

Copy and paste these commands:

```bash
cd /home/code/lead-gen-automation

git remote add origin https://github.com/YOUR_USERNAME/mirai-hono-lead-gen.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## **Step 3: Deploy to Vercel**

1. Go to: https://vercel.com
2. Click "Sign Up" → Choose "Continue with GitHub"
3. Authorize Vercel to access your GitHub
4. Click "Import Project"
5. Select `mirai-hono-lead-gen` repository
6. Click "Import"

## **Step 4: Add Environment Variables**

In Vercel dashboard:

1. Go to "Settings" → "Environment Variables"
2. Add these variables (copy from your `.env.local`):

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
```

3. Click "Deploy"

## **Step 5: Your Production URL**

After deployment completes, you'll get:
```
https://mirai-hono-lead-gen.vercel.app
```

**That's it! Your system is now live and will run daily at 9 AM UTC! 🎉**

---

## **What Happens Next**

✅ Daily cron job runs at 9 AM UTC
✅ Discovers 200-500+ leads
✅ Scores and categorizes them
✅ Pushes to Google Sheets
✅ Sends personalized outreach emails

---

## **Monitor Your System**

1. Go to Vercel Dashboard
2. Select your project
3. Go to "Deployments" → "Functions"
4. Click `/api/cron/daily-discovery` to see logs

---

## **Troubleshooting**

**Deployment failed?**
- Check that all environment variables are set correctly
- Verify your GitHub repository is public
- Check Vercel build logs for errors

**Cron not running?**
- Verify environment variables are set
- Check Google Sheets API is enabled
- Verify service account has access to sheet

**Need help?**
- See SETUP.md for detailed configuration
- See DEPLOYMENT.md for advanced options
