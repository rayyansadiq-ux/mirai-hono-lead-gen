/**
 * Google Sheets Integration
 * Pushes scored leads to Google Sheets for team visibility
 * Creates structured lead table with all relevant information
 */

import { GoogleSpreadsheet } from 'google-spreadsheet';
import type { ScoredLead } from './leadScoring';

/**
 * Initializes Google Sheets connection
 * Requires: GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEETS_ID
 */
async function initializeSheet() {
  try {
    const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEETS_ID);

    // Authenticate using service account
    await doc.useServiceAccountAuth({
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || '',
      private_key: (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
    });

    await doc.loadInfo();
    return doc;
  } catch (error) {
    console.error('[Google Sheets Error] Failed to initialize:', error);
    throw error;
  }
}

/**
 * Creates or gets the leads worksheet
 * Columns: Company, Contact Name, Email, Phone, Website, Location, Industry,
 *          Lead Temperature, Score, Pain Points, Suggested Solution, Outreach Angle,
 *          Automation Use Case, Lead Volume, Buying Signals, Source, Discovered Date
 */
async function getOrCreateLeadsSheet(doc: any) {
  try {
    // Try to get existing sheet
    let sheet = doc.sheetsByTitle['Leads'];

    if (!sheet) {
      // Create new sheet if it doesn't exist
      sheet = await doc.addSheet({
        title: 'Leads',
        headerValues: [
          'Company',
          'Contact Name',
          'Email',
          'Phone',
          'Website',
          'Location',
          'Industry',
          'Temperature',
          'Score',
          'Pain Points',
          'Suggested Solution',
          'Outreach Angle',
          'Automation Use Case',
          'Lead Volume',
          'Buying Signals',
          'LinkedIn URL',
          'Facebook URL',
          'Source',
          'Discovered Date',
          'Status',
          'Last Outreach',
          'Notes',
        ],
      });

      console.log('✅ Created new "Leads" worksheet');
    }

    return sheet;
  } catch (error) {
    console.error('[Google Sheets Error] Failed to get/create sheet:', error);
    throw error;
  }
}

/**
 * Pushes scored leads to Google Sheets
 * Appends new leads to the sheet
 */
export async function pushLeadsToSheet(leads: ScoredLead[]) {
  try {
    console.log(`\n📊 Pushing ${leads.length} leads to Google Sheets...`);

    const doc = await initializeSheet();
    const sheet = await getOrCreateLeadsSheet(doc);

    // Prepare rows for insertion
    const rows = leads.map(lead => ({
      'Company': lead.company,
      'Contact Name': lead.name,
      'Email': lead.email || '',
      'Phone': lead.phone || '',
      'Website': lead.website || '',
      'Location': lead.location,
      'Industry': lead.industry,
      'Temperature': lead.temperature,
      'Score': lead.score,
      'Pain Points': lead.painPoints.join(', '),
      'Suggested Solution': lead.suggestedSolution,
      'Outreach Angle': lead.outreachAngle,
      'Automation Use Case': lead.automationUseCase,
      'Lead Volume': lead.estimatedLeadVolume,
      'Buying Signals': lead.buyingSignals.join(', '),
      'LinkedIn URL': lead.linkedinUrl || '',
      'Facebook URL': lead.facebookUrl || '',
      'Source': lead.source,
      'Discovered Date': new Date(lead.discoveredAt).toISOString(),
      'Status': 'New',
      'Last Outreach': '',
      'Notes': '',
    }));

    // Add rows to sheet
    await sheet.addRows(rows);

    console.log(`✅ Successfully pushed ${leads.length} leads to Google Sheets`);
    return true;
  } catch (error) {
    console.error('[Google Sheets Error] Failed to push leads:', error);
    throw error;
  }
}

/**
 * Gets all leads from Google Sheets
 * Used for tracking outreach status and avoiding duplicates
 */
export async function getLeadsFromSheet() {
  try {
    const doc = await initializeSheet();
    const sheet = await getOrCreateLeadsSheet(doc);

    const rows = await sheet.getRows();
    return rows.map(row => ({
      company: row.get('Company'),
      email: row.get('Email'),
      temperature: row.get('Temperature'),
      status: row.get('Status'),
      lastOutreach: row.get('Last Outreach'),
    }));
  } catch (error) {
    console.error('[Google Sheets Error] Failed to get leads:', error);
    return [];
  }
}

/**
 * Updates lead status in Google Sheets
 * Called after outreach is sent
 */
export async function updateLeadStatus(
  email: string,
  status: 'Outreach Sent' | 'Replied' | 'Booked Call' | 'Qualified' | 'Not Interested',
  notes?: string
) {
  try {
    const doc = await initializeSheet();
    const sheet = await getOrCreateLeadsSheet(doc);

    const rows = await sheet.getRows();
    const leadRow = rows.find(row => row.get('Email') === email);

    if (leadRow) {
      leadRow.set('Status', status);
      leadRow.set('Last Outreach', new Date().toISOString());
      if (notes) leadRow.set('Notes', notes);
      await leadRow.save();

      console.log(`✅ Updated lead status: ${email} → ${status}`);
      return true;
    }

    console.warn(`⚠️ Lead not found: ${email}`);
    return false;
  } catch (error) {
    console.error('[Google Sheets Error] Failed to update lead status:', error);
    return false;
  }
}

/**
 * Creates a summary sheet with daily statistics
 */
export async function createDailySummary(
  totalLeads: number,
  hotLeads: number,
  warmLeads: number,
  coldLeads: number,
  averageScore: number
) {
  try {
    const doc = await initializeSheet();

    // Try to get existing summary sheet
    let summarySheet = doc.sheetsByTitle['Daily Summary'];

    if (!summarySheet) {
      summarySheet = await doc.addSheet({
        title: 'Daily Summary',
        headerValues: [
          'Date',
          'Total Leads',
          'Hot Leads',
          'Warm Leads',
          'Cold Leads',
          'Average Score',
          'Hot %',
          'Warm %',
          'Cold %',
        ],
      });
    }

    // Add summary row
    const hotPercent = ((hotLeads / totalLeads) * 100).toFixed(1);
    const warmPercent = ((warmLeads / totalLeads) * 100).toFixed(1);
    const coldPercent = ((coldLeads / totalLeads) * 100).toFixed(1);

    await summarySheet.addRows([
      {
        'Date': new Date().toISOString().split('T')[0],
        'Total Leads': totalLeads,
        'Hot Leads': hotLeads,
        'Warm Leads': warmLeads,
        'Cold Leads': coldLeads,
        'Average Score': averageScore.toFixed(1),
        'Hot %': hotPercent,
        'Warm %': warmPercent,
        'Cold %': coldPercent,
      },
    ]);

    console.log('✅ Created daily summary');
    return true;
  } catch (error) {
    console.error('[Google Sheets Error] Failed to create summary:', error);
    return false;
  }
}

export { ScoredLead };
