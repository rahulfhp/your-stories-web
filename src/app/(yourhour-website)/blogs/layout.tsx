import "../content-first-paint.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: { absolute: "YourHour Blogs: Screen Time Control & Digital Detox Tips" },
  description:
    "Practical guides to reduce screen time, beat phone addiction and do a digital detox, plus app comparisons and stories from the YourHour team.",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "YourHour Blogs: Screen Time & Digital Wellbeing Tips",
    description:
      "Tips and stories on phone addiction, screen time, mindfulness and productivity.",
    url: "/blogs",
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

export default function YourHourBlogsLayout({ children }: { children: ReactNode }) {
  return children;
}
