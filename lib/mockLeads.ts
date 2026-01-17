/**
 * Mock Lead Data for Testing
 * Provides sample leads for demonstration and testing
 */

import type { RawLead } from './leadDiscovery';

/**
 * Generates mock leads for testing
 * In production, these would come from actual scraping sources
 */
export function generateMockLeads(niche: string, location: string, count: number = 50): RawLead[] {
  const mockCompanies = [
    { name: 'ABC HVAC Services', industry: 'HVAC', email: 'contact@abchvac.com', phone: '555-0101' },
    { name: 'Premier Plumbing Co', industry: 'Plumbing', email: 'info@premierplumbing.com', phone: '555-0102' },
    { name: 'Elite Cleaning Solutions', industry: 'Cleaning', email: 'hello@elitecleaning.com', phone: '555-0103' },
    { name: 'Digital Marketing Pro', industry: 'Marketing', email: 'team@digitalmarketingpro.com', phone: '555-0104' },
    { name: 'E-commerce Boost', industry: 'E-commerce', email: 'support@ecommerceboost.com', phone: '555-0105' },
    { name: 'Tech Solutions Inc', industry: 'SaaS', email: 'contact@techsolutions.com', phone: '555-0106' },
    { name: 'Growth Agency', industry: 'Marketing', email: 'hello@growthagency.com', phone: '555-0107' },
    { name: 'Roofing Masters', industry: 'Roofing', email: 'info@roofingmasters.com', phone: '555-0108' },
    { name: 'Pest Control Pro', industry: 'Pest Control', email: 'contact@pestcontrolpro.com', phone: '555-0109' },
    { name: 'Real Estate Innovations', industry: 'Real Estate', email: 'team@realestateinnovations.com', phone: '555-0110' },
  ];

  const painPointSets = [
    ['hiring support staff', 'missed calls', 'slow response time'],
    ['manual process', 'repetitive tasks', 'scaling challenges'],
    ['lead management', 'customer support', 'follow-up process'],
    ['abandoned cart', 'customer retention', 'order confirmation'],
    ['appointment scheduling', 'data entry', 'workflow automation'],
    ['overwhelmed with leads', 'scaling team', 'efficiency'],
    ['customer engagement', 'email campaigns', 'lead qualification'],
    ['operational efficiency', 'cost reduction', 'automation needs'],
  ];

  const leads: RawLead[] = [];

  for (let i = 0; i < count; i++) {
    const company = mockCompanies[i % mockCompanies.length];
    const painPoints = painPointSets[i % painPointSets.length];

    leads.push({
      name: `${company.name.split(' ')[0]} Manager`,
      company: company.name,
      email: company.email,
      phone: company.phone,
      website: `www.${company.name.toLowerCase().replace(/\s+/g, '')}.com`,
      location: location,
      industry: company.industry,
      linkedinUrl: `https://linkedin.com/company/${company.name.toLowerCase().replace(/\s+/g, '-')}`,
      facebookUrl: `https://facebook.com/${company.name.toLowerCase().replace(/\s+/g, '')}`,
      painSignals: painPoints,
      source: ['linkedin', 'facebook_group', 'job_board', 'google_maps', 'web_scraping'][i % 5],
      discoveredAt: new Date(),
    });
  }

  return leads;
}

export { RawLead };
