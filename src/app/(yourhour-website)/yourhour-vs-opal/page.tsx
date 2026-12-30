import "../content-first-paint.css";
import WebsiteComparisonPage, { getComparisonMetadata } from "@/components/WebsiteComparisonPage";

export const metadata = getComparisonMetadata("opal");

export default function YourHourVsOpalPage() {
  return <WebsiteComparisonPage competitor="opal" />;
}
