/**
 * Lead Scoring Engine
 * Evaluates and categorizes leads as Hot/Warm/Cold based on pain signals and buying intent
 */

interface RawLead {
  name: string;
  company: string;
  email?: string;
  phone?: string;
  website?: string;
  location: string;
  industry: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  painSignals: string[];
  source: string;
  discoveredAt: Date;
}

interface ScoredLead extends RawLead {
  score: number;
  temperature: 'Hot' | 'Warm' | 'Cold';
  painPoints: string[];
  suggestedSolution: string;
  outreachAngle: string;
  buyingSignals: string[];
  estimatedLeadVolume: 'High' | 'Medium' | 'Low';
  automationUseCase: string;
}

// Hot lead indicators (actively looking, complaining, hiring)
const HOT_SIGNALS = [
  'hiring support staff',
  'hiring customer service',
  'hiring sales representative',
  'looking for automation',
  'need chatbot',
  'need CRM',
  'need AI calling',
  'missed calls',
  'slow response time',
  'overwhelmed with leads',
  'scaling team',
  'hiring urgently',
  'urgent need',
  'ASAP',
  'immediately',
  'struggling with',
  'frustrated with',
  'complaint about',
  'problem with',
];

// Warm lead indicators (clear pain, no request yet)
const WARM_SIGNALS = [
  'manual process',
  'repetitive tasks',
  'time consuming',
  'inefficient',
  'need to improve',
  'want to scale',
  'growing business',
  'expanding team',
  'increasing leads',
  'customer support challenges',
  'lead management',
  'follow-up process',
  'appointment scheduling',
  'data entry',
  'email campaigns',
  'customer retention',
  'abandoned cart',
  'order confirmation',
];

// Cold lead indicators (fit but no visible urgency)
const COLD_SIGNALS = [
  'small business',
  'startup',
  'new company',
  'just launched',
  'early stage',
  'bootstrapped',
  'limited budget',
  'exploring options',
  'considering',
  'thinking about',
];

// Pain point to solution mapping
const PAIN_TO_SOLUTION: Record<string, string> = {
  'manual process': 'AI Workflow Automation - Automate repetitive tasks and save 10+ hours/week',
  'customer support': 'AI Chatbot & Support Agent - Handle 80% of inquiries automatically 24/7',
  'lead management': 'AI Lead Handling & CRM Automation - Qualify and nurture leads automatically',
  'missed calls': 'AI Calling Agent - Never miss a lead call again, auto-answer and qualify',
  'slow response': 'AI Response Automation - Respond to inquiries in seconds, not hours',
  'appointment scheduling': 'AI Appointment Booking - Automate scheduling, reduce no-shows by 40%',
  'abandoned cart': 'E-commerce Automation - Recover 15-30% of abandoned carts with AI follow-ups',
  'customer retention': 'Post-Purchase Automation - Increase repeat purchases with AI engagement',
  'scaling team': 'AI Agent Workforce - Scale without hiring, reduce labor costs by 60%',
  'data entry': 'Workflow Automation - Eliminate manual data entry, improve accuracy to 99.9%',
};

// Industry to lead volume estimation
const INDUSTRY_LEAD_VOLUME: Record<string, 'High' | 'Medium' | 'Low'> = {
  'home services': 'High',
  'hvac': 'High',
  'plumbing': 'High',
  'roofing': 'High',
  'cleaning': 'High',
  'pest control': 'High',
  'marketing agency': 'High',
  'lead generation': 'High',
  'call center': 'High',
  'e-commerce': 'High',
  'real estate': 'High',
  'insurance': 'Medium',
  'healthcare': 'Medium',
  'saas': 'Medium',
  'web development': 'Medium',
  'fitness': 'Medium',
  'salon': 'Medium',
  'restaurant': 'Medium',
  'automotive': 'Medium',
  'education': 'Low',
};

/**
 * Calculates lead score based on pain signals and buying intent
 * Score range: 0-100
 * Hot: 70-100
 * Warm: 40-69
 * Cold: 0-39
 */
function calculateScore(lead: RawLead): number {
  let score = 0;

  // Check for hot signals (high priority)
  const hotCount = lead.painSignals.filter(signal =>
    HOT_SIGNALS.some(hot => signal.toLowerCase().includes(hot.toLowerCase()))
  ).length;
  score += hotCount * 15; // Each hot signal = +15 points

  // Check for warm signals (medium priority)
  const warmCount = lead.painSignals.filter(signal =>
    WARM_SIGNALS.some(warm => signal.toLowerCase().includes(warm.toLowerCase()))
  ).length;
  score += warmCount * 8; // Each warm signal = +8 points

  // Check for cold signals (low priority)
  const coldCount = lead.painSignals.filter(signal =>
    COLD_SIGNALS.some(cold => signal.toLowerCase().includes(cold.toLowerCase()))
  ).length;
  score -= coldCount * 3; // Each cold signal = -3 points

  // Bonus for having contact information
  if (lead.email) score += 5;
  if (lead.phone) score += 5;
  if (lead.website) score += 3;
  if (lead.linkedinUrl) score += 3;

  // Bonus for high-intent sources
  if (lead.source === 'job_board') score += 10; // Hiring = high intent
  if (lead.source === 'facebook_group') score += 5; // Active in groups = engaged
  if (lead.source === 'linkedin') score += 5; // Professional network = serious

  // Cap score at 100
  return Math.min(Math.max(score, 0), 100);
}

/**
 * Determines lead temperature based on score
 */
function getTemperature(score: number): 'Hot' | 'Warm' | 'Cold' {
  if (score >= 70) return 'Hot';
  if (score >= 40) return 'Warm';
  return 'Cold';
}

/**
 * Extracts pain points from pain signals
 */
function extractPainPoints(painSignals: string[]): string[] {
  const painPoints: string[] = [];
  const seen = new Set<string>();

  for (const signal of painSignals) {
    for (const [pain, _] of Object.entries(PAIN_TO_SOLUTION)) {
      if (signal.toLowerCase().includes(pain.toLowerCase()) && !seen.has(pain)) {
        painPoints.push(pain);
        seen.add(pain);
      }
    }
  }

  return painPoints.length > 0 ? painPoints : ['operational efficiency'];
}

/**
 * Generates suggested AI solution based on pain points
 */
function generateSuggestedSolution(painPoints: string[]): string {
  if (painPoints.length === 0) return 'AI Workflow Automation';

  // Get solution for primary pain point
  const primaryPain = painPoints[0];
  return PAIN_TO_SOLUTION[primaryPain] || 'AI Workflow Automation';
}

/**
 * Generates personalized outreach angle
 */
function generateOutreachAngle(painPoints: string[], company: string): string {
  const primaryPain = painPoints[0] || 'operational efficiency';
  
  const angles: Record<string, string> = {
    'manual process': `I noticed ${company} likely handles a lot of manual processes. We help businesses like yours automate repetitive tasks and save 10+ hours per week.`,
    'customer support': `${company} probably gets a lot of customer inquiries. We've helped similar businesses handle 80% of support automatically with AI.`,
    'lead management': `I see ${company} is in a growth phase. We help businesses qualify and nurture leads automatically, increasing conversion by 30-40%.`,
    'missed calls': `${company} might be missing leads due to call volume. Our AI calling agent never misses a call and qualifies leads automatically.`,
    'slow response': `${company} could be losing leads due to slow response times. We help businesses respond to inquiries in seconds, not hours.`,
    'appointment scheduling': `${company} probably spends time on scheduling. We automate appointment booking and reduce no-shows by 40%.`,
    'scaling team': `I noticed ${company} is scaling. Instead of hiring more staff, we help businesses scale with AI agents at a fraction of the cost.`,
  };

  return angles[primaryPain] || `We help ${company} improve operational efficiency with AI automation.`;
}

/**
 * Identifies buying signals from pain signals
 */
function identifyBuyingSignals(painSignals: string[]): string[] {
  const signals: string[] = [];

  if (painSignals.some(s => s.toLowerCase().includes('hiring'))) {
    signals.push('Actively hiring (high intent to solve problem)');
  }
  if (painSignals.some(s => s.toLowerCase().includes('urgent') || s.toLowerCase().includes('asap'))) {
    signals.push('Urgent need (time-sensitive)');
  }
  if (painSignals.some(s => s.toLowerCase().includes('scaling') || s.toLowerCase().includes('growing'))) {
    signals.push('Business growth phase (budget available)');
  }
  if (painSignals.some(s => s.toLowerCase().includes('complaint') || s.toLowerCase().includes('frustrated'))) {
    signals.push('Pain is acute (motivated to solve)');
  }

  return signals.length > 0 ? signals : ['Operational pain point identified'];
}

/**
 * Determines automation use case
 */
function determineUseCase(painPoints: string[]): string {
  const primaryPain = painPoints[0] || 'general automation';

  const useCases: Record<string, string> = {
    'manual process': 'Workflow Automation',
    'customer support': 'AI Chatbot & Support Agent',
    'lead management': 'Lead Handling & CRM Automation',
    'missed calls': 'AI Calling Agent',
    'slow response': 'Response Automation',
    'appointment scheduling': 'Appointment Booking Automation',
    'abandoned cart': 'E-commerce Automation',
    'customer retention': 'Post-Purchase Automation',
    'scaling team': 'AI Agent Workforce',
    'data entry': 'Workflow Automation',
  };

  return useCases[primaryPain] || 'AI Workflow Automation';
}

/**
 * Scores a single lead
 */
export function scoreLead(lead: RawLead): ScoredLead {
  const score = calculateScore(lead);
  const temperature = getTemperature(score);
  const painPoints = extractPainPoints(lead.painSignals);
  const suggestedSolution = generateSuggestedSolution(painPoints);
  const outreachAngle = generateOutreachAngle(painPoints, lead.company);
  const buyingSignals = identifyBuyingSignals(lead.painSignals);
  const estimatedLeadVolume = INDUSTRY_LEAD_VOLUME[lead.industry.toLowerCase()] || 'Medium';
  const automationUseCase = determineUseCase(painPoints);

  return {
    ...lead,
    score,
    temperature,
    painPoints,
    suggestedSolution,
    outreachAngle,
    buyingSignals,
    estimatedLeadVolume,
    automationUseCase,
  };
}

/**
 * Scores multiple leads and returns sorted by temperature and score
 */
export function scoreLeads(leads: RawLead[]): ScoredLead[] {
  const scored = leads.map(scoreLead);

  // Sort by temperature (Hot > Warm > Cold) then by score (descending)
  const temperatureOrder = { Hot: 0, Warm: 1, Cold: 2 };
  
  return scored.sort((a, b) => {
    const tempDiff = temperatureOrder[a.temperature] - temperatureOrder[b.temperature];
    if (tempDiff !== 0) return tempDiff;
    return b.score - a.score;
  });
}

/**
 * Filters leads by temperature
 */
export function filterByTemperature(leads: ScoredLead[], temperature: 'Hot' | 'Warm' | 'Cold'): ScoredLead[] {
  return leads.filter(lead => lead.temperature === temperature);
}

/**
 * Gets summary statistics
 */
export function getLeadSummary(leads: ScoredLead[]) {
  const hotLeads = filterByTemperature(leads, 'Hot');
  const warmLeads = filterByTemperature(leads, 'Warm');
  const coldLeads = filterByTemperature(leads, 'Cold');

  return {
    total: leads.length,
    hot: hotLeads.length,
    warm: warmLeads.length,
    cold: coldLeads.length,
    hotPercentage: ((hotLeads.length / leads.length) * 100).toFixed(1),
    warmPercentage: ((warmLeads.length / leads.length) * 100).toFixed(1),
    coldPercentage: ((coldLeads.length / leads.length) * 100).toFixed(1),
    averageScore: (leads.reduce((sum, lead) => sum + lead.score, 0) / leads.length).toFixed(1),
  };
}

export type { ScoredLead };
