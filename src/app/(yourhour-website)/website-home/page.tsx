import "../first-paint.css";
import WebsiteHomePage from "@/components/WebsiteHomePage";

export const metadata = {
  title: { absolute: "YourHour App: Screen Time Tracker & Digital Wellbeing App" },
  description:
    "YourHour is a screen time tracker and digital wellbeing app. Set app limits, block Reels & Shorts, and use focus tools on Android, iPhone and Android TV.",
  alternates: { canonical: "/" },
};

export default function WebsiteHome() {
  return <WebsiteHomePage />;
}
