import { blogs } from '@/data/blogs';

const baseUrl = 'https://www.breathartstudio.com';

// lastmod = the date each page's content last really changed.
// When you change a page, update its date here so Google trusts these dates.
const pages = [
  { path: '', lastmod: '2026-11-24', freq: 'weekly', priority: 1.0 },
  { path: '/newborn-photography-dubai', lastmod: '2026-12-22', freq: 'weekly', priority: 0.9 },
  { path: '/services', lastmod: '2026-11-19', freq: 'monthly', priority: 0.8 },
  { path: '/services/family-couple', lastmod: '2026-12-16', freq: 'monthly', priority: 0.8 },
  { path: '/services/wedding', lastmod: '2026-12-14', freq: 'monthly', priority: 0.8 },
  { path: '/services/photography', lastmod: '2026-12-09', freq: 'monthly', priority: 0.7 },
  { path: '/services/videography', lastmod: '2026-12-09', freq: 'monthly', priority: 0.7 },
  { path: '/services/corporate', lastmod: '2026-12-15', freq: 'monthly', priority: 0.7 },
  { path: '/services/events', lastmod: '2026-12-16', freq: 'monthly', priority: 0.6 },
  { path: '/services/real-estate', lastmod: '2026-12-09', freq: 'monthly', priority: 0.6 },
  { path: '/services/events-by-breathart', lastmod: '2026-12-09', freq: 'monthly', priority: 0.5 },
  { path: '/services/gifts', lastmod: '2026-12-09', freq: 'monthly', priority: 0.6 },
  { path: '/offers', lastmod: '2026-11-12', freq: 'weekly', priority: 0.8 },
  { path: '/about', lastmod: '2026-11-19', freq: 'monthly', priority: 0.7 },
  { path: '/contact', lastmod: '2026-11-16', freq: 'monthly', priority: 0.8 },
  { path: '/blog', lastmod: '2026-12-08', freq: 'weekly', priority: 0.7 },
  { path: '/privacy-policy', lastmod: '2026-10-18', freq: 'yearly', priority: 0.2 },
  { path: '/terms-and-conditions', lastmod: '2026-10-18', freq: 'yearly', priority: 0.2 },
];

function toDate(value) {
  const d = new Date(value);
  return isNaN(d.getTime()) ? new Date() : d;
}

export default function sitemap() {
  const staticPages = pages.map((p) => ({
    url: `${baseUrl}${p.path}`,
    lastModified: toDate(p.lastmod),
    changeFrequency: p.freq,
    priority: p.priority,
  }));

  const blogPages = blogs.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: toDate(b.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}
