import "../content-first-paint.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "YourHour for Android TV: Parental Controls & Limits",
  description:
    "Protect your kids from infinite scrolling on Android TV. Set unbreakable limits, track family viewing habits and manage the living room directly from your phone with YourHour.",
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
        url: "/yourhour-website-img/website-favicon.png",
        width: 1200,
        height: 630,
        alt: "YourHour",
      },
    ],
  },
};

export default function YourHourTvLayout({ children }: { children: ReactNode }) {
  return children;
}
