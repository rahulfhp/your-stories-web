import "../content-first-paint.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "YourHour Blogs: Screen Time & Digital Wellbeing Tips",
  description:
    "Read the YourHour blog for tips and stories on phone addiction, screen time, mindfulness, productivity and building healthier digital habits.",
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
        url: "/yourhour-website-img/website-favicon.png",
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
