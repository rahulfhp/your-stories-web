import { headers } from "next/headers";
import { getDomainTypeByHost } from "@/lib/domainUtils";
import WebsiteHomePage from "@/components/WebsiteHomePage";
import StoriesHomePage from "@/components/StoriesHomePage";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "";
  if (getDomainTypeByHost(host.split(",")[0].trim().replace(/:\d+$/, "")) !== "website") return {};

  return {
    title: { absolute: "YourHour: Screen Time Tracker, App Blocker & Parental Controls" },
    description: "Track screen time and app usage on Android and iPhone, block Reels and Shorts on Android, and explore Android TV parental controls with YourHour.",
    keywords: ["YourHour", "screen time tracker", "screen time app", "app blocker for Android", "Reels blocker", "YouTube Shorts blocker", "Android TV parental controls", "digital wellbeing app", "app usage reports", "mindful phone habits"],
  };
}

export default async function Home() {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "";
  const domainType = getDomainTypeByHost(host.split(",")[0].trim().replace(/:\d+$/, ""));
  return domainType === "website" ? <WebsiteHomePage /> : <StoriesHomePage />;
}
