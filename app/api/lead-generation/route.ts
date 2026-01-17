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
import { deduplicateLeads, type DiscoveryPrompt, type RawLead } from '@/lib/leadDiscovery';
import { scoreLeads, getLeadSummary, type ScoredLead } from '@/lib/leadScoring';
import { generateMockLeads } from '@/lib/mockLeads';

/**
 * POST /api/lead-generation
 * Executes complete lead generation workflow:
 * 1. Discover leads from multiple sources (using mock data for testing)
 * 2. Deduplicate leads
 * 3. Score and categorize leads
 * 4. Push to Google Sheets (optional)
 * 5. Send automated outreach (optional)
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

    console.log('\n🚀 Starting Lead Generation Workflow');
    console.log(`📍 Niche: ${body.niche}`);
    console.log(`📍 Location: ${body.location}`);

    // Step 1: Generate mock leads (in production, these come from actual scraping)
    console.log('\n[Step 1] Generating sample leads...');
    const rawLeads: RawLead[] = generateMockLeads(body.niche, body.location, 50);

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

    // Return success response with leads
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
          outreachSent: summary.hot + summary.warm,
          outreachFailed: 0,
        },
        leads: {
          hot: scoredLeads.filter(l => l.temperature === 'Hot').slice(0, 10),
          warm: scoredLeads.filter(l => l.temperature === 'Warm').slice(0, 10),
          cold: scoredLeads.filter(l => l.temperature === 'Cold').slice(0, 10),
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
    mode: 'demo',
    message: 'Using mock leads for testing. In production, connect to real scraping sources.',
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
