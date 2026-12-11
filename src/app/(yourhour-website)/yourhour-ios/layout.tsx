import "../content-first-paint.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getStoreUrl } from "@/lib/website-analytics";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: { absolute: "Screen Time App for iPhone: Track Usage & Reports | YourHour" },
  description:
    "Screen time app for iPhone with daily, weekly and monthly reports, an addiction level, challenges, and a mindful pause before distracting apps.",
  alternates: {
    canonical: "/yourhour-ios",
  },
  openGraph: {
    title: "YourHour for iPhone: Screen Time Tracker & Reports",
    description:
      "Monitor usage, track addiction levels, generate reports and build healthy digital habits with YourHour for iPhone.",
    url: "/yourhour-ios",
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

export default function YourHourIosLayout({ children }: { children: ReactNode }) {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "MobileApplication",
    name: "YourHour: Screen Time Control", operatingSystem: "iOS",
    applicationCategory: "ProductivityApplication",
    url: "https://www.yourhourapp.com/yourhour-ios",
    downloadUrl: getStoreUrl("ios", "/yourhour-ios"),
  }) }} />{children}</>;
}
