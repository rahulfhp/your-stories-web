import "../content-first-paint.css";
import WebsiteComparisonPage, { getComparisonMetadata } from "@/components/WebsiteComparisonPage";

export const metadata = getComparisonMetadata("stayfree");

export default function YourHourVsStayFreePage() {
  return <WebsiteComparisonPage competitor="stayfree" />;
}
