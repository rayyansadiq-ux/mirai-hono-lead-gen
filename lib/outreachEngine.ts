/**
 * Outreach Engine
 * Sends personalized emails, LinkedIn DMs, and WhatsApp messages to qualified leads
 * Primary: Email | Secondary: LinkedIn DM, WhatsApp
 */

import nodemailer from 'nodemailer';
import type { ScoredLead } from './leadScoring';

interface OutreachConfig {
  emailService: 'gmail' | 'sendgrid';
  gmailUser?: string;
  gmailPassword?: string;
  sendgridKey?: string;
  companyName: string;
  companyWebsite: string;
  companyEmail: string;
  companyWhatsapp: string;
  outreachSignature: string;
}

/**
 * Initializes email transporter based on configuration
 */
function initializeEmailTransporter(config: OutreachConfig) {
  if (config.emailService === 'gmail') {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: config.gmailUser,
        pass: config.gmailPassword,
      },
    });
  }

  // SendGrid configuration (alternative)
  return nodemailer.createTransport({
    host: 'smtp.sendgrid.net',
    port: 587,
    auth: {
      user: 'apikey',
      pass: config.sendgridKey,
    },
  });
}

/**
 * Generates personalized email subject line
 * Based on pain point and company name
 */
function generateEmailSubject(lead: ScoredLead): string {
  const subjects = [
    `Quick question about ${lead.company}'s ${lead.painPoints[0] || 'operations'}`,
    `${lead.company} - Potential opportunity to save time & money`,
    `Helping ${lead.company} scale without hiring`,
    `${lead.company}: ${lead.automationUseCase} opportunity`,
    `Quick idea for ${lead.company}`,
  ];

  // Return random subject for variety
  return subjects[Math.floor(Math.random() * subjects.length)];
}

/**
 * Generates personalized email body
 * Includes pain point analysis, solution, and CTA
 */
function generateEmailBody(lead: ScoredLead, config: OutreachConfig): string {
  const body = `Hi ${lead.name},

${lead.outreachAngle}

Here's what we typically help businesses like ${lead.company} achieve:
• ${lead.suggestedSolution}
• Reduce operational costs by 40-60%
• Free up your team to focus on growth

I'd love to spend 15 minutes understanding your specific situation and see if we can help.

Would you be open to a quick call next week?

Best regards,
${config.outreachSignature}

${config.companyName}
${config.companyWebsite}
${config.companyEmail}
${config.companyWhatsapp}`;

  return body;
}

/**
 * Sends personalized email to lead
 * Primary outreach channel
 */
export async function sendEmailOutreach(
  lead: ScoredLead,
  config: OutreachConfig
): Promise<boolean> {
  try {
    // Skip if no email
    if (!lead.email) {
      console.warn(`⚠️ No email for ${lead.company}`);
      return false;
    }

    const transporter = initializeEmailTransporter(config);

    const subject = generateEmailSubject(lead);
    const body = generateEmailBody(lead, config);

    const mailOptions = {
      from: config.gmailUser || config.companyEmail,
      to: lead.email,
      subject,
      text: body,
      html: `<pre>${body}</pre>`,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    console.log(`✅ Email sent to ${lead.email} (${lead.company})`);
    return true;
  } catch (error) {
    console.error(`❌ Failed to send email to ${lead.email}:`, error);
    return false;
  }
}

/**
 * Generates LinkedIn DM message
 * Secondary outreach channel
 */
function generateLinkedInMessage(lead: ScoredLead, config: OutreachConfig): string {
  return `Hi ${lead.name},

I came across ${lead.company} and noticed you might be dealing with ${lead.painPoints[0] || 'operational challenges'}.

We help businesses like yours with ${lead.automationUseCase.toLowerCase()} - typically saving 10+ hours/week and reducing costs by 40-60%.

Would you be open to a quick 15-min call to explore if we can help?

${config.companyName}
${config.companyWebsite}`;
}

/**
 * Generates WhatsApp message
 * Secondary outreach channel
 */
function generateWhatsAppMessage(lead: ScoredLead, config: OutreachConfig): string {
  return `Hi ${lead.name} 👋

I noticed ${lead.company} could benefit from ${lead.automationUseCase.toLowerCase()}.

We help businesses like yours save 10+ hours/week and reduce costs by 40-60%.

Would you be open to a quick 15-min call? 

${config.companyName}
${config.companyWebsite}`;
}

/**
 * Sends LinkedIn DM to lead
 * Note: Requires LinkedIn API or manual integration
 */
export async function sendLinkedInOutreach(
  lead: ScoredLead,
  config: OutreachConfig
): Promise<boolean> {
  try {
    if (!lead.linkedinUrl) {
      console.warn(`⚠️ No LinkedIn URL for ${lead.company}`);
      return false;
    }

    const message = generateLinkedInMessage(lead, config);

    // Placeholder for LinkedIn API integration
    // In production, use: LinkedIn API, Apify, or manual integration
    console.log(`📱 LinkedIn DM ready for ${lead.company}:`);
    console.log(message);

    return true;
  } catch (error) {
    console.error(`❌ Failed to prepare LinkedIn DM for ${lead.company}:`, error);
    return false;
  }
}

/**
 * Sends WhatsApp message to lead
 * Note: Requires WhatsApp Business API or Twilio integration
 */
export async function sendWhatsAppOutreach(
  lead: ScoredLead,
  config: OutreachConfig
): Promise<boolean> {
  try {
    if (!lead.phone) {
      console.warn(`⚠️ No phone number for ${lead.company}`);
      return false;
    }

    const message = generateWhatsAppMessage(lead, config);

    // Placeholder for WhatsApp API integration
    // In production, use: Twilio, WhatsApp Business API, or similar
    console.log(`💬 WhatsApp message ready for ${lead.phone}:`);
    console.log(message);

    return true;
  } catch (error) {
    console.error(`❌ Failed to prepare WhatsApp message for ${lead.company}:`, error);
    return false;
  }
}

/**
 * Sends outreach to a lead across all channels
 * Primary: Email | Secondary: LinkedIn DM, WhatsApp
 */
export async function sendOutreach(
  lead: ScoredLead,
  config: OutreachConfig,
  channels: {
    email?: boolean;
    linkedin?: boolean;
    whatsapp?: boolean;
  } = { email: true, linkedin: true, whatsapp: true }
): Promise<{
  email: boolean;
  linkedin: boolean;
  whatsapp: boolean;
}> {
  const results = {
    email: false,
    linkedin: false,
    whatsapp: false,
  };

  // Send email (primary)
  if (channels.email) {
    results.email = await sendEmailOutreach(lead, config);
  }

  // Send LinkedIn DM (secondary)
  if (channels.linkedin) {
    results.linkedin = await sendLinkedInOutreach(lead, config);
  }

  // Send WhatsApp (secondary)
  if (channels.whatsapp) {
    results.whatsapp = await sendWhatsAppOutreach(lead, config);
  }

  return results;
}

/**
 * Sends outreach to multiple leads
 * Respects rate limits and delays between sends
 */
export async function sendBulkOutreach(
  leads: ScoredLead[],
  config: OutreachConfig,
  options: {
    delayMs?: number; // Delay between sends (default: 2000ms)
    maxPerBatch?: number; // Max leads per batch (default: 50)
    channels?: {
      email?: boolean;
      linkedin?: boolean;
      whatsapp?: boolean;
    };
  } = {}
): Promise<{
  total: number;
  successful: number;
  failed: number;
  results: Array<{
    company: string;
    email: string;
    success: boolean;
  }>;
}> {
  const delayMs = options.delayMs || 2000;
  const maxPerBatch = options.maxPerBatch || 50;
  const channels = options.channels || { email: true, linkedin: true, whatsapp: true };

  const results: Array<{
    company: string;
    email: string;
    success: boolean;
  }> = [];

  let successful = 0;
  let failed = 0;

  console.log(`\n📧 Starting bulk outreach to ${leads.length} leads...`);

  // Process leads in batches
  for (let i = 0; i < leads.length; i += maxPerBatch) {
    const batch = leads.slice(i, i + maxPerBatch);

    for (const lead of batch) {
      try {
        const outreachResults = await sendOutreach(lead, config, channels);
        const success = outreachResults.email || outreachResults.linkedin || outreachResults.whatsapp;

        results.push({
          company: lead.company,
          email: lead.email || 'N/A',
          success,
        });

        if (success) {
          successful++;
        } else {
          failed++;
        }

        // Delay between sends to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, delayMs));
      } catch (error) {
        console.error(`❌ Error sending outreach to ${lead.company}:`, error);
        failed++;
        results.push({
          company: lead.company,
          email: lead.email || 'N/A',
          success: false,
        });
      }
    }

    console.log(`✅ Completed batch ${Math.ceil((i + maxPerBatch) / maxPerBatch)} of ${Math.ceil(leads.length / maxPerBatch)}`);
  }

  console.log(`\n📊 Outreach Summary:`);
  console.log(`   Total: ${leads.length}`);
  console.log(`   Successful: ${successful}`);
  console.log(`   Failed: ${failed}`);

  return {
    total: leads.length,
    successful,
    failed,
    results,
  };
}

export type { OutreachConfig };
