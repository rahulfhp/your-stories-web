import "../content-first-paint.css";
import type { Metadata } from "next";
import ReelBlockerFeaturePage from "@/components/reelBlocker/ReelBlockerFeaturePage";
import { FAQS } from "@/components/reelBlocker/reelBlockerContent";

export const metadata: Metadata = {
  title: { absolute: "Reel Blocker: Block Instagram Reels & YouTube Shorts | YourHour" },
  description:
    "Reel Blocker for Android blocks Instagram Reels, YouTube Shorts, Snapchat Spotlight and Facebook Reels. Set a daily limit or nudge while the rest of each app works.",
  keywords: [
    // Feature and brand
    "short video blocker",
    "reel blocker",
    "reels blocker",
    "shorts blocker",
    "YourHour reel blocker",
    // Block per app
    "block reels",
    "block shorts",
    "block reels and shorts",
    "block instagram reels",
    "instagram reels blocker",
    "block youtube shorts",
    "youtube shorts blocker",
    "block snapchat spotlight",
    "block facebook reels",
    "reels blocker app android",
    "shorts blocker app",
    // Time limits (Keyword Planner)
    "youtube shorts time limit",
    "ig reels time limit",
    "reels time limit",
    "instagram time limit",
    "reel time limit instagram",
    "time limit instagram",
    "youtube time limit",
    "time limit for youtube",
    "limit time on facebook",
    "app time limit",
    // Blockers (Keyword Planner)
    "app blocker",
    "app blocker android",
    "apps for blocking apps",
    "social media blocker",
    "social media blocker app",
    "youtube blocker app",
    "instagram blocker app",
    // Habits and wellbeing
    "stop doomscrolling",
    "short video addiction",
    "how to reduce phone addiction",
    "excessive usage of mobile phones",
    "phone distraction",
    "apps to reduce screen time",
    "how to reduce screen time on phone",
    "app to limit phone use",
    "stay focused app",
    "digital wellbeing app",
  ],
  alternates: {
    canonical: "/reel-blocker",
  },
  openGraph: {
    title: "Reel Blocker: Block Instagram Reels & YouTube Shorts | YourHour",
    description:
      "Reel Blocker for Android blocks Instagram Reels, YouTube Shorts, Snapchat Spotlight and Facebook Reels. Set a daily limit or nudge while the rest of each app works.",
    url: "/reel-blocker",
    images: [
      {
        url: "https://www.yourhourapp.com/yourhour-website-img/share-image.png",
        width: 1200,
        height: 630,
        alt: "YourHour",
      },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function ReelBlockerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ReelBlockerFeaturePage />
    </>
  );
}
