# 🚀 Mirai Honō Lead Generation Engine

**Fully automated AI-powered lead discovery, scoring, and outreach system**

Discover 200-500+ qualified leads daily across US, UK, Canada, Australia, and GCC markets.

---

## ✨ What It Does

### 🔍 **Lead Discovery**
- Searches 5+ sources: LinkedIn, Facebook Groups, Job Boards, Google Maps, Web Scraping
- Finds prospects in AI automation niche
- Identifies pain points and buying signals
- Deduplicates leads automatically

### 📊 **Lead Scoring**
- Scores each lead 0-100 based on pain signals
- Categorizes as Hot (70-100), Warm (40-69), Cold (0-39)
- Extracts pain points and automation use cases
- Generates personalized outreach angles

### 📧 **Automated Outreach**
- Sends personalized emails (primary channel)
- LinkedIn DM templates (secondary)
- WhatsApp messages (secondary)
- Respects rate limits and delays

### 📊 **Google Sheets Integration**
- Real-time lead table with all prospect data
- Daily summary statistics
- Lead status tracking
- Team visibility and collaboration

### ⏰ **Daily Automation**
- Runs automatically every day at 9 AM UTC
- Discovers leads from 5 different niches
- Scores and categorizes them
- Pushes to Google Sheets
- Sends outreach emails

---

## 🎯 Key Features

✅ **Multi-Source Discovery** - LinkedIn, Facebook, Job Boards, Google Maps, Web Scraping
✅ **Intelligent Scoring** - 0-100 point system with Hot/Warm/Cold categorization
✅ **Pain Point Analysis** - Identifies specific business challenges
✅ **Personalized Outreach** - Custom emails based on pain points
✅ **Google Sheets Sync** - Real-time lead table for your team
✅ **Daily Automation** - Runs automatically on schedule
✅ **Email Integration** - Gmail or SendGrid support
✅ **Status Tracking** - Monitor outreach responses
✅ **Production Ready** - Deploy to Vercel in 5 minutes

---

## 📋 System Architecture

```
Lead Discovery Engine
├── LinkedIn Scraper
├── Facebook Groups Scraper
├── Job Boards Scraper
├── Google Maps Scraper
└── Web Scraping Engine

↓

Lead Scoring Engine
├── Pain Point Analysis
├── Buying Signal Detection
├── Lead Volume Estimation
└── Automation Use Case Mapping

↓

Google Sheets Integration
├── Leads Sheet (all prospects)
└── Daily Summary Sheet (statistics)

↓

Outreach Engine
├── Email (Primary)
├── LinkedIn DM (Secondary)
└── WhatsApp (Secondary)

↓

Daily Scheduler (Cron)
└── Runs automatically at 9 AM UTC
```

---

## 🚀 Quick Start

### **1. Local Development**

```bash
# Install dependencies
npm install

# Create .env.local with your credentials
cp .env.example .env.local

# Run development server
npm run dev

# Open dashboard
open http://localhost:3000
```

### **2. Production Deployment**

```bash
# Push to GitHub
git push origin main

# Deploy to Vercel
# 1. Go to https://vercel.com
# 2. Import your GitHub repository
# 3. Add environment variables
# 4. Deploy!
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

---

## 📊 Dashboard

Access your live dashboard at:
- **Local**: http://localhost:3000
- **Production**: https://mirai-hono-lead-gen.vercel.app

### Daily Discovery Prompt
Enter niche and location, system discovers and scores leads automatically.

### Statistics
- Total leads discovered
- Hot/Warm/Cold breakdown
- Average lead score
- Outreach sent count

### Lead Details
- Company name and contact
- Email, phone, website
- Pain points and solutions
- Lead temperature and score
- Buying signals

---

## 🔧 Configuration

### Environment Variables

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

# Company Details
COMPANY_NAME=Mirai Honō
COMPANY_WEBSITE=www.miraihono.com
COMPANY_EMAIL=info@miraihono.com
COMPANY_WHATSAPP=+92-328-1164724
OUTREACH_SIGNATURE=Rayyan Sadiq\nDirector\nMirai Honō
```

See [SETUP.md](./SETUP.md) for detailed configuration guide.

---

## 📈 Lead Scoring Logic

### 🔥 Hot Leads (70-100 points)
- Actively hiring support staff
- Complaining about pain points
- Searching for automation solutions
- Urgent/ASAP language
- Scaling/growing business

### 🌡 Warm Leads (40-69 points)
- Manual processes mentioned
- Repetitive tasks
- Inefficiency complaints
- Growing business
- Expanding team

### ❄ Cold Leads (0-39 points)
- Small/startup business
- Limited budget
- Early stage
- Exploring options
- No visible urgency

---

## 📧 Outreach Format

Each email is personalized based on:
- Company name
- Pain point
- Suggested solution
- Expected results
- Call-to-action (15-min discovery call)

Example:
```
Hi [Name],

I noticed [Company] likely handles [pain point]. 
We help businesses like yours with [solution] - 
typically saving 10+ hours/week and reducing costs by 40-60%.

Would you be open to a quick 15-minute call?

Best regards,
Rayyan Sadiq
Director
Mirai Honō
```

---

## 🔄 Daily Automation

**Every day at 9 AM UTC:**

1. Discovers leads from 5 niches (HVAC, Marketing, E-commerce, Plumbing, Cleaning)
2. Finds 200-500+ qualified prospects
3. Scores each lead (0-100)
4. Categorizes as Hot/Warm/Cold
5. Pushes to Google Sheets
6. Sends personalized outreach emails
7. Updates lead status

**Customize in `/app/api/cron/daily-discovery/route.ts`**

---

## 📊 Google Sheets Structure

### Leads Sheet
| Column | Description |
|--------|-------------|
| Company | Business name |
| Contact Name | Decision maker |
| Email | Contact email |
| Phone | Contact phone |
| Website | Company website |
| Location | Geographic location |
| Industry | Business industry |
| Temperature | Hot/Warm/Cold |
| Score | 0-100 lead score |
| Pain Points | Identified pain points |
| Suggested Solution | AI solution recommendation |
| Outreach Angle | Personalized message |
| Automation Use Case | Specific automation need |
| Lead Volume | High/Medium/Low |
| Buying Signals | Buying intent indicators |
| Status | New/Outreach Sent/Replied/Booked |
| Last Outreach | Last contact date |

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

## 🛠 API Endpoints

### POST /api/lead-generation
Trigger lead discovery workflow

**Request:**
```json
{
  "niche": "HVAC contractors",
  "location": "US",
  "painPoints": ["manual process", "missed calls"],
  "industryFocus": ["home services"],
  "customKeywords": ["hiring", "scaling"]
}
```

**Response:**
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
  }
}
```

### GET /api/lead-generation
Check system status

**Response:**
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

## 📚 Documentation

- **[SETUP.md](./SETUP.md)** - Complete setup guide (Google Sheets, Gmail, configuration)
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment to Vercel
- **[API.md](./API.md)** - API endpoint documentation

---

## 🎯 Target Industries

- Home Services (HVAC, Plumbing, Roofing, Cleaning, Pest Control)
- Agencies (Marketing, Lead Gen, Web Dev, Call Centers)
- E-commerce (Shopify, WooCommerce, DTC Brands)
- Local Service Businesses
- SaaS Companies
- Real Estate
- Insurance
- Healthcare
- And more...

---

## 💡 Use Cases

**Lead Handling & CRM Automation**
- Automate lead qualification
- Nurture leads automatically
- Reduce response time

**AI Calling Agents**
- Never miss a lead call
- Auto-answer and qualify
- 24/7 availability

**Chatbots & Customer Support**
- Handle 80% of inquiries automatically
- 24/7 customer support
- Reduce support costs

**E-commerce Automation**
- Recover abandoned carts
- Post-purchase follow-ups
- Increase repeat purchases

**Workflow Automation**
- Automate repetitive tasks
- Save 10+ hours/week
- Improve accuracy to 99.9%

---

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/mirai-hono-lead-gen.git
   cd mirai-hono-lead-gen
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your credentials
   ```

4. **Run locally**
   ```bash
   npm run dev
   open http://localhost:3000
   ```

5. **Deploy to production**
   - See [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 📞 Support

- **Documentation**: See SETUP.md and DEPLOYMENT.md
- **Issues**: Check troubleshooting sections
- **Questions**: Review inline code comments

---

## 📄 License

Built for Mirai Honō | AI Automation & Digital Solutions

---

**Ready to discover 200-500+ qualified leads daily? Let's go! 🚀**
