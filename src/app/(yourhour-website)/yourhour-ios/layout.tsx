import "../content-first-paint.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "YourHour for iPhone: Screen Time Tracker & Reports",
  description:
    "Track screen time on iPhone with YourHour. See your daily dashboard, daily, weekly and monthly reports and your addiction level, take challenges and pause before opening distracting apps.",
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
        url: "/yourhour-website-img/website-favicon.png",
        width: 1200,
        height: 630,
        alt: "YourHour",
      },
    ],
  },
};

export default function YourHourIosLayout({ children }: { children: ReactNode }) {
  return children;
}
