import "../content-first-paint.css";
import WebsiteComparisonPage, { getComparisonMetadata } from "@/components/WebsiteComparisonPage";

export const metadata = getComparisonMetadata("appblock");

export default function YourHourVsAppBlockPage() {
  return <WebsiteComparisonPage competitor="appblock" />;
}
