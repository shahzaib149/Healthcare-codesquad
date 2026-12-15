// Service tags for the Results filter, taken from each published case study's own
// "Services" line. Case studies added later from the dashboard simply have no tags
// (they still appear under "All").
export const SERVICE_FILTERS = ['SEO', 'Paid ads', 'Follow-up & CRM', 'Content', 'Automation & AI'];

export const CASE_SERVICES = {
  'harmony-medspa-patient-growth-automation': { line: 'Automation · SEO', tags: ['SEO', 'Follow-up & CRM', 'Automation & AI'] },
  'careinn-dental-clinic': { line: 'Automation · SEO · Patient Growth', tags: ['SEO', 'Follow-up & CRM', 'Automation & AI'] },
  'rtm-kinetics': { line: 'Patient CRM · Remote Monitoring · Automation', tags: ['Follow-up & CRM', 'Automation & AI'] },
  'gengyveusa': { line: 'SEO · Ads · Content', tags: ['SEO', 'Paid ads', 'Content'] },
  'energybits': { line: 'Marketing Intelligence', tags: ['SEO', 'Content', 'Automation & AI'] },
};

// The only case studies published on this site. Every other case study in the shared table
// redirects to its page on www.codesquad.ai. Add a slug here to publish it on this site too.
export const HEALTHCARE_CASE_SLUGS = new Set(Object.keys(CASE_SERVICES));
export const isHealthcareCase = (slug) => HEALTHCARE_CASE_SLUGS.has(slug);

// Industry filter order: healthcare first, since that's the focus of the site.
export const INDUSTRY_FILTERS = ['All', 'Healthcare and wellness'];
export const DEFAULT_INDUSTRY = 'Healthcare and wellness';
