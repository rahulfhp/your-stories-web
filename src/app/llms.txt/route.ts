import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { getDomainTypeByHost } from '@/lib/domainUtils';
import { blogs } from '@/lib/website-blogs';
import { createBlogSlug } from '@/lib/utils';

// The llms.txt file serve as a dynamic route based on the platform 

export async function GET() {
  const h = headers();
  const host = (await h).get("x-forwarded-host") || (await h).get("host") || "";
  const domainType = getDomainTypeByHost(host);
  const isWebsite = domainType === "website";

  let content = "";

  if (isWebsite) {
    const blogLinks = blogs.map(blog =>
      `- [${blog.title}](https://www.yourhourapp.com/blog/${createBlogSlug(blog.title, blog.id)}): ${blog.date}.`
    ).join('\n');

    content = `# YourHour App

> YourHour is a screen time management and digital wellbeing app that helps users track usage, set limits, and build healthier digital habits.

This file lists the public YourHour website pages. Follow each link for the full page content; the sitemap lists the canonical URLs.

## Main Pages
- [Home](https://www.yourhourapp.com/): Overview of the app and its core benefits.
- [About YourHour](https://www.yourhourapp.com/about): The app, its mission, and the team.
- [Contact](https://www.yourhourapp.com/contact): Contact YourHour.
- [Blogs](https://www.yourhourapp.com/blogs): Expert insights on screen time, mindfulness, and productivity.
- [FAQs](https://www.yourhourapp.com/faqs): Common questions and answers.
- [Privacy Policy](https://www.yourhourapp.com/privacy-policy): Privacy and data handling details.
- [Website Page Index](https://www.yourhourapp.com/website-site-map): Human-readable website navigation.

## Android Features
- [YourHour for Android](https://www.yourhourapp.com/yourhour-features): Android features and app overview.
- [Reels and Shorts Blocker](https://www.yourhourapp.com/reel-blocker): Supported short-video blocking controls.
- [Curated Challenges](https://www.yourhourapp.com/android-curated-challenges): Android habit-building challenges.
- [Floating Time](https://www.yourhourapp.com/android-floating-time): Android floating screen-time timer.
- [Mindful Pause](https://www.yourhourapp.com/android-mindful-pause): Android pause prompts.
- [Multiple Reports](https://www.yourhourapp.com/android-multiple-reports): Android usage reports.

## iPhone Features
- [YourHour for iOS](https://www.yourhourapp.com/yourhour-ios): iPhone features and app overview.
- [Curated Challenges](https://www.yourhourapp.com/ios-curated-challenges): iPhone habit-building challenges.
- [Mindful Pause](https://www.yourhourapp.com/ios-mindful-pause): iPhone pause prompts.
- [Multiple Reports](https://www.yourhourapp.com/ios-multiple-reports): iPhone usage reports.

## Android TV
- [YourHour for Android TV](https://www.yourhourapp.com/yourhour-tv): Android TV app and parental controls.

## Comparisons
- [YourHour vs Regain](https://www.yourhourapp.com/yourhour-vs-regain): YourHour phone and Android TV workflows not listed in Regain's public feature guides.
- [YourHour vs Opal](https://www.yourhourapp.com/yourhour-vs-opal): YourHour phone and Android TV workflows not listed in Opal's public feature guides.
- [YourHour vs StayFree](https://www.yourhourapp.com/yourhour-vs-stayfree): YourHour phone and Android TV workflows not listed in StayFree's public feature guides.
- [YourHour vs AppBlock](https://www.yourhourapp.com/yourhour-vs-appblock): YourHour phone and Android TV workflows not listed in AppBlock's public feature guides.

## Blog Articles
${blogLinks}

## App & Company
- [Google Play](https://play.google.com/store/apps/details?id=com.mindefy.phoneaddiction.mobilepe&hl=en_IN&gl=US): Android app listing.
- [YourStories](https://stories.yourhourapp.com/): Community stories and recovery journeys.
- [Mindefy Technologies](https://mindefy.tech/): Company site.

## Sitemap
- [Sitemap](https://www.yourhourapp.com/sitemap.xml): Full list of indexable pages.
`;
  } else {
    // Stories Webapp
    content = `# YourStories

> YourStories is a platform for sharing and reading authentic screen time recovery stories and digital detox experiences.

This file provides a concise map of the most important pages and resources for the YourStories webapp.

## Key Pages
- [Home](https://stories.yourhourapp.com/): Recent and featured stories.
- [Search](https://stories.yourhourapp.com/search): Find stories by title or tags.
- [Write](https://stories.yourhourapp.com/write): Share a recovery story.
- [Profile](https://stories.yourhourapp.com/profile): Manage your stories and account.

## App & Company
- [YourHour](https://www.yourhourapp.com/): Main app website.
- [Google Play](https://play.google.com/store/apps/details?id=com.mindefy.phoneaddiction.mobilepe&hl=en_IN&gl=US): Android app listing.
- [Mindefy Technologies](https://mindefy.tech/): Company site.

## Optional
- [Sitemap](https://stories.yourhourapp.com/sitemap.xml): Full list of indexable pages.
`;
  }

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
