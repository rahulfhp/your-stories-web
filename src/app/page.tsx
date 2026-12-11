import { headers } from "next/headers";
import { getDomainTypeByHost } from "@/lib/domainUtils";
import WebsiteHomePage from "@/components/WebsiteHomePage";
import StoriesHomePage from "@/components/StoriesHomePage";

export default async function Home() {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "";
  const domainType = getDomainTypeByHost(host.split(",")[0].trim().replace(/:\d+$/, ""));
  return domainType === "website" ? <WebsiteHomePage /> : <StoriesHomePage />;
}
