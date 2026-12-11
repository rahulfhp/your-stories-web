import "../content-first-paint.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getStoreUrl } from "@/lib/website-analytics";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: { absolute: "Android TV Parental Control App for Screen Time | YourHour" },
  description:
    "An Android TV parental control app to protect kids from endless watching. Set unbreakable limits and manage screen time from your phone with YourHour.",
  alternates: {
    canonical: "/yourhour-tv",
  },
  openGraph: {
    title: "YourHour for Android TV: Parental Controls & Limits",
    description:
      "Set unbreakable limits, track family viewing habits and manage your Android TV from your phone with YourHour.",
    url: "/yourhour-tv",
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

export default function YourHourTvLayout({ children }: { children: ReactNode }) {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "MobileApplication",
    name: "YourHour for Android TV", operatingSystem: "Android TV",
    applicationCategory: "ProductivityApplication",
    url: "https://www.yourhourapp.com/yourhour-tv",
    downloadUrl: getStoreUrl("android", "/yourhour-tv"),
  }) }} />{children}</>;
}
