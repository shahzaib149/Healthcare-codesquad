import { SITE_URL } from '../lib/site';
import { getPosts } from '../lib/store';
import { SERVICES } from '../content/services.config';

export const revalidate = 300;

// Only pages that belong to this site. Case studies are left out on purpose: their
// canonical home is www.codesquad.ai, which lists them in its own sitemap.
const PAGES = [
  ['/', 1.0, 'weekly'], ['/fcb', 0.8, 'monthly'], ['/services', 0.8, 'monthly'],
  ['/industry', 0.7, 'monthly'], ['/aesthetics', 0.7, 'monthly'], ['/dental', 0.7, 'monthly'],
  ['/plastic-surgery', 0.7, 'monthly'], ['/clinics', 0.7, 'monthly'], ['/process', 0.6, 'monthly'],
  ['/case-studies', 0.7, 'weekly'], ['/blog', 0.7, 'weekly'], ['/founder', 0.5, 'monthly'],
  ['/work-with-us', 0.6, 'monthly'], ['/contact', 0.6, 'monthly'],
];

export default async function sitemap() {
  const posts = await getPosts();
  return [
    ...PAGES.map(([path, priority, changeFrequency]) => ({ url: `${SITE_URL}${path === '/' ? '' : path}`, changeFrequency, priority })),
    ...SERVICES.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, changeFrequency: 'monthly', priority: 0.7 })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.created_at ? new Date(p.created_at) : undefined, changeFrequency: 'monthly', priority: 0.6 })),
  ];
}
