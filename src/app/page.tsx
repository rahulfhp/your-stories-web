"use client";

import { useDomainType } from "@/lib/useDomainType";
import WebsiteHomePage from "@/components/WebsiteHomePage";
import StoriesHomePage from "@/components/StoriesHomePage";

export default function Home() {
  const domainType = useDomainType();
  return domainType === "website" ? <WebsiteHomePage /> : <StoriesHomePage />;
}
