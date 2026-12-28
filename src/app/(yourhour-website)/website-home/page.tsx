import "../first-paint.css";
import WebsiteHomePage from "@/components/WebsiteHomePage";

export const metadata = {
  title: { absolute: "YourHour: Screen Time Tracker, App Blocker & Parental Controls" },
  description:
    "Track screen time and app usage on Android and iPhone, block Reels and Shorts on Android, and explore Android TV parental controls with YourHour.",
  keywords: ["YourHour", "screen time tracker", "screen time app", "app blocker for Android", "Reels blocker", "YouTube Shorts blocker", "Android TV parental controls", "digital wellbeing app", "app usage reports", "mindful phone habits"],
  alternates: { canonical: "/" },
};

export default function WebsiteHome() {
  return <WebsiteHomePage />;
}
