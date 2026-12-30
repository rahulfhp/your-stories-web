import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { blogs } from '@/lib/website-blogs';
import { createBlogSlug } from '@/lib/utils';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = headers();
  const host = (await h).get('x-forwarded-host') || (await h).get('host') || '';

  const websiteBase = 'https://www.yourhourapp.com';
  const storiesBase = 'https://stories.yourhourapp.com';

  if (host.includes('stories.')) {
    const now = new Date().toISOString();
    return [
      // Stories web app pages
      { url: `${storiesBase}/`, lastModified: now, changeFrequency: 'daily', priority: 1 },
      { url: `${storiesBase}/search`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
      { url: `${storiesBase}/write`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
      { url: `${storiesBase}/bookmarked`, lastModified: now, changeFrequency: 'daily', priority: 0.6 },
      { url: `${storiesBase}/profile`, lastModified: now, changeFrequency: 'weekly', priority: 0.5 },
    ];
  }

  return [
    // Update a date when the corresponding page's substantive content changes.
    { url: `${websiteBase}/`, lastModified: '2026-12-28', changeFrequency: 'weekly', priority: 1 },
    { url: `${websiteBase}/about`, lastModified: '2026-12-18', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${websiteBase}/contact` },
    { url: `${websiteBase}/blogs`, lastModified: '2026-12-30', changeFrequency: 'weekly', priority: 0.8 },
    { url: `${websiteBase}/reel-blocker`, lastModified: '2026-12-08', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${websiteBase}/faqs`, lastModified: '2026-12-08', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${websiteBase}/privacy-policy`, lastModified: '2026-08-04', changeFrequency: 'yearly', priority: 0.7 },
    { url: `${websiteBase}/yourhour-features`, lastModified: '2026-11-27' },
    { url: `${websiteBase}/android-curated-challenges` },
    { url: `${websiteBase}/android-floating-time` },
    { url: `${websiteBase}/android-mindful-pause` },
    { url: `${websiteBase}/android-multiple-reports` },
    { url: `${websiteBase}/yourhour-ios`, lastModified: '2026-10-06' },
    { url: `${websiteBase}/ios-curated-challenges` },
    { url: `${websiteBase}/ios-mindful-pause` },
    { url: `${websiteBase}/ios-multiple-reports` },
    { url: `${websiteBase}/yourhour-tv`, lastModified: '2026-07-07' },
    { url: `${websiteBase}/yourhour-vs-regain`, lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${websiteBase}/yourhour-vs-opal`, lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${websiteBase}/yourhour-vs-stayfree`, lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${websiteBase}/yourhour-vs-appblock`, lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${websiteBase}/website-site-map`, lastModified: '2026-11-27' },
    // The article records have publication dates, but no per-article revision dates.
    ...blogs.map(blog => ({ url: `${websiteBase}/blog/${createBlogSlug(blog.title, blog.id)}` })),
  ];
}
