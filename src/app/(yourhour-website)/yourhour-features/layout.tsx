import "../content-first-paint.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: { absolute: "Screen Time in Android: Tracker & App Blocker | YourHour" },
  description:
    "Track screen time in Android with daily, weekly and monthly reports. Use the screen timer and app blocker, set app limits, and block Reels & Shorts.",
  alternates: {
    canonical: "/yourhour-features",
  },
  openGraph: {
    title: "YourHour for Android: Screen Time Tracker & Blocker",
    description:
      "Monitor usage, track addiction levels, generate reports and build healthy digital habits with YourHour for Android.",
    url: "/yourhour-features",
    images: [
      {
        url: "/yourhour-website-img/website-favicon.png",
        width: 1200,
        height: 630,
        alt: "YourHour",
      },
    ],
  },
};

export default function YourHourAndroidLayout({ children }: { children: ReactNode }) {
  return children;
}
