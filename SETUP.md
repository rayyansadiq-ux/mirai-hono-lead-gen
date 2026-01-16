# 🚀 Mirai Honō Lead Generation System - Setup Guide

## Overview

Complete automated lead generation system for AI automation niche:
- **Daily lead discovery** from 5+ sources (LinkedIn, Facebook, Job Boards, Google Maps, Web Scraping)
- **Intelligent lead scoring** (Hot/Warm/Cold based on pain signals)
- **Google Sheets integration** for team visibility
- **Automated outreach** (Email, LinkedIn DM, WhatsApp)
- **Daily scheduler** for continuous operation

---

## Prerequisites

- Node.js 18+
- npm or bun
- Google Sheets API credentials
- Email service (Gmail or SendGrid)
- Optional: LinkedIn, Facebook, Apify accounts for advanced scraping

---

## Installation

### 1. Clone & Install Dependencies

```bash
cd /home/code/lead-gen-automation
npm install
# or
bun install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your actual values:

```bash
# Google Sheets API
GOOGLE_SHEETS_API_KEY=your_api_key
GOOGLE_SHEETS_ID=your_sheet_id
GOOGLE_SERVICE_ACCOUNT_EMAIL=your_service_account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Email Configuration
EMAIL_SERVICE=gmail
GMAIL_USER=your_email@gmail.com
GMAIL_APP_PASSWORD=your_app_password

# Company Details (Pre-filled)
COMPANY_NAME=Mirai Honō
COMPANY_WEBSITE=www.miraihono.com
COMPANY_EMAIL=info@miraihono.com
COMPANY_WHATSAPP=+92-328-1164724
OUTREACH_SIGNATURE=Rayyan Sadiq\nDirector\nMirai Honō
```

---

## Configuration Guide

### Google Sheets Setup

1. **Create a Google Cloud Project**:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project
   - Enable "Google Sheets API"

2. **Create Service Account**:
   - Go to "Service Accounts"
   - Create new service account
   - Generate JSON key
   - Copy `client_email` and `private_key` to `.env.local`

3. **Create Google Sheet**:
   - Create new Google Sheet
   - Share with service account email
   - Copy Sheet ID from URL: `https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit`

### Email Configuration

**Option A: Gmail (Recommended)**

1. Enable 2-Factor Authentication on Gmail
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Use app password in `GMAIL_APP_PASSWORD`

**Option B: SendGrid**

1. Create SendGrid account
2. Generate API key
3. Set `EMAIL_SERVICE=sendgrid` and `SENDGRID_API_KEY`

### LinkedIn Scraping (Optional)

For LinkedIn lead discovery, you can use:
- **Apify**: https://apify.com (recommended)
- **Bright Data**: https://brightdata.com
- Manual LinkedIn API integration

### Facebook Groups Scraping (Optional)

For Facebook Groups discovery:
- **Apify Facebook Groups Scraper**: https://apify.com/marketplace
- Requires Facebook account credentials

### Job Boards Scraping (Optional)

For Indeed/LinkedIn Jobs discovery:
- **Apify Indeed Scraper**: https://apify.com/marketplace
- **Apify LinkedIn Jobs Scraper**: https://apify.com/marketplace

---

## Running the System

### Development Mode

```bash
npm run dev
# or
bun run dev
```

Visit: http://localhost:3000

### Production Build

```bash
npm run build
npm run start
```

---

## Using the Dashboard

### Daily Lead Discovery

1. **Open Dashboard**: http://localhost:3000
2. **Enter Discovery Criteria**:
   - **Niche**: e.g., "HVAC contractors", "Marketing agencies", "E-commerce brands"
   - **Location**: e.g., "US", "UK", "Canada", "Australia", "GCC"
   - **Custom Keywords** (optional): e.g., "hiring, scaling, automation"
3. **Click "Start Discovery"**
4. **View Results**:
   - 📊 Stats: Total leads, Hot/Warm/Cold breakdown, average score
   - 🔥 Hot Leads: Actively looking, high buying intent
   - 🌡 Warm Leads: Clear pain points, no active request yet

### What Happens Automatically

1. **Lead Discovery**: Searches 5+ sources for prospects
2. **Deduplication**: Removes duplicate leads
3. **Scoring**: Evaluates each lead (0-100 score)
4. **Categorization**: Hot (70-100), Warm (40-69), Cold (0-39)
5. **Google Sheets**: Pushes all leads to your sheet
6. **Outreach**: Sends personalized emails to Hot/Warm leads
7. **Tracking**: Updates lead status in Google Sheets

---

## API Endpoints

### POST /api/lead-generation

**Trigger lead discovery workflow**

Request:
```json
{
  "niche": "HVAC contractors",
  "location": "US",
  "painPoints": ["manual process", "missed calls"],
  "industryFocus": ["home services"],
  "customKeywords": ["hiring", "scaling"]
}
```

Response:
```json
{
  "success": true,
  "message": "Lead generation workflow completed successfully",
  "stats": {
    "discovered": 450,
    "deduplicated": 380,
    "scored": 380,
    "hot": 95,
    "warm": 180,
    "cold": 105,
    "averageScore": "52.3",
    "outreachSent": 275,
    "outreachFailed": 0
  },
  "leads": {
    "hot": [...],
    "warm": [...],
    "cold": [...]
  }
}
```

### GET /api/lead-generation

**Check system status**

Response:
```json
{
  "status": "operational",
  "version": "1.0.0",
  "configuration": {
    "emailService": "gmail",
    "companyName": "Mirai Honō",
    "regions": "US,UK,Canada,Australia,GCC",
    "dailyTarget": "300"
  }
}
```

---

## Scheduling Daily Runs

### Option 1: Cron Job (Linux/Mac)

```bash
# Edit crontab
crontab -e

# Add this line to run discovery daily at 9 AM
0 9 * * * curl -X POST http://localhost:3000/api/lead-generation \
  -H "Content-Type: application/json" \
  -d '{"niche":"HVAC","location":"US"}'
```

### Option 2: GitHub Actions

Create `.github/workflows/daily-discovery.yml`:

```yaml
name: Daily Lead Discovery

on:
  schedule:
    - cron: '0 9 * * *'  # 9 AM daily

jobs:
  discover:
    runs-on: ubuntu-latest
    steps:
      - name: Trigger Lead Discovery
        run: |
          curl -X POST ${{ secrets.APP_URL }}/api/lead-generation \
            -H "Content-Type: application/json" \
            -d '{"niche":"HVAC","location":"US"}'
```

### Option 3: Vercel Cron (if deployed to Vercel)

Create `app/api/cron/route.ts`:

```typescript
export const runtime = 'nodejs';

export async function GET(request: Request) {
  // Verify cron secret
  if (request.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response('Unauthorized', { status: 401 });
  }

  // Trigger lead discovery
  const response = await fetch(`${process.env.APP_URL}/api/lead-generation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      niche: 'HVAC',
      location: 'US',
    }),
  });

  return response;
}
```

---

## Google Sheets Structure

### Leads Sheet

| Column | Description |
|--------|-------------|
| Company | Business name |
| Contact Name | Decision maker name |
| Email | Contact email |
| Phone | Contact phone |
| Website | Company website |
| Location | Geographic location |
| Industry | Business industry |
| Temperature | Hot/Warm/Cold |
| Score | 0-100 lead score |
| Pain Points | Identified pain points |
| Suggested Solution | AI solution recommendation |
| Outreach Angle | Personalized message angle |
| Automation Use Case | Specific automation need |
| Lead Volume | High/Medium/Low |
| Buying Signals | Indicators of buying intent |
| LinkedIn URL | LinkedIn profile link |
| Facebook URL | Facebook page link |
| Source | Discovery source |
| Discovered Date | When lead was found |
| Status | New/Outreach Sent/Replied/Booked Call |
| Last Outreach | Last contact date |
| Notes | Team notes |

### Daily Summary Sheet

| Column | Description |
|--------|-------------|
| Date | Discovery date |
| Total Leads | Total leads found |
| Hot Leads | Number of hot leads |
| Warm Leads | Number of warm leads |
| Cold Leads | Number of cold leads |
| Average Score | Average lead score |
| Hot % | Percentage of hot leads |
| Warm % | Percentage of warm leads |
| Cold % | Percentage of cold leads |

---

## Lead Scoring Logic

### Hot Leads (70-100 points)

Indicators:
- Actively hiring support staff
- Complaining about pain points
- Searching for automation solutions
- Urgent/ASAP language
- Scaling/growing business

### Warm Leads (40-69 points)

Indicators:
- Manual processes mentioned
- Repetitive tasks
- Inefficiency complaints
- Growing business
- Expanding team

### Cold Leads (0-39 points)

Indicators:
- Small/startup business
- Limited budget
- Early stage
- Exploring options
- No visible urgency

---

## Outreach Personalization

Each email is personalized based on:

1. **Company Name**: "Hi [Company]"
2. **Pain Point**: "I noticed you likely deal with [pain point]"
3. **Solution**: "We help with [specific solution]"
4. **Results**: "Save 10+ hours/week, reduce costs by 40-60%"
5. **CTA**: "15-minute discovery call"

Example email:

```
Hi [Name],

I noticed [Company] likely handles a lot of manual processes. 
We help businesses like yours automate repetitive tasks and save 10+ hours per week.

Here's what we typically help businesses like [Company] achieve:
• AI Workflow Automation - Automate repetitive tasks and save 10+ hours/week
• Reduce operational costs by 40-60%
• Free up your team to focus on growth

I'd love to spend 15 minutes understanding your specific situation and see if we can help.

Would you be open to a quick call next week?

Best regards,
Rayyan Sadiq
Director
Mirai Honō
www.miraihono.com
info@miraihono.com
+92-328-1164724
```

---

## Troubleshooting

### Google Sheets Connection Failed

- Verify service account email is shared on the sheet
- Check `GOOGLE_PRIVATE_KEY` format (should include `\n` for newlines)
- Ensure Google Sheets API is enabled in Cloud Console

### Email Not Sending

- For Gmail: Verify app password is correct (not regular password)
- Check email address is correct
- Verify SMTP settings for SendGrid

### No Leads Found

- Check niche and location spelling
- Verify scraping services are accessible
- Check API keys for Apify/Bright Data if using advanced scraping

### Rate Limiting

- Increase delay between outreach sends (default: 2000ms)
- Reduce batch size (default: 50 leads per batch)
- Use multiple email accounts for distribution

---

## Advanced Configuration

### Custom Pain Point Keywords

Edit `lib/leadDiscovery.ts`:

```typescript
const PAIN_POINT_KEYWORDS = [
  'your custom keyword',
  'another keyword',
  // ...
];
```

### Custom Lead Scoring

Edit `lib/leadScoring.ts`:

```typescript
const HOT_SIGNALS = [
  'your hot signal',
  // ...
];

const WARM_SIGNALS = [
  'your warm signal',
  // ...
];
```

### Custom Outreach Messages

Edit `lib/outreachEngine.ts`:

```typescript
function generateEmailBody(lead: ScoredLead, config: OutreachConfig): string {
  // Customize email template
}
```

---

## Support & Documentation

- **API Docs**: See inline comments in `/app/api/lead-generation/route.ts`
- **Lead Discovery**: See `/lib/leadDiscovery.ts`
- **Lead Scoring**: See `/lib/leadScoring.ts`
- **Outreach**: See `/lib/outreachEngine.ts`
- **Google Sheets**: See `/lib/googleSheetsIntegration.ts`

---

## Next Steps

1. ✅ Set up environment variables
2. ✅ Configure Google Sheets
3. ✅ Configure email service
4. ✅ Run `npm run dev`
5. ✅ Test with sample discovery
6. ✅ Set up daily scheduler
7. ✅ Monitor Google Sheets for leads
8. ✅ Track outreach responses

---

**Built for Mirai Honō | AI Automation & Digital Solutions**
