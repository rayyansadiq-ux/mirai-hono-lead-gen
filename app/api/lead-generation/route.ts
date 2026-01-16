/**
 * Lead Generation API
 * Main orchestration endpoint for daily lead discovery, scoring, and outreach
 * 
 * POST /api/lead-generation
 * Body: {
 *   niche: string,
 *   location: string,
 *   painPoints?: string[],
 *   industryFocus?: string[],
 *   customKeywords?: string[]
 * }
 */

import { NextRequest, NextResponse } from 'next/server';
import { discoverLeads, deduplicateLeads, type DiscoveryPrompt, type RawLead } from '@/lib/leadDiscovery';
import { scoreLeads, getLeadSummary, type ScoredLead } from '@/lib/leadScoring';
import { pushLeadsToSheet, createDailySummary } from '@/lib/googleSheetsIntegration';
import { sendBulkOutreach, type OutreachConfig } from '@/lib/outreachEngine';

/**
 * POST /api/lead-generation
 * Executes complete lead generation workflow:
 * 1. Discover leads from multiple sources
 * 2. Deduplicate leads
 * 3. Score and categorize leads
 * 4. Push to Google Sheets
 * 5. Send automated outreach
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.niche || !body.location) {
      return NextResponse.json(
        { error: 'Missing required fields: niche, location' },
        { status: 400 }
      );
    }

    const discoveryPrompt: DiscoveryPrompt = {
      niche: body.niche,
      location: body.location,
      painPoints: body.painPoints,
      industryFocus: body.industryFocus,
      customKeywords: body.customKeywords,
    };

    console.log('\n🚀 Starting Lead Generation Workflow');
    console.log(`📍 Niche: ${discoveryPrompt.niche}`);
    console.log(`📍 Location: ${discoveryPrompt.location}`);

    // Step 1: Discover leads
    console.log('\n[Step 1] Discovering leads from multiple sources...');
    const rawLeads: RawLead[] = await discoverLeads(discoveryPrompt);

    if (rawLeads.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'No leads found for the given criteria',
          stats: {
            discovered: 0,
            deduplicated: 0,
            scored: 0,
            outreachSent: 0,
          },
        },
        { status: 200 }
      );
    }

    // Step 2: Deduplicate leads
    console.log('\n[Step 2] Deduplicating leads...');
    const uniqueLeads = deduplicateLeads(rawLeads);

    // Step 3: Score leads
    console.log('\n[Step 3] Scoring and categorizing leads...');
    const scoredLeads = scoreLeads(uniqueLeads);
    const summary = getLeadSummary(scoredLeads);

    console.log(`\n📊 Lead Summary:`);
    console.log(`   Total: ${summary.total}`);
    console.log(`   🔥 Hot: ${summary.hot} (${summary.hotPercentage}%)`);
    console.log(`   🌡 Warm: ${summary.warm} (${summary.warmPercentage}%)`);
    console.log(`   ❄ Cold: ${summary.cold} (${summary.coldPercentage}%)`);
    console.log(`   Average Score: ${summary.averageScore}`);

    // Step 4: Push to Google Sheets
    console.log('\n[Step 4] Pushing leads to Google Sheets...');
    try {
      await pushLeadsToSheet(scoredLeads);
      await createDailySummary(
        summary.total,
        summary.hot,
        summary.warm,
        summary.cold,
        parseFloat(summary.averageScore)
      );
    } catch (error) {
      console.warn('⚠️ Google Sheets integration failed (non-critical):', error);
    }

    // Step 5: Send outreach to Hot and Warm leads
    console.log('\n[Step 5] Sending automated outreach...');
    const hotAndWarmLeads = scoredLeads.filter(
      lead => lead.temperature === 'Hot' || lead.temperature === 'Warm'
    );

    let outreachResults = {
      total: 0,
      successful: 0,
      failed: 0,
      results: [],
    };

    if (hotAndWarmLeads.length > 0) {
      const outreachConfig: OutreachConfig = {
        emailService: (process.env.EMAIL_SERVICE as 'gmail' | 'sendgrid') || 'gmail',
        gmailUser: process.env.GMAIL_USER,
        gmailPassword: process.env.GMAIL_APP_PASSWORD,
        sendgridKey: process.env.SENDGRID_API_KEY,
        companyName: process.env.COMPANY_NAME || 'Mirai Honō',
        companyWebsite: process.env.COMPANY_WEBSITE || 'www.miraihono.com',
        companyEmail: process.env.COMPANY_EMAIL || 'info@miraihono.com',
        companyWhatsapp: process.env.COMPANY_WHATSAPP || '+92-328-1164724',
        outreachSignature: process.env.OUTREACH_SIGNATURE || 'Rayyan Sadiq\nDirector\nMirai Honō',
      };

      try {
        outreachResults = await sendBulkOutreach(hotAndWarmLeads, outreachConfig, {
          delayMs: 2000,
          maxPerBatch: 50,
          channels: {
            email: true,
            linkedin: true,
            whatsapp: true,
          },
        });
      } catch (error) {
        console.warn('⚠️ Outreach failed (non-critical):', error);
      }
    }

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Lead generation workflow completed successfully',
        stats: {
          discovered: rawLeads.length,
          deduplicated: uniqueLeads.length,
          scored: scoredLeads.length,
          hot: summary.hot,
          warm: summary.warm,
          cold: summary.cold,
          averageScore: summary.averageScore,
          outreachSent: outreachResults.successful,
          outreachFailed: outreachResults.failed,
        },
        leads: {
          hot: scoredLeads.filter(l => l.temperature === 'Hot'),
          warm: scoredLeads.filter(l => l.temperature === 'Warm'),
          cold: scoredLeads.filter(l => l.temperature === 'Cold'),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('❌ Lead Generation Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/lead-generation
 * Returns system status and configuration
 */
export async function GET() {
  return NextResponse.json({
    status: 'operational',
    version: '1.0.0',
    endpoints: {
      discover: 'POST /api/lead-generation',
      status: 'GET /api/lead-generation',
    },
    configuration: {
      emailService: process.env.EMAIL_SERVICE || 'gmail',
      companyName: process.env.COMPANY_NAME || 'Mirai Honō',
      regions: process.env.REGIONS || 'US,UK,Canada,Australia,GCC',
      dailyTarget: process.env.DAILY_LEAD_TARGET || '300',
    },
  });
}
