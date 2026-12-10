import "../content-first-paint.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "YourHour for Android: Screen Time Tracker & Blocker",
  description:
    "Track screen time on Android with YourHour. See your daily dashboard, daily, weekly and monthly reports, and your addiction level, block Reels and Shorts, take challenges and pause before opening distracting apps.",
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
